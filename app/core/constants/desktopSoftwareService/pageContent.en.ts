import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: Tauri documentation, Apple and Microsoft pages on signed installers (see `DESKTOP_SOFTWARE_SERVICE_OFFICIAL_SOURCES`); the prices come from the pricing, custom business software, mobile app and maintenance pages of the site.
export const DESKTOP_SOFTWARE_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Custom offline software for Windows and Mac: who and how much?',
    description:
      'Léo Guillaume (Dibodev) builds your Windows and Mac software, usable without internet, for €5,000 to €15,000. Free first opinion within 48 h.',
    serviceName:
      'Custom software for Windows and Mac, installable and usable without an internet connection, with a possible web and mobile version from the same code',
  },
  breadcrumbLabel: 'Windows and Mac software',
  shareImage: {
    titleLines: ['Your custom software', 'for Windows and Mac'],
    highlight: 'for Windows and Mac',
    subtitle: 'Installed on your computers, usable without internet',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can build custom software for Windows and Mac that works without an internet connection? Léo Guillaume builds it, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Custom software ',
    titleHighlight1: 'for Windows and Mac',
    titlePart2: '',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France, and I build software that installs on your computers and also works without internet. The same code can then give you a web, iPhone and Android version.\n\nFree first opinion within 48 h, by email. Custom software costs €5,000 to €15,000, with a quote by options.',
    ctaText: 'Describe my software',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'One codebase for Windows and Mac',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what the software has to do',
    intro:
      'A small tool installed on a single computer is not the same work as software shared by the whole team, with data to synchronise. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me what the software has to do, on which computers, and where there is no network. Within 48 hours, I tell you by email whether you really need installed software or whether a web app is enough, with a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom Windows and Mac software',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'This is the price of most tools for small businesses. It depends on the number of screens, the people using it, the synchronisation and the links with your other software. It is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'Market prices of custom software', to: '/en/custom-software-price-barometer' },
      },
      {
        title: 'Small tool or automation',
        price: 'From €2,500 excl. VAT',
        description:
          'A single, clearly defined task: reading files, preparing a document, filling in a table. The tool can grow later, screen by screen, without starting over.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Updates, fixes and, depending on the tool, hosting and backups. Larger changes are priced separately. The software stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'If you also need a mobile app, the guide price on this site starts at €3,500. When it shares the code of the software, it has its own line in the quote. An add-on connected to software you keep costs €2,500 to €7,000.',
      'Signing, which proves to Windows and to the Mac where the software comes from, is paid separately, directly to Apple and to Microsoft or a certificate vendor. The official amounts are in the frequently asked questions.',
      'These are guide prices, not a quote: the price of your software is written in the quote by options.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my software',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write my specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What it changes for you',
    title: 'Installed software, without being stuck on one type of computer',
    intro: 'You take only what you need. Each part has its own line and its own price in the quote.',
    items: [
      {
        title: 'An icon, like any other software',
        description:
          'You run an installation file, an icon appears, you open the software. Your team has no web address or browser tab to look for.',
      },
      {
        title: 'It works when the internet does not',
        description:
          'A workshop at the back of the building, a warehouse, a building site, a router that is down: what you need to work is stored on the computer. You keep entering, searching and printing.',
      },
      {
        title: 'Your data where you decide',
        description:
          'Only on the computer, or shared between several: each person then works on their own copy, and the changes are sent as soon as the network is back. Together we write down the rule for when two people have changed the same record.',
      },
      {
        title: 'Updates without visiting every computer',
        description:
          'Once online, the software can look for its new version and install it. For a computer that never has internet, the new installation file is brought on a USB stick.',
      },
      {
        title: 'One codebase, several devices',
        description:
          'I use Tauri, a tool that lets me start from the same code for Windows, Mac, iPhone and Android, and keep a web version. You start with the office computers, and the phone comes later, without rewriting everything.',
      },
      {
        title: 'The code and the access are yours',
        description:
          'The code sits in a repository in your name, and the Apple and Microsoft accounts are opened in your name. You can change developer whenever you like, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business or a workshop with a real reason to install software on its computers, or one that wants its online tool to be installable too.',
    items: [
      {
        title: 'A workshop, a warehouse or a site with no network',
        description:
          'The computer is far from the router, or the network drops at the wrong moment. Records, stock and job sheets stay available, and the office receives the rest when the connection is back.',
      },
      {
        title: 'Data that has to stay on site',
        description:
          'Plans, recipes, customer files you do not want online. The software keeps them on your computer. You then need a backup on another drive, and I plan it with you from the start.',
      },
      {
        title: 'Your online tool should be installable too',
        description:
          'You already have a web app and your customers or your team ask for real software. Depending on how it is built, a large part of the code can be reused. I look at it before giving you a price.',
        link: { label: 'Taking over an existing app', to: '/en/website-app-takeover' },
      },
      {
        title: 'An Excel file doing the job of software',
        description:
          'Tabs everywhere, macros nobody dares to touch, a different copy on every computer. I move your data and your calculations into a tool made for it, online or installed.',
        link: { label: 'Replacing an Excel file', to: '/en/replace-excel-spreadsheet-with-web-app' },
      },
      {
        title: 'An Access database nobody knows how to change',
        description:
          'It still works, on a single office computer. If you need to keep installed software, or open it on a Mac too, it can be replaced without moving everything online.',
        link: { label: 'Replacing an Access database', to: '/en/access-database-to-web-app' },
      },
      {
        title: 'One team in the office, another in the field',
        description:
          'The office works on computers, the others on phones or tablets. With the same code, everyone has the same tool, and a fix made once applies to all.',
        link: { label: 'The mobile app offer', to: '/en/mobile-app-development-small-business' },
      },
      {
        title: 'What I have already built',
        description:
          'DevLeadHunter, my prospecting software, has a desktop app made with Tauri. GoupixDex, my software for reselling Pokémon cards, exists in web, mobile and desktop versions. I also wrote a prototype Reddit client with Tauri, Rust and Vue, from a single codebase.',
        link: { label: 'The Reddit prototype page', to: '/en/project/reddit-tauri-app' },
      },
      {
        title: 'Not for: a need that a web app covers',
        description:
          'If your computers always have internet and your data can be online, take a web app: nothing to install, a single up-to-date version, and you open it from anywhere. I will tell you so in the first opinion.',
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
        isOutOfScope: true,
      },
      {
        title: 'Not for: replacing your till software',
        description:
          'To take payments, keep off-the-shelf till software. I can build the tool installed beside it, on the same computer, for stock, orders or customer records.',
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
    title: 'Six steps, from your message to the installed software',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You describe your work, your computers and what gets in the way. I answer by email: web app, installed software or both, with a price range.',
      },
      {
        label: 'Your computers',
        title: 'What must work without internet',
        description:
          'We list the computers and their version of Windows or macOS, the screens you need, what must work without a network, and where the data is stored. You approve that list.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'The starting software, the synchronisation, the web or mobile version: you choose what is done now and what can wait.',
      },
      {
        label: 'Build',
        title: 'One part after another',
        description:
          'I send you a trial version to install as soon as a part works. You try it on your real computers, with real cases.',
      },
      {
        label: 'Offline trial',
        title: 'We cut the internet, on purpose',
        description:
          'You work part of the day without a connection, then we restore it. Together we check that nothing is lost and nothing is duplicated.',
      },
      {
        label: 'Installation',
        title: 'Every computer, and a written report',
        description:
          'You receive the installation files and a written report: how to set up a new computer, how updates work, where the data and the backups are.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'Who can build custom software for Windows and Mac that also works without an internet connection, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, builds custom software for Windows and Mac, remotely, anywhere in France. It installs on your computers, works without a connection and can synchronise the data when the network is back. With Tauri, the same code can also give a web, iPhone and Android version. Custom software costs €5,000 to €15,000 for most small business tools, a small tool from €2,500, and maintenance €100 to €300 per month if you want it. The first opinion is free, within 48 hours, by email.',
      },
      {
        question: 'Installed software or web app: which one to choose?',
        answer:
          'Often a web app is enough: it opens in the browser, there is nothing to install and everyone has the same version. Installed software makes sense when work must go on without internet, when the data has to stay on the computer, or when the tool must read files and use the hardware of the computer. You can also start with the web and add the installed version later. I tell you what I would choose in the first opinion.',
      },
      {
        question: 'Do I pay twice, once for Windows and once for Mac?',
        answer:
          'No, the software is not built twice. According to the Tauri website (read on 28 December 2026), a single codebase gives an app for Windows, macOS, Linux, Android and iOS. Some work remains specific to each system: preparing the installer, signing it, trying it on real devices. It is written in the quote, and if you only have Windows computers, we only do Windows.',
      },
      {
        question: 'What happens when the connection comes back?',
        answer:
          'If the data is shared, the software sends what was entered and receives what the others have changed. The point to settle in advance is the same record changed in two places: keep the latest version, or ask someone to choose. If your data stays on a single computer, there is nothing to synchronise, only a backup to plan.',
      },
      {
        question: 'How do updates work?',
        answer:
          'On Windows and Mac, the software can check whether a new version exists, download it and install it. Tauri provides this feature, and it checks the signature of each update to refuse a file that does not come from the right source (documentation read on 28 December 2026). It does not exist for iPhone and Android, where updates go through the stores. A computer that is never online is updated with an installation file.',
      },
      {
        question: 'Why does Windows or the Mac show a warning during installation?',
        answer:
          'Because they check where the software comes from. On the Mac, Apple asks for a developer certificate and a check of the software by its services when it is distributed outside the App Store; its developer program costs 99 US dollars per year. On Windows, Microsoft states about 9.99 dollars per month for its signing service, open to organisations in the European Union, or 150 to 300 dollars per year for a traditional certificate. Even when signed, brand-new software may still show a warning on Windows, with the name of the publisher, until it becomes known. Official pages read on 28 December 2026.',
      },
      {
        question: 'Will the software be heavy to install?',
        answer:
          'Usually not. Tauri uses the display engine already present in the computer, and its website announces less than 600 KB for a minimal app (page read on 28 December 2026). Yours will be larger, depending on what it contains. If a Windows computer has neither internet nor that engine, it can be added to the installer, which then weighs about 127 MB more.',
      },
      {
        question: 'Can we start small and add the phone later?',
        answer:
          'Yes, and that is what I recommend. We start with the task that costs you the most time, on one computer. Then come other screens, other computers, and a web or mobile version. The starting code is still used, and each addition has its price before it is done. The screens only have to be adapted to the size of the phone.',
      },
      {
        question: 'Our old software no longer opens on our new computers: what can we do?',
        answer:
          'Send me a few screenshots, the error message and the version of Windows or macOS. I tell you whether it is better to repair it, replace it with off-the-shelf software or rebuild it. If it is PHP software that opens in a browser, the page of this site about old PHP software explains how I get it running again. In any case, keep a copy of your data before touching the old computer.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Working without a network, moving away from Excel, off-the-shelf or custom software, the price of a tool: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your software',
    description:
      'What it has to do, on which computers, and what must work without internet. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my software',
  },
  mobileContactBar: {
    text: 'Software for Windows and Mac?',
    buttonLabel: 'Describe my software',
  },
}
