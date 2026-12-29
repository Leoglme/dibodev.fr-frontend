export type DibodevSpreadsheetReadErrorKind =
  | 'tooBig'
  | 'legacyExcel'
  | 'passwordProtected'
  | 'unsupportedFile'
  | 'browserTooOld'
  | 'unreadable'
  | 'empty'

export type DibodevSpreadsheetFileKind = 'excel' | 'csv'

/** One sheet of a workbook; a CSV file counts as a single sheet without a name nor a path. */
export type DibodevSpreadsheetSheetReference = {
  name: string
  path: string
}

/** A piece of a digit mask: a digit always shown, a digit shown when there is one, or a plain text. */
export type DibodevSpreadsheetMaskPart = {
  kind: 'zero' | 'optionalDigit' | 'literal'
  text: string
}

/** The unit that holds a whole duration: 90 minutes and 15 seconds are « 90:15 » in minutes. */
export type DibodevSpreadsheetElapsedUnit = 'hour' | 'minute' | 'second'

/** How a cell format of a workbook writes its number: a date, a duration, two decimals, a code such as « FAC-0042 » or « 06 12 34 56 78 ». */
export type DibodevSpreadsheetNumberFormat =
  | { kind: 'general' }
  | { kind: 'date' }
  | { kind: 'dateTime' }
  | { kind: 'time'; hasSeconds: boolean }
  | { kind: 'elapsedTime'; largestUnit: DibodevSpreadsheetElapsedUnit; hasSeconds: boolean }
  | { kind: 'percent'; decimalCount: number }
  | { kind: 'fixedDecimals'; decimalCount: number }
  | { kind: 'digitMask'; parts: DibodevSpreadsheetMaskPart[] }

/** A workbook opened in the browser: its sheets are read one at a time, on demand. */
export type DibodevSpreadsheetWorkbook = {
  fileKind: DibodevSpreadsheetFileKind
  bytes: Uint8Array
  sheets: DibodevSpreadsheetSheetReference[]
  sharedStrings: string[]
  numberFormats: DibodevSpreadsheetNumberFormat[]
  isDate1904: boolean
}

/** Rows of a sheet as text: dates in ISO format, numbers with a dot. `isTruncated` when the file holds more rows. */
export type DibodevSpreadsheetRows = {
  rows: string[][]
  isTruncated: boolean
}

export type DibodevSpreadsheetOpenResult =
  | { isOpened: true; workbook: DibodevSpreadsheetWorkbook }
  | { isOpened: false; errorKind: DibodevSpreadsheetReadErrorKind }

export type DibodevSpreadsheetColumnKind = 'text' | 'number' | 'date'

/** `filterValues` is empty when the column holds too many different values; `hasDotDecimals` is false for a CSV file, shown as written since « 12.000 » can be twelve thousand. */
export type DibodevSpreadsheetColumn = {
  label: string
  kind: DibodevSpreadsheetColumnKind
  filterValues: string[]
  hasDotDecimals: boolean
}

export type DibodevSpreadsheetRowStatus = 'todo' | 'inProgress' | 'done'

/** The key comes from the file, an order number for example, so the follow-up of the row survives the next export; `statusInFile` is the one its own status column gives, « to do » without one. */
export type DibodevSpreadsheetTableRow = {
  key: string
  cells: string[]
  statusInFile: DibodevSpreadsheetRowStatus
}

export type DibodevSpreadsheetColumnRole = 'title' | 'subtitle' | 'person' | 'category' | 'date'

/** The column that plays each part, by its position; null when no column fits. */
export type DibodevSpreadsheetColumnRoles = Record<DibodevSpreadsheetColumnRole, number | null>

/** `keyColumnIndexes` are the columns that identify a row; `isMonthFirst` serves again to read the dates of the next version of the file. */
export type DibodevSpreadsheetTable = {
  columns: DibodevSpreadsheetColumn[]
  rows: DibodevSpreadsheetTableRow[]
  keyColumnIndexes: number[]
  roles: DibodevSpreadsheetColumnRoles
  isDateDeadline: boolean
  isMonthFirst: boolean
}

/** `unnamedColumnTemplate` takes `{letter}`; `isMonthFirstByDefault` serves when nothing in the file tells 3 April from 4 March. */
export type DibodevSpreadsheetTableOptions = {
  unnamedColumnTemplate: string
  hasDotDecimals: boolean
  isMonthFirstByDefault: boolean
}

/** A sheet read as a list; `isNextVersion` when it is the list already shown, a day or a week later. */
export type DibodevSpreadsheetSheetList = {
  sheetName: string
  table: DibodevSpreadsheetTable
  isNextVersion: boolean
  isTruncated: boolean
}

export type DibodevSpreadsheetTableChanges = {
  addedKeys: string[]
  removedCount: number
  keptCount: number
}
