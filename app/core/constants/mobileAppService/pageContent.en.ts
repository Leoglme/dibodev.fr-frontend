import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Outside facts read on 6 December 2026: Apple Developer Program enrollment page, App Store Review Guidelines (4.2 and 5.1.1(v)), Google Play Console help page on the registration fee.
export const MOBILE_APP_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'How much does a mobile app for my business cost?',
    description:
      'How much does a mobile app cost, and who builds it? Léo Guillaume (Dibodev), freelance: iPhone, Android and web from €3,500. Free opinion within 48 h.',
    serviceName: 'Mobile app development for small businesses',
  },
  breadcrumbLabel: 'Mobile app',
  shareImage: {
    titleLines: ['A mobile app?', 'One single codebase'],
    highlight: 'One single codebase',
    subtitle: 'iPhone, Android, web and desktop, from €3,500',
    badge: 'Free first opinion within 48 h',
    alt: 'Mobile app for a small business: iPhone, Android, web and desktop from one single codebase, from €3,500, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'How much does a mobile app for my business cost, ',
    titleHighlight1: 'and who can build it',
    titlePart2: '?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I work remotely anywhere in France. I build mobile apps for small businesses, and I make the same app run on the web, on iPhone, on Android and on desktop from one single codebase, so that you do not pay for three developments. It starts with a free first opinion within 48 hours, by email, where I first tell you whether a store app is really useful; a mobile app costs from €3,500, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Ask for a first opinion',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Web, iPhone, Android with one codebase',
      'Nothing built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what the app has to do',
    intro:
      'I cannot price an app without knowing who uses it, on what, and what it has to do. And the first question is not “how much”, it is “do you really need a mobile app?”. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You describe who will use the app and what for. Within 48 hours, I tell you by email whether a web app that installs on the phone is enough, or whether you need a store app, and where to start. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Mobile app',
        price: 'From €3,500',
        description:
          'An app for your team or your customers, on iPhone and Android, and on the web if you want, written once. This is the starting price, for an app with clearly defined screens and features.',
        isHighlighted: false,
        link: { label: 'The free project brief template', to: '/en/tools/project-brief/mobile-app' },
      },
      {
        title: 'App with a full management back office',
        price: '€5,000 to €15,000',
        description:
          'When the mobile app also has its management software behind it: a space for the office, accounts and access rights, a history, exports, a link with your software. This is the price of most business apps for small and medium businesses.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Maintenance',
        price: '€100 to €300 per month',
        description:
          'If you wish: I watch the app, fix what breaks and update it when Apple, Google or your software change their rules. Otherwise, the code and the access are yours, and you carry on without me.',
        isHighlighted: false,
      },
    ],
    notes: [
      'The store fees are not included in these prices: they are paid to Apple and Google, on accounts in your name. On 6 December 2026, the official Apple page states 99 US dollars per membership year for the developer program (price varies by region), and the official Google Play help a one-time registration fee of 25 US dollars.',
      'If a web app that installs on the home screen is enough, I tell you so in the first opinion: it costs less and goes through no store.',
      'These are guide prices, not a quote: the price of your app is written in the quote by options, before anything is built.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Ask for a first opinion',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write my project brief in 5 minutes',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every project',
    title: 'What stays the same, whatever the app',
    intro:
      'An app lives on the phones of your team or your customers, and in the Apple and Google stores. Hence these precautions.',
    items: [
      {
        title: 'Nothing is built before you agree',
        description:
          'The first opinion and the framing of the screens cost nothing and commit you to nothing. The work starts once you have said yes to a price.',
      },
      {
        title: 'One single codebase',
        description:
          'With Tauri, the same app runs on the web, on iPhone, on Android and on desktop (Windows, Mac). A fix is made once, and it applies everywhere.',
      },
      {
        title: 'The store accounts in your name',
        description:
          'The Apple developer account and the Google Play account are created in the name of your business. The app belongs to you in the stores, not to me.',
      },
      {
        title: 'The code and the access stay yours',
        description:
          'The code is stored in a repository in your name, with the server access. You can change developer whenever you want, me included.',
      },
      {
        title: 'Trial on your phones before publishing',
        description:
          'Your team installs a test version and uses it on real cases. The app goes to the stores once they have said yes.',
      },
      {
        title: 'Written report',
        description:
          'What the app does, where the accounts and the access are, and what will need watching, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business, a team in the field or loyal customers, and a real need that the phone handles better than a website.',
    items: [
      {
        title: 'A team on site, on the road or on call-outs',
        description:
          'Job sheets, photos, customer signature, on the phone, even where there is no signal. The data goes to the office when the network comes back.',
      },
      {
        title: 'A warehouse, a stock, barcodes',
        description:
          'Scanning an item with the camera or a barcode reader, counting a stock, preparing an order, with no retyping in the evening.',
      },
      {
        title: 'Often, a web app is enough',
        description:
          'If your users look things up, book or fill in a form, a web app that installs on the phone’s home screen does the job, for less. A store app makes sense for the camera and scanning, notifications, working offline or a barcode reader.',
      },
      {
        title: 'What I have already built',
        description:
          'GoupixDex, my software for reselling Pokémon cards, runs on the web, on mobile and on desktop. I also wrote a prototype of a cross-platform Reddit client with Tauri, Rust and Vue, on one single codebase.',
        link: { label: 'See my mobile apps', to: '/en/projects/category/mobile-app' },
      },
      {
        title: 'The back office behind the app',
        description:
          'At Izidoor, I built a booking SaaS adopted by around thirty organisations, with its back office. At Kodeva, I wrote three business applications that are still in production in small and medium businesses.',
        link: { label: 'The Izidoor project page', to: '/en/project/izidoor' },
      },
      {
        title: 'Prepare your project for free',
        description:
          'The mobile app project brief template on this site, in Word, with a filled-in example, helps you set out the screens and the features before asking for a quote, from me or from someone else.',
        link: { label: 'The project brief template', to: '/en/tools/project-brief/mobile-app' },
      },
      {
        title: 'Not for: games and consumer apps',
        description:
          'I do not build games, nor consumer apps aiming at hundreds of thousands of users. Those projects need a team, not a single freelancer.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: an idea with no budget, or a copy of the website',
        description:
          'A startup idea with no budget, I tell you so frankly in the first opinion. An app that only repeats your website brings nothing to your customers, and Apple asks for an app to go beyond a repackaged website.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it goes',
    title: 'Four steps, from your message to the stores',
    intro: 'You can stop after each step. You see the app on your phone before it is published.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You describe who will use the app and what for. I answer by email: a web app, a store app or nothing at all, and where to start.',
      },
      {
        label: 'Framing',
        title: 'The screens and the features, in writing',
        description:
          'We list the screens, what each one does, what must work offline, and what is essential or can wait. The free project brief template is the starting point.',
      },
      {
        label: 'Quote',
        title: 'A quote by options',
        description:
          'The starting app, the back office, what would be a bonus: each line has its price, and you choose.',
      },
      {
        label: 'Publishing',
        title: 'Trial, stores, report',
        description:
          'Your team tries the app on their phones. I publish it on the App Store and Google Play with the accounts in your name, and you receive a written report.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write',
    questions: [
      {
        question: 'Who can build a mobile app for my small business?',
        answer:
          'A developer who can build both the app and the back office that goes with it. I am Léo Guillaume (Dibodev), a freelance developer near Rennes, and I do it remotely, anywhere in France, for small and medium businesses. I write the same app for the web, iPhone, Android and desktop from one single codebase. The first opinion is free, within 48 hours, by email, and a mobile app costs from €3,500, on a quote by options.',
      },
      {
        question: 'How much does a mobile app cost for a small business?',
        answer:
          'It depends on what it has to do, and I only know after talking it through with you. The first opinion is free. To give you an idea, here are the prices shown on this site: from €3,500 for a mobile app, €5,000 to €15,000 when it also has a full management back office, then €100 to €300 per month for maintenance if you want it. The Apple and Google store fees come on top, paid directly to them. Your price is written in a quote by options, before anything is built.',
      },
      {
        question: 'Do I really need a mobile app, or is a web app enough?',
        answer:
          'Often a web app is enough. It opens in the browser, installs on the phone’s home screen like an app, goes through no store and costs less. A store app makes sense when you need the camera and scanning, notifications, working offline (building site, delivery round, warehouse) or a barcode reader. I tell you which one you need in the first opinion.',
      },
      {
        question: 'Can I have the same app on iPhone, Android and desktop without paying three times?',
        answer:
          'Yes, that is my strong point. With Tauri, I write one single codebase that runs on the web, on iPhone, on Android and on desktop (Windows, Mac). You pay for one development instead of three, and a fix applies everywhere. GoupixDex, my software for reselling Pokémon cards, runs this way on the web, on mobile and on desktop.',
      },
      {
        question: 'How much does publishing on the App Store and Google Play cost?',
        answer:
          'You need a developer account with each of them, which I set up with you in the name of your business. According to Apple’s official enrollment page (read on 6 December 2026), the developer program costs 99 US dollars per membership year, with prices varying by region and shown in local currency. According to the official Google Play Console help (read on 6 December 2026), registration costs 25 US dollars, once. These fees are paid directly to Apple and Google, on top of my quote.',
      },
      {
        question: 'Can Apple reject an app that simply repeats my website?',
        answer:
          'Yes, it is a real risk. The App Store Review Guidelines (guideline 4.2, read on 6 December 2026) ask for an app to include features, content and an interface that go beyond a repackaged website. The same page (guideline 5.1.1) also requires account deletion to be offered within the app when accounts can be created in it. That is why I do not build an app that copies your website: in that case, a web app is enough.',
      },
      {
        question: 'Can the app work offline?',
        answer:
          'Yes, if it is planned from the start. The app keeps on the phone what is needed to work (records, job sheets, photos, signatures), and sends the data to the office when the network comes back. It is often the real reason to build a store app rather than a web app, for a team on a building site, on a delivery round or in a warehouse.',
      },
      {
        question: 'How do I prepare my app project before asking for a quote?',
        answer:
          'Write down who will use it, the screens you need and what is essential or can wait. The free mobile app project brief template on this site (in Word, with a filled-in example) guides you part by part, and the project brief generator writes it in five questions. The document stays neutral: you can send it to any provider, not only to me.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, and only remotely. I am in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, then by phone. I do not work on site: you try the app on your phones with a test version.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before deciding',
    intro:
      'Creating a mobile app, working offline, custom business software, online booking, freelancer or agency: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Describe the app you need',
    description:
      'Free first opinion within 48 hours, by email. I first tell you whether you really need a mobile app, then a quote by options, and nothing is built before you agree on a price.',
    button: 'Ask for a first opinion',
  },
  mobileContactBar: {
    text: 'A mobile app to build?',
    buttonLabel: 'Ask for a first opinion',
  },
}
