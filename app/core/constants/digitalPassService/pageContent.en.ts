import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: the Apple Wallet and Google Wallet documentation, the Stripe France pricing page and the CNIL (see `DIGITAL_PASS_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const DIGITAL_PASS_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can create a digital pass with a QR code, at what price?',
    description:
      'City or shopping pass with a QR code: Léo Guillaume (Dibodev) builds it to measure, €5,000 to €15,000 excl. VAT. Free first opinion within 48 hours.',
    serviceName:
      'Custom digital pass with a QR code (tourist, discount, loyalty or member pass), sold online and validated by partners',
  },
  breadcrumbLabel: 'Digital pass with QR code',
  shareImage: {
    titleLines: ['Your digital pass', 'sold online, checked on site'],
    highlight: 'sold online, checked on site',
    subtitle: 'Personal QR code, partner access, sales and validations',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can create a digital pass with a QR code for shopkeepers or a tourist office? Léo Guillaume builds it to measure, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Create ',
    titleHighlight1: 'your digital pass',
    titlePart2: ' with a QR code',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I build your custom digital pass, whether you are a tourist office, a shopkeepers’ association or a project owner: bought online, a QR code received by email, validated by your partners on their own phones.\n\nFree first opinion within 48 h, by email, even if an off-the-shelf solution is enough for you. A custom pass costs €5,000 to €15,000, with a quote by options.',
    ctaText: 'Describe our pass',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'No Dibodev commission on your sales',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'A complete pass, or one part added to your website',
    intro:
      'It all depends on what you already have. If you start from scratch, you need the sales page, the pass, the partner access and the administration. If your website already sells, perhaps only the QR code and its validation are missing. The first opinion is free, then you receive a quote by options. Here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me who buys the pass, what it gives access to and how many partners take part. Within 48 hours, I tell you by email whether an off-the-shelf solution is enough, what would need to be built otherwise, and a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom digital pass',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'The sales page, the payment, the QR code sent by email, the validation by partners and the administration. The price depends on the rules of the pass, the languages and the links with other software. It is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Add-on connected to your website',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'Your website or ticketing system already sells. I add what is missing: the personal QR code, the validation screen for partners or the statistics, if the tool in place can be connected. Paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. You add a partner or an offer without me; larger changes are priced separately. The pass stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'Payment fees are not included: you pay them, on an account in your name. Stripe’s French pricing page shows 1.5% + €0.25 per payment for a standard card from the European Economic Area, and more for a premium, UK or international card (page read on 28 December 2026).',
      'What raises the price: several kinds of pass, different rules for each partner, offline validation, adding the pass to the phone’s wallet, several languages, a ticketing system to connect.',
      'These are guide prices, not a quote: the price of your pass is written in the quote by options. Remote work, anywhere in France.',
      'Prices exclude VAT (20% in France).',
    ],
    ctaLabel: 'Describe our pass',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write our specification first',
  },
  included: {
    anchorId: 'how-the-pass-works',
    eyebrow: 'What the pass does',
    title: 'From the online purchase to the partner’s counter',
    intro:
      'Visitors have no app to install, and shopkeepers have no equipment to buy. Everything opens in the phone’s browser.',
    items: [
      {
        title: 'The online purchase',
        description:
          'The customer chooses a pass and pays by card on the payment provider’s page. The money goes to your account, and the pass is created as soon as the payment is received.',
        link: { label: 'The online payment offer', to: '/en/online-payment-integration-website-app' },
      },
      {
        title: 'A personal QR code, received by email',
        description:
          'Each pass has its own code. The customer opens it from the email, keeps it on their phone and can find it again if they lose it. The list of offers and addresses is on the same page.',
      },
      {
        title: 'Validation with an ordinary phone',
        description:
          'The partner opens their page, points the camera at the QR code and sees the answer: valid, already used or expired. If the camera does not work, they type in the pass number.',
      },
      {
        title: 'Your partners and their offers',
        description:
          'From the administration screen, you add a shop, its discount, its opening hours and its conditions, then give it access. Each partner sees their own validations, not those of the others.',
      },
      {
        title: 'The sales, and what each partner is owed',
        description:
          'Passes sold, passes used, validations by partner and by day, amount owed to each one under your rules. Everything can be exported for your accounts. You make the transfers to the partners yourself.',
      },
      {
        title: 'The code, the data and the hosting in your name',
        description:
          'The code sits in a repository in your name, the hosting is in your name, and the list of customers and validations can be exported whenever you like. You can change developer, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'When a custom pass pays off, and when it is pointless',
    intro:
      'A pass connects a seller, customers and partners. The more specific your rules, the more sense a tool built for you makes.',
    items: [
      {
        title: 'A tourist office, a town or a resort',
        description:
          'A one, two or seven-day pass, with visits included and discounts in local shops. Visitors buy it before they leave home or once they arrive, in their own language.',
      },
      {
        title: 'A shopkeepers’ association',
        description:
          'A discount or loyalty card shared by all the shops, free or paid. Each shopkeeper validates it with their phone, and the association sees what works.',
      },
      {
        title: 'A club, a network or a non-profit',
        description:
          'A member card that proves the membership fee is up to date and gives access to benefits with your partners. It stops by itself on the end date. For daily use, with notifications, a mobile app may be worth discussing.',
        link: { label: 'The mobile app offer', to: '/en/mobile-app-development-small-business' },
      },
      {
        title: 'A project owner who wants to sell a pass',
        description:
          'Start with a short first version, with a single kind of pass and a few partners who have already agreed. Sales will tell you what to add. This is a service paid for on the basis of a quote, never in exchange for equity, a share of the sales or payment on results.',
        link: { label: 'The SaaS and first version offer', to: '/en/saas-mvp-development-freelance' },
      },
      {
        title: 'You already have a website or a ticketing system',
        description:
          'The pass can be sold on your website, in your colours, and pick up the sales of your ticketing system when it lets another program read its sales. I check that before the quote.',
      },
      {
        title: 'The pass also opens slots to book',
        description:
          'A guided tour or an activity has a limited number of places. You then need a calendar on top of the validation, and that has to be planned from the start.',
        link: { label: 'An example of a booking tool', to: '/en/custom-venue-booking-tool' },
      },
      {
        title: 'What I have already built',
        description:
          'These tools are not passes, but they rest on the same building blocks. Izidoor, a booking platform for sports and leisure which I worked on, with online payment and administration. And Stockpme, stock management software with QR labels.',
        link: { label: 'See the projects', to: '/en/projects' },
      },
      {
        title: 'You do not need me: an off-the-shelf solution does the job',
        description:
          'A single kind of pass, simple rules, few partners, or one season to test the idea: a ready-made solution is enough, and I tell you so in the first opinion. Before you sign, ask for its price per pass sold, who owns the data and how to export it.',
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
    title: 'Six steps, from your idea to the first pass sold',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You tell me what the pass gives access to, what price you have in mind and how many partners are on board. I answer by email: off-the-shelf solution, add-on or custom pass, with a price range.',
      },
      {
        label: 'Your rules',
        title: 'Written down in black and white',
        description:
          'How long the pass lasts, when it starts (purchase or first visit), one or several uses per partner, refunds, each party’s share: you approve the list before the first line of code.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'The sales page, the QR code and the validation first. The languages, the phone’s wallet or the link with the ticketing system next: you choose, and the price is set before we start.',
      },
      {
        label: 'Build',
        title: 'One part after another',
        description:
          'I show you each part as soon as it works. Payments are tried in test mode, with no real money, and together we replay a pass that has expired, has already been used or has been refunded.',
      },
      {
        label: 'Trial with a few partners',
        title: 'For real, behind the counter',
        description:
          'Two or three shopkeepers validate real passes during their working day. That is when you see whether the network holds and whether the screen can be read in full sun. Whatever gets in the way is fixed before the launch.',
      },
      {
        label: 'Launch',
        title: 'Sales begin, with a written report',
        description:
          'All the partners receive their access and a page of instructions. You receive a written report: how to add a partner, refund a pass, export the data, and where the backups are.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'Who can create a digital pass with a QR code for shopkeepers or a tourist office, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, builds custom digital passes, remotely, anywhere in France: online sales, a personal QR code sent by email, validation by partners on their phones, administration and statistics. A custom pass costs €5,000 to €15,000 for most projects, an add-on connected to an existing website or ticketing system €2,500 to €7,000, and maintenance €100 to €300 per month if you want it. The first opinion is free, within 48 hours, by email. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Off-the-shelf solution or custom pass: how do we choose?',
        answer:
          'A ready-made solution opens faster and costs less at the start. It is enough if your rules fit its boxes. A custom pass pays off when your rules are specific, when the pass must carry your brand and live on your website, when it has to be connected to a ticketing system, or when commissions weigh too much. Do the sum: multiply what the solution takes per pass by the number of passes you expect over three years, add its subscription, and compare with the quote and the maintenance. If the off-the-shelf solution wins, I tell you in the first opinion.',
      },
      {
        question: 'How do we stop several friends from using the same QR code?',
        answer:
          'A screenshot is shared in two seconds, so the code alone is not enough. The check happens at validation: the pass is marked as used at that partner, and a second attempt shows up in red, with the time of the first one. To stop a screenshot being used at another partner, we add the holder’s first name on the screen, or a code that changes every 30 to 60 seconds, which Google Wallet can also do (documentation read on 28 December 2026). Each validation is kept in a log: date, time, partner. No system prevents all fraud, but it shows.',
      },
      {
        question: 'What if a partner has a poor signal?',
        answer:
          'This has to be planned from the quote. The partner’s page can stay usable offline: it checks that the code is genuine and still within its dates, records the validation, then sends it when the network returns. There is a limit: without a network, the phone cannot know whether the pass has just been used elsewhere. For a discount of a few euros, that is acceptable. For an expensive ticket, it is better to require a connection. You choose partner by partner.',
      },
      {
        question: 'Can the pass be added to Apple Wallet and Google Wallet?',
        answer:
          'Yes, as an option: the pass received by email already works without it. At Apple, you need a developer account in your name: 99 US dollars a year, with a fee waiver that non-profits and government entities can request under certain conditions. At Google, you need an account in your name, then Google’s approval before going live, with no stated timeframe; the pages I read do not mention a price. Both offer loyalty cards, tickets and offers (pages read on 28 December 2026).',
      },
      {
        question: 'How much is left on a pass sold for €30?',
        answer:
          'With Stripe, at the rates read on 28 December 2026 on its French pricing page, the fee is €0.70 for a standard card from the European Economic Area, about €1.09 for a premium card, €1 for a UK card and about €1.20 for an international card, before any currency conversion. I take nothing on your sales. You still have to deduct your partners’ share, which the administration screen works out under your rules. Ask your accountant to approve the way you collect money for them, pay them their share and handle VAT: it depends on your structure and your contracts.',
      },
      {
        question: 'What personal data should we ask for?',
        answer:
          'As little as possible. The GDPR requires you to keep to the data you need: this is the data minimisation principle, set out by the CNIL, the French data protection authority (page read on 28 December 2026). For a pass, an email address and a first name are often enough, and the bank card stays with the payment provider. The partner sees whether the pass is valid, not the customer’s contact details. We set a retention period together, and the statistics can be kept without the names. The newsletter has its own box, never ticked in advance.',
      },
      {
        question: 'Can the pass exist in several languages, and do we need a mobile app?',
        answer:
          'Languages, yes: the sales page, the email and the pass appear in the visitor’s language, while the partner’s screen stays in theirs. Allow time for the translations, because each partner’s offer has to be translated too. A mobile app is not needed to get started: a passing visitor rarely installs an app for two days. It becomes useful for regular users, with notifications or daily use.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Online booking, off-the-shelf or custom software, a website for a shop, mobile apps: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your pass',
    description:
      'What it gives access to, who buys it, and how many partners take part. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe our pass',
  },
  mobileContactBar: {
    text: 'A QR code pass to create?',
    buttonLabel: 'Describe our pass',
  },
}
