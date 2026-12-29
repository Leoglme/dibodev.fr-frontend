import type { DibodevSpreadsheetColumn } from '~/core/types/DibodevSpreadsheet'

/** Beyond, the decimals are the noise of a division: 33.3333333333. */
const MAXIMUM_SHOWN_DECIMAL_COUNT: number = 6
/** Two-digit years from here on belong to the last century: 15/01/95 is 1995, 15/01/27 is 2027. */
const FIRST_SHORT_YEAR_OF_LAST_CENTURY: number = 50
const MAXIMUM_MONTH: number = 12
const HOURS_PER_HALF_DAY: number = 12
/** « 2027-01-15 », with or without a time, seconds and a time zone. */
const ISO_DATE_REGEX: RegExp =
  /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[ T]+(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?(?:Z|\s?[-+]\d{2}:?\d{2})?)?$/
/** « 15/01/2027 », « 15.01.27 », « 1/15/2027 8:30 AM ». */
const PARTED_DATE_REGEX: RegExp =
  /^(\d{1,2})([/.-])(\d{1,2})\2(\d{4}|\d{2})(?:[ T]+(\d{1,2}):(\d{2})(?::\d{2})?(?:\s?([AP]M))?)?$/i
/** The only form of a date once the table is built. */
const STORED_DATE_REGEX: RegExp = /^(\d{4})-(\d{2})-(\d{2})(?: (\d{2}:\d{2}))?$/
/** An amount, a percentage, a duration (36:00), a quantity with its unit (12 kg). */
const NUMBER_REGEX: RegExp =
  /^[-+(]?\s?(?:[$€£]\s?)?[-+]?\d[\d\s\u00a0\u202f'.,:]*\)?(?:\s?(?:%|€|EUR|\$|USD|£|GBP)|\s[a-z]{1,4}[²³.]?)?-?$/i
const DOT_DECIMAL_NUMBER_REGEX: RegExp = /^(-?\d+\.(\d+))( %)?$/
const ENGLISH_MONTH_NAMES: string[] = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
/** What a workbook stores for a ticked and for an empty checkbox. */
const CHECKBOX_VALUES: string[] = ['TRUE', 'FALSE']
/** The two values of a checkbox, in the words of each language. */
const CHECKBOX_LABELS: Record<string, Record<string, string>> = {
  fr: { TRUE: 'Oui', FALSE: 'Non' },
  en: { TRUE: 'Yes', FALSE: 'No' },
  es: { TRUE: 'Sí', FALSE: 'No' },
}

/** Reads and writes the cells of a table: dates of every order, numbers, checkboxes. */
export class SpreadsheetCellUtils {
  /**
   * Whether a cell holds a number: amount, percentage, duration, quantity with its unit.
   * @param {string} text - The cell.
   * @returns {boolean} True for a number.
   */
  static isNumber(text: string): boolean {
    return NUMBER_REGEX.test(text)
  }

  /**
   * Whether a cell is a ticked or an empty checkbox, which says nothing without the title of its column.
   * @param {string} text - The cell.
   * @returns {boolean} True for a checkbox.
   */
  static isCheckbox(text: string): boolean {
    return CHECKBOX_VALUES.includes(text)
  }

  /**
   * Whether a language writes the month before the day, as American English does.
   * @param {string} languageTag - The language, as the browser gives it (« en-US »).
   * @returns {boolean} True for month first.
   */
  static isMonthWrittenFirst(languageTag: string): boolean {
    return new Intl.DateTimeFormat(languageTag).formatToParts()[0]?.type === 'month'
  }

  /**
   * Looks in dates for a number above 12, which can only be a day.
   * @param {string[]} cells - The cells of the date columns.
   * @returns {boolean | null} True when the month comes first, false when it comes second, null when nothing tells.
   */
  static findDateOrder(cells: string[]): boolean | null {
    let monthFirstCount: number = 0
    let dayFirstCount: number = 0

    for (const cell of cells) {
      const [, first = '0', , second = '0']: string[] = PARTED_DATE_REGEX.exec(cell) ?? []

      dayFirstCount += Number(first) > MAXIMUM_MONTH ? 1 : 0
      monthFirstCount += Number(second) > MAXIMUM_MONTH ? 1 : 0
    }
    return monthFirstCount === dayFirstCount ? null : monthFirstCount > dayFirstCount
  }

  /**
   * Reads a date: 2027-01-15, 15/01/2027, 15.01.27, 1/15/2027 8:30 AM, but not « 1.2.10 », the number of a chapter.
   * @param {string} text - The cell.
   * @param {boolean} isMonthFirst - True for an American file; dates with dots always start with the day.
   * @returns {string | null} « 2027-01-15 » or « 2027-01-15 08:30 », or null when the cell holds no real date.
   */
  static parseDate(text: string, isMonthFirst: boolean): string | null {
    const [, isoYear = '', isoMonth = '', isoDay = '', isoHours = '', isoMinutes = '']: string[] =
      ISO_DATE_REGEX.exec(text) ?? []

    if (isoYear !== '') {
      return this.joinDate(isoYear, isoMonth, isoDay, isoHours, isoMinutes)
    }
    const [, first = '', separator = '', second = '', year = '', hours = '', minutes = '', halfDay = '']: string[] =
      PARTED_DATE_REGEX.exec(text) ?? []
    const isOutlineNumber: boolean = separator === '.' && year.length === 2 && `${first}${second}`.length < 4

    if (year === '' || isOutlineNumber) {
      return null
    }
    const [month, day]: [string, string] = isMonthFirst && separator !== '.' ? [first, second] : [second, first]
    const century: string = Number(year) >= FIRST_SHORT_YEAR_OF_LAST_CENTURY ? '19' : '20'
    const halfDayStartHour: number = halfDay.toUpperCase() === 'PM' ? HOURS_PER_HALF_DAY : 0
    const dayHours: string = halfDay === '' ? hours : String((Number(hours) % HOURS_PER_HALF_DAY) + halfDayStartHour)

    return this.joinDate(year.length === 2 ? `${century}${year}` : year, month, day, dayHours, minutes)
  }

  /**
   * Writes a cell in the language of the page: dates, decimals, checkboxes; codes and texts are left as they are.
   * @param {string} text - The cell.
   * @param {DibodevSpreadsheetColumn} column - Its column.
   * @param {string} locale - The language.
   * @returns {string} The text shown.
   */
  static toShownText(text: string, column: DibodevSpreadsheetColumn, locale: string): string {
    const [, year = '', month = '', day = '', time = '']: string[] = this.matchStoredDate(text, column)

    if (year !== '') {
      const dayText: string =
        locale === 'en' ? `${Number(day)} ${ENGLISH_MONTH_NAMES[Number(month) - 1]} ${year}` : `${day}/${month}/${year}`

      return time === '' ? dayText : `${dayText} ${time}`
    }
    const [, decimalNumber, decimals = '', unit = '']: string[] = this.matchDotDecimal(text, column)

    if (decimalNumber) {
      const decimalCount: number = Math.min(decimals.length, MAXIMUM_SHOWN_DECIMAL_COUNT)

      return `${new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimalCount,
        maximumFractionDigits: decimalCount,
      }).format(Number(decimalNumber))}${unit}`
    }
    return CHECKBOX_LABELS[locale]?.[text] ?? text
  }

  /**
   * Writes a cell for a CSV file: a number and a date Excel reads as such, every decimal kept; in English, an ISO date, the same for a British and an American Excel.
   * @param {string} text - The cell.
   * @param {DibodevSpreadsheetColumn} column - Its column.
   * @param {string} locale - The language of the page, then of the Excel that opens the file.
   * @returns {string} The text of the cell.
   */
  static toExportedText(text: string, column: DibodevSpreadsheetColumn, locale: string): string {
    const isEnglish: boolean = locale === 'en'

    if (this.matchStoredDate(text, column).length > 0) {
      return isEnglish ? text : this.toShownText(text, column, locale)
    }
    if (this.matchDotDecimal(text, column).length > 0) {
      return isEnglish ? text : text.replace('.', ',')
    }
    return CHECKBOX_LABELS[locale]?.[text] ?? text
  }

  /**
   * Joins the parts of a date, and refuses a day that does not exist (31 February).
   * @param {string} year - The four digits of the year.
   * @param {string} month - The month.
   * @param {string} day - The day.
   * @param {string} hours - The hours, empty without a time.
   * @param {string} minutes - The minutes.
   * @returns {string | null} The date, its time left out at midnight, or null.
   */
  private static joinDate(year: string, month: string, day: string, hours: string, minutes: string): string | null {
    const dayText: string = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
    const date: Date = new Date(`${dayText}T00:00:00Z`)

    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== dayText) {
      return null
    }
    const time: string = hours === '' ? '' : `${hours.padStart(2, '0')}:${minutes}`

    return time === '' || time === '00:00' ? dayText : `${dayText} ${time}`
  }

  /**
   * Finds the date of a cell. A workbook says which cells are dates, even among the texts of a mixed column.
   * @param {string} text - The cell.
   * @param {DibodevSpreadsheetColumn} column - Its column.
   * @returns {string[]} The match, with its year, month, day and time, or nothing.
   */
  private static matchStoredDate(text: string, column: DibodevSpreadsheetColumn): string[] {
    return column.kind === 'date' || column.hasDotDecimals ? (STORED_DATE_REGEX.exec(text) ?? []) : []
  }

  /**
   * Finds the decimal number of a cell, for a file whose decimals are written with a dot.
   * @param {string} text - The cell.
   * @param {DibodevSpreadsheetColumn} column - Its column.
   * @returns {string[]} The match, with its number, its decimals and its unit, or nothing.
   */
  private static matchDotDecimal(text: string, column: DibodevSpreadsheetColumn): string[] {
    return column.kind === 'number' && column.hasDotDecimals ? (DOT_DECIMAL_NUMBER_REGEX.exec(text) ?? []) : []
  }
}
