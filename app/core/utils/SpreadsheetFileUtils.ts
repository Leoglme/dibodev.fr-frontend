import type {
  DibodevSpreadsheetElapsedUnit,
  DibodevSpreadsheetMaskPart,
  DibodevSpreadsheetNumberFormat,
  DibodevSpreadsheetOpenResult,
  DibodevSpreadsheetRows,
  DibodevSpreadsheetSheetReference,
  DibodevSpreadsheetWorkbook,
} from '~/core/types/DibodevSpreadsheet'
import type { FileReadResult } from '~/core/utils/FileBytesUtils'
import type { ZipArchiveEntry } from '~/core/utils/ZipArchiveUtils'
import { CompoundFileUtils } from '~/core/utils/CompoundFileUtils'
import { CsvTextUtils } from '~/core/utils/CsvTextUtils'
import { FileBytesUtils } from '~/core/utils/FileBytesUtils'
import { ZipArchiveUtils, ZipUnsupportedError } from '~/core/utils/ZipArchiveUtils'

export const MAXIMUM_SPREADSHEET_FILE_SIZE_BYTES: number = 15 * 1024 * 1024
export const MAXIMUM_SPREADSHEET_ROW_COUNT: number = 5000

const WORKBOOK_PATH: string = 'xl/workbook.xml'
const WORKBOOK_RELATIONS_PATH: string = 'xl/_rels/workbook.xml.rels'
const SHARED_STRINGS_PATH: string = 'xl/sharedstrings.xml'
const STYLES_PATH: string = 'xl/styles.xml'
const XML_ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }
/** Start of a web page or of an XML file: software often names such a file .xls, and Excel opens it. */
const MARKUP_START_REGEX: RegExp = /^\s*<(?:!doctype|html|head|body|meta|style|div|table|\?xml)\b/i
/** Control characters of a text, as a workbook writes them: `_x000D_` is a carriage return. */
const ESCAPED_CHARACTER_REGEX: RegExp = /_x([0-9a-f]{4})_/gi
const MILLISECONDS_PER_DAY: number = 86_400_000
const SECONDS_PER_DAY: number = 86_400
const SECONDS_PER_HOUR: number = 3600
const SECONDS_PER_MINUTE: number = 60
const MINUTES_PER_HOUR: number = 60
/** Digits Excel keeps of a number: beyond, they are the noise of the binary calculation. */
const EXCEL_SIGNIFICANT_DIGIT_COUNT: number = 15
const MAXIMUM_DECIMAL_COUNT: number = 15
/** Day 0 of Excel, which counts 29 February 1900 as a real day; and the days between it and the 1904 calendar of old Mac files. */
const EXCEL_DAY_ZERO: number = Date.UTC(1899, 11, 30)
const DAYS_BETWEEN_1900_AND_1904_CALENDARS: number = 1462
/** The units a duration is counted in, by the letter between brackets of its format: [h]:mm, [mm]:ss. */
const ELAPSED_UNITS: Record<string, DibodevSpreadsheetElapsedUnit> = { h: 'hour', m: 'minute', s: 'second' }
/** The pieces of a format code: quoted text, escaped character, bracket, width of a character, filling character, and any other character. */
const FORMAT_CODE_PIECE_REGEX: RegExp = /"([^"]*)"|\\(.)|\[([^\]]*)\]|(_.)|\*.|([\s\S])/g
/** The characters of a format that stand for a digit. */
const MASK_PART_KINDS: Record<string, DibodevSpreadsheetMaskPart['kind']> = {
  '0': 'zero',
  '#': 'optionalDigit',
  '?': 'optionalDigit',
}
/** Formats whose number is written in full: general, text, scientific, fraction, shown in thousands. */
const FULL_NUMBER_FORMAT_REGEX: RegExp = /general|@|e[-+]|\/[0-9?#]|[0#?],+(?!.*[0#?])/
/** Built-in formats of Excel, by number: 1 to 4 and 37 to 44 amounts, 9 and 10 percentages, 14 to 17 dates, 18 to 21, 45 and 47 times, 22 both, 46 a duration. */
const BUILT_IN_FORMATS: Record<number, DibodevSpreadsheetNumberFormat> = {
  1: { kind: 'fixedDecimals', decimalCount: 0 },
  2: { kind: 'fixedDecimals', decimalCount: 2 },
  3: { kind: 'fixedDecimals', decimalCount: 0 },
  4: { kind: 'fixedDecimals', decimalCount: 2 },
  9: { kind: 'percent', decimalCount: 0 },
  10: { kind: 'percent', decimalCount: 2 },
  14: { kind: 'date' },
  15: { kind: 'date' },
  16: { kind: 'date' },
  17: { kind: 'date' },
  18: { kind: 'time', hasSeconds: false },
  19: { kind: 'time', hasSeconds: true },
  20: { kind: 'time', hasSeconds: false },
  21: { kind: 'time', hasSeconds: true },
  22: { kind: 'dateTime' },
  37: { kind: 'fixedDecimals', decimalCount: 0 },
  38: { kind: 'fixedDecimals', decimalCount: 0 },
  39: { kind: 'fixedDecimals', decimalCount: 2 },
  40: { kind: 'fixedDecimals', decimalCount: 2 },
  41: { kind: 'fixedDecimals', decimalCount: 0 },
  42: { kind: 'fixedDecimals', decimalCount: 0 },
  43: { kind: 'fixedDecimals', decimalCount: 2 },
  44: { kind: 'fixedDecimals', decimalCount: 2 },
  45: { kind: 'time', hasSeconds: true },
  46: { kind: 'elapsedTime', largestUnit: 'hour', hasSeconds: true },
  47: { kind: 'time', hasSeconds: true },
}

/** Opens Excel (.xlsx, .xlsm) and CSV files entirely in the browser: nothing leaves the visitor's computer. */
export class SpreadsheetFileUtils {
  /**
   * Opens a file and lists its visible sheets.
   * @param {Blob} file - The file dropped or chosen.
   * @returns {Promise<DibodevSpreadsheetOpenResult>} The workbook, or why it cannot be read.
   */
  static async open(file: Blob): Promise<DibodevSpreadsheetOpenResult> {
    const readResult: FileReadResult = await FileBytesUtils.read(file, MAXIMUM_SPREADSHEET_FILE_SIZE_BYTES)

    if (!readResult.isRead) {
      return { isOpened: false, errorKind: readResult.errorKind }
    }
    const { bytes } = readResult

    if (CompoundFileUtils.isCompoundFile(bytes)) {
      return {
        isOpened: false,
        errorKind: CompoundFileUtils.isPasswordProtected(bytes) ? 'passwordProtected' : 'legacyExcel',
      }
    }
    if (ZipArchiveUtils.isZip(bytes)) {
      return this.openWorkbook(bytes)
    }
    if (!CsvTextUtils.isPlainText(bytes)) {
      return { isOpened: false, errorKind: 'unsupportedFile' }
    }
    if (MARKUP_START_REGEX.test(CsvTextUtils.decode(bytes.subarray(0, 1024)))) {
      return { isOpened: false, errorKind: 'legacyExcel' }
    }
    return {
      isOpened: true,
      workbook: {
        fileKind: 'csv',
        bytes,
        sheets: [{ name: '', path: '' }],
        sharedStrings: [],
        numberFormats: [],
        isDate1904: false,
      },
    }
  }

  /**
   * Reads the rows of a sheet, or of the CSV file.
   * @param {DibodevSpreadsheetWorkbook} workbook - The workbook opened.
   * @param {DibodevSpreadsheetSheetReference} sheet - The sheet to read.
   * @returns {Promise<DibodevSpreadsheetRows>} Its rows as text, cut at the maximum.
   */
  static async readRows(
    workbook: DibodevSpreadsheetWorkbook,
    sheet: DibodevSpreadsheetSheetReference,
  ): Promise<DibodevSpreadsheetRows> {
    if (workbook.fileKind === 'csv') {
      const rows: string[][] = CsvTextUtils.parse(CsvTextUtils.decode(workbook.bytes))

      return {
        rows: rows.slice(0, MAXIMUM_SPREADSHEET_ROW_COUNT),
        isTruncated: rows.length > MAXIMUM_SPREADSHEET_ROW_COUNT,
      }
    }
    return this.parseSheet(await this.readXml(workbook.bytes, sheet.path), workbook)
  }

  /**
   * Opens an .xlsx or .xlsm archive.
   * @param {Uint8Array} bytes - The archive.
   * @returns {Promise<DibodevSpreadsheetOpenResult>} The workbook, or why it cannot be read.
   */
  private static async openWorkbook(bytes: Uint8Array): Promise<DibodevSpreadsheetOpenResult> {
    try {
      const workbookXml: string = await this.readXml(bytes, WORKBOOK_PATH)
      const sheets: DibodevSpreadsheetSheetReference[] = this.parseVisibleSheets(
        workbookXml,
        await this.readXml(bytes, WORKBOOK_RELATIONS_PATH),
      )

      if (sheets.length === 0) {
        return { isOpened: false, errorKind: 'unsupportedFile' }
      }
      return {
        isOpened: true,
        workbook: {
          fileKind: 'excel',
          bytes,
          sheets,
          sharedStrings: this.parseSharedStrings(await this.readXml(bytes, SHARED_STRINGS_PATH)),
          numberFormats: this.parseNumberFormats(await this.readXml(bytes, STYLES_PATH)),
          isDate1904: /<(?:\w+:)?workbookPr\b[^>]*\bdate1904="(?:1|true)"/.test(workbookXml),
        },
      }
    } catch (error: unknown) {
      return { isOpened: false, errorKind: error instanceof ZipUnsupportedError ? 'browserTooOld' : 'unsupportedFile' }
    }
  }

  /**
   * Reads one XML file of the archive.
   * @param {Uint8Array} bytes - The archive.
   * @param {string} path - The path of the file, in lowercase.
   * @returns {Promise<string>} Its text, empty when the archive does not hold it.
   */
  private static async readXml(bytes: Uint8Array, path: string): Promise<string> {
    const [file]: ZipArchiveEntry[] = await ZipArchiveUtils.readFiles(bytes, path)

    return file ? new TextDecoder('utf-8').decode(file.data) : ''
  }

  /**
   * Lists the visible sheets of the workbook with the path of their file.
   * @param {string} workbookXml - `xl/workbook.xml`.
   * @param {string} relationsXml - `xl/_rels/workbook.xml.rels`.
   * @returns {DibodevSpreadsheetSheetReference[]} The sheets, in the order of the tabs.
   */
  private static parseVisibleSheets(workbookXml: string, relationsXml: string): DibodevSpreadsheetSheetReference[] {
    const pathByRelationId: Map<string, string> = new Map(
      [...relationsXml.matchAll(/<(?:\w+:)?Relationship\b([^>]*)>/g)].map(
        (match: RegExpExecArray): [string, string] => {
          const target: string = this.readAttribute(match[1] ?? '', 'Target')

          return [
            this.readAttribute(match[1] ?? '', 'Id'),
            (target.startsWith('/') ? target.slice(1) : `xl/${target}`).toLowerCase(),
          ]
        },
      ),
    )
    return [...workbookXml.matchAll(/<(?:\w+:)?sheet\b([^>]*)>/g)].flatMap(
      (match: RegExpExecArray): DibodevSpreadsheetSheetReference[] => {
        const attributes: string = match[1] ?? ''
        const path: string | undefined = pathByRelationId.get(this.readAttribute(attributes, '(?:\\w+:)?id'))
        const isHidden: boolean = this.readAttribute(attributes, 'state').toLowerCase().includes('hidden')

        return path?.includes('worksheets/') && !isHidden
          ? [{ name: this.readAttribute(attributes, 'name'), path }]
          : []
      },
    )
  }

  /**
   * Reads the texts shared by the cells of the workbook.
   * @param {string} xml - `xl/sharedStrings.xml`.
   * @returns {string[]} The texts, by index.
   */
  private static parseSharedStrings(xml: string): string[] {
    return [...xml.matchAll(/<(?:\w+:)?si\b[^>]*?(?:\/>|>([\s\S]*?)<\/(?:\w+:)?si>)/g)].map(
      (match: RegExpExecArray): string => this.joinTexts(match[1] ?? ''),
    )
  }

  /**
   * Reads how each cell format of the workbook writes its number.
   * @param {string} xml - `xl/styles.xml`.
   * @returns {DibodevSpreadsheetNumberFormat[]} The formats, by the index the cells refer to.
   */
  private static parseNumberFormats(xml: string): DibodevSpreadsheetNumberFormat[] {
    const customFormats: Map<number, DibodevSpreadsheetNumberFormat> = new Map(
      [...this.readElement(xml, 'numFmts').matchAll(/<(?:\w+:)?numFmt\b([^>]*)>/g)].map(
        (match: RegExpExecArray): [number, DibodevSpreadsheetNumberFormat] => [
          Number(this.readAttribute(match[1] ?? '', 'numFmtId')),
          this.classifyFormatCode(this.readAttribute(match[1] ?? '', 'formatCode')),
        ],
      ),
    )

    return [...this.readElement(xml, 'cellXfs').matchAll(/<(?:\w+:)?xf\b([^>]*)>/g)].map(
      (match: RegExpExecArray): DibodevSpreadsheetNumberFormat => {
        const formatId: number = Number(this.readAttribute(match[1] ?? '', 'numFmtId'))

        return customFormats.get(formatId) ?? BUILT_IN_FORMATS[formatId] ?? { kind: 'general' }
      },
    )
  }

  /**
   * Tells what a custom format writes, from its code (« dd/mm/yyyy », « 0.0% », « [h]:mm », « "FAC-"0000 »).
   * @param {string} formatCode - The code, always in English in the file; only its first section, for positive numbers, is read.
   * @returns {DibodevSpreadsheetNumberFormat} The format.
   */
  private static classifyFormatCode(formatCode: string): DibodevSpreadsheetNumberFormat {
    const parts: DibodevSpreadsheetMaskPart[] = []
    let code: string = ''
    let elapsedUnit: DibodevSpreadsheetElapsedUnit | undefined

    for (const [, quotedText, escapedCharacter, bracket, spacer, character = ''] of formatCode.matchAll(
      FORMAT_CODE_PIECE_REGEX,
    )) {
      const literal: string | undefined = quotedText ?? escapedCharacter ?? (spacer ? ' ' : undefined)

      if (character === ';') {
        break
      }
      if (literal !== undefined) {
        parts.push({ kind: 'literal', text: literal })
      } else if (bracket !== undefined) {
        elapsedUnit ??= /^(?:h+|m+|s+)$/i.test(bracket) ? ELAPSED_UNITS[bracket.charAt(0).toLowerCase()] : undefined
      } else if (character !== '') {
        code += character.toLowerCase()
        parts.push({ kind: MASK_PART_KINDS[character] ?? 'literal', text: character })
      }
    }
    code = code.replace(/am\/pm|a\/p/, '')
    const decimalCount: number = Math.min(/\.([0#?]+)/.exec(code)?.[1]?.length ?? 0, MAXIMUM_DECIMAL_COUNT)
    const hasSeconds: boolean = code.includes('s')

    if (elapsedUnit) {
      return { kind: 'elapsedTime', largestUnit: elapsedUnit, hasSeconds }
    }
    if (FULL_NUMBER_FORMAT_REGEX.test(code)) {
      return { kind: 'general' }
    }
    if (code.includes('%')) {
      return { kind: 'percent', decimalCount }
    }
    if (/[hs]/.test(code)) {
      return /[yd]/.test(code) ? { kind: 'dateTime' } : { kind: 'time', hasSeconds }
    }
    if (/[ymd]/.test(code)) {
      return { kind: 'date' }
    }
    if (!/[0#?]/.test(code)) {
      return { kind: 'general' }
    }
    return this.isDigitMask(code, parts) ? { kind: 'digitMask', parts } : { kind: 'fixedDecimals', decimalCount }
  }

  /**
   * Whether a format writes a code more than an amount: zeros kept in front, or texts among the digits.
   * @param {string} code - The code, without its texts.
   * @param {DibodevSpreadsheetMaskPart[]} parts - Its pieces.
   * @returns {boolean} True for « 00000 », « 00 00 00 00 00 » or « "FAC-"0000 », false for « #,##0.00 ».
   */
  private static isDigitMask(code: string, parts: DibodevSpreadsheetMaskPart[]): boolean {
    const zeroCount: number = parts.filter((part: DibodevSpreadsheetMaskPart): boolean => part.kind === 'zero').length
    const hasText: boolean = parts.some(
      (part: DibodevSpreadsheetMaskPart): boolean => part.kind === 'literal' && part.text.trim() !== '',
    )
    const hasSpacedDigits: boolean = /[0#?] +[0#?]/.test(
      parts.map((part: DibodevSpreadsheetMaskPart): string => part.text).join(''),
    )

    return !/[.,]/.test(code) && (zeroCount > 1 || hasText || hasSpacedDigits)
  }

  /**
   * Reads the rows of a sheet, empty rows left out, and stops at the maximum.
   * @param {string} xml - The XML of the sheet.
   * @param {DibodevSpreadsheetWorkbook} workbook - The workbook, for its shared texts and its formats.
   * @returns {DibodevSpreadsheetRows} The rows.
   */
  private static parseSheet(xml: string, workbook: DibodevSpreadsheetWorkbook): DibodevSpreadsheetRows {
    const rows: string[][] = []
    const rowNumbers: number[] = []
    let rowNumber: number = 0
    let isTruncated: boolean = false

    for (const [, attributes = '', rowXml = ''] of xml.matchAll(
      /<(?:\w+:)?row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?row>)/g,
    )) {
      const cells: string[] = this.parseRow(rowXml, workbook)

      rowNumber = Number(this.readAttribute(attributes, 'r')) || rowNumber + 1
      if (!cells.some((cell: string): boolean => cell.trim() !== '')) {
        continue
      }
      if (rows.length === MAXIMUM_SPREADSHEET_ROW_COUNT) {
        isTruncated = true
        break
      }
      rows.push(cells)
      rowNumbers.push(rowNumber)
    }
    this.repeatMergedCells(rows, rowNumbers, xml.slice(xml.lastIndexOf('sheetData>')))
    return { rows, isTruncated }
  }

  /**
   * Repeats the value of a cell merged over several rows on each of these rows: a technician written once for three jobs.
   * @param {string[][]} rows - The rows, changed in place.
   * @param {number[]} rowNumbers - The number of each row in the sheet.
   * @param {string} xml - The end of the sheet, which lists its merged cells.
   * @returns {void}
   */
  private static repeatMergedCells(rows: string[][], rowNumbers: number[], xml: string): void {
    const indexByRowNumber: Map<number, number> = new Map(
      rowNumbers.map((rowNumber: number, index: number): [number, number] => [rowNumber, index]),
    )

    for (const [, attributes = ''] of xml.matchAll(/<(?:\w+:)?mergeCell\b([^>]*)>/g)) {
      const [, letters = '', firstRowNumber = '', lastRowNumber = '']: string[] =
        /^([A-Z]+)(\d+):[A-Z]+(\d+)$/.exec(this.readAttribute(attributes, 'ref')) ?? []
      const firstIndex: number | undefined = indexByRowNumber.get(Number(firstRowNumber))
      const columnIndex: number = this.toColumnIndex(letters)
      const value: string = firstIndex === undefined ? '' : (rows[firstIndex]?.[columnIndex] ?? '')

      if (firstIndex === undefined || value === '') {
        continue
      }
      for (let index: number = firstIndex + 1; (rowNumbers[index] ?? Infinity) <= Number(lastRowNumber); index++) {
        const row: string[] = rows[index] ?? []

        while (row.length < columnIndex) {
          row.push('')
        }
        row[columnIndex] ||= value
      }
    }
  }

  /**
   * Reads the cells of a row, each at the position its reference gives.
   * @param {string} xml - The inside of the row.
   * @param {DibodevSpreadsheetWorkbook} workbook - The workbook.
   * @returns {string[]} The cells, the missing ones as empty texts.
   */
  private static parseRow(xml: string, workbook: DibodevSpreadsheetWorkbook): string[] {
    const cells: string[] = []

    for (const cellMatch of xml.matchAll(/<(?:\w+:)?c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?c>)/g)) {
      const attributes: string = cellMatch[1] ?? ''
      const columnLetters: string = /^[A-Z]+/.exec(this.readAttribute(attributes, 'r'))?.[0] ?? ''
      const columnIndex: number = columnLetters === '' ? cells.length : this.toColumnIndex(columnLetters)

      while (cells.length < columnIndex) {
        cells.push('')
      }
      cells[columnIndex] = this.readCell(attributes, cellMatch[2] ?? '', workbook)
    }
    return cells
  }

  /**
   * Turns a cell into text: shared or inline text, true or false, number written as its format says.
   * @param {string} attributes - The attributes of the cell.
   * @param {string} xml - The inside of the cell.
   * @param {DibodevSpreadsheetWorkbook} workbook - The workbook.
   * @returns {string} The text of the cell, empty for an error such as #N/A.
   */
  private static readCell(attributes: string, xml: string, workbook: DibodevSpreadsheetWorkbook): string {
    const type: string = this.readAttribute(attributes, 't')

    if (type === 'inlineStr') {
      return this.joinTexts(xml)
    }
    const value: string = this.decodeEntities(/<(?:\w+:)?v\b[^>]*>([\s\S]*?)<\/(?:\w+:)?v>/.exec(xml)?.[1] ?? '')

    switch (type) {
      case 's':
        return workbook.sharedStrings[Number(value)] ?? ''
      case 'b':
        return value === '1' ? 'TRUE' : 'FALSE'
      case 'e':
        return ''
      case 'str':
        return value
      case 'd':
        return value.replace(/T00:00:00(?:\.0+)?Z?$/, '').replace('T', ' ')
      default:
        return this.formatNumber(
          value,
          workbook.numberFormats[Number(this.readAttribute(attributes, 's'))],
          workbook.isDate1904,
        )
    }
  }

  /**
   * Writes a number the way its cell shows it, dates in ISO format.
   * @param {string} value - The number, as stored.
   * @param {DibodevSpreadsheetNumberFormat | undefined} format - The format of the cell.
   * @param {boolean} isDate1904 - Whether the workbook counts its days from 1904.
   * @returns {string} The text.
   */
  private static formatNumber(
    value: string,
    format: DibodevSpreadsheetNumberFormat | undefined,
    isDate1904: boolean,
  ): string {
    const number: number = Number(value)

    if (value === '' || !Number.isFinite(number)) {
      return value
    }
    switch (format?.kind) {
      case 'date':
      case 'dateTime':
        return this.formatSerialDate(number, format.kind, isDate1904)
      case 'time':
        return this.formatDuration(number - Math.floor(number), 'hour', format.hasSeconds)
      case 'elapsedTime':
        return this.formatDuration(number, format.largestUnit, format.hasSeconds)
      case 'percent':
        return `${this.roundHalfUp(number * 100, format.decimalCount)} %`
      case 'fixedDecimals':
        return this.roundHalfUp(number, format.decimalCount)
      case 'digitMask':
        return this.applyDigitMask(number, format.parts)
      default:
        return String(this.roundNumber(number))
    }
  }

  /**
   * Writes an Excel day number as a date, or a date with its time.
   * @param {number} serial - Days since the day zero of the workbook, the time as a fraction.
   * @param {'date' | 'dateTime'} kind - What the cell shows.
   * @param {boolean} isDate1904 - Whether the workbook counts its days from 1904.
   * @returns {string} « 2027-01-15 » or « 2027-01-15 08:30 »; empty for zero, which a formula leaves when it has no date to give.
   */
  private static formatSerialDate(serial: number, kind: 'date' | 'dateTime', isDate1904: boolean): string {
    if (serial < 1) {
      return ''
    }
    const days: number = Math.floor(serial) + (isDate1904 ? DAYS_BETWEEN_1900_AND_1904_CALENDARS : 0)
    const seconds: number = Math.round((serial - Math.floor(serial)) * SECONDS_PER_DAY)
    const date: Date = new Date(EXCEL_DAY_ZERO + days * MILLISECONDS_PER_DAY + seconds * 1000)

    if (Number.isNaN(date.getTime())) {
      return String(serial)
    }
    const isoText: string = date.toISOString()
    const day: string = isoText.slice(0, 10)
    const time: string = isoText.slice(11, 16)

    return kind === 'date' || time === '00:00' ? day : `${day} ${time}`
  }

  /**
   * Writes a time of the day or a duration, which can go beyond 24 hours.
   * @param {number} dayCount - The time, in days.
   * @param {DibodevSpreadsheetElapsedUnit} largestUnit - The unit that holds the whole duration.
   * @param {boolean} hasSeconds - Whether the seconds are shown.
   * @returns {string} « 08:30 », « 36:00 », « 90:15 » or « 5400 ».
   */
  private static formatDuration(
    dayCount: number,
    largestUnit: DibodevSpreadsheetElapsedUnit,
    hasSeconds: boolean,
  ): string {
    const totalSeconds: number = Math.round(Math.abs(dayCount) * SECONDS_PER_DAY)
    const totalMinutes: number = Math.floor(totalSeconds / SECONDS_PER_MINUTE)
    const seconds: number = totalSeconds % SECONDS_PER_MINUTE
    const partsByUnit: Record<DibodevSpreadsheetElapsedUnit, number[]> = {
      hour: [
        Math.floor(totalSeconds / SECONDS_PER_HOUR),
        totalMinutes % MINUTES_PER_HOUR,
        ...(hasSeconds ? [seconds] : []),
      ],
      minute: [totalMinutes, ...(hasSeconds ? [seconds] : [])],
      second: [totalSeconds],
    }
    const text: string = partsByUnit[largestUnit].map((part: number): string => String(part).padStart(2, '0')).join(':')

    return dayCount < 0 && totalSeconds > 0 ? `-${text}` : text
  }

  /**
   * Fills a mask with the digits of a number, from the right, as Excel does: 612345678 in « 00 00 00 00 00 » gives « 06 12 34 56 78 »; the first place takes every digit left.
   * @param {number} number - The number.
   * @param {DibodevSpreadsheetMaskPart[]} parts - The pieces of the mask.
   * @returns {string} The code; the number alone when it is negative or too long for a code.
   */
  private static applyDigitMask(number: number, parts: DibodevSpreadsheetMaskPart[]): string {
    const roundedNumber: number = Number(this.roundHalfUp(number, 0))

    if (roundedNumber < 0 || !Number.isSafeInteger(roundedNumber)) {
      return String(this.roundNumber(number))
    }
    const digits: string[] = [...String(roundedNumber)]
    const firstDigitIndex: number = parts.findIndex(
      (part: DibodevSpreadsheetMaskPart): boolean => part.kind !== 'literal',
    )

    return parts
      .map((part: DibodevSpreadsheetMaskPart, index: number): [DibodevSpreadsheetMaskPart, number] => [part, index])
      .reduceRight((text: string, [part, index]: [DibodevSpreadsheetMaskPart, number]): string => {
        if (part.kind === 'literal') {
          return `${part.text}${text}`
        }
        const digit: string = index === firstDigitIndex ? digits.splice(0).join('') : (digits.pop() ?? '')

        return `${digit || (part.kind === 'zero' ? '0' : '')}${text}`
      }, '')
      .trim()
  }

  /**
   * Rounds a number as Excel shows it: 1.005 gives 1.01, although the computer stores it a little below.
   * @param {number} number - The number.
   * @param {number} decimalCount - The decimals kept.
   * @returns {string} The number with its decimals, never « -0 ».
   */
  private static roundHalfUp(number: number, decimalCount: number): string {
    const [digits = '0', exponent = '0']: string[] = Math.abs(number)
      .toExponential(EXCEL_SIGNIFICANT_DIGIT_COUNT - 1)
      .split('e')
    const shiftedNumber: number = Math.round(Number(`${digits}e${Number(exponent) + decimalCount}`))
    const text: string = (shiftedNumber / 10 ** decimalCount).toFixed(decimalCount)

    return number < 0 && Number(text) !== 0 ? `-${text}` : text
  }

  /**
   * Removes the noise of binary numbers (0.30000000000000004).
   * @param {number} number - The number.
   * @returns {number} The number with 12 significant digits, or as it is when it is longer (barcodes).
   */
  private static roundNumber(number: number): number {
    return Number.isInteger(number) ? number : Number(number.toPrecision(12))
  }

  /**
   * Joins the pieces of a formatted text, the phonetic guides of Japanese left out and its control characters read.
   * @param {string} xml - The XML that holds the pieces.
   * @returns {string} The text.
   */
  private static joinTexts(xml: string): string {
    return [
      ...xml
        .replace(/<(?:\w+:)?rPh\b[\s\S]*?<\/(?:\w+:)?rPh>/g, '')
        .matchAll(/<(?:\w+:)?t\b[^>]*?(?:\/>|>([\s\S]*?)<\/(?:\w+:)?t>)/g),
    ]
      .map((match: RegExpExecArray): string => this.decodeEntities(match[1] ?? ''))
      .join('')
      .replace(ESCAPED_CHARACTER_REGEX, (_: string, code: string): string => String.fromCharCode(parseInt(code, 16)))
      .replaceAll('\r', '')
  }

  /**
   * Reads what an element holds.
   * @param {string} xml - The XML.
   * @param {string} name - The name of the element, without its prefix.
   * @returns {string} Its content, empty when the XML does not hold it.
   */
  private static readElement(xml: string, name: string): string {
    return new RegExp(`<(?:\\w+:)?${name}\\b[^>]*>([\\s\\S]*?)</(?:\\w+:)?${name}>`).exec(xml)?.[1] ?? ''
  }

  /**
   * Reads an attribute of a tag.
   * @param {string} attributes - The attributes of the tag.
   * @param {string} namePattern - The name of the attribute, as a regular expression.
   * @returns {string} Its value, empty when it is missing.
   */
  private static readAttribute(attributes: string, namePattern: string): string {
    return this.decodeEntities(new RegExp(`(?:^|\\s)${namePattern}="([^"]*)"`).exec(attributes)?.[1] ?? '')
  }

  /**
   * Replaces the XML entities of a text (`&amp;`, `&#233;`, `&#xE9;`).
   * @param {string} text - The text.
   * @returns {string} The plain text.
   */
  private static decodeEntities(text: string): string {
    return text.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (entity: string, name: string): string => {
      if (!name.startsWith('#')) {
        return XML_ENTITIES[name.toLowerCase()] ?? entity
      }
      const codePoint: number =
        name.charAt(1).toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1))

      return codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : entity
    })
  }

  /**
   * Turns the letters of a column into its position (A is 0, AB is 27).
   * @param {string} letters - The letters.
   * @returns {number} The position.
   */
  private static toColumnIndex(letters: string): number {
    return [...letters].reduce((total: number, letter: string): number => total * 26 + letter.charCodeAt(0) - 64, 0) - 1
  }
}
