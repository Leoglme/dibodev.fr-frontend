import type { DibodevSpreadsheetAppPreviewPageContent } from '~/core/types/DibodevSpreadsheetAppPreviewPage'
import {
  APPIZY_SOURCE,
  APPSHEET_PRICING_SOURCE,
  EXCEL_COAUTHORING_SOURCE,
  POWER_APPS_PRICING_SOURCE,
} from '~/core/constants/spreadsheetAppPreview/pageShared'

export const SPREADSHEET_APP_PREVIEW_PAGE_EN: DibodevSpreadsheetAppPreviewPageContent = {
  meta: {
    title: 'Turn an Excel file into a web app: free preview',
    description:
      'Drop in an Excel or CSV file: it opens as a team tool, with a status per row, late rows first and a view per person. The file never leaves your browser.',
    inLanguage: 'en-GB',
    schemaAbout: 'Turning an Excel or CSV file into a team web app',
  },
  breadcrumbLabel: 'Excel file as a web app',
  applicationName: 'Preview of an Excel file as a web app',
  shareImage: {
    titleLines: ['Your Excel file', 'as a web app'],
    highlight: 'as a web app',
    subtitle: 'Drop it in and see the result: statuses, late rows, a view per person',
    badge: 'Free, the file stays with you',
    alt: 'Turn an Excel file into a web app: free preview in the browser, on dibodev.fr',
  },
  hero: {
    titleBefore: 'Turn an Excel file ',
    titleHighlight: 'into a web app',
    titleAfter: ': the preview',
    intro:
      'Drop in your file: it opens as a team tool, with a status on each row, the late ones first and a view per person.',
    reassurances: ['Free, no sign-up', 'Your file stays in your browser', 'Excel and CSV'],
    aboutTitle: 'About the preview',
    description:
      'A shared Excel file often ends the same way: several versions, a filter that gets in a colleague’s way, and nobody knows who handled what. The preview shows what the same list becomes in an app: each row has a status, a comment and a history, everyone can show only their own, and the next file can be dropped in without losing the follow-up. It is a preview, not a conversion: formulas and macros are not carried over, and nothing is kept once you close the page.',
    authorIntro: 'Tool built by',
    authorBio:
      'freelance developer near Rennes, France. I replace Excel files with web apps for small and medium-sized businesses, remotely.',
  },
  preview: {
    dropZoneTitle: 'Drop in your Excel or CSV file',
    dropZoneText: 'A list with a header row: orders, reminders, jobs, tasks…',
    dropZoneButton: 'Choose a file',
    nextFileTitle: 'Drop in the next file',
    nextFileText: 'The same list, updated. Your statuses and comments stay on their rows.',
    nextFileButton: 'Choose the next file',
    readingLabel: 'Reading the file…',
    formatsNote: '.xlsx, .xlsm, .csv or .txt, 15 MB at most',
    privacyNote: 'Read by your browser. Your file is neither sent nor saved.',
    errors: {
      tooBig: 'This file is over 15 MB. Save a copy that keeps only the sheet you need, then drop it in.',
      legacyExcel: 'This is the older Excel format (.xls). Save a copy as “Excel Workbook (.xlsx)”, then drop it in.',
      passwordProtected: 'This file opens with a password. Save a copy without a password, then drop it in.',
      unsupportedFile:
        'This format is not read here (.xlsb, .ods, PDF…). Save the table as .xlsx or CSV, then drop it in.',
      browserTooOld: 'Your browser is too old to open an .xlsx file. Update it, or save the table as CSV.',
      unreadable:
        'Your browser cannot open this file. Close it in Excel, or copy it to your desktop, then drop it in again.',
      empty: 'I cannot find a table in this file. It needs a header row and at least one row below it.',
    },
    exampleLabel: 'Example, with invented data',
    ownFileLabel: 'Your file, opened as an app',
    backToExampleButton: 'Close my file',
    nextFileNoticeTemplate:
      'Next file read. Rows found again, with their follow-up: {kept}. New: {added}. Gone: {removed}.',
    otherListNotice:
      'This file has other columns, or no row in common: it is a new list, and the follow-up starts again.',
    truncatedNoteTemplate: 'The preview stops at the first {count} rows of the file.',
    columnSettings: {
      title: 'The columns',
      text: 'The tool guessed what each column is for. Change it if needed.',
      sheetLabel: 'Sheet',
      roleLabels: {
        title: 'Row title',
        subtitle: 'Under the title',
        person: 'Person in charge of the row',
        category: 'Filter',
        date: 'Date to watch',
      },
      noColumnLabel: 'None',
      deadlineLabel: 'It is a deadline: flag late rows',
    },
    contactPrompt: {
      title: 'Open it to the whole team',
      text: 'Here you are on your own and nothing is kept. For the same thing with accounts, permissions and saved data, describe the file to me: free first opinion within 48 hours.',
      button: 'Describe my file',
    },
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, one minute',
    intro: '',
    steps: [
      {
        label: 'File',
        title: 'Save it as .xlsx or CSV',
        description:
          'One sheet with a header row. An ERP export works too, even with a title and a date above the table.',
      },
      {
        label: 'Drop',
        title: 'Drop it into the page',
        description: 'Your browser reads it on the spot. Hidden sheets are left out, and you choose the one to open.',
      },
      {
        label: 'Columns',
        title: 'Check the columns',
        description:
          'The tool finds the person, the deadline and the label from the headers. You change what it guessed wrong.',
      },
      {
        label: 'Next',
        title: 'Drop in the next file',
        description:
          'Rows are matched by their number (order, invoice, case): new ones are added, statuses stay in place.',
      },
    ],
  },
  comparison: {
    eyebrow: 'What the preview does not do',
    title: 'Shared file, preview, real app',
    intro: 'The preview helps you decide, not work.',
    criterionLabel: 'What you need',
    columns: ['Shared Excel file', 'This preview', 'App delivered'],
    rows: [
      {
        label: 'Work as a team',
        cells: [
          { state: 'partial', text: 'With Microsoft 365 and a file in OneDrive or SharePoint' },
          { state: 'no', text: 'You alone, in your browser' },
          { state: 'yes', text: 'One account per person, on computer and phone' },
        ],
      },
      {
        label: 'See only your own rows',
        cells: [
          { state: 'partial', text: 'A filter to set yourself' },
          { state: 'partial', text: 'A view per person, without an account' },
          { state: 'yes', text: 'Permissions per person or per team' },
        ],
      },
      {
        label: 'Know who changed what',
        cells: [
          { state: 'partial', text: 'With Microsoft 365, a pane shows the latest changes' },
          { state: 'partial', text: 'Per row, during your visit' },
          { state: 'yes', text: 'Per row, kept over time' },
        ],
      },
      {
        label: 'Take in the next export',
        cells: [
          { state: 'no', text: 'To copy or match by hand' },
          { state: 'yes', text: 'The follow-up stays on its rows' },
          { state: 'yes', text: 'The follow-up stays, and the import is checked' },
        ],
      },
      {
        label: 'Keep calculations and macros',
        cells: [
          { state: 'yes', text: 'That is its job' },
          { state: 'no', text: 'Results yes, formulas and macros no' },
          { state: 'yes', text: 'Your rules rewritten, then checked against your figures' },
        ],
      },
      {
        label: 'Store the data',
        cells: [
          { state: 'yes', text: 'In the file' },
          { state: 'no', text: 'Nothing is kept' },
          { state: 'yes', text: 'On a server in France or Europe, with backups' },
        ],
      },
    ],
  },
  alternatives: {
    anchorId: 'without-a-developer',
    eyebrow: 'Without a developer',
    title: 'Four ways to do it yourself',
    intro: 'If your need is simple, start there. Official pages read on 29 December 2026.',
    facts: [
      {
        contextLabel: 'With a Microsoft 365 subscription',
        title: 'The shared file, stored in the right place',
        text: 'Several people can edit a workbook at the same time when it is stored in OneDrive or SharePoint Online. For a small team and a single table, that is often enough.',
        sourceName: EXCEL_COAUTHORING_SOURCE.name,
        sourceUrl: EXCEL_COAUTHORING_SOURCE.url,
      },
      {
        contextLabel: '€17.30 excl. VAT per user per month in France',
        title: 'Microsoft Power Apps',
        text: 'Creates an app without code from an Excel or CSV file. This is the price of the Premium licence, paid yearly. Most Microsoft 365 plans for business already include simple use.',
        sourceName: POWER_APPS_PRICING_SOURCE.name,
        sourceUrl: POWER_APPS_PRICING_SOURCE.url,
      },
      {
        contextLabel: '$5 to $20 per user per month',
        title: 'Google AppSheet',
        text: 'Creates an app from a spreadsheet. Testing is free with up to 10 users, and the $10 plan is included in most paid Google Workspace plans.',
        sourceName: APPSHEET_PRICING_SOURCE.name,
        sourceUrl: APPSHEET_PRICING_SOURCE.url,
      },
      {
        contextLabel: 'Free to start',
        title: 'Appizy',
        text: 'Converts a spreadsheet into an online calculator, to share or to embed in a website. Handy when the file calculates, less so when it tracks a list.',
        sourceName: APPIZY_SOURCE.name,
        sourceUrl: APPIZY_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'When custom work is worth its price:',
    calloutText:
      'several teams with different permissions, rules buried in macros, an ERP export to take in every day, or a per-user subscription that climbs with the team.',
  },
  faq: {
    eyebrow: 'Common questions',
    title: 'Before you drop in your file',
    questions: [
      {
        question: 'Is my file sent anywhere?',
        answer:
          'No. Your browser opens it on your device, and the page does not send the file, its name or a single one of its cells. The site’s statistics keep the type of file (Excel or CSV), the number of sheets, rows and columns, whether a column of people or a deadline was found and, when a file cannot be read, why. When you close the page, everything is gone.',
      },
      {
        question: 'Can an Excel file be converted into an app automatically?',
        answer:
          'Partly. Power Apps and AppSheet create a first app from a table, and a converter such as Appizy publishes an online calculator. But none of them knows your rules: who may approve, when a row is late, what a macro is for. That is the work that makes an app a team really uses.',
      },
      {
        question: 'What happens to formulas and macros?',
        answer:
          'The preview takes the results of the formulas, not the formulas, and runs no macro. In a custom app, each rule is read, rewritten, then checked against your figures. If your file contains macros, another free tool on this site tells you which ones depend on VBScript, which Windows 11 is going to disable by default.',
      },
      {
        question: 'What if my file comes from SAP, Sage or EBP?',
        answer:
          'If it can be saved as .xlsx, CSV or text, it opens here like any other. That is where this kind of tool helps most: the next day’s export is dropped on top, and the team’s follow-up stays. Dibodev can build this tool beside the ERP, from its exports, without changing anything in it.',
      },
      {
        question: 'Can it become a mobile app?',
        answer:
          'A web app already opens on a phone, in the browser, and can be added to the home screen. Try the preview on yours. An app published on the App Store and Google Play is another project, mostly useful for working without a network.',
      },
      {
        question: 'Which files can be read?',
        answer:
          'Workbooks in .xlsx and .xlsm, and .csv or .txt files separated by semicolons, commas, tabs or vertical bars, up to 15 MB and 5,000 rows. Total rows are left out. An older .xls file, an .xlsb or an .ods must first be saved as .xlsx, from Excel or LibreOffice.',
      },
      {
        question: 'How much does the real app cost?',
        answer:
          '€2,500 to €7,000 for a single shared list built from an export, as in this preview. €5,000 to €15,000 when there are several screens, calculation rules or macros to rebuild. It is paid once, on a quote with options. Maintenance, if you want it, is €100 to €300 per month. The first opinion is free, within 48 hours, by e-mail. Prices exclude VAT (20% in France).',
      },
    ],
  },
  contactCta: {
    title: 'Describe your file to me',
    description:
      'What it tracks, how many people open it, what gets stuck. Free first opinion within 48 hours, by e-mail, then a quote with options.',
    button: 'Describe my file',
    serviceLinkLabel: 'How I replace an Excel file',
  },
  mobileBar: {
    text: 'A shared Excel file that gets stuck?',
    button: 'Describe my file',
  },
}
