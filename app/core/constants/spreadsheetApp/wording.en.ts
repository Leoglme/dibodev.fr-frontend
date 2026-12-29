import type {
  DibodevSpreadsheetAppWording,
  DibodevSpreadsheetDemoSectionWording,
} from '~/core/types/DibodevSpreadsheetApp'

export const SPREADSHEET_APP_WORDING_EN: DibodevSpreadsheetAppWording = {
  personViewLabel: 'View as',
  everyoneLabel: 'The whole team',
  personViewNoteTemplate: '{person} opens the tool and only sees their own rows: {count} of {total}.',
  listLabels: { all: 'All', todo: 'To do', inProgress: 'In progress', done: 'Done', late: 'Late' },
  statusLabels: { todo: 'To do', inProgress: 'In progress', done: 'Done' },
  statusFieldLabel: 'Status',
  searchLabel: 'Search for a row',
  allCategoriesTemplate: '{column}: all',
  lateTemplate: '{count}-day delay',
  newRowLabel: 'New',
  commentLabel: 'Comment',
  commentPlaceholder: 'E.g. called this morning, answer tomorrow',
  historyTitle: 'History',
  emptyHistoryText: 'Nobody has touched this row yet.',
  commentChangedLabel: 'comment changed',
  selfAuthorName: 'You',
  exportButton: 'Export the list',
  exportFileName: 'follow-up',
  exportStatusHeader: 'Follow-up status',
  exportCommentHeader: 'Follow-up comment',
  shownCountTemplate: 'Rows shown: {count} of {total}',
  showMoreButton: 'Show more',
  noMatchText: 'No row matches. Remove a filter or change the view.',
  unnamedColumnTemplate: 'Column {letter}',
  notSavedNote: 'Preview in your browser: nothing is saved.',
}

export const SPREADSHEET_DEMO_SECTION_WORDING_EN: DibodevSpreadsheetDemoSectionWording = {
  eyebrow: 'The demo',
  title: 'The export on one side, the tool on the other',
  intro: 'The same rows, with invented data. Change a status, open a row, pick a person: it all works.',
  exportTitle: 'What the export gives you',
  exportText: 'Codes to decipher, and one more file each time it is sent.',
  toolTitle: 'What your team opens',
  toolText: 'Each person’s rows, a status, a comment, and the late ones first.',
  nextExportButton: 'Drop in the next day’s export',
  nextExportNoticeTemplate:
    'Next day’s export read: {added} new rows, {removed} no longer in the file. Your statuses and comments are still there.',
  firstExportButton: 'Back to the first export',
  ownFileLinkText: 'Try it with my own file',
}
