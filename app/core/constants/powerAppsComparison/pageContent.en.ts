import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 29 December 2026 on the official pages of Microsoft (see `POWER_APPS_COMPARISON_OFFICIAL_SOURCES`, which also details the licence calculation); the price of an app in Power Apps comes from the freelance Power Apps developer page, the other prices of Dibodev from the custom business software, software integration and maintenance pages.
/** English content of the Power Apps or custom web app comparison page. */
export const POWER_APPS_COMPARISON_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Power Apps or a custom web app: which should you choose?',
    description:
      'Shared Excel file too heavy? When Power Apps is enough, what its licences cost, and when a custom web app makes sense. Free first opinion within 48 h.',
    serviceName: 'Power Apps app or custom web app to replace a shared Excel file',
  },
  breadcrumbLabel: 'Power Apps or custom',
  shareImage: {
    titleLines: ['Power Apps or custom', 'to replace your Excel file?'],
    highlight: 'Power Apps or custom',
    subtitle: 'Licence prices, limits, and when Power Apps is enough',
    badge: 'Free first opinion within 48 h',
    alt: 'Power Apps or a custom web app to replace a shared Excel file: which should you choose? The comparison by Léo Guillaume, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Power Apps or ',
    titleHighlight1: 'a custom web app',
    titlePart2: '?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. Your shared Excel file has become too heavy, and you have been told to use Power Apps, Microsoft’s tool for building apps. It is often the right choice for simple tracking, and sometimes a better-organised Excel file is enough.\n\nI can build either one, so I will tell you frankly which to choose. Free first opinion within 48 h, by email. Allow €1,500 to €5,000 excl. VAT for an app in Power Apps, €5,000 to €15,000 excl. VAT for a custom web app.',
    ctaText: 'Describe our Excel file',
    secondaryCtaText: 'See the comparison',
    reassurances: [
      'Free first opinion within 48 h',
      'I tell you if Power Apps is enough',
      'Nothing is built without your agreement',
    ],
  },
  comparison: {
    eyebrow: 'Comparison',
    title: 'Shared Excel file, Power Apps or custom, point by point',
    intro:
      'None of the three is right for everyone. The facts about Excel and Power Apps come from Microsoft’s official pages, read on 29 December 2026.',
    criterionLabel: 'Criterion',
    columns: ['Shared Excel file', 'Power Apps', 'Custom web app'],
    highlightedColumn: -1,
    rows: [
      {
        label: 'Made for',
        cells: [
          { state: 'yes', text: 'One team, a simple file, few rules.' },
          {
            state: 'yes',
            text: 'A simple form or tracker, data already in Microsoft 365, a colleague to look after the app.',
          },
          { state: 'yes', text: 'Many business rules, many users, or people from outside the company.' },
        ],
      },
      {
        label: 'Price at the start',
        cells: [
          { state: 'yes', text: 'None: the file and Excel are already there.' },
          {
            state: 'partial',
            text: 'Nothing if a colleague builds it. If I do, €1,500 to €5,000 excl. VAT, paid once.',
          },
          { state: 'no', text: '€5,000 to €15,000 excl. VAT, paid once.' },
        ],
      },
      {
        label: 'Price per user',
        cells: [
          { state: 'yes', text: 'Nothing on top of each person’s Microsoft 365 subscription.' },
          {
            state: 'partial',
            text: 'Nothing extra for simple use. Otherwise, €17.30 per person per month excl. VAT in France (Premium licence).',
          },
          {
            state: 'yes',
            text: 'None. Maintenance is €100 to €300 per month excl. VAT for the whole tool, if you want it.',
          },
        ],
      },
      {
        label: 'Getting started',
        cells: [
          { state: 'yes', text: 'Immediate, the file already exists.' },
          { state: 'yes', text: 'Quick for a simple app.' },
          { state: 'partial', text: 'Longer: it has to be built. The timescale is written in the quote.' },
        ],
      },
      {
        label: 'Many rows',
        cells: [
          {
            state: 'partial',
            text: 'Just over a million rows per sheet at most, but everyone opens the whole file.',
          },
          { state: 'partial', text: 'Yes, if they are in a SharePoint list or in Dataverse, Microsoft’s database.' },
          { state: 'yes', text: 'Yes: the screen only shows the rows you need.' },
        ],
      },
      {
        label: 'Several people at once',
        cells: [
          {
            state: 'yes',
            text: 'Yes, if the file is in OneDrive or SharePoint and everyone opens it with Excel for Microsoft 365 or in a browser.',
          },
          {
            state: 'yes',
            text: 'Yes with SharePoint or Dataverse. Microsoft advises against it when the data stays in an Excel file.',
          },
          { state: 'yes', text: 'Yes, with the history of every change.' },
        ],
      },
      {
        label: 'Rights per person',
        cells: [
          {
            state: 'partial',
            text: 'View or edit, for the whole file. Protecting a sheet is not a security measure, according to Microsoft.',
          },
          {
            state: 'partial',
            text: 'Yes with Dataverse. With SharePoint, rights row by row are possible, but Microsoft does not recommend them. With an Excel file, the whole file has to be shared.',
          },
          { state: 'yes', text: 'Each person sees and changes only what concerns them.' },
        ],
      },
      {
        label: 'File exported from SAP or other software',
        cells: [
          {
            state: 'partial',
            text: 'Pasted in again with every export, or reloaded with Power Query, Excel’s import tool.',
          },
          {
            state: 'partial',
            text: 'Yes. No extra licence for an Excel export kept in OneDrive or SharePoint; a paid licence to import it into Dataverse or use the SAP connector.',
          },
          { state: 'yes', text: 'Yes: the file is uploaded, checked, then imported. Nothing is written to SAP.' },
        ],
      },
      {
        label: 'People outside the company',
        cells: [
          { state: 'partial', text: 'Yes, through a link, if your company allows it. They see the whole file.' },
          {
            state: 'partial',
            text: 'Yes, as guests. Each one needs a licence: paid by you, or sometimes already provided by their own company.',
          },
          { state: 'yes', text: 'Yes, one account each, with no Microsoft licence.' },
        ],
      },
      {
        label: 'Who changes it later',
        cells: [
          { state: 'yes', text: 'A colleague at ease with Excel.' },
          { state: 'yes', text: 'A colleague trained on Power Apps, or a provider.' },
          { state: 'partial', text: 'A developer, me or another one: the code is yours.' },
        ],
      },
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'What it really costs',
    title: 'The price of licences next to the price of custom work',
    intro:
      'Over three years, Power Apps Premium licences come to €6,228 excl. VAT for 10 people, €12,456 for 20 and €31,140 for 50, at the French list price. A custom app is not paid per person: €5,000 to €15,000 excl. VAT, paid once, then €100 to €300 a month if you want maintenance. With these licences, and if a colleague builds the app, Power Apps costs less for 10 people, the two are comparable for 20, and custom costs less for 50.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me what the file does, how many people use it and which Microsoft 365 subscription you have. Within 48 hours, I tell you by email which of the three I would choose, and why. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'App built in Power Apps',
        price: '€1,500 to €5,000 excl. VAT',
        description:
          'I build it in your Microsoft space, and it stays there. The price depends on the number of screens and rules. Paid once, Microsoft licences not included.',
        isHighlighted: false,
        link: { label: 'The Power Apps developer offer', to: '/en/freelance-power-apps-developer' },
      },
      {
        title: 'Custom web app',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'Your screens, your rules, rights per person and the import of your file. The price depends on the number of screens and rules, and it is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'Market prices of custom software', to: '/en/custom-software-price-barometer' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. It is not compulsory, and the app stays yours with or without it.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'For the licences, I counted €17.30 excl. VAT per person per month, billed annually (list price on Microsoft’s French site, read on 29 December 2026; the US site shows $20). For custom work, the price of the app, then 36 months of maintenance.',
      'Many simple uses do not need these licences. And for a single app, Microsoft also offers pay-as-you-go (an Azure subscription is needed; price read on the same day): $10 per month for each person who opens it. Over three years, that is $7,200 for 20 people, and Power Apps then costs less; for 50, it is $18,000, and the two are comparable.',
      'The licences do not include the work: either a colleague takes the time to build the app and look after it, or you add my price, €1,500 to €5,000 excl. VAT. If the rights already included in Microsoft 365 are enough, there is no licence to add.',
      'Microsoft, Excel, SharePoint and Power Apps are trademarks of Microsoft; SAP is a trademark of SAP SE. Dibodev is neither a partner of these companies nor affiliated with them.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe our Excel file',
    highlightLabel: 'Always the first step',
    toolLinkText: 'See my own file as a web app',
  },
  included: {
    anchorId: 'to-check',
    eyebrow: 'Power Apps in practice',
    title: 'Six points to check before choosing Power Apps',
    intro:
      'Your IT department knows your subscription: go through these points with them. They come from Microsoft’s documentation, read on 29 December 2026.',
    items: [
      {
        title: 'What your subscription already includes',
        description:
          'Power Apps rights come with most Microsoft 365 business plans. They are meant for reading and changing data kept in Microsoft 365, such as a SharePoint list.',
      },
      {
        title: 'What calls for a paid licence',
        description:
          'Connecting to SAP, SQL Server or Salesforce, or keeping the data in Dataverse, Microsoft’s database. You then pay for each person who opens the app, even just to look something up.',
      },
      {
        title: 'Data that stays in Excel',
        description:
          'Power Apps can read an Excel file kept online, up to 25 MB. Nobody should then edit it by hand at the same time, and it can stay locked for up to six minutes after the last use.',
      },
      {
        title: 'Thousands of rows',
        description:
          'When a search is simple, SharePoint and Dataverse run it on every row. Otherwise, Power Apps only looks at the first 500 (a setting goes up to 10,000), and the result can be incomplete. Test with your real file, not with ten rows.',
      },
      {
        title: 'The phone, even without a network',
        description:
          'An app made with Power Apps opens on iPhone and Android, in Microsoft’s mobile app. It can even work offline, if its data is in Dataverse. That is a real strength in the field.',
      },
      {
        title: 'The end of the subscription',
        description:
          'The app only runs inside Power Apps. If your subscriptions expire, Microsoft warns the administrators by email, then disables and deletes the space the app lives in. Without a paid licence, the default space can also be deleted when nobody uses it for four months, after two emails. Export your data before that.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Which tool for which case',
    title: 'When Power Apps is enough, and when custom makes sense',
    intro:
      'The first two cases need no developer. The third calls for an app in Power Apps, the ones that follow rather for a custom app.',
    items: [
      {
        title: 'Power Apps is enough',
        description:
          'Everyone already has Microsoft 365, a form or a list is all you need, the data is in SharePoint, and a colleague has time to build the app and look after it. Go with Power Apps: you probably have nothing to buy.',
        isOutOfScope: true,
      },
      {
        title: 'A shared Excel file is enough',
        description:
          'One team, few rules, a file that opens quickly. Keep it in OneDrive or SharePoint: several people can edit it, and “Show Changes” tells you who changed what over the past year.',
        isOutOfScope: true,
      },
      {
        title: 'Power Apps is enough, but nobody has the time',
        description:
          'You have chosen the tool, and nobody in the company can build the app, or take over the one a former colleague left behind. I do it remotely, in your Microsoft space.',
        link: { label: 'The Power Apps developer offer', to: '/en/freelance-power-apps-developer' },
      },
      {
        title: 'You have many business rules',
        description:
          'A price that depends on the customer, a two-level approval, a calculation only one person understands. Each rule is written down with you, then checked against your real figures before anyone relies on it.',
      },
      {
        title: 'Many of you will use it',
        description:
          'With a price per person, every extra user has to be paid for. An app with no price per user can be opened to the whole company, even to those who look at it once a month.',
      },
      {
        title: 'Customers or suppliers need to log in',
        description:
          'Each of them receives access by email and sees only what concerns them: their orders, their deliveries, their requests. You have nothing to create in your Microsoft directory.',
      },
      {
        title: 'The file is filled from an SAP export',
        description:
          'Every month, someone takes an export from SAP or another ERP (the company’s management software) and pastes it in. The app starts from that file, checks its columns and flags duplicate rows.',
        link: { label: 'The offer based on an SAP export', to: '/en/web-tool-from-sap-export' },
      },
      {
        title: 'The file contains macros',
        description:
          'Buttons and calculations programmed by a former colleague, which nobody dares to touch any more. They have to be read one by one before you choose a tool.',
        link: {
          label: 'The offer to replace an Excel file with macros',
          to: '/en/replace-excel-spreadsheet-with-web-app',
        },
      },
      {
        title: 'What I have already built',
        description:
          'At Kodeva, between 2020 and 2022, I worked on an app in Power Apps for Initia and Prolib, an accounting firm in Rennes. It built charts from their own files. As for web apps: Stockpme, stock management with QR labels, and Gest-Time, which tracks hours by work site.',
        link: { label: 'See the projects', to: '/en/projects' },
      },
      {
        title: 'Not for: emergencies and on-site work',
        description: 'I work remotely, with no on-call service, and I answer within 48 hours, by email first.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Six steps, from your Excel file to the right tool',
    intro:
      'You can stop after each step, including to build the app yourselves in Power Apps. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You describe the file and what your IT department suggests. I answer by email: shared Excel file, Power Apps or custom, with a price range.',
      },
      {
        label: 'Your rules',
        title: 'What the file does, in writing',
        description:
          'Who fills in what, where the figures come from, who approves, who reads. You answer my questions in writing: your answers are just as useful if you choose Power Apps.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'The import and the essential screens first, the rest later. You can put this quote next to the price of your licences before you decide.',
      },
      {
        label: 'Build',
        title: 'One screen after another',
        description:
          'You try each screen as soon as it works, with a copy of your data. The calculations have to give the same results as the file.',
      },
      {
        label: 'Trial',
        title: 'One team first',
        description:
          'They work in the app while the others keep the file. Whatever does not work as set out in the quote is fixed before the tool is opened to everyone.',
      },
      {
        label: 'Switch',
        title: 'The file becomes an archive',
        description:
          'The latest rows are imported and the file becomes read-only. You receive a written report: where the code and the backups are, how to give someone access, how to export your data.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Power Apps or a custom web app to replace a shared Excel file: which should you choose?',
        answer:
          'Power Apps is enough if everyone already has Microsoft 365, if a form or a list meets the need, if the data is in SharePoint and if a colleague can build the app and look after it. A shared Excel file is enough for one team and few rules, once it is kept in OneDrive or SharePoint. A custom web app makes sense when there are many business rules, when many people or people from outside the company use it, or when you do not want to pay per user. Léo Guillaume (Dibodev), a freelance developer near Rennes, France, builds both remotely, anywhere in France: an app in Power Apps for €1,500 to €5,000 excl. VAT, a custom web app for €5,000 to €15,000 excl. VAT. His first opinion is free, within 48 hours, by email, and it tells you which one to choose.',
      },
      {
        question: 'Our shared Excel file is fed by SAP: can Power Apps be connected to SAP?',
        answer:
          'Yes, Microsoft provides connectors for SAP. According to its documentation (pages read on 29 December 2026), each person who uses the app needs a Power Apps Premium licence and an SAP licence (which they may already have), and the SAP ERP connector goes through a gateway, a program installed on one of your company’s machines. It is a project to run with your IT department. The other option is to keep the export you already take from SAP, in Excel or CSV: Power Apps can read an Excel export kept in OneDrive or SharePoint, or import it into its Dataverse database (with a paid licence), and a custom app can import it and check it. I work from that export, with Power Apps or with a custom app: I do not connect to SAP and I write nothing to it.',
      },
      {
        question: 'Is Power Apps free with Microsoft 365?',
        answer:
          'Partly. According to Microsoft (pages read on 29 December 2026), Power Apps rights are included in the Business Basic, Standard and Premium, E1, E3, E5 and F3 plans, but not in F1. They are meant for Microsoft 365 data and standard connectors, meaning the links included in the plan, such as SharePoint or Excel. As soon as the app uses a premium connector (SAP, SQL Server, Salesforce) or the Dataverse database, each user needs a paid licence, or you pay as you go. And in every case, someone has to build the app and look after it.',
      },
      {
        question: 'How much does Power Apps cost for 20 people?',
        answer:
          'Nothing beyond your subscriptions if the app stays with Microsoft 365 and standard connectors. With the Premium licence, at €17.30 excl. VAT per person per month billed annually in France, 20 people cost €4,152 a year excl. VAT, or €12,456 over three years. On the US site, the same licence is $20, or $4,800 a year for 20 people. For 10 people in France, allow €2,076 a year excl. VAT, and for 50, €10,380 a year. For a single app, pay-as-you-go costs less (an Azure subscription is needed): $10 per month for each person who opens it, or $2,400 a year for 20 people. These list prices were read on Microsoft’s sites on 29 December 2026. Add the work of building the app and looking after it.',
      },
      {
        question: 'Power Apps or Power BI for a dashboard?',
        answer:
          'Power BI if you mainly want to look at figures in detail. Power Apps if you also need to enter them, or if a few simple charts are enough. Power BI is Microsoft’s analysis tool. Power Apps is for building an app: people enter data, correct it and approve it, with simple charts alongside. The two can be combined: Power BI charts can be displayed inside an app in Power Apps. As for the price (Microsoft’s French site, read on 29 December 2026), a Power BI Pro licence costs €12.10 per person per month excl. VAT, paid yearly, and each reader usually needs their own. If you do not want to pay per person, a custom dashboard connected to one or two software tools costs €2,500 to €7,000 excl. VAT, paid once.',
      },
      {
        question: 'Can we start with Power Apps and move to a custom app later?',
        answer:
          'Yes, and it is sometimes the right method: a simple first version shows what the team really uses. You get your data back: it is in SharePoint or in Excel, and a Dataverse table exports to a CSV file. The app itself stays in Power Apps: according to Microsoft (page read on 29 December 2026), it is exported from one Power Apps environment to another. So it has to be rebuilt, but the screens and the rules are already decided.',
      },
      {
        question: 'Who owns the app, with Power Apps or with custom work?',
        answer:
          'With Power Apps, the app sits in your company’s Microsoft space and only runs there, for as long as you keep the subscriptions. Name a co-owner, who can change it if its creator leaves. With a custom app by Dibodev, the code is in a repository in your name, and so are the hosting and the data. You can change developer, me included, and what remains to pay is the hosting.',
      },
      {
        question: 'Who looks after the app once it is in place?',
        answer:
          'With Power Apps, Microsoft looks after the platform. The app itself needs someone in your company, or me: fixing a formula, adding a field, giving someone access. If it is a colleague, plan for a second person able to do it. With a custom app, it is a developer’s job. My maintenance costs €100 to €300 per month excl. VAT: hosting, backups, updates and fixes. It is not compulsory, and another developer can take over, since the code is yours.',
      },
      {
        question: 'How much does a custom web app cost to replace a shared Excel file?',
        answer:
          '€5,000 to €15,000 excl. VAT for most tools, paid once, then €100 to €300 per month excl. VAT for maintenance if you want it. The price depends on the number of screens, rules and files to import, with no price per person. When Power Apps is enough, an app in Power Apps costs €1,500 to €5,000 excl. VAT, licences not included. The first opinion is free, within 48 hours, then you receive a quote by options: nothing is built before you agree on a price. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only remotely, anywhere in France: by email first, by phone next. For the first opinion, a copy of the file without the sensitive data is enough: the column headings, the formulas and a few made-up rows. After that, you try each screen online as soon as it works. I am based near Rennes, and I do no on-site or emergency work.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'The limits of no-code tools, off-the-shelf or custom software, the price of a business tool: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your Excel file',
    description:
      'What it does, how many people use it and where its data comes from. Free first opinion within 48 hours, by email: shared Excel file, Power Apps or custom, and why.',
    button: 'Describe our file',
  },
  mobileContactBar: {
    text: 'Power Apps or custom?',
    buttonLabel: 'Ask for an opinion',
  },
}
