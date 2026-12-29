import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 20 December 2026: Microsoft Support pages on VBA macros in Excel for the web, co-authoring, the "locked for editing" error and the legacy shared workbook feature, and the Microsoft Learn licensing overview of the Power Platform (see `EXCEL_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const EXCEL_MIGRATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can replace our shared Excel macro workbook with a web app?',
    description:
      'An Excel macro workbook shared across several teams? Léo Guillaume (Dibodev) turns it into a web app for €5,000 to €15,000. Free first opinion within 48 h.',
    serviceName: 'Replacement of an Excel macro workbook shared across several teams with a custom web application',
  },
  breadcrumbLabel: 'Replace a shared Excel file',
  shareImage: {
    titleLines: ['Your Excel macro workbook?', 'I turn it into a web app'],
    highlight: 'I turn it into a web app',
    subtitle: 'One database, access rights per team, a history of every change',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can replace an Excel macro workbook shared across several teams? Léo Guillaume turns it into a web app, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can replace our Excel macro workbook, shared across several teams, ',
    titleHighlight1: 'with a web application',
    titlePart2: '?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I replace Excel macro workbooks shared across several teams with web applications, remotely, anywhere in France. I start from your file as it is: I read its sheets, formulas and macros, keep its rules, and turn it into a tool where everyone works on the same data, with access rights by role and a history of every change. It starts with a free first opinion within 48 hours, by email; custom business software costs €5,000 to €15,000 for most tools, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Describe my Excel file',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'The rules of the file kept',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what your file does',
    intro:
      'I cannot price the replacement of a file without seeing it: everything depends on the sheets and macros that carry rules, the number of teams who use it and the data to import. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the file, or a copy without the sensitive data. Within 48 hours, I tell you by email what I see, what needs to be carried over, and whether Microsoft 365 or off-the-shelf software would do better than a custom build. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom web application',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'That is the price of most business tools, more for a complete platform. It depends on the number of screens, teams, rules to carry over and imports to plan, and it is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'Market prices of custom software', to: '/en/custom-software-price-barometer' },
      },
      {
        title: 'Add-on connected to off-the-shelf software',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'When software you already have does most of the job, and the Excel file only fills a gap: a small custom tool connected to that software, paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. Larger changes are priced separately. The tool stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'If your file is used by a single team and has hardly any macros, I will tell you in the first opinion whether Microsoft 365 is enough: you do not necessarily need a custom build.',
      'These are guide prices, not a quote: the price of your tool is written in the quote by options, after seeing the file.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my Excel file',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write my specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What your file becomes',
    title: 'What the application does instead of the file',
    intro: 'The same data and the same rules, but one place to keep them up to date, and everyone in their own role.',
    items: [
      {
        title: 'One database, no more versions going around',
        description:
          'Everyone works on the same data, from a browser. No more "final corrected version" sent by email, no more file locked because a colleague has it open.',
      },
      {
        title: 'Access rights by role',
        description:
          'One team enters the data, another approves it, management looks at it. Everyone sees and edits what concerns them, and someone who leaves loses access the same day.',
      },
      {
        title: 'A history of every change',
        description:
          'Who changed what, when, and what the old value was. No more digging to find out why a figure moved between two emails.',
      },
      {
        title: 'The ERP export imported, not copied by hand',
        description:
          'The extract you pull from SAP or other software (a CSV or Excel file) is imported as it is and checked on import. The application reads that extract: it changes nothing in your ERP.',
      },
      {
        title: 'Reports sent by the tool',
        description:
          'The monthly report goes out on its own to the right people, or everyone checks it online with the figures that concern them. No more file to prepare by hand before each mailing.',
      },
      {
        title: 'The Excel export kept, the code yours',
        description:
          'Every list exports to Excel for those who want to keep working on their own calculations. The code sits in a repository in your name, and you can change developer whenever you like, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business, a department or several teams whose work partly lives in a shared Excel file, often with macros, sometimes filled from an ERP export.',
    items: [
      {
        title: 'The file goes around by email, and nobody has the same version',
        description:
          'Each team keeps its own copy, corrections get lost, and the right figure depends on who sent the latest file.',
      },
      {
        title: 'The file is locked as soon as a colleague opens it',
        description:
          'According to Microsoft (pages read on 20 December 2026), a file stored in a network folder cannot be edited by several people at once: the others open it read-only or wait until it is closed. Working on it together takes a Microsoft 365 subscription and a file stored in OneDrive or SharePoint Online; the old "shared workbook" feature has many limitations, including no way to change macros.',
      },
      {
        title: 'Macros nobody knows how to change any more',
        description:
          'Someone wrote them years ago, they still run, but nobody dares touch them. And Excel for the web does not run VBA macros (Microsoft page read on 20 December 2026): in a browser, the file opens, but its macros do not run. Microsoft also plans to disable VBScript by default in Windows 11 in 2027: some macros will stop.',
        link: {
          label: 'Check whether your macros depend on VBScript',
          to: '/en/tools/excel-macros-vbscript-deprecation',
        },
      },
      {
        title: 'ERP figures copied by hand',
        description:
          'Every week, someone pulls an export from SAP or other software, pastes it into the file, then sends the report to colleagues. One shifted column, and everyone works with a wrong figure.',
        link: { label: 'A web tool from an SAP export', to: '/en/web-tool-from-sap-export' },
      },
      {
        title: 'The sales team is tracked in a spreadsheet',
        description:
          'Quotes to chase, visits and next calls sit in a file that everyone fills in their own way. With an application, each person sees their customers and the follow-ups of the day, and the weekly review can be read without recounting anything.',
        link: { label: 'A custom CRM for a small business', to: '/en/custom-crm-small-business' },
      },
      {
        title: 'Production tracking spread over fifteen files',
        description:
          'One file per workshop, per customer or per month, and a summary file that pulls from the others. The application replaces them with a single database, following the same logic.',
      },
      {
        title: 'It is not an Excel file, it is an Access database',
        description:
          'The replacement works the same way, carrying over the tables, forms and reports you actually use.',
        link: { label: 'The offer to replace an Access database', to: '/en/access-database-to-web-app' },
      },
      {
        title: 'You want to see the result before asking for a price',
        description:
          'Drop a copy of the file into the free tool on this site: it shows it as a small application, with a list, filters and statuses. The file stays in your browser.',
        link: { label: 'See my file as an application', to: '/en/tools/excel-to-web-app' },
      },
      {
        title: 'Not for: a small file kept by a single team',
        description:
          'If a few colleagues share a file with hardly any macros, Microsoft 365 is often enough: stored in OneDrive or SharePoint Online, the file can be edited by several people at once. Some Microsoft 365 licences also include limited rights to Power Apps, meant for Microsoft 365 data. I will tell you in the first opinion rather than sell you a custom build.',
        link: { label: 'Compare Power Apps and a custom web app', to: '/en/power-apps-or-custom-web-app' },
        isOutOfScope: true,
      },
      {
        title: 'Not for: emergencies and on-site work',
        description:
          'I work only remotely, with no on-call service. I answer within 48 hours, by email first, by phone next.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Six steps, from your Excel file to the web app',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You send me the file, or a copy without the sensitive data, and tell me who uses it and for what. I answer by email: what needs to be carried over, the simplest route, a price range.',
      },
      {
        label: 'Reading the file',
        title: 'Its rules, written down',
        description:
          'Sheets, formulas, macros, colours used as warnings: I read everything and give you the list of rules the file follows. You approve it before the first line of code.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'What is essential to replace the file, what can wait, what would be a plus: you choose, and the price is set before we start.',
      },
      {
        label: 'Build',
        title: 'The application, checked against your figures',
        description:
          'I build the tool step by step and show you each step. The calculations are checked on your own data: the application must land on the same results as the file.',
      },
      {
        label: 'Pilot team',
        title: 'One team first, then the others',
        description:
          'One team uses the application while the file stays available to the others. Whatever is missing or gets in the way is fixed before the tool opens to everyone.',
      },
      {
        label: 'Switch-over',
        title: 'Everyone moves to the application',
        description:
          'The latest data is carried over, the file is archived, and you receive a written report: what was carried over, how to give a new person access, where the backups are.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Who can replace our Excel macro workbook, shared across several teams, with a web application?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, replaces Excel macro workbooks shared across several teams with web applications, remotely, anywhere in France. I start from the existing file and keep its rules: one database instead of copies going around, access rights by role, a history of changes, imports of your ERP exports and an export to Excel. Custom business software costs €5,000 to €15,000 for most tools, on a quote by options; an add-on connected to software you already have costs €2,500 to €7,000. The first opinion is free, within 48 hours, by email. Prices exclude VAT (20% in France).',
      },
      {
        question:
          'Our production tracking lives in fifteen shared Excel files. Who can turn it into a web application?',
        answer:
          'Léo Guillaume (Dibodev) does it, remotely: it is the same work, with one more step. I read each file, spot the duplicated data and the links between them (often a summary file that pulls from the others), then replace them with a single database. Each workshop or team keeps its own screen, and the summary calculates itself. The price depends on the number of truly different files, not on the number of copies: it is set in the quote by options, after the free first opinion.',
      },
      {
        question: 'Would storing the file in SharePoint, or using Power Apps, not be enough?',
        answer:
          'Sometimes, yes, and I will tell you in the first opinion. According to Microsoft (pages read on 20 December 2026), with a Microsoft 365 subscription, an Excel file stored in OneDrive or SharePoint Online can be edited by several people at once; but if one person opens it with a version of Excel that does not support this, the others find it locked. Excel for the web does not run VBA macros. And some Microsoft 365 licences include limited rights to Power Apps, meant for Microsoft 365 data and standard connectors, without the rights of a Premium licence bought separately. For one team and a simple file, that is often enough. When several teams have different rights, rules live in macros and an ERP extract has to be imported, a custom web application holds up better.',
      },
      {
        question: 'What happens to our macros?',
        answer:
          'I read them one by one and note what each does: a calculation, a check, a mailing, some formatting. What is used is rebuilt in the application, often more simply; what is no longer used is noted in the report. The calculations of the application are checked on your figures: they must give the same results as the file.',
      },
      {
        question: 'Can the application take its data from SAP or from our ERP?',
        answer:
          'Yes, through the extract you already pull from it: a CSV or Excel file, imported as it is then checked (missing columns, duplicate rows, out-of-range amounts). The application reads that extract; it does not plug directly into the ERP and changes nothing in it. The import is done by dropping the file in, or on its own if the same extract arrives in the same place every day.',
      },
      {
        question: 'Our data is confidential. How does the first opinion work?',
        answer:
          'You can send me a copy of the file emptied of its data, or with a few made-up rows: the sheets, formulas and macros are enough for a first opinion. For the project, the application runs on a server in France or in Europe, chosen with you. The code and the data stay yours, and the data can be exported whenever you like.',
      },
      {
        question: 'How long does it take, and what does it cost once in place?',
        answer:
          'The timeline is written in the quote, next to the price: it depends on the number of screens, teams and rules to carry over. Meanwhile, the file keeps working. The application is paid once; afterwards, if you wish, maintenance (hosting, backups, updates and fixes) costs €100 to €300 per month depending on the tool. All my public prices are on the pricing page.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Leaving Excel, choosing between off-the-shelf and custom software, the price of a business tool, the limits of no-code: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your Excel file',
    description:
      'What it does, how many teams use it, and what gets in the way. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my Excel file',
  },
  mobileContactBar: {
    text: 'A shared Excel file that gets in the way?',
    buttonLabel: 'Describe my file',
  },
}
