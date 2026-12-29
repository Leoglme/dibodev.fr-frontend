import type {
  DibodevSpreadsheetColumn,
  DibodevSpreadsheetTable,
  DibodevSpreadsheetTableRow,
} from '~/core/types/DibodevSpreadsheet'
import type {
  DibodevSpreadsheetAppFilters,
  DibodevSpreadsheetAppWording,
  DibodevSpreadsheetFollowUp,
  DibodevSpreadsheetFollowUps,
  DibodevSpreadsheetListKey,
} from '~/core/types/DibodevSpreadsheetApp'
import { CalendarDateUtils } from '~/core/utils/CalendarDateUtils'
import { SpreadsheetCellUtils } from '~/core/utils/SpreadsheetCellUtils'
import { SpreadsheetTableUtils } from '~/core/utils/SpreadsheetTableUtils'

/** Order of the lists above the rows. */
export const SPREADSHEET_LIST_KEYS: DibodevSpreadsheetListKey[] = ['all', 'late', 'todo', 'inProgress', 'done']

/** Rules of the web tool built from a spreadsheet: whose rows, which are late, which match, and what goes back to Excel. */
export class SpreadsheetAppUtils {
  /**
   * Gives the follow-up of a row, empty and with the status of the file when nobody has touched it.
   * @param {DibodevSpreadsheetTableRow} row - The row.
   * @param {DibodevSpreadsheetFollowUps} followUps - The follow-ups, by row key.
   * @returns {DibodevSpreadsheetFollowUp} Its follow-up.
   */
  static getFollowUp(
    row: DibodevSpreadsheetTableRow,
    followUps: DibodevSpreadsheetFollowUps,
  ): DibodevSpreadsheetFollowUp {
    return followUps[row.key] ?? { status: row.statusInFile, comment: '', history: [] }
  }

  /**
   * Counts the days since the deadline of a row that is not done.
   * @param {DibodevSpreadsheetTable} table - The table.
   * @param {DibodevSpreadsheetTableRow} row - The row.
   * @param {DibodevSpreadsheetFollowUps} followUps - The follow-ups.
   * @param {string} today - The day, as YYYY-MM-DD.
   * @returns {number} The days late, 0 when the row is on time, done, or without a deadline.
   */
  static countDaysLate(
    table: DibodevSpreadsheetTable,
    row: DibodevSpreadsheetTableRow,
    followUps: DibodevSpreadsheetFollowUps,
    today: string,
  ): number {
    const dueDate: string = table.roles.date === null ? '' : (row.cells[table.roles.date] ?? '').slice(0, 10)
    const daysLate: number = CalendarDateUtils.countDays(dueDate, today) - 1
    const isWaiting: boolean = table.isDateDeadline && this.getFollowUp(row, followUps).status !== 'done'

    return isWaiting && daysLate > 0 ? daysLate : 0
  }

  /**
   * Keeps the rows of a person, of a category and of a search, the oldest deadline first.
   * @param {DibodevSpreadsheetTable} table - The table.
   * @param {DibodevSpreadsheetAppFilters} filters - The filters; the list is applied apart, once the rows are counted.
   * @param {string} locale - The language, for a search on a date or an amount as shown.
   * @returns {DibodevSpreadsheetTableRow[]} The rows.
   */
  static filterRows(
    table: DibodevSpreadsheetTable,
    filters: DibodevSpreadsheetAppFilters,
    locale: string,
  ): DibodevSpreadsheetTableRow[] {
    const { person, category, date } = table.roles
    const searchWords: string[] = SpreadsheetTableUtils.toPlainText(filters.searchText)
      .split(/\s+/)
      .filter((word: string): boolean => word !== '')
    const rows: DibodevSpreadsheetTableRow[] = table.rows.filter((row: DibodevSpreadsheetTableRow): boolean => {
      const isOfPerson: boolean =
        filters.personName === '' || (person !== null && row.cells[person] === filters.personName)
      const isOfCategory: boolean =
        filters.categoryName === '' || (category !== null && row.cells[category] === filters.categoryName)

      if (!isOfPerson || !isOfCategory) {
        return false
      }
      const rowText: string = searchWords.length > 0 ? this.buildSearchText(table, row, locale) : ''

      return searchWords.every((word: string): boolean => rowText.includes(word))
    })

    if (!table.isDateDeadline || date === null) {
      return rows
    }
    return rows.sort((first: DibodevSpreadsheetTableRow, second: DibodevSpreadsheetTableRow): number =>
      (first.cells[date] || '9999').localeCompare(second.cells[date] || '9999'),
    )
  }

  /**
   * Joins the cells of a row, as the file writes them and as the tool shows them (« 20/12/2026 »), the spaces inside the numbers left out.
   * @param {DibodevSpreadsheetTable} table - The table.
   * @param {DibodevSpreadsheetTableRow} row - The row.
   * @param {string} locale - The language.
   * @returns {string} The text to search, without accents.
   */
  private static buildSearchText(
    table: DibodevSpreadsheetTable,
    row: DibodevSpreadsheetTableRow,
    locale: string,
  ): string {
    const shownCells: string[] = table.columns.map((column: DibodevSpreadsheetColumn, index: number): string =>
      SpreadsheetCellUtils.toShownText(row.cells[index] ?? '', column, locale),
    )

    return SpreadsheetTableUtils.toPlainText([...row.cells, ...shownCells].join(' ')).replace(/[\u00a0\u202f]/g, '')
  }

  /**
   * Whether a row belongs to one of the lists above the rows.
   * @param {DibodevSpreadsheetListKey} listKey - The list.
   * @param {DibodevSpreadsheetTable} table - The table.
   * @param {DibodevSpreadsheetTableRow} row - The row.
   * @param {DibodevSpreadsheetFollowUps} followUps - The follow-ups.
   * @param {string} today - The day, as YYYY-MM-DD.
   * @returns {boolean} True when it does.
   */
  static isInList(
    listKey: DibodevSpreadsheetListKey,
    table: DibodevSpreadsheetTable,
    row: DibodevSpreadsheetTableRow,
    followUps: DibodevSpreadsheetFollowUps,
    today: string,
  ): boolean {
    if (listKey === 'all') {
      return true
    }
    return listKey === 'late'
      ? this.countDaysLate(table, row, followUps, today) > 0
      : this.getFollowUp(row, followUps).status === listKey
  }

  /**
   * Writes the table with its two follow-up columns, for a CSV file Excel opens.
   * @param {DibodevSpreadsheetTable} table - The table.
   * @param {DibodevSpreadsheetFollowUps} followUps - The follow-ups.
   * @param {DibodevSpreadsheetAppWording} wording - The texts of the tool.
   * @param {string} locale - The language, for the dates and the decimals.
   * @returns {string[][]} The rows, header first.
   */
  static buildExportRows(
    table: DibodevSpreadsheetTable,
    followUps: DibodevSpreadsheetFollowUps,
    wording: DibodevSpreadsheetAppWording,
    locale: string,
  ): string[][] {
    return [
      [
        ...table.columns.map((column: DibodevSpreadsheetColumn): string => column.label),
        wording.exportStatusHeader,
        wording.exportCommentHeader,
      ],
      ...table.rows.map((row: DibodevSpreadsheetTableRow): string[] => {
        const followUp: DibodevSpreadsheetFollowUp = this.getFollowUp(row, followUps)

        return [
          ...table.columns.map((column: DibodevSpreadsheetColumn, index: number): string =>
            SpreadsheetCellUtils.toExportedText(row.cells[index] ?? '', column, locale),
          ),
          wording.statusLabels[followUp.status],
          followUp.comment,
        ]
      }),
    ]
  }
}
