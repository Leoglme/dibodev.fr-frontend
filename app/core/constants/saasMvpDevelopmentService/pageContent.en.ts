import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: the pricing pages of Stripe, Bubble and Lovable and the Bubble FAQ (see `SAAS_MVP_DEVELOPMENT_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, mobile app, AI app takeover and maintenance pages of the site, the market medians from its custom software price barometer.
export const SAAS_MVP_DEVELOPMENT_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build my SaaS or my MVP, and at what price?',
    description:
      'Léo Guillaume (Dibodev), a freelance developer, builds the first version of your SaaS or app for €5,000 to €15,000. Free first opinion within 48 h.',
    serviceName:
      'Development of a SaaS or of the first version of an app (MVP): accounts, subscriptions, online payment and back office',
  },
  breadcrumbLabel: 'SaaS and MVP development',
  shareImage: {
    titleLines: ['Your SaaS or your MVP', 'a first version you can sell'],
    highlight: 'a first version you can sell',
    subtitle: 'Accounts, subscriptions, online payment, back office',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can build my SaaS or the first version of my app (MVP)? Léo Guillaume, €5,000 to €15,000, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can build ',
    titleHighlight1: 'my SaaS or my MVP',
    titlePart2: '?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I build the first version of your online product: small, sellable and ready to grow.\n\nFree first opinion within 48 h, by email. A first version costs €5,000 to €15,000, with a quote by options.',
    ctaText: 'Describe my project',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'The code and the accounts in your name',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what the first version has to do',
    intro:
      'One journey done well is not the same work as a platform with three types of users. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me who the product is for, which problem it solves and where you stand. Within 48 hours, I tell you by email what I would put in the first version, what I would leave for later, whether a no-code tool is enough for a test, and a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom first version',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'The web app for your customers and your back office: accounts, the main journey, payment if the product is sold online. This is my price range for a custom app, more for a complete platform. The price is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'The custom software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Taking over a prototype made with AI',
        price: '€2,500 to €6,000 excl. VAT',
        description:
          'You already have a start made with Lovable, Bolt or Cursor: I fix what is blocking and put it into production, if the code is worth keeping. The security work alone costs €900 to €1,500.',
        isHighlighted: false,
        link: { label: 'The AI app takeover offer', to: '/en/take-over-lovable-bolt-app' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. New features are priced separately. The product stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'What pushes the price up: several types of users with different rights, subscriptions with several plans, importing existing data, a connection to other software, an app published with Apple and Google.',
      'A web app opens on computers and phones, and is often enough to start with. If you need a mobile app in the stores, the guide price on this site starts at €3,500 for clearly defined screens and features, and is €5,000 to €15,000 with a full back office.',
      'Services you pay for directly are not included: payment fees, store fees, bulk email sending or an AI model, depending on the product.',
      'These are guide prices, not a quote: the price of your first version is written in the quote by options. Remote work, anywhere in France.',
      'Prices exclude VAT (20% in France).',
    ],
    ctaLabel: 'Describe my project',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write my specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What a first version contains',
    title: 'Few features, but a product you can sell',
    intro:
      'An MVP is the smallest version that is useful to a real customer. You take only what you need, and each part has its price in the quote.',
    items: [
      {
        title: 'One main journey, finished properly',
        description:
          'The reason people will pay you, from the first screen to the result. The rest waits until real users ask for it.',
      },
      {
        title: 'Accounts and separate data',
        description:
          'Sign-up, sign-in, forgotten password, team invitations. Each customer only sees their own data, and this is checked before launch.',
      },
      {
        title: 'Payment and subscriptions',
        description:
          'One-off payments or subscriptions with Stripe, on an account opened in your name. Your customers’ money goes to you, it does not pass through me.',
      },
      {
        title: 'Your back office',
        description:
          'Your customers, their subscriptions, their requests and a few useful figures. You handle the day-to-day without a developer.',
      },
      {
        title: 'A base that is ready to grow',
        description:
          'Code written to last, not a draft to throw away. When the product finds its customers, features are added one by one instead of starting over.',
      },
      {
        title: 'The code and the access are yours',
        description:
          'The code sits in a repository in your name, with the server access. You can hire a team or change developer whenever you like, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A founder, a young company or a small business that wants to put an online product in the hands of real customers, with a budget to build it.',
    items: [
      {
        title: 'You know a trade and its problem',
        description:
          'You know what wastes the time of people in your trade, and no software solves it well. You bring the trade, I bring the product.',
      },
      {
        title: 'Your company wants to sell its in-house tool',
        description:
          'A file or a home-made tool works for you, and other companies would like it. It takes separate accounts, a payment system and a back office to turn it into a real service.',
      },
      {
        title: 'People like your prototype, but it does not hold up',
        description:
          'Made with Lovable, Bolt or Cursor, it convinced your first users, and every fix breaks something else. I tell you what can be kept and what has to be redone.',
        link: { label: 'Have my app taken over', to: '/en/take-over-lovable-bolt-app' },
      },
      {
        title: 'SaaS products I have already built',
        description:
          'At Izidoor, I built a booking SaaS for sports and leisure, adopted by around thirty organisations: schedule, invoicing, team management, Stripe payment with deposits and refunds. I also built DevLeadHunter, a SaaS that prepares demo websites for tradespeople and puts them online as soon as they are paid for.',
        link: { label: 'The Izidoor project page', to: '/en/project/izidoor' },
      },
      {
        title: 'A no-code tool is sometimes enough for a test',
        description:
          'If you do not know yet whether anyone will pay, start with a page, a form and a tool such as Bubble or Lovable. According to their pricing pages read on 28 December 2026, Bubble puts an app online from $32 per month, billed annually, and the Lovable Pro plan is €25 per month. I will tell you so rather than sell you a build too early.',
      },
      {
        title: 'Preparing your project for free',
        description:
          'The project brief generator asks five questions and writes the document, in Word or PDF. It stays neutral, you can send it to any provider.',
        link: { label: 'The project brief generator', to: '/en/tools/project-brief' },
      },
      {
        title: 'Not for: payment in shares or on results',
        description:
          'This is a service, paid for on the basis of a quote. I do not work for shares in the company, nor for a percentage of future sales. In return, the product and the code are entirely yours.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: games and mass-market apps',
        description:
          'I do not take on game projects, or apps that aim for hundreds of thousands of users straight away. Those projects need a team, not a freelancer working alone.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Six steps, from your idea to your first customers',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You describe the product, its customers and what already exists. I answer by email: off-the-shelf tool, no-code tool or custom build, with a price range.',
      },
      {
        label: 'Sorting',
        title: 'What can wait, in writing',
        description:
          'We list the screens and the rules, then keep what it takes for a first customer to pay. The rest goes on a list for later.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'The first version first, the options next. The price and the timeline are written in the quote, before the first line of code.',
      },
      {
        label: 'Build',
        title: 'One part after another',
        description:
          'I show you each part as soon as it works, and you try it. A new idea along the way is priced separately, then you decide.',
      },
      {
        label: 'Trial',
        title: 'A few real users first',
        description:
          'A small group uses the product, and the sensitive journeys are checked, including sign-in and payment. Whatever gets in the way is fixed before launch.',
      },
      {
        label: 'Launch',
        title: 'Online, then guided by your customers',
        description:
          'You receive a written report: where the code, the access and the backups are. The next version is decided on what your customers really do.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Who can build my SaaS or the first version of my app (MVP), and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, builds SaaS products and first versions of apps, remotely, anywhere in France: accounts, main journey, online payment and back office. A custom first version costs €5,000 to €15,000, more for a complete platform, and maintenance €100 to €300 per month if you want it. Taking a prototype made with AI all the way to production costs €2,500 to €6,000. The first opinion is free, within 48 hours, by email, then you receive a quote by options.',
      },
      {
        question: 'What should go in a first version, and what should be left out?',
        answer:
          'Put in what delivers the service people will pay for, the sign-in, and a way to get paid if you sell online. Leave for later the detailed statistics, the settings nobody asked for, the second language and the app in the stores, unless the product makes no sense without it. One question helps you sort: without this feature, would a first customer still pay? If so, it can wait.',
      },
      {
        question: 'What pushes up the price of a SaaS?',
        answer:
          'The number of different roles, the calculation rules, the subscription plans, the connections to other software, importing data, and a mobile app on top of the web. The barometer on this site, based on prices published by 14 French providers and collected on 11 October 2026, gives medians of €5,000 to €12,500 for a simple tool or an MVP, €13,500 to €50,000 for a full business application, and €50,000 to €150,000 for a platform. That is why I suggest starting small. The details are on the custom software price page.',
      },
      {
        question: 'Bubble, Lovable or a developer: where should I start?',
        answer:
          'To check that an idea interests someone, a no-code tool or an AI is often enough, and costs far less than a custom build. Just look at how you will be able to leave it: the Bubble FAQ (read on 28 December 2026) states that your data can be exported as CSV, but that there is no traditional code to export. With Lovable, the code can be sent to GitHub and taken over by a developer. A custom build makes sense when customers are paying, when their data must be well protected or when your rules no longer fit in the tool.',
      },
      {
        question: 'How much do online payments and subscriptions cost?',
        answer:
          'You pay the fee directly to the payment service. According to the Stripe pricing page for France (read on 28 December 2026), it is 1.5% + €0.25 per payment with a standard card from the European Economic Area, plus 0.7% of the subscription volume with its subscription tool, with no setup fee. On a €30 subscription, that comes to about €0.91. The Stripe account is opened in your name.',
      },
      {
        question: 'Do you accept payment in company shares or on results?',
        answer:
          'No. This is a service paid for on the basis of a quote, as for all my clients, and that also applies to a very good idea. The benefit for you is simple: you keep all your shares, the code is yours and you alone decide what comes next. If the budget is not there yet, I tell you in the free first opinion what you can test without a developer.',
      },
      {
        question: 'How long does a first version take?',
        answer:
          'The timeline is written in the quote, next to the price: it depends on the number of screens, rules and connections to other software. You see each part as soon as it works, without waiting for the end. What shortens a project most is a short list of features and quick answers on your side.',
      },
      {
        question: 'What if the product works and I want to hire a team?',
        answer:
          'That is the goal, and nothing holds you back. The code is in a repository in your name, so are the hosting and payment accounts, and the written report explains where everything is. A developer you hire can take over. I can also carry on with you, version after version, each with its own quote.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'The limits of no-code, prototypes made with AI, the cost of Lovable, the price of custom software: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your product',
    description:
      'Who it is for, which problem it solves, and what already exists. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my project',
  },
  mobileContactBar: {
    text: 'A SaaS or an MVP to build?',
    buttonLabel: 'Describe my project',
  },
}
