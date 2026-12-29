import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 29 December 2026 on the official pages of Microsoft (see `FREELANCE_POWER_APPS_DEVELOPER_SERVICE_OFFICIAL_SOURCES`); the price of an app in Power Apps is set on this page, the other prices come from the custom business software and maintenance pages; the Prolib charts were described by the owner of the site on 29 December 2026, the other Kodeva and PrePeers facts are those of the about page.
/** English content of the freelance Power Apps developer service page. */
export const FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Freelance Power Apps developer in France, working remotely',
    description:
      'A Power Apps app for your team, €1,500 to €5,000 excl. VAT, or a takeover of the one a former colleague built. Free first opinion within 48 h, by email.',
    serviceName:
      'Freelance Power Apps developer: building, taking over and fixing apps for companies that use Microsoft 365',
  },
  breadcrumbLabel: 'Power Apps developer',
  shareImage: {
    titleLines: ['Freelance Power Apps developer', 'for your company'],
    highlight: 'Power Apps',
    subtitle: 'Built or taken over in your Microsoft 365, at a price set in the quote',
    badge: 'Free first opinion within 48 h',
    alt: 'Which freelance Power Apps developer can build an app for your company? Léo Guillaume, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Freelance Power Apps developer ',
    titleHighlight1: 'for your company',
    titlePart2: '',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. You need an app in Power Apps, and nobody in your company has time to build it. Or you already have one, and the person who made it has left. I build it or take it over, remotely.\n\nFree first opinion within 48 h, by email. A new app costs €1,500 to €5,000 excl. VAT, paid once, with a quote by options.',
    ctaText: 'Describe my need',
    secondaryCtaText: 'See the prices',
    reassurances: [
      'Free first opinion within 48 h',
      'The app stays in your Microsoft 365',
      'Nothing is built without your agreement',
    ],
  },
  comparison: {
    eyebrow: 'The first choice to make',
    title: 'Where to keep the data of your app',
    intro:
      'A Power Apps app displays data kept somewhere else: in an Excel file, in a SharePoint list (an online table in Microsoft 365) or in Dataverse (Microsoft’s database). This choice decides which licences you pay for and who can see what, so we make it together at the start. The answers come from Microsoft’s official pages, read on 29 December 2026.',
    criterionLabel: 'Criterion',
    columns: ['Excel file', 'SharePoint list', 'Dataverse'],
    highlightedColumn: -1,
    rows: [
      {
        label: 'Choose it when',
        cells: [
          { state: 'yes', text: 'The file already exists and you want to start quickly.' },
          { state: 'yes', text: 'Your data fits in a simple list: requests, an inventory, a team tracker.' },
          { state: 'yes', text: 'Your tables are linked to each other, or access rights have to be precise.' },
        ],
      },
      {
        label: 'No extra licence',
        cells: [
          { state: 'yes', text: 'Yes, if your Microsoft 365 subscription includes Power Apps.' },
          { state: 'yes', text: 'Yes, on the same condition.' },
          { state: 'no', text: 'No: a paid licence for each person who opens the app, or pay as you go.' },
        ],
      },
      {
        label: 'Several people at once',
        cells: [
          { state: 'partial', text: 'To read, yes. To write at the same time, Microsoft advises against it.' },
          { state: 'yes', text: 'Yes. If two people change the same row, the app can warn the second one.' },
          { state: 'yes', text: 'Yes, with the same warning.' },
        ],
      },
      {
        label: 'A lot of rows',
        cells: [
          { state: 'no', text: 'No: the app usually stops at the first 500 rows, 10,000 with a setting.' },
          {
            state: 'partial',
            text: 'Sorting or a simple filter covers the whole list. Looking for a word in the middle of a text stops at the first 500 rows, 10,000 with a setting.',
          },
          { state: 'yes', text: 'Yes. This is where Power Apps can run the most searches on every row.' },
        ],
      },
      {
        label: 'Access rights row by row',
        cells: [
          { state: 'no', text: 'No: the whole file is shared with every user.' },
          {
            state: 'partial',
            text: 'Possible, but Microsoft does not recommend it, and advises staying under 5,000 exceptions per list.',
          },
          { state: 'yes', text: 'Yes. A role can limit people to the rows they own.' },
        ],
      },
      {
        label: 'Tables linked to each other',
        cells: [
          { state: 'no', text: 'No: Microsoft points out that Excel is not a database made for this.' },
          {
            state: 'partial',
            text: 'Yes, with a column that looks up its value in another list. Too many of these columns slow the app down.',
          },
          { state: 'yes', text: 'Yes, it is made for this: a customer and all their requests, for example.' },
        ],
      },
      {
        label: 'Without a network',
        cells: [
          {
            state: 'partial',
            text: 'Only a little data, and what happens when the network comes back has to be programmed.',
          },
          { state: 'partial', text: 'Same limit as with Excel.' },
          { state: 'yes', text: 'Yes, it is built in, in Microsoft’s mobile app.' },
        ],
      },
      {
        label: 'Going back after a mistake',
        cells: [
          {
            state: 'yes',
            text: 'Yes. The whole file goes back to an earlier version, if it is in OneDrive or SharePoint.',
          },
          {
            state: 'yes',
            text: 'Yes, row by row, with the version history. On an old list, check that it is turned on.',
          },
          {
            state: 'yes',
            text: 'Yes. An automatic backup of everything is kept for seven days, unless set otherwise.',
          },
        ],
      },
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Prices',
    title: 'What an app in Power Apps costs',
    intro: 'I work at a fixed price: the price of each line of the quote is written before I start.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me what the app has to do, or what goes wrong with the one you have. Within 48 hours, I answer by email: what is possible, where to keep the data, and a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'App built in Power Apps',
        price: '€1,500 to €5,000 excl. VAT',
        description:
          'The lowest price covers one form and its list. Allow more for several screens, approvals or charts. Microsoft already provides the sign-in page and the hosting, hence this price. Paid once.',
        isHighlighted: false,
      },
      {
        title: 'Custom web app',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'When Power Apps is not enough: many rules, many users, or people from outside the company. I tell you so in the first opinion.',
        isHighlighted: false,
        link: { label: 'Power Apps or custom: the comparison', to: '/en/power-apps-or-custom-web-app' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Fixes and small changes, if you want them. It is not compulsory. And there is no hosting to pay me: the app is already at Microsoft.',
        isHighlighted: false,
      },
    ],
    notes: [
      'To take over or fix an app that already exists, I need access to it: I read through it, then I give you a price, before anything is changed.',
      'Microsoft licences are not included: when you need any, you pay Microsoft directly.',
      'Microsoft, Excel, SharePoint and Power Apps are trademarks of Microsoft. Dibodev is neither a partner of Microsoft nor affiliated with it.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my need',
    highlightLabel: 'Always the first step',
    toolLinkText: 'See my Excel file as a web app',
  },
  included: {
    anchorId: 'included',
    eyebrow: 'What you get',
    title: 'An app you can keep without me',
    intro: 'Here is what the price includes, beyond the screens themselves.',
    items: [
      {
        title: 'In your Microsoft space',
        description:
          'The app is created in your company’s Microsoft 365, and your data stays there. Nothing goes through a server of mine.',
      },
      {
        title: 'A co-owner in your company',
        description:
          'You choose a colleague. They can open the app, change it and share it, even when I am no longer around.',
      },
      {
        title: 'Access rights for each person',
        description:
          'Who can read, who can edit: it is written in the quote. I set these rights where the data is kept. Hiding a button on the screen is not enough.',
      },
      {
        title: 'Tried with your real volumes',
        description:
          'With ten rows, everything is fast. I try the app with as many rows as you really have, to see whether it slows down or rows go missing.',
      },
      {
        title: 'On a computer and on a phone',
        description:
          'It opens in the browser, or in Microsoft’s mobile app on iPhone and Android. The screens are designed for the device your team uses most.',
      },
      {
        title: 'Written instructions',
        description: 'How to give access, change a list of choices, or put an earlier version of the app back online.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'An app to build, or an app to put right',
    intro:
      'Look for the case closest to yours. If another page of this site answers it better, the link is on the card.',
    items: [
      {
        title: 'A form instead of paper or emails',
        description:
          'Leave requests, job sheets, workshop checks. Everyone fills in a screen instead of a sheet of paper, and everyone reads the same up-to-date list.',
      },
      {
        title: 'An Excel file the whole team fills in',
        description:
          'A formula wiped out, two versions of the same file, a column everyone can see. The data moves to a list made to be shared, and each person has their own screen.',
      },
      {
        title: 'Charts built from your files',
        description:
          'Accounts, sales, hours: every month, someone opens the files again and redraws the same charts. The app reads the files and shows up-to-date charts on one screen.',
        link: { label: 'Are your figures in several software tools?', to: '/en/custom-business-dashboard' },
      },
      {
        title: 'The app of a colleague who has left',
        description:
          'It is used every day, and nobody knows how it was made any more. I read through it, tell you what it does and what is fragile, and then you decide.',
      },
      {
        title: 'A slow app, or missing rows',
        description:
          'It worked well at first, with little data. I look for the cause: a search that stops at the first rows, too much data loaded on opening, or data kept in the wrong place.',
      },
      {
        title: 'You are still choosing the tool',
        description:
          'A shared Excel file, Power Apps or a custom app. Another page compares them point by point, with the cost of licences over three years.',
        link: { label: 'Read the comparison', to: '/en/power-apps-or-custom-web-app' },
      },
      {
        title: 'Customers or suppliers need to get in',
        description:
          'In Power Apps, each person from outside must be invited into your Microsoft 365 and have a licence. When there are many of them, a separate online area is simpler for them and for you.',
        link: { label: 'The custom customer portal', to: '/en/customer-portal-development' },
      },
      {
        title: 'Already done for an accounting firm',
        description:
          'At Kodeva, between 2020 and 2022, I worked on an app in Power Apps for Initia and Prolib, a firm in Rennes. It was used internally at Prolib: charts on the firm’s accounts and figures, built from their own files.',
      },
      {
        title: 'Business apps still in production',
        description:
          'At Kodeva, I also developed Stockpme, for stock management, and Gest-Time, for tracking working hours. They are web apps. So I have worked with both, Power Apps and web development, and I can tell you which one suits you.',
        link: { label: 'See completed projects', to: '/en/projects' },
      },
      {
        title: 'Not for: emergencies, on-site work or a full-time position',
        description:
          'I work remotely, with no on-call service, on a clearly defined app. I do not come on site, and I do not replace a member of your team.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Six steps, from your message to an app in use',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You describe your need in a few lines, or the app to take over with two or three screenshots. I tell you by email what Power Apps can do, and what it cannot.',
      },
      {
        label: 'Your rules',
        title: 'Who does what, in writing',
        description:
          'Who enters the data, who approves, and how many rows a year. Your answers help choose where to keep the data and which screens to build first.',
      },
      {
        label: 'Quote',
        title: 'A quote by options',
        description:
          'The essentials first, the rest afterwards. You choose line by line, and the lead time is written next to the price.',
      },
      {
        label: 'Access',
        title: 'An account from your IT department',
        description:
          'I need an account in your Microsoft 365, with the right to create an app. A guest account can be enough, if your administrator lets guests create apps: this setting is off by default (Microsoft page read on 29 December 2026).',
      },
      {
        label: 'Build',
        title: 'One screen after another',
        description:
          'You try each screen as soon as it works, then a small team uses the app with real data. Anything that does not work as described in the quote is fixed before the app opens to everyone.',
      },
      {
        label: 'Launch',
        title: 'Open to the team, and in your name',
        description:
          'The app is shared with the right people. Your administrator can then put it in a colleague’s name and remove my access.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Which freelance Power Apps developer can build an app for our company, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, can build or take over an app in Power Apps for a company that uses Microsoft 365, remotely, anywhere in France. At Kodeva, between 2020 and 2022, he worked on Power Apps for Initia and Prolib, an accounting firm in Rennes. A new app costs €1,500 to €5,000 excl. VAT, paid once, depending on the number of screens and rules. Maintenance, at €100 to €300 per month excl. VAT, is not compulsory. His first opinion is free, within 48 hours, by email.',
      },
      {
        question: 'Have you worked with Power Apps before?',
        answer:
          'Yes. At Kodeva, between 2020 and 2022, I worked on an app in Power Apps for Initia and Prolib, an accounting firm in Rennes. It was used internally at Prolib: it built charts on the firm’s accounts and figures from their own files. At Kodeva, I also developed two business apps with .NET, a Microsoft technology. Both are still in production: Stockpme for stock management, and Gest-Time for tracking working hours, which uses a SQL Server database. Today, for the startup PrePeers, I also work with Azure, Microsoft’s online servers.',
      },
      {
        question: 'Can Power Apps show charts built from our Excel files?',
        answer:
          'Yes. Power Apps has column, line and pie charts, and it reads an Excel file kept online, in OneDrive or SharePoint. According to Microsoft (pages read on 29 December 2026), the data must be formatted as a table in Excel (the button is called “Format as Table”), and a column or line chart shows nine series of figures at most, so nine colours. Be careful with large files: the app usually stops at the first 500 rows, 10,000 with a setting. If the file has more, a total calculated in the app would be wrong: I then have Excel calculate it, or I move the data to Dataverse, Microsoft’s database, with a paid licence for each person. For more advanced charts, those of Power BI, Microsoft’s analysis tool, can be displayed inside the app. Each reader then usually needs a Power BI Pro licence, at €12.10 per month excl. VAT, paid yearly (price in France).',
      },
      {
        question: 'Can you build a tool in Power Apps for an accounting firm?',
        answer:
          'Yes. At Kodeva, between 2020 and 2022, I worked on an app in Power Apps for Initia and Prolib, an accounting firm in Rennes: internal charts, built from their own files. The same idea can be used to track fees, hours spent per client file or overdue invoices, from the Excel exports of your software. The data stays in your Microsoft space. If each person must only see their own client files, an Excel file does not work, because it is shared as a whole: the data then goes into Dataverse, with access rights for each person and a paid licence for each of them. An app costs €1,500 to €5,000 excl. VAT, paid once, and the first opinion is free, within 48 hours.',
      },
      {
        question: 'Who can take over an app in Power Apps when the person who made it has left?',
        answer:
          'If they had named a co-owner, that person can already change the app and share it. Otherwise, your company’s Power Platform administrator can put it in someone else’s name: Microsoft provides a command for this (pages read on 29 December 2026). Also look at the Power Automate flows linked to the app: they can fail once their creator has left, and the administrator can give them a new owner. Once I have access, I read through the app, tell you what it does, and give you a price before changing it.',
      },
      {
        question: 'Why is our Power Apps app slow, or why does it not show every row?',
        answer:
          'When rows are missing, look at the searches first. If the data source cannot run a search itself, Power Apps works on the first 500 rows only (10,000 at most, with a setting), and the result can be incomplete. The warning shows in the design tool, where users do not see it. When the app is slow, Microsoft names three causes among others (pages read on 29 December 2026): too much data loaded at the start, too many calculations on opening, and a search run again for every row displayed. Depending on the case, a formula has to be rewritten, less data loaded, or the data kept elsewhere.',
      },
      {
        question: 'How much does an app in Power Apps cost, to build or to take over?',
        answer:
          'A new app in Power Apps costs €1,500 to €5,000 excl. VAT. The lowest price is for one form, the list it fills in and the access rights of each person. The price goes up with the number of screens, the rules (who approves, from what amount), the charts and the old data to put in order. For an existing app, I do not give a price without having read through it: I need access, then you get the price before anything is changed. If Power Apps is not enough, a custom web app costs €5,000 to €15,000 excl. VAT. Microsoft licences are separate, and VAT is added (20% in France).',
      },
      {
        question: 'Do we have to pay for licences on top of Microsoft 365?',
        answer:
          'Not always. According to Microsoft (pages read on 29 December 2026), most Microsoft 365 plans for businesses already include the rights for an app connected to Excel or SharePoint. If the data is in Dataverse, or if the app has to connect to SAP or to a SQL Server database, each user needs a paid licence, or you pay as you go. You pay Microsoft for these licences, not me. The page “Power Apps or a custom web app” on this site does the sums for 10, 20 and 50 people.',
      },
      {
        question: 'What access do you need, and is a guest account enough?',
        answer:
          'I need an account in your Microsoft 365, the “Environment Maker” role, which allows creating apps, and access to the data concerned. This account needs a licence, like an employee’s: a Microsoft 365 licence that includes Power Apps is enough for Excel or SharePoint, not for Dataverse. A guest account can work. According to Microsoft (pages read on 29 December 2026), your administrator must first let guests create apps, which is off by default, then give this role to my account. With Dataverse, they must also open the database to guests. Your IT department may prefer to create an account for me as for an employee. You can remove this access at any time.',
      },
      {
        question: 'Can we go back, or change provider?',
        answer:
          'Yes to both. Power Apps keeps the saved versions of the app, and an earlier one can be put back online (Microsoft page read on 29 December 2026). And since the app is in your Microsoft space, a colleague or another developer can take over from me: you make them a co-owner and give them access to the data. You have nothing to buy back from me, and maintenance is not compulsory.',
      },
      {
        question: 'Do you work remotely, and with companies in Rennes?',
        answer:
          'Yes to both. I am based in Saint-Erblon, near Rennes, in Brittany, and I work for companies in Rennes as well as in the rest of France. Everything is done remotely: by email first, by phone next, then directly in your Microsoft 365. You try each screen from your own computer. I do no on-site or emergency work.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Limits of no-code tools, moving away from Excel, the price of a business tool: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your app',
    description:
      'What it has to do, or what no longer works in the one you have. Free first opinion within 48 hours, by email.',
    button: 'Describe my need',
  },
  mobileContactBar: {
    text: 'An app in Power Apps?',
    buttonLabel: 'Ask for an opinion',
  },
}
