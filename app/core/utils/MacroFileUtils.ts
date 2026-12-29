import type {
  DibodevMacroModule,
  DibodevMacroProject,
  DibodevMacroReadResult,
} from '~/core/types/DibodevVbscriptMacroCheck'
import type { CompoundFileStream } from '~/core/utils/CompoundFileUtils'
import type { FileReadResult } from '~/core/utils/FileBytesUtils'
import type { ZipArchiveEntry } from '~/core/utils/ZipArchiveUtils'
import { CompoundFileUtils } from '~/core/utils/CompoundFileUtils'
import { CsvTextUtils } from '~/core/utils/CsvTextUtils'
import { FileBytesUtils } from '~/core/utils/FileBytesUtils'
import { ZipArchiveUtils, ZipUnsupportedError } from '~/core/utils/ZipArchiveUtils'

type MacroProjectModuleReference = {
  name: string
  streamName: string
  codeOffset: number
}

type MacroProjectDirectory = {
  codePage: number
  modules: MacroProjectModuleReference[]
  referencePaths: string[]
}

type MacroProjectContent = {
  modules: DibodevMacroModule[]
  referencePaths: string[]
}

type MacroRecordKind =
  | 'codePage'
  | 'projectVersion'
  | 'registeredReference'
  | 'moduleName'
  | 'moduleStreamName'
  | 'originalReference'
  | 'moduleStreamNameUnicode'
  | 'moduleCodeOffset'
  | 'moduleNameUnicode'

type MacroCopyInstruction = {
  distance: number
  length: number
}

export const MAXIMUM_MACRO_FILE_SIZE_BYTES: number = 25 * 1024 * 1024

/** End of the path of the macro project inside a .xlsm, .xlam, .xlsb, .docm or .pptm file. */
const MACRO_PROJECT_PATH_END: string = 'vbaproject.bin'
/** File every Office document holds: without it, the archive is an ordinary .zip. */
const CONTENT_TYPES_PATH: string = '[content_types].xml'
const EXCEL_4_MACRO_FOLDER: string = 'xl/macrosheets/'
const DIRECTORY_STREAM_NAME: string = 'dir'
const DEFAULT_CODE_PAGE: number = 1252
/** Kinds of records of the « dir » stream, from the [MS-OVBA] specification published by Microsoft. */
const RECORD_IDS: Record<MacroRecordKind, number> = {
  codePage: 0x0003,
  projectVersion: 0x0009,
  registeredReference: 0x000d,
  moduleName: 0x0019,
  moduleStreamName: 0x001a,
  originalReference: 0x0033,
  moduleStreamNameUnicode: 0x0032,
  moduleCodeOffset: 0x0031,
  moduleNameUnicode: 0x0047,
}
const RECORD_HEADER_SIZE: number = 6
/** The version record is the only one that does not announce its real size. */
const PROJECT_VERSION_RECORD_SIZE: number = 6
const DECOMPRESSED_CHUNK_SIZE: number = 4096
/** Lines the VBA editor hides, so the numbers shown match the ones it shows. */
const HIDDEN_LINE_PATTERN: RegExp = /^Attribute\s+(?:\S+\.)?VB_\w+\s*=/i

/** Reads the macros of an Office file, or of an exported module, entirely in the browser: the macros are never run. */
export class MacroFileUtils {
  /**
   * Reads the macros of a file.
   * @param {File} file - The file dropped or chosen.
   * @returns {Promise<DibodevMacroReadResult>} The macros, or why they cannot be read.
   */
  static async read(file: File): Promise<DibodevMacroReadResult> {
    const readResult: FileReadResult = await FileBytesUtils.read(file, MAXIMUM_MACRO_FILE_SIZE_BYTES)

    if (!readResult.isRead) {
      return readResult
    }
    const { bytes } = readResult

    try {
      if (ZipArchiveUtils.isZip(bytes)) {
        return await this.readOfficeArchive(bytes)
      }
      if (CompoundFileUtils.isCompoundFile(bytes)) {
        return CompoundFileUtils.isPasswordProtected(bytes)
          ? { isRead: false, errorKind: 'passwordProtected' }
          : { isRead: true, project: this.joinProjects(this.readProjects(bytes), false) }
      }
    } catch (error: unknown) {
      return { isRead: false, errorKind: error instanceof ZipUnsupportedError ? 'browserTooOld' : 'unsupportedFile' }
    }
    if (!CsvTextUtils.isPlainText(bytes)) {
      return { isRead: false, errorKind: 'unsupportedFile' }
    }
    return this.readText(CsvTextUtils.decode(bytes), file.name)
  }

  /**
   * Reads code pasted by the visitor, or a module exported from the VBA editor.
   * @param {string} text - The code.
   * @param {string} moduleName - The name shown for it.
   * @returns {DibodevMacroReadResult} The macros, or « empty » without any code.
   */
  static readText(text: string, moduleName: string): DibodevMacroReadResult {
    const code: string = this.toVisibleCode(text)

    return code.trim() === ''
      ? { isRead: false, errorKind: 'empty' }
      : {
          isRead: true,
          project: { modules: [{ name: moduleName, code }], referencePaths: [], hasExcel4Macros: false },
        }
  }

  /**
   * Reads the macros of a newer Office file, which is an archive.
   * @param {Uint8Array} bytes - The archive.
   * @returns {Promise<DibodevMacroReadResult>} The macros, or « unsupported » for an archive that is no Office file.
   */
  private static async readOfficeArchive(bytes: Uint8Array): Promise<DibodevMacroReadResult> {
    const paths: string[] = ZipArchiveUtils.listPaths(bytes)

    if (!paths.includes(CONTENT_TYPES_PATH)) {
      return { isRead: false, errorKind: 'unsupportedFile' }
    }
    const projectFiles: ZipArchiveEntry[] = await ZipArchiveUtils.readFiles(bytes, MACRO_PROJECT_PATH_END)

    return {
      isRead: true,
      project: this.joinProjects(
        projectFiles.flatMap((projectFile: ZipArchiveEntry): MacroProjectContent[] =>
          this.readProjects(projectFile.data),
        ),
        paths.some((path: string): boolean => path.startsWith(EXCEL_4_MACRO_FOLDER)),
      ),
    }
  }

  /**
   * Joins the projects of a file, which has none when it holds no macro.
   * @param {MacroProjectContent[]} projects - The projects found.
   * @param {boolean} hasExcel4Macros - Whether the file also holds macro sheets of Excel 4.
   * @returns {DibodevMacroProject} All their modules and references.
   */
  private static joinProjects(projects: MacroProjectContent[], hasExcel4Macros: boolean): DibodevMacroProject {
    return {
      modules: projects.flatMap((project: MacroProjectContent): DibodevMacroModule[] => project.modules),
      referencePaths: projects.flatMap((project: MacroProjectContent): string[] => project.referencePaths),
      hasExcel4Macros,
    }
  }

  /**
   * Reads the macro projects of a compound file: one, or several when a document holds others.
   * @param {Uint8Array} bytes - The compound file.
   * @returns {MacroProjectContent[]} The projects.
   */
  private static readProjects(bytes: Uint8Array): MacroProjectContent[] {
    const streams: CompoundFileStream[] = CompoundFileUtils.readStreams(bytes, (path: string): boolean =>
      /(?:^|\/)VBA\/[^/]+$/i.test(path),
    )

    return streams
      .filter((stream: CompoundFileStream): boolean => this.getStreamName(stream) === DIRECTORY_STREAM_NAME)
      .map((directoryStream: CompoundFileStream): MacroProjectContent => {
        const folder: string = directoryStream.path.slice(0, -DIRECTORY_STREAM_NAME.length)
        const directory: MacroProjectDirectory = this.parseDirectory(this.decompress(directoryStream.data))

        return {
          referencePaths: directory.referencePaths,
          modules: directory.modules.map((reference: MacroProjectModuleReference): DibodevMacroModule => {
            const stream: CompoundFileStream | undefined = streams.find(
              (candidate: CompoundFileStream): boolean =>
                candidate.path.toLowerCase() === `${folder}${reference.streamName}`.toLowerCase(),
            )

            if (!stream) {
              throw new Error('A module of the project is missing')
            }
            const code: string = this.createDecoder(directory.codePage).decode(
              this.decompress(stream.data.subarray(reference.codeOffset)),
            )

            return { name: reference.name, code: this.toVisibleCode(code) }
          }),
        }
      })
  }

  /**
   * Reads the list of the modules and of the references, kept as a sequence of records.
   * @param {Uint8Array} data - The « dir » stream, decompressed.
   * @returns {MacroProjectDirectory} The list.
   */
  private static parseDirectory(data: Uint8Array): MacroProjectDirectory {
    const view: DataView = new DataView(data.buffer, data.byteOffset, data.byteLength)
    const directory: MacroProjectDirectory = { codePage: DEFAULT_CODE_PAGE, modules: [], referencePaths: [] }
    let offset: number = 0

    while (offset + RECORD_HEADER_SIZE <= data.length) {
      const recordId: number = view.getUint16(offset, true)
      const size: number =
        recordId === RECORD_IDS.projectVersion ? PROJECT_VERSION_RECORD_SIZE : view.getUint32(offset + 2, true)
      const contentStart: number = offset + RECORD_HEADER_SIZE

      this.applyRecord(directory, recordId, data.subarray(contentStart, contentStart + size))
      offset = contentStart + size
    }
    return directory
  }

  /**
   * Adds what a record says to the list of the modules and of the references.
   * @param {MacroProjectDirectory} directory - The list, changed in place.
   * @param {number} recordId - The kind of the record.
   * @param {Uint8Array} content - Its content.
   * @returns {void}
   */
  private static applyRecord(directory: MacroProjectDirectory, recordId: number, content: Uint8Array): void {
    const view: DataView = new DataView(content.buffer, content.byteOffset, content.byteLength)
    const text: string = this.createDecoder(directory.codePage).decode(content)
    const unicodeText: string = new TextDecoder('utf-16le').decode(content)

    switch (recordId) {
      case RECORD_IDS.codePage:
        directory.codePage = view.getUint16(0, true)
        return
      case RECORD_IDS.registeredReference:
      case RECORD_IDS.originalReference:
        directory.referencePaths.push(text)
        return
      case RECORD_IDS.moduleName:
        directory.modules.push({ name: text, streamName: text, codeOffset: 0 })
        return
      case RECORD_IDS.moduleNameUnicode:
        this.completeLastModule(directory, { name: unicodeText })
        return
      case RECORD_IDS.moduleStreamName:
        this.completeLastModule(directory, { streamName: text })
        return
      case RECORD_IDS.moduleStreamNameUnicode:
        this.completeLastModule(directory, { streamName: unicodeText })
        return
      case RECORD_IDS.moduleCodeOffset:
        this.completeLastModule(directory, { codeOffset: view.getUint32(0, true) })
    }
  }

  /**
   * Completes the module the last records are about.
   * @param {MacroProjectDirectory} directory - The list, changed in place.
   * @param {Partial<MacroProjectModuleReference>} change - What a record adds to the module.
   * @returns {void}
   */
  private static completeLastModule(
    directory: MacroProjectDirectory,
    change: Partial<MacroProjectModuleReference>,
  ): void {
    const lastModule: MacroProjectModuleReference | undefined = directory.modules.at(-1)

    if (lastModule) {
      Object.assign(lastModule, change)
    }
  }

  /**
   * Decompresses a container of the [MS-OVBA] specification: chunks of 4,096 bytes made of plain bytes and of copies of earlier ones.
   * @param {Uint8Array} container - The compressed bytes.
   * @returns {Uint8Array} The bytes.
   * @throws {Error} When the container does not start as it must.
   */
  private static decompress(container: Uint8Array): Uint8Array {
    if (container[0] !== 1) {
      throw new Error('Not a compressed container')
    }
    const output: number[] = []
    let position: number = 1

    while (position + 2 <= container.length) {
      const header: number = (container[position] ?? 0) | ((container[position + 1] ?? 0) << 8)
      const chunkEnd: number = Math.min(position + (header & 0x0fff) + 3, container.length)
      const chunkStart: number = output.length

      position += 2
      if ((header & 0x8000) === 0) {
        for (const byte of container.subarray(position, position + DECOMPRESSED_CHUNK_SIZE)) {
          output.push(byte)
        }
        position = chunkEnd
        continue
      }
      while (position < chunkEnd) {
        const flags: number = container[position++] ?? 0

        for (let bit: number = 0; bit < 8 && position < chunkEnd; bit++) {
          if (((flags >> bit) & 1) === 0) {
            output.push(container[position++] ?? 0)
            continue
          }
          const token: number = (container[position] ?? 0) | ((container[position + 1] ?? 0) << 8)
          const { distance, length }: MacroCopyInstruction = this.readCopyToken(token, output.length - chunkStart)

          position += 2
          for (let copiedCount: number = 0; copiedCount < length; copiedCount++) {
            output.push(output[output.length - distance] ?? 0)
          }
        }
      }
    }
    return Uint8Array.from(output)
  }

  /**
   * Reads how far back to copy and how many bytes: the further into the chunk, the more bits of the token tell the distance, and the fewer the length.
   * @param {number} token - The 16 bits of the token.
   * @param {number} chunkLength - The bytes the chunk already holds.
   * @returns {MacroCopyInstruction} The distance and the length of the copy.
   */
  private static readCopyToken(token: number, chunkLength: number): MacroCopyInstruction {
    const distanceBitCount: number = Math.max(4, Math.ceil(Math.log2(chunkLength)))

    return {
      distance: (token >> (16 - distanceBitCount)) + 1,
      length: (token & (0xffff >> distanceBitCount)) + 3,
    }
  }

  /**
   * Keeps the lines the VBA editor shows: neither its hidden attributes, nor the header of an exported class or form.
   * @param {string} code - The code as stored.
   * @returns {string} The code as shown.
   */
  private static toVisibleCode(code: string): string {
    const lines: string[] = code.split(/\r\n|\r|\n/)
    const firstAttributeIndex: number = lines.findIndex((line: string): boolean => HIDDEN_LINE_PATTERN.test(line))
    const codeLines: string[] = /^VERSION\s/i.test(lines[0] ?? '') ? lines.slice(firstAttributeIndex) : lines

    return codeLines.filter((line: string): boolean => !HIDDEN_LINE_PATTERN.test(line)).join('\n')
  }

  /**
   * Creates the decoder of the language the macros were written in.
   * @param {number} codePage - The code page of the project.
   * @returns {TextDecoder} Its decoder, Western European when the browser does not know it.
   */
  private static createDecoder(codePage: number): TextDecoder {
    try {
      return new TextDecoder(`windows-${codePage}`)
    } catch {
      return new TextDecoder(`windows-${DEFAULT_CODE_PAGE}`)
    }
  }

  /**
   * Gives the name of a stream without its folders.
   * @param {CompoundFileStream} stream - The stream.
   * @returns {string} Its name, in lowercase.
   */
  private static getStreamName(stream: CompoundFileStream): string {
    return stream.path.slice(stream.path.lastIndexOf('/') + 1).toLowerCase()
  }
}
