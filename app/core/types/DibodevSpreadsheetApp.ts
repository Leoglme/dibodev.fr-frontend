import type {
  DibodevSpreadsheetColumnRole,
  DibodevSpreadsheetRowStatus,
  DibodevSpreadsheetTable,
  DibodevSpreadsheetTableRow,
} from '~/core/types/DibodevSpreadsheet'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevSelectOption } from '~/core/types/DibodevSelect'

/** Without a status, the entry tells of a comment that was changed. */
export type DibodevSpreadsheetHistoryEntry = {
  authorName: string
  timeLabel: string
  status: DibodevSpreadsheetRowStatus | null
}

export type DibodevSpreadsheetFollowUp = {
  status: DibodevSpreadsheetRowStatus
  comment: string
  history: DibodevSpreadsheetHistoryEntry[]
}

/** Follow-ups by row key; a row nobody has touched has none. */
export type DibodevSpreadsheetFollowUps = Record<string, DibodevSpreadsheetFollowUp>

export type DibodevSpreadsheetListKey = 'all' | DibodevSpreadsheetRowStatus | 'late'

/** An empty text means no filter. */
export type DibodevSpreadsheetAppFilters = {
  listKey: DibodevSpreadsheetListKey
  personName: string
  categoryName: string
  searchText: string
}

/** Texts of the web tool built from a spreadsheet, in one language. Templates take `{count}`, `{person}`, `{column}`, `{total}` and `{letter}`. */
export type DibodevSpreadsheetAppWording = {
  personViewLabel: string
  everyoneLabel: string
  personViewNoteTemplate: string
  listLabels: Record<DibodevSpreadsheetListKey, string>
  statusLabels: Record<DibodevSpreadsheetRowStatus, string>
  statusFieldLabel: string
  searchLabel: string
  allCategoriesTemplate: string
  lateTemplate: string
  newRowLabel: string
  commentLabel: string
  commentPlaceholder: string
  historyTitle: string
  emptyHistoryText: string
  commentChangedLabel: string
  selfAuthorName: string
  exportButton: string
  exportFileName: string
  exportStatusHeader: string
  exportCommentHeader: string
  shownCountTemplate: string
  showMoreButton: string
  noMatchText: string
  unnamedColumnTemplate: string
  notSavedNote: string
}

export type DibodevSpreadsheetAppWindowProps = {
  appName: string
  table: DibodevSpreadsheetTable
  wording: DibodevSpreadsheetAppWording
  today: string
  addedKeys: string[]
  initialFollowUps: DibodevSpreadsheetFollowUps
}

export type DibodevSpreadsheetAppRowProps = {
  table: DibodevSpreadsheetTable
  row: DibodevSpreadsheetTableRow
  followUp: DibodevSpreadsheetFollowUp
  wording: DibodevSpreadsheetAppWording
  daysLate: number
  isNew: boolean
  isOpen: boolean
}

export type DibodevSpreadsheetDetailCell = {
  label: string
  text: string
}

export type DibodevSpreadsheetStatusMarkProps = {
  status: DibodevSpreadsheetRowStatus
}

export type DibodevSpreadsheetRawGridProps = {
  sheetName: string
  label: string
  headers: string[]
  rows: string[][]
  highlightedRowIndexes: number[]
}

export type DibodevSpreadsheetDemoKey = 'supplierOrders' | 'customerDeliveries'

export type DibodevSpreadsheetDemoUse = 'tool' | 'nextExport'

/** `dueDayOffset` counts from today, so the example never goes stale. */
export type DibodevSpreadsheetDemoLine = {
  orderNumber: string
  lineNumber: string
  thirdPartyCode: string
  thirdPartyName: string
  itemNames: Record<SupportedLocale, string>
  quantity: number
  dueDayOffset: number
  siteCode: string
  personCode: string
}

export type DibodevSpreadsheetDemoFollowUp = {
  orderNumber: string
  lineNumber: string
  status: DibodevSpreadsheetRowStatus
  personCode: string
  comments: Record<SupportedLocale, string>
}

/** An invented list as the management software exports it, the words that make it readable, and what the export of the next day changes. */
export type DibodevSpreadsheetDemoDefinition = {
  appNames: Record<SupportedLocale, string>
  sheetName: string
  rawDateSeparator: string
  rawUnits: Record<SupportedLocale, string>
  rawHeaders: Record<SupportedLocale, string[]>
  columnLabels: Record<SupportedLocale, string[]>
  personNames: Record<string, string>
  siteNames: Record<string, string>
  lines: DibodevSpreadsheetDemoLine[]
  removedOrderNumbers: string[]
  addedLines: DibodevSpreadsheetDemoLine[]
  postponedDueDayOffsets: Record<string, number>
  followUps: DibodevSpreadsheetDemoFollowUp[]
}

export type DibodevSpreadsheetDemoExport = {
  rawHeaders: string[]
  rawRows: string[][]
  table: DibodevSpreadsheetTable
}

/** Texts around the example of the service pages. Templates take `{added}` and `{removed}`. */
export type DibodevSpreadsheetDemoSectionWording = {
  eyebrow: string
  title: string
  intro: string
  exportTitle: string
  exportText: string
  toolTitle: string
  toolText: string
  nextExportButton: string
  nextExportNoticeTemplate: string
  firstExportButton: string
  ownFileLinkText: string
}

export type DibodevSpreadsheetDemoSectionProps = {
  demoKey: DibodevSpreadsheetDemoKey
  trackingLocation: string
}

export type DibodevSpreadsheetColumnSettingsWording = {
  title: string
  text: string
  sheetLabel: string
  roleLabels: Record<DibodevSpreadsheetColumnRole, string>
  noColumnLabel: string
  deadlineLabel: string
}

export type DibodevSpreadsheetRoleSetting = {
  role: DibodevSpreadsheetColumnRole
  options: DibodevSelectOption[]
}

export type DibodevSpreadsheetColumnSettingsProps = {
  table: DibodevSpreadsheetTable
  sheetNames: string[]
  selectedSheetName: string
  wording: DibodevSpreadsheetColumnSettingsWording
}
