import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 29 December 2026: the PC SOFT online documentation on HFSQL exports, WEBDEV and licences (see `WINDEV_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
/** English content of the WinDev migration service page. */
export const WINDEV_MIGRATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can rebuild WinDev software as a web app in France?',
    description:
      'Is your in-house software written in WinDev? Léo Guillaume (Dibodev) rebuilds it as a web app, step by step, €5,000 to €15,000 excl. VAT. Free first opinion.',
    serviceName:
      'Rebuilding WinDev software as a custom web app, step by step, or adding a web tool next to it, with the data carried over',
  },
  breadcrumbLabel: 'Replace a WinDev application',
  shareImage: {
    titleLines: ['Your WinDev software', 'as a web app'],
    highlight: 'as a web app',
    subtitle: 'A tool next to it, or all of it, module by module',
    badge: 'Free first opinion within 48 h',
    alt: 'Which freelance developer in France can rebuild WinDev software as a web app? Léo Guillaume rebuilds it step by step, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Your WinDev software ',
    titleHighlight1: 'as a web app',
    titlePart2: ', step by step',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. Your in-house WinDev software keeps the company running, but it was made for the office computers. I build what comes next on the web: a tool next to it, or all of it, one module after another.\n\nFree first opinion within 48 h, by email, even if the answer is to stay on WinDev. A tool next to it costs €2,500 to €7,000 excl. VAT, a web app €5,000 to €15,000 excl. VAT, with a quote by options.',
    ctaText: 'Describe my software',
    secondaryCtaText: 'Compare the three options',
    reassurances: [
      'Free first opinion within 48 h',
      'Your current software keeps running',
      'Nothing is built without your agreement',
    ],
  },
  comparison: {
    eyebrow: 'Before you decide',
    title: 'WinDev, WebDev or a web app: it all depends on your team',
    intro:
      'None of the three options is right for everyone. WebDev is the web tool from PC SOFT, the publisher of WinDev: what the table says about it comes from the PC SOFT online documentation, read on 29 December 2026.',
    criterionLabel: 'Criterion',
    columns: ['Stay on WinDev', 'Move to WebDev', 'Custom web app'],
    highlightedColumn: -1,
    rows: [
      {
        label: 'When to choose it',
        cells: [
          { state: 'yes', text: 'Everything happens in the office, and someone can still change the software.' },
          { state: 'yes', text: 'Your team writes WLanguage, the language of WinDev, and wants to keep it.' },
          { state: 'yes', text: 'The software has to open anywhere, and nobody in your company writes WLanguage.' },
        ],
      },
      {
        label: 'Where the software opens',
        cells: [
          {
            state: 'partial',
            text: 'On the computers where it is installed, usually under Windows. For phones, PC SOFT has WinDev Mobile.',
          },
          { state: 'yes', text: 'In a browser, in the office or elsewhere.' },
          { state: 'yes', text: 'In a browser, in the office or elsewhere.' },
        ],
      },
      {
        label: 'Who can change it',
        cells: [
          { state: 'partial', text: 'Someone who writes WLanguage, in your team or at a provider.' },
          { state: 'partial', text: 'Someone who writes WLanguage and knows WebDev.' },
          { state: 'partial', text: 'A web developer, me or another one: the code is in your name.' },
        ],
      },
      {
        label: 'What you pay',
        cells: [
          {
            state: 'partial',
            text: 'What your contract says, plus the changes you ask for. Before a renewal, ask PC SOFT for a written quote.',
          },
          {
            state: 'partial',
            text: 'A licence that includes WebDev (yours may already do so), the subscription for its server, and the time to adapt the screens.',
          },
          {
            state: 'partial',
            text: '€5,000 to €15,000 excl. VAT, paid once (more beyond a few modules), then hosting only, or maintenance at €100 to €300 a month excl. VAT.',
          },
        ],
      },
      {
        label: 'Your WinDev code',
        cells: [
          { state: 'yes', text: 'It stays as it is.' },
          {
            state: 'partial',
            text: 'A wizard turns your windows into web pages; whatever does not exist on the web has to be redone.',
          },
          { state: 'no', text: 'It is not converted. It is used to find your calculation rules.' },
        ],
      },
      {
        label: 'Your data',
        cells: [
          { state: 'yes', text: 'It stays where it is.' },
          { state: 'yes', text: 'The database description can be shared between WinDev and WebDev.' },
          { state: 'partial', text: 'Exported, checked, then imported into a new database.' },
        ],
      },
      {
        label: 'Moving step by step',
        cells: [
          { state: 'yes', text: 'One change at a time.' },
          { state: 'yes', text: 'PC SOFT advises converting one or two windows first.' },
          { state: 'yes', text: 'One module after another, or just one if that is enough.' },
        ],
      },
      {
        label: 'Devices plugged into the computer',
        cells: [
          { state: 'yes', text: 'Scanner, scales, label printer: nothing changes.' },
          {
            state: 'partial',
            text: 'Scanner and Bluetooth do not carry over on their own: they need separate development.',
          },
          {
            state: 'partial',
            text: 'The same limit, as it also runs in a browser: to be checked before the quote. This part can stay in WinDev.',
          },
        ],
      },
      {
        label: 'For your team',
        cells: [
          { state: 'yes', text: 'No habits to change.' },
          { state: 'partial', text: 'Pages built from your current windows.' },
          { state: 'partial', text: 'New screens to get used to.' },
        ],
      },
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'Start small, or rebuild it all in stages',
    intro:
      'There are two ways in: a web tool for a single need, or a rebuild module by module (scheduling, then quotes, then stock). The first opinion is free and tells you which one I would choose. Then you receive a quote by options. These are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me what the software does, how many people use it and what is missing. A few screenshots are enough, without real customer data. Within 48 hours, I tell you by email whether to keep it, add a tool to it or rebuild it, with a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom web app',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'It takes the place of the software: the screens you use, your rules, your reports (the lists and documents you print), your data. This is the price of the whole tool when it has a few modules, not of each module. It depends on the number of screens and calculation rules, and it is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'Market prices of custom software', to: '/en/custom-software-price-barometer' },
      },
      {
        title: 'A web tool next to it',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'You keep WinDev and one thing is missing: looking up a record on a phone, entering data from a work site, giving a customer access. The tool starts from an export of your data, and it is paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. Larger changes are priced separately. The app stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'Beyond a few modules, or with invoicing and accounting, the price goes above these figures. In that case, I suggest starting with a single module, priced separately, and deciding on the rest afterwards.',
      'What raises the price: many calculation rules, reports or types of user, untidy data, a device plugged into the computer.',
      'The terms of your WinDev licences are set out in your contract, and the publisher, PC SOFT, can confirm them.',
      'WINDEV, WEBDEV and HFSQL are trademarks of PC SOFT. Dibodev is neither a partner of PC SOFT nor affiliated with PC SOFT.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my software',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write my specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'During the transition',
    title: 'Moving to the web without breaking everything',
    intro: 'For a while, WinDev and the web run side by side. Here is what I do so that nobody gets lost.',
    items: [
      {
        title: 'Each piece of data is changed in one place only',
        description:
          'A customer record is changed in WinDev or on the web, never in both: the rule is written with you, for each type of data, before we start. If WinDev has to show what is entered on the web, we first check that it can import it. Without this rule, you end up with two addresses for the same customer.',
      },
      {
        title: 'Your rules written in plain language',
        description:
          'Software that has grown for years contains calculations and special cases that nobody wrote down. We look for them together in the screens, the reports and the code, if you have it. You confirm them, and you keep the list.',
      },
      {
        title: 'Your data compared before and after',
        description:
          'The import is first done on a copy. We compare the number of records and the totals with those of WinDev, and I correct whatever does not add up.',
      },
      {
        title: 'You only leave a module once it is replaced',
        description:
          'The team stops using a WinDev module when the new one gives the same results, not before. The other modules carry on. Those that read its data are identified before the quote: if one of them cannot import it, we replace both together.',
      },
      {
        title: 'One account per person',
        description:
          'Everyone sees what concerns them: the work site its records, the workshop its schedule, management everything. When someone leaves the company, you close their access yourself, the same day.',
      },
      {
        title: 'The software no longer depends on one person',
        description:
          'The code sits in a repository in your name, the hosting is in your name, and documentation explains how it all works. Another web developer can take over from me whenever you like.',
        link: { label: 'Is Dibodev reliable? What you can check', to: '/en/is-dibodev-reliable' },
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Your situation',
    title: 'Where to start, depending on what is missing',
    intro:
      'A small or mid-sized company in France, or the French branch of a group, whose in-house software was written in WinDev years ago, by an employee or a provider, and is used every day.',
    items: [
      {
        title: 'Data is entered away from the office',
        description:
          'Hours noted in a notebook, a form filled in at a customer’s, and everything is retyped in the evening. With a web tool next to the software, the data is entered on the spot and comes out as an Excel file. If it has to go back into WinDev, we first look at what your software can import.',
      },
      {
        title: 'Your customers ask where things stand',
        description:
          'An online space shows each of them their own progress and documents. Nobody enters your software: the space only displays what you chose to export.',
        link: { label: 'The customer portal offer', to: '/en/customer-portal-development' },
      },
      {
        title: 'The software is in French, part of the team is not',
        description:
          'A web app can show the same screens in English and in French, depending on the person. The trade terms are agreed with you once, so that everyone uses the same words.',
      },
      {
        title: 'The person who wrote it is leaving',
        description:
          'Before they go, ask them for four things: the complete WinDev project (with the code as a PDF if possible), the database description (the .WDD file), the access details for the data, and a demonstration of the trickiest calculations. If they have already left, the running software is still a good starting point.',
      },
      {
        title: 'Your licences are coming up for renewal',
        description:
          'It is a good time to take stock. Before you sign, ask PC SOFT for a written quote for your software. On your side, write down what the team still uses, what it lacks and who can change it: you can then compare without rushing.',
      },
      {
        title: 'You want to see it before you write to me',
        description:
          'If you can get a list out of your software in Excel or CSV (a text file in columns), drop it into the free tool on this site. It appears straight away as a web app, in your browser: the file is not sent anywhere.',
        link: { label: 'See my file as a web app', to: '/en/tools/excel-to-web-app' },
      },
      {
        title: 'A scanner or scales are plugged into the computer',
        description:
          'A browser cannot always reach what is plugged into the computer. If you leave WinDev for good, this part can become a small program installed on that computer.',
        link: { label: 'The Windows and Mac software offer', to: '/en/custom-desktop-software-windows-mac' },
      },
      {
        title: 'What I have already built',
        description:
          'Web apps: Stockpme, for stock management with QR labels; Gest-Time, for hours by work site; a driving school app, with the lesson schedule. I also worked on Izidoor, a booking platform for sports and leisure. None of them started from WinDev software.',
        link: { label: 'See the projects', to: '/en/projects' },
      },
      {
        title: 'Not for: changing your WinDev software',
        description:
          'I do not touch the WinDev code: no fixes, no new windows. I start from what your software does and from its data, to build what comes next on the web.',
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
    title: 'Six steps, from your WinDev software to the first web module',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You describe the software and what is missing. I answer by email: which of the three ways I would choose, why, and a price range.',
      },
      {
        label: 'Export test',
        title: 'Does the data come out properly?',
        description:
          'We get one or two lists out of your software, and I check that they read well: accents, dates, amounts, missing rows. It is better to know before the quote.',
      },
      {
        label: 'Inventory',
        title: 'Screens, reports, rules',
        description:
          'You give me the list of what is still used, and I ask the questions that are missing. What nobody opens any more is not rebuilt.',
      },
      {
        label: 'Quote by options',
        title: 'One line per module',
        description:
          'The most useful module first, the others later. Each line has its price and its delivery time, in writing before we start, and you choose.',
      },
      {
        label: 'First module',
        title: 'Two or three people first',
        description:
          'The module, or the tool next to your software, is tried by a few people on a copy of the data. Anything that does not work as described in the quote is fixed before the whole team starts.',
      },
      {
        label: 'What comes next',
        title: 'The next module, or nothing',
        description:
          'You carry on, you pause, or you keep both tools. At the end of each module, you receive a written report: what has changed, where the code and the backups are.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Which freelance developer in France can rebuild WinDev software as a web app?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, can rebuild WinDev software as a custom web app, remotely, anywhere in France. He starts from what the software does (screens, printed documents, calculation rules) and from its data, then builds the app one module after another, while WinDev keeps running. He does not work on the existing WinDev code. A web app costs €5,000 to €15,000, a web tool added next to the software €2,500 to €7,000, and maintenance €100 to €300 per month if you want it. The first opinion is free, within 48 hours, by email. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Our in-house software is written in WinDev. Who can rebuild it as a web app, step by step?',
        answer:
          'Léo Guillaume (Dibodev) can, remotely. He starts with the module you need most away from the office: two or three people try it, then the whole team uses it. We move on to the next one if you wish, and you can stop after each of them. Your WinDev software keeps running until the last one. In the meantime, each piece of data is changed in one place only, in WinDev or on the web, so that the two never contradict each other.',
      },
      {
        question: 'Our software is in WinDev. Who can add a web app next to it, without rebuilding everything?',
        answer:
          'Léo Guillaume (Dibodev) can add a web tool next to your WinDev software, without touching the software itself. The tool answers a single need: looking up a record on a phone, entering data from a work site, giving a customer access. It starts from an export of your data, repeated as often as needed. What is entered on the web comes out as an Excel or CSV file; to get it into WinDev, your software must be able to import a file, and we check that before the quote. Allow €2,500 to €7,000 excl. VAT, paid once.',
      },
      {
        question: 'Can we get our data out of HFSQL?',
        answer:
          'Yes, and there are several ways to do it. HFSQL is the database made by PC SOFT, the publisher of WinDev. According to its online documentation (read on 29 December 2026), ODBC and OLE DB drivers, two common bridges between programs, let another program read this database. WinDev also has functions that export a data file to CSV, Excel, XML or JSON, and its WDMap tool exports the records on display, except with an HFSQL Client/Server database. Depending on the case, you need the .WDD file that describes the database and the data folder, or the server address, an account and its password. I check a first export before the quote.',
      },
      {
        question: 'Should we move to WebDev instead?',
        answer:
          'Yes, if your team already writes WLanguage, the language of WinDev, and wants to keep it. WebDev is the web tool from the same publisher, PC SOFT. According to its documentation (read on 29 December 2026), a WebDev project can share the database description, procedures, reports and queries with WinDev, and a wizard turns windows into web pages. Some functions do not exist on the web and have to be redone, and you need a licence that includes WebDev, plus the subscription for its server. If nobody in your company writes WLanguage, compare it with a custom web app, which another web developer will be able to change later.',
      },
      {
        question: 'What happens to the WinDev code?',
        answer:
          'It is not converted: the web app is written from scratch. The code is used to find the rules, along with the screens and the reports: how a price is calculated, when an alert goes out, why one case is handled differently. You confirm each rule before it is carried over. If you no longer have the code, we start from the running software and the people who use it. Keep the WinDev project as an archive, with a copy of the database.',
      },
      {
        question: 'How much does it cost to rebuild WinDev software?',
        answer:
          'A custom web app costs €5,000 to €15,000 for a whole tool with a few modules, with a quote by options. A web tool added next to the software, for a single need, costs €2,500 to €7,000, paid once. Maintenance, if you want it, costs €100 to €300 per month. Beyond a few modules, or with invoicing and accounting, the price goes above these figures: we then start with a single module, priced separately. These prices exclude VAT (20% in France), and the first opinion is free.',
      },
      {
        question: 'How long does it take to rebuild WinDev software?',
        answer:
          'The delivery time is written in the quote, module by module. It depends on the number of screens and rules, the state of the data, and the time your team can give to answer questions and try things out. I do not give one before I have seen what the software does. As we move forward by modules, you use the first one without waiting for all the rest.',
      },
      {
        question: 'Do you work remotely, and what do you need to get started?',
        answer:
          'Yes, I work only remotely, anywhere in France. We talk by email first, by phone next. For the first opinion, I need the list of what the software does, the number of people who use it, what is missing and a few screenshots without real customer data. After that, a copy of the data and, if you have it, the WinDev code, preferably as a PDF. The web app does not have to be installed: your computers open it in a browser.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Off-the-shelf or custom software, the price of a business tool, working without a connection: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your WinDev software',
    description:
      'What it does, how many people use it, and what is missing. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my software',
  },
  mobileContactBar: {
    text: 'Is your software in WinDev?',
    buttonLabel: 'Describe my software',
  },
}
