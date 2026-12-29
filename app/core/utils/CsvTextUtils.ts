type CsvDelimiterScore = {
  delimiter: string
  lineCount: number
  regularLineCount: number
  delimiterCountPerLine: number
}

/** Separators tried, in order of preference when two of them fit the file equally well. */
const DELIMITERS: string[] = [';', '\t', '|', ',']
const DELIMITER_SAMPLE_LINE_COUNT: number = 20
const UTF16_LITTLE_ENDIAN_MARK: [number, number] = [0xff, 0xfe]
const UTF16_BIG_ENDIAN_MARK: [number, number] = [0xfe, 0xff]
/** « %PDF- »: such a file can hold no zero byte for a while. */
const PDF_SIGNATURE: number[] = [0x25, 0x50, 0x44, 0x46, 0x2d]
const TEXT_SAMPLE_BYTE_COUNT: number = 1024
/** First line some software writes for Excel, to announce the separator: « sep=; ». */
const SEPARATOR_LINE_REGEX: RegExp = /^"?sep=([^\r\n])"?[^\S\r\n]*(?:\r\n|\n|\r|$)/i
/** A text that starts like a formula, which Excel would run when it opens the file, unless it is a number, a phone number or a lone dash. */
const FORMULA_START_REGEX: RegExp = /^[=+\-@\t\r]/
const SIGNED_NUMBER_REGEX: RegExp = /^[+-][\d\s\u00a0\u202f.,'()%€$£]*$/

/** Reads CSV files exported by Excel, an ERP or Google: encoding, separator, quoted cells. */
export class CsvTextUtils {
  /**
   * Decodes a CSV file: UTF-16 when the file says so, else UTF-8, else Windows-1252 when the bytes are not valid UTF-8.
   * @param {Uint8Array} bytes - The file bytes.
   * @returns {string} The text.
   */
  static decode(bytes: Uint8Array): string {
    if (this.hasByteOrderMark(bytes, UTF16_LITTLE_ENDIAN_MARK)) {
      return new TextDecoder('utf-16le').decode(bytes)
    }
    if (this.hasByteOrderMark(bytes, UTF16_BIG_ENDIAN_MARK)) {
      return new TextDecoder('utf-16be').decode(bytes)
    }
    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    } catch {
      return new TextDecoder('windows-1252').decode(bytes)
    }
  }

  /**
   * Splits a CSV text into rows of cells: comma, semicolon, tab or pipe, quoted cells, doubled quotes, line breaks inside quotes; a quote that never closes is a plain character (« Tube 3/4" »).
   * @param {string} text - The CSV text.
   * @returns {string[][]} The rows, empty lines left out.
   */
  static parse(text: string): string[][] {
    const textWithoutMark: string = text.replace(/^\uFEFF/, '')
    const [separatorLine = '', announcedDelimiter]: string[] = SEPARATOR_LINE_REGEX.exec(textWithoutMark) ?? []
    const content: string = textWithoutMark.slice(separatorLine.length)
    const delimiter: string = announcedDelimiter ?? this.detectDelimiter(content)

    return this.splitRows(content, delimiter, true) ?? this.splitRows(content, delimiter, false) ?? []
  }

  /**
   * Whether a file is made of text: neither a PDF nor a file with zero bytes, which are normal in UTF-16 only.
   * @param {Uint8Array} bytes - The file bytes.
   * @returns {boolean} True for a text.
   */
  static isPlainText(bytes: Uint8Array): boolean {
    const isPdf: boolean = PDF_SIGNATURE.every((byte: number, index: number): boolean => bytes[index] === byte)
    const isUtf16: boolean =
      this.hasByteOrderMark(bytes, UTF16_LITTLE_ENDIAN_MARK) || this.hasByteOrderMark(bytes, UTF16_BIG_ENDIAN_MARK)

    return !isPdf && (isUtf16 || !bytes.subarray(0, TEXT_SAMPLE_BYTE_COUNT).includes(0))
  }

  /**
   * Writes rows as a CSV text Excel opens with a double click: byte order mark for the accents, cells quoted when they must be, no text run as a formula.
   * @param {string[][]} rows - The rows, header first.
   * @param {string} delimiter - A semicolon for a French or Spanish Excel, a comma for an English one.
   * @returns {string} The CSV text.
   */
  static stringify(rows: string[][], delimiter: string): string {
    const toCell: (text: string) => string = (text: string): string => {
      const isFormulaLike: boolean = FORMULA_START_REGEX.test(text) && !SIGNED_NUMBER_REGEX.test(text)
      const safeText: string = isFormulaLike ? `'${text}` : text

      return safeText.includes(delimiter) || /["\r\n]/.test(safeText) ? `"${safeText.replace(/"/g, '""')}"` : safeText
    }

    return `\uFEFF${rows.map((cells: string[]): string => cells.map(toCell).join(delimiter)).join('\r\n')}`
  }

  /**
   * Whether the bytes start with a byte order mark.
   * @param {Uint8Array} bytes - The file bytes.
   * @param {[number, number]} mark - The two bytes of the mark.
   * @returns {boolean} True when they do.
   */
  private static hasByteOrderMark(bytes: Uint8Array, mark: [number, number]): boolean {
    return bytes[0] === mark[0] && bytes[1] === mark[1]
  }

  /**
   * Splits the text on a separator, a quote opening a quoted cell only at the start of the cell.
   * @param {string} content - The text, without its byte order mark.
   * @param {string} delimiter - The separator.
   * @param {boolean} areQuotesRead - False to keep the quotes as plain characters.
   * @returns {string[][] | null} The rows that hold something, or null when a quoted cell never closes.
   */
  private static splitRows(content: string, delimiter: string, areQuotesRead: boolean): string[][] | null {
    const rows: string[][] = []
    let row: string[] = []
    let cell: string = ''
    let isQuoted: boolean = false

    for (let index: number = 0; index < content.length; index++) {
      const character: string = content.charAt(index)

      if (isQuoted) {
        if (character === '"' && content.charAt(index + 1) === '"') {
          cell += '"'
          index++
        } else if (character === '"') {
          isQuoted = false
        } else {
          cell += character
        }
      } else if (areQuotesRead && character === '"' && cell === '') {
        isQuoted = true
      } else if (character === delimiter) {
        row.push(cell)
        cell = ''
      } else if (character === '\n' || character === '\r') {
        if (character === '\r' && content.charAt(index + 1) === '\n') {
          index++
        }
        row.push(cell)
        rows.push(row)
        row = []
        cell = ''
      } else {
        cell += character
      }
    }
    if (isQuoted) {
      return null
    }
    row.push(cell)
    rows.push(row)
    return rows.filter((cells: string[]): boolean => cells.some((value: string): boolean => value.trim() !== ''))
  }

  /**
   * Picks the separator found on the most lines, then the most regular one, quoted parts left aside: a French file has a decimal comma on many lines, but a semicolon on all of them.
   * @param {string} content - The text.
   * @returns {string} The separator, a comma when the text has a single column.
   */
  private static detectDelimiter(content: string): string {
    const sampleLines: string[] = content
      .split(/\r\n|\n|\r/, DELIMITER_SAMPLE_LINE_COUNT)
      .map((line: string): string => line.replace(/"[^"]*"/g, ''))
      .filter((line: string): boolean => line.trim() !== '')
    const scores: CsvDelimiterScore[] = DELIMITERS.map(
      (delimiter: string): CsvDelimiterScore => this.scoreDelimiter(delimiter, sampleLines),
    )
    const best: CsvDelimiterScore | undefined = scores
      .filter((score: CsvDelimiterScore): boolean => score.delimiterCountPerLine > 0)
      .sort(
        (first: CsvDelimiterScore, second: CsvDelimiterScore): number =>
          second.lineCount - first.lineCount ||
          second.regularLineCount - first.regularLineCount ||
          second.delimiterCountPerLine - first.delimiterCountPerLine,
      )[0]
    return best?.delimiter ?? ','
  }

  /**
   * Counts how regularly a separator cuts the lines of the sample.
   * @param {string} delimiter - The separator.
   * @param {string[]} sampleLines - The first lines, without their quoted parts.
   * @returns {CsvDelimiterScore} How many lines hold it, its most frequent count per line, and how many lines have that count.
   */
  private static scoreDelimiter(delimiter: string, sampleLines: string[]): CsvDelimiterScore {
    const lineCountByDelimiterCount: Map<number, number> = new Map()

    for (const line of sampleLines) {
      const delimiterCount: number = line.split(delimiter).length - 1

      if (delimiterCount > 0) {
        lineCountByDelimiterCount.set(delimiterCount, (lineCountByDelimiterCount.get(delimiterCount) ?? 0) + 1)
      }
    }
    const [delimiterCountPerLine, regularLineCount]: [number, number] = [...lineCountByDelimiterCount.entries()].sort(
      (first: [number, number], second: [number, number]): number => second[1] - first[1] || second[0] - first[0],
    )[0] ?? [0, 0]
    return {
      delimiter,
      lineCount: sampleLines.filter((line: string): boolean => line.includes(delimiter)).length,
      regularLineCount,
      delimiterCountPerLine,
    }
  }
}
