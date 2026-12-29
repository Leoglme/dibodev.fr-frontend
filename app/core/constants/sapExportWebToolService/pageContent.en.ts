import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 29 December 2026, on official SAP pages only (see `SAP_EXPORT_WEB_TOOL_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
/** English content of the SAP export web tool service page. */
export const SAP_EXPORT_WEB_TOOL_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build a web app alongside SAP, from its exports?',
    description:
      'Tracking SAP data in Excel? Léo Guillaume, a freelance developer in France, builds a web tool from your exports, from €2,500 excl. VAT. Free first opinion.',
    serviceName:
      'Web application built alongside SAP from its exports by a freelance developer, with nothing changed in SAP',
  },
  breadcrumbLabel: 'Web tool from an SAP export',
  shareImage: {
    titleLines: ['Tracking SAP data in Excel?', 'I turn it into a web tool'],
    highlight: 'I turn it into a web tool',
    subtitle: 'Built from your export, with nothing changed in SAP',
    badge: 'Free first opinion within 48 h',
    alt: 'Which freelance developer in France can build a web application alongside SAP, from its exports? Léo Guillaume, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'A web tool alongside SAP, ',
    titleHighlight1: 'built from an export',
    titlePart2: '',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. You keep SAP. Next to it, I build a small shared web tool: you drop in the file you already export, and everyone handles their own rows in the same place.\n\nFree first opinion within 48 h, by email, even if the answer is to stay with Excel. A tool for a single export costs €2,500 to €7,000 excl. VAT, a more complete application €5,000 to €15,000 excl. VAT, with a quote by options.',
    ctaText: 'Describe our SAP export',
    secondaryCtaText: 'Try the demo',
    reassurances: [
      'Free first opinion within 48 h',
      'Nothing changes in SAP',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'A tool for one list, or an application for several teams',
    intro:
      'The first opinion is free and tells you which of the two I would choose, or whether your shared file is enough. Then you receive a quote by options. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me what the export contains, who fills it in and what gets in the way. The column headings are enough, without real data. Within 48 hours, I tell you by email whether a web tool makes sense, with a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom web application',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'Several exports or several teams, rights per department or per site, approvals, an overview for management. The price depends on the number of screens and rules, and it is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'Market prices of custom software', to: '/en/custom-software-price-barometer' },
      },
      {
        title: 'Add-on alongside SAP',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'SAP does most of the job and one thing is missing: a shared list, fed by an export, where everyone sees their own rows, with a status on each row and a clean file at the end. You keep SAP, and the add-on is paid once.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. Larger changes are priced separately. The tool stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'There is no price per user: opening the tool to ten more colleagues does not change its price.',
      'What raises the price: several exports to match, approvals in several steps, different rights for each department, documents to attach.',
      'These are guide prices, not a quote: the price of your tool is written in the quote by options.',
      'SAP is a trademark of SAP SE. Dibodev is neither a partner of SAP nor affiliated with SAP.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe our SAP export',
    highlightLabel: 'Always the first step',
    toolLinkText: 'See my own file as a web app',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What the tool does',
    title: 'From the SAP export to shared tracking',
    intro:
      'You run your export (or extract) from SAP the way you do today. What changes is what comes next: no more files sent by email, no more answers to paste back together. The quote says what your tool includes.',
    items: [
      {
        title: 'The export dropped in as it is, checked on arrival',
        description:
          'You drop in the Excel or CSV file (a table saved as plain text) without reformatting it. The tool flags missing columns, duplicate rows and impossible dates, before anyone works on them.',
      },
      {
        title: 'Everyone opens their own rows, and only those',
        description:
          'A buyer sees their suppliers, a site its orders, management everything. These rights are written down with you, then tested with one account of each kind.',
      },
      {
        title: 'A status, a comment and a date on each row',
        description:
          'The answer is written in the right place, once: chased, promised for the 12th, held at quality control. The tool keeps a record of who changed what, and when.',
      },
      {
        title: 'Progress you can see without asking anyone',
        description:
          'The person in charge sees what is done, what is waiting and what has not moved for a while. The review meeting starts with the right list.',
      },
      {
        title: 'With the next export, your notes stay in place',
        description:
          'The tool recognises each row by a number found in the export, for example the purchase order and its line number: we check it before starting. Rows already handled keep their status and comment, new ones are added, and those no longer in the export are flagged.',
      },
      {
        title: 'A clean file for the person who enters the data',
        description:
          'Whatever has to go back into SAP comes out in an Excel or CSV file, laid out the way you want. The person who enters it no longer has to guess, and SAP remains the reference.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'When a tool alongside SAP makes sense, and when it does not',
    intro:
      'For someone in charge of purchasing, logistics, quality, finance or digital projects, in a small, mid-sized or large company.',
    items: [
      {
        title: 'The file goes out to ten people and comes back in ten versions',
        description:
          'Someone runs the export, formats it, sends it, chases people, then gathers the answers. By the time they finish, the export is already old. With a shared tool, everyone writes in the same place as soon as the file is dropped in.',
      },
      {
        title: 'Purchasing: overdue supplier orders',
        description:
          'This is the example in the demo, with made-up data. Each buyer opens their overdue orders and notes what the supplier answered. The site waiting for the part sees it straight away.',
      },
      {
        title: 'Logistics, quality, finance: the same method',
        description:
          'Deliveries to confirm, inspections to close, blocked invoices: a list comes out of SAP, several people complete it, someone else keeps an eye on the whole list. Only the columns and the rights change.',
      },
      {
        title: 'You are moving to a new SAP version in the coming years',
        description:
          'SAP maintains SAP ERP 6.0 (ECC), in its most recent versions, until the end of 2027, then as a paid option until the end of 2030 (SAP page read on 29 December 2026). A tool that starts from an export can carry on after the move, if the same list can still be exported: the columns then have to be reviewed.',
      },
      {
        title: 'Your Excel file is mostly there for calculations',
        description:
          'Macros, formulas across several sheets, rules only their author knows: the export is only part of the story, and it is the whole file that needs replacing.',
        link: {
          label: 'The offer to replace an Excel file',
          to: '/en/replace-excel-spreadsheet-with-web-app',
        },
      },
      {
        title: 'Your business software is not SAP',
        description:
          'Sage, EBP (common in France) or another ERP, the software a company is run on: the principle is the same as long as a list can be exported, and another page covers it.',
        link: { label: 'The web tool built from a Sage or EBP export', to: '/en/web-tool-from-sage-ebp-export' },
      },
      {
        title: 'What I have already built',
        description:
          'Stockpme, stock management software. Gest-Time, which tracks hours by work site. Izidoor, a booking platform I worked on, adopted by around thirty organisations. These are business web applications, unrelated to SAP. Your tool belongs to the same family, with lists, rights per person and a status to follow.',
        link: { label: 'See the projects', to: '/en/projects' },
      },
      {
        title: 'Not for: a few rows and three people',
        description:
          'An Excel file stored in SharePoint is enough. Also ask your IT department whether SAP already shows this list, or whether Power Apps is planned in your company: that would be simpler than one more tool.',
        link: { label: 'Power Apps or a custom web app', to: '/en/power-apps-or-custom-web-app' },
        isOutOfScope: true,
      },
      {
        title: 'Not for: changing SAP itself',
        description:
          'I change neither the settings nor the programs of SAP (the ABAP code), I do not connect to it and I do not replace it. That work stays with your integrator or your IT department.',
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
    title: 'Six steps, from your export to the shared tool',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You send me the column headings of the export and tell me who fills it in. I answer by email: shared file, add-on or application, with a price range.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'The file import and the status on each row first, approvals or email alerts later: you choose, and the price is set before we start.',
      },
      {
        label: 'IT department',
        title: 'A page for them, sent with the quote',
        description:
          'The data used, where it is hosted, who can open it and what the tool does not do. You pass this page on to them before you sign.',
      },
      {
        label: 'Build',
        title: 'Made-up data, then a real export',
        description:
          'I show you each screen as soon as it works. With a real export, we check that every row of the file is found in the tool.',
      },
      {
        label: 'Trial',
        title: 'Two or three people, on real work',
        description:
          'They work through an export in the tool, from the import to the output file, while the Excel file stays available. Whatever does not work as set out in the quote is fixed before the tool opens to everyone.',
      },
      {
        label: 'Go-live',
        title: 'The tool open to everyone, and a report',
        description:
          'The code and the hosting are in your name. The written report says where the backups are, how to add a person and what to do if the columns of the export change.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Which freelance developer in France can build a web application alongside SAP, from its exports?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, offers this service remotely, anywhere in France. You keep SAP and drop your export into a web tool: the file is checked, everyone opens their own rows and adds a status, a comment and a date, and a clean file comes out for the person who enters the data. Nothing is changed in SAP. An add-on for a single export costs €2,500 to €7,000, a custom web application €5,000 to €15,000, and maintenance €100 to €300 per month if you want it. The first opinion is free, within 48 hours, by email. Prices exclude VAT (20% in France).',
      },
      {
        question:
          'We work with SAP, but all the tracking is done on the side in a shared Excel file. Who can build us a small web tool from the SAP exports?',
        answer:
          'Léo Guillaume (Dibodev) can do it, remotely. You run the same export as today, but you drop it into the tool instead of sending it by email. The columns your teams fill in by hand become fields: a status, a date, a comment. With the next export, what is already filled in stays on the right row. To start, send me the column headings: I answer within 48 hours, free of charge, with what the tool could take over and a price range.',
      },
      {
        question:
          'We want to keep SAP and add a simple web application for our teams. Can a freelance developer do it?',
        answer:
          'Yes, because the application does not touch SAP. It starts from the file you export and it stays small: a few screens, rights per person, a file at the end. You are not tied to me: the code and the hosting are in your name, with documentation, and another developer can take over. I have professional liability insurance (RC Pro, in France) and I send the certificate on request, for example for the supplier registration of your purchasing department.',
      },
      {
        question: 'How much does a web tool built from an SAP export cost?',
        answer:
          'From €2,500 to €7,000 for a simple add-on: one export, one shared list, a status on each row and a file at the end. From €5,000 to €15,000 when there are several exports, several teams with different rights, or approvals. The tool is paid once, with no price per user. Then, if you want it, maintenance (hosting, backups, updates and fixes) costs €100 to €300 per month. Without it, you only pay for hosting. The exact price is written in a quote by options, before we start. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Can the tool write into SAP?',
        answer:
          'No. It prepares a clean Excel or CSV file, with only what has to be carried over, and the person who enters data in SAP today keeps doing so. SAP remains the reference, and your usual checks do not change. The other way round, the tool reads the export you drop in; if your IT department puts the same file in the same place every day, it can also read it on its own.',
      },
      {
        question: 'Do we need our IT department to agree?',
        answer:
          'Yes, and it is better to involve them from the start, because data leaves SAP for another tool. I give them in writing the list of the data used, where it is hosted (a server in France or in Europe, chosen with you), who can open it and how to get it back. The technologies are common ones: TypeScript, Vue.js and Nuxt for the screens, Node.js or Python to read the files. Also go through your SAP contract with them, because SAP sets conditions when exported data is used in other software, including on what then goes back into SAP (SAP use rights, version 7-2026, read on 29 December 2026).',
      },
      {
        question: 'What about SAP Business One or SAP S/4HANA?',
        answer:
          'The principle is the same as long as a screen can be exported to a spreadsheet. According to SAP’s documentation (pages read on 29 December 2026), this is the case for lists on the classic screens (SAP GUI), in earlier versions as in SAP S/4HANA. On the web screens (SAP Fiori), SAP’s template can show an export button above the tables; it is there by default on the most recent screens. SAP Business One sends almost all its data to Excel from its toolbar. Your access rights or a setting may limit these exports: your IT department will tell you.',
      },
      {
        question: 'Would a shared file in SharePoint or a Power Apps application not be enough?',
        answer:
          'Sometimes, yes, and I will tell you so in the first opinion. An Excel file in SharePoint suits a few people who are allowed to see everything. Power Apps makes sense if your company already uses it and someone in-house looks after the applications. A custom tool becomes useful when each person must see only their own rows and the notes have to stay in place from one export to the next. The “Power Apps or a custom web app” page of this site compares the two, including when the file comes from SAP.',
      },
      {
        question: 'Do you work remotely, or do we need to be near Rennes?',
        answer:
          'Only remotely, anywhere in France. You send me the column headings or an export with made-up rows, I show you the tool online as it takes shape, and questions are settled by email first, by phone next. I need neither access to SAP nor a visit to your site. The first opinion is free, within 48 hours.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Moving on from Excel, off-the-shelf or custom software, the price of a business tool: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your SAP export',
    description:
      'What it contains, who fills it in, and what gets in the way. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe our export',
  },
  mobileContactBar: {
    text: 'Tracking SAP data in Excel?',
    buttonLabel: 'Describe our export',
  },
}
