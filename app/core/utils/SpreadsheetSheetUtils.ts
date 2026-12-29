import type {
  DibodevSpreadsheetRows,
  DibodevSpreadsheetSheetList,
  DibodevSpreadsheetSheetReference,
  DibodevSpreadsheetTable,
  DibodevSpreadsheetTableOptions,
  DibodevSpreadsheetWorkbook,
} from '~/core/types/DibodevSpreadsheet'
import { SpreadsheetFileUtils } from '~/core/utils/SpreadsheetFileUtils'
import { SpreadsheetTableUtils } from '~/core/utils/SpreadsheetTableUtils'

/** From this number of columns on, a sheet holds a list; with two of them, it needs a few rows too. */
const LIST_COLUMN_COUNT: number = 3
const SHORT_LIST_COLUMN_COUNT: number = 2
const SHORT_LIST_ROW_COUNT: number = 5

/** Finds the list a visitor wants to see in a workbook, which often starts with a cover page or a few notes. */
export class SpreadsheetSheetUtils {
  /**
   * Finds the list of a file just opened: the next version of the list already shown, or the first sheet that holds a list.
   * @param {DibodevSpreadsheetWorkbook} workbook - The workbook.
   * @param {DibodevSpreadsheetTableOptions} options - How its rows are read.
   * @param {string} shownSheetName - The sheet already shown, tried first; empty without one.
   * @param {DibodevSpreadsheetTable | null} shownTable - The table already shown.
   * @returns {Promise<DibodevSpreadsheetSheetList | null>} The list, or null when no sheet holds a table.
   */
  static async findList(
    workbook: DibodevSpreadsheetWorkbook,
    options: DibodevSpreadsheetTableOptions,
    shownSheetName: string,
    shownTable: DibodevSpreadsheetTable | null,
  ): Promise<DibodevSpreadsheetSheetList | null> {
    const isShownSheet: (sheet: DibodevSpreadsheetSheetReference) => boolean = (
      sheet: DibodevSpreadsheetSheetReference,
    ): boolean => sheet.name === shownSheetName
    const sheets: DibodevSpreadsheetSheetReference[] = [
      ...workbook.sheets.filter(isShownSheet),
      ...workbook.sheets.filter((sheet: DibodevSpreadsheetSheetReference): boolean => !isShownSheet(sheet)),
    ]
    const lists: DibodevSpreadsheetSheetList[] = []

    for (const sheet of sheets) {
      const list: DibodevSpreadsheetSheetList | null = await this.readList(workbook, options, sheet, shownTable)

      if (list && (shownTable ? list.isNextVersion : this.isLargeEnough(list.table))) {
        return list
      }
      if (list) {
        lists.push(list)
      }
    }
    return (
      lists.find((list: DibodevSpreadsheetSheetList): boolean => this.isLargeEnough(list.table)) ??
      lists.find((list: DibodevSpreadsheetSheetList): boolean => list.table.columns.length > 1) ??
      lists[0] ??
      null
    )
  }

  /**
   * Reads a sheet as a list.
   * @param {DibodevSpreadsheetWorkbook} workbook - The workbook.
   * @param {DibodevSpreadsheetTableOptions} options - How its rows are read.
   * @param {DibodevSpreadsheetSheetReference} sheet - The sheet.
   * @param {DibodevSpreadsheetTable | null} shownTable - The table it can be the next version of.
   * @returns {Promise<DibodevSpreadsheetSheetList | null>} The list, or null when the sheet holds no table.
   */
  static async readList(
    workbook: DibodevSpreadsheetWorkbook,
    options: DibodevSpreadsheetTableOptions,
    sheet: DibodevSpreadsheetSheetReference,
    shownTable: DibodevSpreadsheetTable | null,
  ): Promise<DibodevSpreadsheetSheetList | null> {
    const { rows, isTruncated }: DibodevSpreadsheetRows = await SpreadsheetFileUtils.readRows(workbook, sheet)
    const nextVersion: DibodevSpreadsheetTable | null = shownTable
      ? SpreadsheetTableUtils.buildNextVersion(shownTable, rows, options)
      : null
    const table: DibodevSpreadsheetTable | null = nextVersion ?? SpreadsheetTableUtils.build(rows, options)

    return table ? { sheetName: sheet.name, table, isNextVersion: nextVersion !== null, isTruncated } : null
  }

  /**
   * Whether a table looks like a list to follow more than like a note.
   * @param {DibodevSpreadsheetTable} table - The table.
   * @returns {boolean} True for a list.
   */
  private static isLargeEnough(table: DibodevSpreadsheetTable): boolean {
    return (
      table.columns.length >= LIST_COLUMN_COUNT ||
      (table.columns.length === SHORT_LIST_COLUMN_COUNT && table.rows.length >= SHORT_LIST_ROW_COUNT)
    )
  }
}
