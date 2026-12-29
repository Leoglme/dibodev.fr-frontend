import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: Microsoft "Access specifications", "Access Services in SharePoint Roadmap" and lifecycle pages (see `ACCESS_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const ACCESS_MIGRATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Replace an Access database with a web app: who, what price?',
    description:
      'Old Access database or Excel macro workbook? Léo Guillaume, freelance, replaces it with a web app for €5,000 to €15,000. Free first opinion within 48 h.',
    serviceName: 'Replacement of a Microsoft Access database or an Excel macro workbook with a custom web application',
  },
  breadcrumbLabel: 'Replace an Access database',
  shareImage: {
    titleLines: ['Does your business run on Access?', 'I move it to the web'],
    highlight: 'I move it to the web',
    subtitle: 'Data, forms and reports carried over, access from a browser',
    badge: 'Free first opinion within 48 h',
    alt: 'Does your business run on an Access database? Léo Guillaume replaces it with a web app, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Does your business run on an old Access database? ',
    titleHighlight1: 'I replace it',
    titlePart2: ' with a web app',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I replace Access databases and large Excel macro workbooks with web applications, remotely, anywhere in France. I carry over your tables and your data, the forms and reports you actually use, I add per-person access rights and automatic backups, and the tool opens in a browser, at the office as well as on the road. It starts with a free first opinion within 48 hours, by email; custom business software costs €5,000 to €15,000 for most tools of small and medium businesses, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Describe my Access database',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Your data carried over and tested',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what your database does',
    intro:
      'I cannot price the replacement of a database without seeing it: everything depends on the number of tables, forms, reports and people who use it. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the file, or a few screenshots of the tables, forms and reports. Within 48 hours, I tell you by email what I see, what needs to be carried over, and whether off-the-shelf software would do better than a custom build. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom web application',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'That is the price of most tools of small and medium businesses. It depends on the number of screens, users and links with your other software, and it is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'Market prices of custom software', to: '/en/custom-software-price-barometer' },
      },
      {
        title: 'Add-on connected to off-the-shelf software',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'When off-the-shelf software does most of what the database did, and there is still a gap to fill: a small custom tool connected to that software, paid once.',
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
      'If your database does something very common (invoices, stock, scheduling, customer file), I will tell you in the first opinion whether off-the-shelf software is enough: you do not necessarily need a custom build.',
      'These are guide prices, not a quote: the price of your tool is written in the quote by options, after seeing the database.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my Access database',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write my specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every project',
    title: 'What does not change, whatever the database',
    intro:
      'Replacing an Access database means touching the data the business has run on for years. Hence these precautions.',
    items: [
      {
        title: 'Nothing is built before you agree',
        description:
          'The first opinion and the inventory are a reading. The work starts when you have said yes to a price.',
      },
      {
        title: 'Your data carried over, then checked',
        description:
          'The data is first carried over from a copy of the database. We compare the figures before and after, table by table, before touching anything else.',
      },
      {
        title: 'We sort before carrying over',
        description:
          'A fifteen-year-old database holds forms and reports nobody opens any more. We keep the ones that are used: it costs less and the tool stays simple.',
      },
      {
        title: 'Old and new side by side',
        description:
          'For a period we set together, the Access database stays available. You switch over when the team is comfortable with the new tool.',
      },
      {
        title: 'The code and the data stay yours',
        description:
          'The code is stored in a repository in your name, the data can be exported whenever you want, the Excel exports are kept. You can change developer whenever you want, me included.',
      },
      {
        title: 'Written report',
        description:
          'What was carried over, what was left aside and why, where the backups are and how to give access to a new person, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business that runs part of its activity on an Access database, or on an Excel macro workbook that has grown too big.',
    items: [
      {
        title: 'The database was built fifteen years ago by someone who left',
        description:
          'A resourceful employee built it, it works, but nobody knows how to change it any more. Every new need ends up in an Excel file next to it.',
      },
      {
        title: 'One computer, or a file on the network',
        description:
          'The database opens on one office computer, or from a shared folder. When several people open it at the same time, it slows down or gets corrupted. And from home, a work site or a phone, nobody can reach it.',
      },
      {
        title: 'An Excel macro workbook that acts as software',
        description:
          'One tab per year, macros nobody dares to touch, a file emailed from one person to the next. It is replaced the same way.',
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Access still exists, but your version may no longer be supported',
        description: `Access is still sold and supported in Microsoft${NBSP}365 (Microsoft pages read on 14 December 2026). However, if your Access was installed with Office${NBSP}2016 or Office${NBSP}2019, those versions have had no fixes since 14 October 2025.`,
        link: { label: 'The end-of-support calendar', to: '/en/software-end-of-life-calendar' },
      },
      {
        title: 'You also want a dashboard',
        description:
          'Once the data lives in a real application, the business figures can show in the same place as those of your other software.',
        link: { label: 'The custom dashboard offer', to: '/en/custom-business-dashboard' },
      },
      {
        title: 'Not for: a database used by one person',
        description:
          'If one person uses it, on one computer, with little data and no need for remote access, Access does the job very well. I will tell you in the first opinion rather than sell you a custom build.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: a need covered by off-the-shelf software',
        description:
          'Invoicing, accounting, payroll: off-the-shelf software often does better than a custom tool, and for less. If so, I tell you and help you move your data into it.',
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
    title: 'Six steps, from your Access database to the web app',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You send me the file or screenshots, and tell me who uses it and for what. I answer by email: what needs to be carried over, the simplest route, a price range.',
      },
      {
        label: 'Inventory',
        title: 'What is used, what is not',
        description:
          'Tables, forms, reports, macros and queries reviewed with you. We note the ones used every week and the ones nobody opens any more.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'What is essential to replace the database, what can wait, what would be a plus: you choose, and the price is set before we start.',
      },
      {
        label: 'Build',
        title: 'The application, then the data on a copy',
        description:
          'I build the tool in stages and show you each stage. The data is first carried over from a copy of the database, and the figures are compared with the original.',
      },
      {
        label: 'Side by side',
        title: 'Old and new run together',
        description:
          'Your team uses the new tool while the Access database stays available. What is missing or gets in the way is fixed before the switch-over.',
      },
      {
        label: 'Switch-over',
        title: 'One last data transfer, then the report',
        description:
          'The latest data is carried over, the old database is archived, and you receive a written report of what was done.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'Our business runs on an old Access database (or a large Excel workbook with macros): who can replace it with a web app, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, replaces Access databases and Excel macro workbooks with web applications, remotely, anywhere in France. I carry over the tables and the data, the most used forms and reports, I add per-person access rights and automatic backups, and the tool opens in a browser. Custom business software costs €5,000 to €15,000 for most tools of small and medium businesses, on a quote by options. The first opinion is free, within 48 hours, by email. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Can an Access database be turned into a web app?',
        answer:
          'Yes, but not in one click. The tables and the data carry over. The forms and reports do not convert: I rebuild the ones you actually use. Microsoft also has a tool that exports Access data to Dataverse (page read on 29 December 2026): you keep opening it in Access, and the web screens are then built with Power Apps, under licence.',
      },
      {
        question: 'Has Microsoft abandoned Access?',
        answer: `No. Access is still part of Microsoft${NBSP}365, and its “Access specifications” page (read on 14 December 2026) covers Access for Microsoft${NBSP}365, 2024, 2021, 2019 and 2016. What Microsoft stopped are the Access web apps hosted in SharePoint Online: no new apps since June 2017, the last ones shut down in April 2018. Access desktop databases (.accdb) were not affected. If you replace your database, it is for remote access, team work and maintenance, not because Access is going away.`,
      },
      {
        question: 'What are the limits of an Access database?',
        answer: `According to Microsoft (“Access specifications” page, read on 14 December 2026), an Access database is limited to 2${NBSP}GB, minus the space of the system objects, and to 255 concurrent users. These are theoretical limits. In a small business, what gets in the way usually comes much earlier: access from outside the office, sharing a file over the network, and the fact that nobody knows how to change the database any more.`,
      },
      {
        question: 'Do all the forms and reports need to be carried over?',
        answer:
          'No, and that is often where you save money. We take stock together and keep the ones that are really used. The others are listed in the report: if someone needs one later, we add it.',
      },
      {
        question: 'What about our Excel exports?',
        answer:
          'They are kept. A web application can produce the same lists as an Excel file, for your accountant or for your own calculations.',
      },
      {
        question: 'What happens to the old database during the project?',
        answer:
          'It keeps working. I work on a copy, and for a period we set together, the old and new tools run side by side. The switch-over happens when the team is ready, with one last data transfer.',
      },
      {
        question: 'Wouldn’t off-the-shelf software do the job?',
        answer:
          'Sometimes, yes. For invoicing, accounting or payroll, off-the-shelf software is often the right choice. A custom application is justified when your database does something specific to your trade. I tell you in the first opinion, and if off-the-shelf software does most of it, an add-on connected to it costs €2,500 to €7,000.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. For the first opinion, the file or a few screenshots are enough.',
      },
      {
        question: 'How much does the tool cost once it is in place?',
        answer:
          'The application is paid once. Afterwards, if you wish, maintenance (hosting, backups, updates and fixes) costs €100 to €300 per month depending on the tool. All my public prices are on the pricing page.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Leaving Excel, choosing between off-the-shelf and custom software, the price of a business tool, the limits of no-code: what I have written on these topics.',
  },
  contactCta: {
    title: 'Describe your Access database to me',
    description:
      'What it does, how many people use it, and what bothers you. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my Access database',
  },
  mobileContactBar: {
    text: 'Does your business run on Access?',
    buttonLabel: 'Describe my database',
  },
}
