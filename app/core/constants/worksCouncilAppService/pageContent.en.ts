import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: Service Public and Urssaf pages on the benefits given by a CSE, and the public pages of Leeto, UniCSE, HappyPal and Pluxee (see `WORKS_COUNCIL_APP_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, mobile app, software integration and maintenance pages of the site.
export const WORKS_COUNCIL_APP_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build an app for our works council (CSE) in France?',
    description:
      'News, sign-ups and bookings of your French works council on the phone: Léo Guillaume (Dibodev) builds the app, €5,000 to €15,000. Free first opinion within 48 h.',
    serviceName:
      'Custom app for a French works council (CSE): information, benefits, activity sign-ups, bookings and reimbursement requests for employees',
  },
  breadcrumbLabel: 'Works council app',
  shareImage: {
    titleLines: ['Your works council', 'in a single app'],
    highlight: 'in a single app',
    subtitle: 'News, sign-ups, bookings, a link to your ticketing platform',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can build an app for our works council: tickets, benefits and information for employees? Léo Guillaume builds it, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can build ',
    titleHighlight1: 'an app for our works council (CSE)',
    titlePart2: ' and its employees?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I build the app of your French works council (CSE): news, sign-ups, reimbursements and bookings in one place, on employees’ phones. Your current ticketing platform can stay. I work remotely, anywhere in France.\n\nFree first opinion within 48 h, by email. A custom app costs €5,000 to €15,000, with a quote by options.',
    ctaText: 'Describe our works council',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Your current ticketing platform can stay',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what employees need to do in it',
    intro:
      'Showing news and taking sign-ups is not the same work as calculating subsidies and running a rental calendar. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me how many employees are concerned, what the council offers and which tool you already have. Within 48 hours, I tell you by email whether an off-the-shelf platform is enough, what would need building if not, and a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom works council app',
        price: '€5,000 to €15,000',
        description:
          'The app for employees and the back office for council members: news, sign-ups, requests, bookings, access rights and exports. The price depends on the number of screens and rules, and it is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Add-on to your platform',
        price: '€2,500 to €7,000',
        description:
          'Your platform does most of the job and one thing is missing, such as the calendar of the holiday home: a small custom tool beside it, connected to it if it allows that, paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. Larger changes are priced separately. The app stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'A web app that installs on the home screen of the phone is often enough. If you need an app published with Apple and Google, the guide price on this site starts at €3,500 for clearly defined screens and features, and is €5,000 to €15,000 with a full back office. The store fees come on top, paid directly to them.',
      'The subscription to a ticketing platform is not included: you pay it to the platform, if you keep one.',
      'These are guide prices, not a quote: the price of your app is written in the quote by options.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe our works council',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write our specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What the app does',
    title: 'One place for employees, one for council members',
    intro: 'You take only what you need. Each part has its own line and its own price in the quote.',
    items: [
      {
        title: 'The council news',
        description:
          'News, minutes, office hours, contacts of the elected members, documents to download. You publish on your own, without a developer, and every employee reads the same thing on their phone.',
      },
      {
        title: 'Activity sign-ups',
        description:
          'Christmas party, day out, trip, sports class: number of places, deadline, waiting list, guests. Council members see an up-to-date list and export it.',
      },
      {
        title: 'Bookings of what you own',
        description:
          'Holiday home, equipment on loan, function room: a calendar, requests, your priority rules in writing, and no more two families on the same week.',
      },
      {
        title: 'Your subsidies, calculated by your rules',
        description:
          'An amount based on the quotient familial (the French household income measure), a cap per employee, the balance left: the app applies the rules voted by the council and shows employees what they have left.',
      },
      {
        title: 'Reimbursement requests you can follow',
        description:
          'The employee sends a photo of the invoice, a council member accepts or refuses with a reason, and everyone sees where the request stands. The export then goes to whoever keeps your accounts.',
      },
      {
        title: 'The data and the code are yours',
        description:
          'Employee data stays on a server in France or in Europe, and the council remains responsible for it. The code sits in a repository in your name, and you can change developer whenever you like, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'Members of a works council in France whose news, sign-ups and subsidies go through posters, emails and spreadsheets, or whose platform leaves one specific gap.',
    items: [
      {
        title: 'Employees do not know what the council offers',
        description:
          'A poster by the coffee machine, an email the workshop never reads, a shared folder nobody opens. The app is read on the phone, even without a work email address.',
      },
      {
        title: 'The council owns or rents things',
        description:
          'A mobile home, a flat, a trailer, bikes: the calendar lives in a file, and the member who understands it spends their evenings answering. This is where a custom build helps most.',
      },
      {
        title: 'Your rules do not fit in the platform',
        description:
          'Platforms can already set up a lot: UniCSE, for example, states that amounts can vary with the quotient familial (page read on 28 December 2026). Ask yours first. If a calculation or a special case of your council does not fit, I build it.',
      },
      {
        title: 'You keep your ticketing platform',
        description:
          'The app becomes the way in: a button leads to the tickets, the rest is done on the spot. Going further, with a single sign-in or balances carried over, depends on what the platform allows; I check that before the quote.',
      },
      {
        title: 'You still have a seniority condition',
        description:
          'According to Service Public and Urssaf, two official French sources (pages read on 28 December 2026), a CSE can no longer reserve its social and cultural activities for employees with a certain length of service, and the deadline to comply was set at 31 December 2026. So I do not program that rule, even if your old file applies it.',
      },
      {
        title: 'Preparing your project before a council meeting',
        description:
          'The free mobile app project brief template, in Word, helps council members agree on the screens and the rules. You can send it to any provider.',
        link: { label: 'The project brief template', to: '/en/tools/project-brief/mobile-app' },
      },
      {
        title: 'Not for: tickets at negotiated prices',
        description:
          'A custom app brings no catalogue of discounted tickets. If that is your only need, take an off-the-shelf platform: Leeto announces more than 500,000 offers, Pluxee 60,000 events, and HappyPal or UniCSE add news and sign-ups. Their prices come by quote or proposal, with no amount displayed (pages read on 28 December 2026).',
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
    title: 'Six steps, from your message to the employees’ app',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You describe your council, what it offers and what takes up your time. I answer by email: off-the-shelf platform, add-on or custom app, with a price range.',
      },
      {
        label: 'Your rules',
        title: 'Written down',
        description:
          'Who is entitled to what, with which cap, who approves, how two requests for the same week are settled. You review the list among council members and approve it before the first line of code.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'News and sign-ups first, bookings or reimbursements later: you choose, and you have a clear document to put to the council vote.',
      },
      {
        label: 'Build',
        title: 'One part after another',
        description:
          'I show you each part as soon as it works, on your own phones. The subsidy calculations are checked on real cases you know.',
      },
      {
        label: 'Trial',
        title: 'A small group of employees first',
        description:
          'A few employees from different departments use it for a real activity. Whatever gets in the way is fixed before the app opens to everyone.',
      },
      {
        label: 'Launch',
        title: 'All employees, and members who manage on their own',
        description:
          'You receive a written report: how to publish, how to add or remove an employee, how to hand over to the next elected members, where the backups are.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Who can build an app for our works council (CSE): tickets, benefits and information for employees?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, builds custom apps for French works councils, remotely, anywhere in France: news, activity sign-ups, subsidies by your rules, reimbursement requests, bookings of what the council owns. For tickets at negotiated prices, you keep an off-the-shelf platform and the app leads to it. A custom app costs €5,000 to €15,000 for most tools, an add-on to a platform already in place €2,500 to €7,000, and maintenance €100 to €300 per month if you want it. The first opinion is free, within 48 hours, by email. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'Custom works council app or off-the-shelf platform?',
        answer:
          'If you mainly want tickets and vouchers at reduced prices, take a platform: it has negotiated a catalogue, which a developer cannot do. Many also offer news, sign-ups and reimbursements. A custom build makes sense when a specific need does not fit: booking a home or equipment owned by the council, an unusual subsidy calculation, or a single way in to several tools. You can keep both. I tell you which route I would choose in the first opinion, even if it is a platform.',
      },
      {
        question: 'How much does an app for a works council cost?',
        answer:
          'Custom-built by Léo Guillaume (Dibodev), €5,000 to €15,000 for most tools, paid once, or €2,500 to €7,000 for an add-on to the platform you already have, then €100 to €300 per month for maintenance if you want it. As for platforms, the pages read on 28 December 2026 display no amount: Leeto works out its price by quote from the headcount and the chosen offer, UniCSE describes a subscription based on the size of the council and the modules, HappyPal and Pluxee invite you to ask for a quote. Ask them for a price for your headcount and compare over several years.',
      },
      {
        question: 'Can we keep our current ticketing platform and still have a single app?',
        answer:
          'Yes, and it is often the best setup. The council app brings together the news, the sign-ups and the requests, and a button opens the ticketing platform. Depending on the platform, employees may have to sign in there separately: a single sign-in or balances carried over are only possible if it provides for them. I ask the question before the quote, not after.',
      },
      {
        question: 'Can the app calculate subsidies by household income or by seniority?',
        answer:
          'By household income, yes. Urssaf (page read on 28 December 2026) accepts that the amount varies by objective social criteria set in advance, such as the quotient familial or the reference tax income, without depriving some employees of the benefit, and these criteria must be known to everyone. By seniority, no: Service Public states that no seniority condition may be set for these activities, with compliance due by 31 December 2026. The council votes its rules and remains responsible for them; the app applies them. If in doubt about a rule, ask Urssaf or your usual adviser.',
      },
      {
        question: 'Where is employee data stored?',
        answer:
          'On a server in France or in Europe, chosen with you, and the council remains responsible for it. Employees are only asked for what is needed: if an income bracket is enough to calculate a subsidy, the app does not need to keep the tax notice. Council members only have the access their role requires, and you export the data whenever you like.',
      },
      {
        question: 'What happens when the elected members change?',
        answer:
          'The app does not depend on one person. The access of former members is removed, that of new members is added from the back office, and the calendars, requests and history stay in place. The written report explains how everything works, and the code stays in a repository in the name of the council.',
      },
      {
        question: 'Do we have to go through the App Store and Google Play?',
        answer:
          'Not necessarily. A web app opens from a link or a QR code posted in the break room, and installs on the home screen of the phone. It is enough to read, sign up, book and send a photo of an invoice. If you want an app in the stores, I price it separately in the quote, with the Apple and Google accounts opened in your name.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Off-the-shelf or custom software, online booking, mobile apps, the price of a tool: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your works council',
    description:
      'How many employees, what you offer, the tool you already have and what is missing. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe our works council',
  },
  mobileContactBar: {
    text: 'An app for your works council?',
    buttonLabel: 'Describe our council',
  },
}
