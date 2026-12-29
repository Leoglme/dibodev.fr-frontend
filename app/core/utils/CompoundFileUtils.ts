export type CompoundFileStream = {
  path: string
  data: Uint8Array
}

type CompoundFileEntry = {
  name: string
  kind: number
  leftId: number
  rightId: number
  childId: number
  startSector: number
  size: number
}

type CompoundFileLocatedEntry = CompoundFileEntry & { path: string }

/** Stream that holds a newer Office file locked with a password. */
const ENCRYPTED_PACKAGE_STREAM_NAME: string = 'EncryptedPackage'
const COMPOUND_FILE_SIGNATURE: number[] = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]
const HEADER_TABLE_LIST_OFFSET: number = 76
const HEADER_TABLE_LIST_LENGTH: number = 109
/** The only sizes of sectors Office writes: any other one means a damaged file. */
const SECTOR_SIZES: number[] = [512, 4096]
const MINI_SECTOR_SIZE: number = 64
const BYTES_PER_SECTOR_NUMBER: number = 4
const DIRECTORY_ENTRY_SIZE: number = 128
/** Values from this one on are markers (end of a chain, free sector), not sector numbers. */
const FIRST_MARKER: number = 0xfffffffa
const STORAGE_KIND: number = 1
const STREAM_KIND: number = 2

/** Reads the compound files of Office in the browser (.xls, .doc, vbaProject.bin): a small file system kept in one file. */
export class CompoundFileUtils {
  /**
   * Whether the bytes start like a compound file.
   * @param {Uint8Array} bytes - The file bytes.
   * @returns {boolean} True for an older Office file, a macro project, or a newer file locked with a password.
   */
  static isCompoundFile(bytes: Uint8Array): boolean {
    return COMPOUND_FILE_SIGNATURE.every((byte: number, index: number): boolean => bytes[index] === byte)
  }

  /**
   * Whether a compound file is a newer Office file locked with a password.
   * @param {Uint8Array} bytes - The compound file.
   * @returns {boolean} True for a locked file, false for any other one, even damaged.
   */
  static isPasswordProtected(bytes: Uint8Array): boolean {
    try {
      return this.readStreams(bytes, (path: string): boolean => path === ENCRYPTED_PACKAGE_STREAM_NAME).length > 0
    } catch {
      return false
    }
  }

  /**
   * Reads the streams whose path is wanted.
   * @param {Uint8Array} bytes - The compound file.
   * @param {(path: string) => boolean} isWanted - Whether a stream is read, from its path (« VBA/dir »).
   * @returns {CompoundFileStream[]} The streams kept.
   * @throws {Error} When the file is damaged.
   */
  static readStreams(bytes: Uint8Array, isWanted: (path: string) => boolean): CompoundFileStream[] {
    const view: DataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    const sectorSize: number = 1 << view.getUint16(30, true)
    const miniStreamCutoff: number = view.getUint32(56, true)

    if (!SECTOR_SIZES.includes(sectorSize)) {
      throw new Error('Unknown sector size')
    }
    const sectorTable: number[] = this.readSectorTable(bytes, sectorSize)
    const readChain: (startSector: number) => Uint8Array = (startSector: number): Uint8Array =>
      this.joinSectors(bytes, this.followChain(sectorTable, startSector), sectorSize, sectorSize)
    const entries: CompoundFileEntry[] = this.parseDirectory(readChain(view.getUint32(48, true)))
    const [root] = entries

    if (!root) {
      throw new Error('Empty compound file')
    }
    const miniStream: Uint8Array = readChain(root.startSector)
    const miniSectorTable: number[] = this.toUint32List(readChain(view.getUint32(60, true)))

    return this.locateEntries(entries, root.childId)
      .filter((entry: CompoundFileLocatedEntry): boolean => entry.kind === STREAM_KIND && isWanted(entry.path))
      .map((entry: CompoundFileLocatedEntry): CompoundFileStream => {
        const sectors: Uint8Array =
          entry.size < miniStreamCutoff
            ? this.joinSectors(miniStream, this.followChain(miniSectorTable, entry.startSector), MINI_SECTOR_SIZE, 0)
            : readChain(entry.startSector)

        return { path: entry.path, data: sectors.subarray(0, entry.size) }
      })
  }

  /**
   * Reads the table that chains the sectors; a large file lists part of it in a chain of its own. The size of the file tells how long the table can be, whatever a damaged header announces.
   * @param {Uint8Array} bytes - The compound file.
   * @param {number} sectorSize - The size of a sector.
   * @returns {number[]} For each sector, the one that follows it.
   */
  private static readSectorTable(bytes: Uint8Array, sectorSize: number): number[] {
    const view: DataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    const isSector: (sector: number) => boolean = (sector: number): boolean => sector < FIRST_MARKER
    const tableSectorCount: number = Math.ceil(bytes.length / sectorSize / (sectorSize / BYTES_PER_SECTOR_NUMBER))
    const tableSectors: number[] = this.toUint32List(
      bytes.subarray(
        HEADER_TABLE_LIST_OFFSET,
        HEADER_TABLE_LIST_OFFSET + HEADER_TABLE_LIST_LENGTH * BYTES_PER_SECTOR_NUMBER,
      ),
    ).filter(isSector)
    let listSector: number = view.getUint32(68, true)

    for (let listCount: number = 0; listCount < tableSectorCount && isSector(listSector); listCount++) {
      const list: number[] = this.toUint32List(this.joinSectors(bytes, [listSector], sectorSize, sectorSize))

      listSector = list.pop() ?? FIRST_MARKER
      tableSectors.push(...list.filter(isSector))
    }
    return this.toUint32List(this.joinSectors(bytes, tableSectors.slice(0, tableSectorCount), sectorSize, sectorSize))
  }

  /**
   * Follows a chain of sectors; a damaged table that loops stops at its own length.
   * @param {number[]} table - For each sector, the one that follows it.
   * @param {number} startSector - The first sector.
   * @returns {number[]} The sectors, in order.
   */
  private static followChain(table: number[], startSector: number): number[] {
    const sectors: number[] = []

    for (
      let sector: number = startSector;
      sector < FIRST_MARKER && sectors.length < table.length;
      sector = table[sector] ?? FIRST_MARKER
    ) {
      sectors.push(sector)
    }
    return sectors
  }

  /**
   * Copies sectors one after the other.
   * @param {Uint8Array} source - The bytes that hold them.
   * @param {number[]} sectors - The sectors, in order.
   * @param {number} sectorSize - The size of a sector.
   * @param {number} firstSectorOffset - Where the first sector starts: after the header, or at once.
   * @returns {Uint8Array} The joined bytes.
   */
  private static joinSectors(
    source: Uint8Array,
    sectors: number[],
    sectorSize: number,
    firstSectorOffset: number,
  ): Uint8Array {
    const joined: Uint8Array = new Uint8Array(sectors.length * sectorSize)

    sectors.forEach((sector: number, index: number): void => {
      const start: number = firstSectorOffset + sector * sectorSize

      joined.set(source.subarray(start, start + sectorSize), index * sectorSize)
    })
    return joined
  }

  /**
   * Reads the entries of the directory: folders and streams.
   * @param {Uint8Array} directory - The bytes of the directory.
   * @returns {CompoundFileEntry[]} The entries, the root first.
   */
  private static parseDirectory(directory: Uint8Array): CompoundFileEntry[] {
    const view: DataView = new DataView(directory.buffer, directory.byteOffset, directory.byteLength)
    const nameDecoder: TextDecoder = new TextDecoder('utf-16le')
    const entries: CompoundFileEntry[] = []

    for (let offset: number = 0; offset + DIRECTORY_ENTRY_SIZE <= directory.length; offset += DIRECTORY_ENTRY_SIZE) {
      const nameSize: number = Math.max(0, view.getUint16(offset + 64, true) - 2)

      entries.push({
        name: nameDecoder.decode(directory.subarray(offset, offset + nameSize)),
        kind: directory[offset + 66] ?? 0,
        leftId: view.getUint32(offset + 68, true),
        rightId: view.getUint32(offset + 72, true),
        childId: view.getUint32(offset + 76, true),
        startSector: view.getUint32(offset + 116, true),
        size: view.getUint32(offset + 120, true),
      })
    }
    return entries
  }

  /**
   * Walks the folders and gives each entry its path.
   * @param {CompoundFileEntry[]} entries - The entries of the directory.
   * @param {number} firstId - The first entry under the root.
   * @returns {CompoundFileLocatedEntry[]} The entries with their path.
   */
  private static locateEntries(entries: CompoundFileEntry[], firstId: number): CompoundFileLocatedEntry[] {
    const located: CompoundFileLocatedEntry[] = []
    const seenIds: Set<number> = new Set()
    const pending: { id: number; folder: string }[] = [{ id: firstId, folder: '' }]

    while (pending.length > 0) {
      const { id, folder } = pending.pop() ?? { id: FIRST_MARKER, folder: '' }
      const entry: CompoundFileEntry | undefined = entries[id]

      if (!entry || seenIds.has(id)) {
        continue
      }
      seenIds.add(id)
      located.push({ ...entry, path: `${folder}${entry.name}` })
      pending.push({ id: entry.leftId, folder }, { id: entry.rightId, folder })
      if (entry.kind === STORAGE_KIND) {
        pending.push({ id: entry.childId, folder: `${folder}${entry.name}/` })
      }
    }
    return located
  }

  /**
   * Reads bytes as 32-bit numbers.
   * @param {Uint8Array} bytes - The bytes.
   * @returns {number[]} The numbers.
   */
  private static toUint32List(bytes: Uint8Array): number[] {
    const view: DataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)

    return Array.from(
      { length: Math.floor(bytes.length / BYTES_PER_SECTOR_NUMBER) },
      (_: unknown, index: number): number => view.getUint32(index * BYTES_PER_SECTOR_NUMBER, true),
    )
  }
}
