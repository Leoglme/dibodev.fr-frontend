import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: pricing pages of Stripe, Mollie, PayPlug and GoCardless in France, Stripe documentation, a Banque de France note on strong authentication and the Service Public page on deposits (see `ONLINE_PAYMENT_INTEGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the pricing page of the site.
export const ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can add online payment to my website, and at what cost?',
    description:
      'Deposits, subscriptions, refunds: Léo Guillaume (Dibodev) adds online payment to your website or app, €2,500 to €7,000. Free first opinion.',
    serviceName:
      'Adding online payment to a website or an app: deposits, subscriptions, payment links, refunds and a connection to the business software',
  },
  breadcrumbLabel: 'Online payment',
  shareImage: {
    titleLines: ['Online payment', 'on your website'],
    highlight: 'on your website',
    subtitle: 'Deposits, subscriptions, payment links, refunds',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can add online payment to my website or app? Léo Guillaume adds it, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Add ',
    titleHighlight1: 'online payment',
    titlePart2: ' to your website or app',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I add online payment to your website or your app: deposits, subscriptions, payment links and refunds.\n\nIf a simple payment link is enough, I tell you in the first opinion, free within 48 h. If not, a payment connected to your tool costs €2,500 to €7,000, with a quote by options.',
    ctaText: 'Describe what I need',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'The money goes to your account, never to me',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'Two costs not to mix up: the development and the fee per payment',
    intro:
      'The development is paid once, to me. The fee per payment is paid each time you collect money, to the provider you choose (Stripe, Mollie, PayPlug, GoCardless…). Here are the development prices already shown on this site; the provider fees are just below.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me what you want to collect and what your website is built with. Within 48 hours, I tell you by email whether a payment link is enough, what would need building if not, and a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Payment connected to your tool',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'Your website or your software stays in place. I connect the payment to it: the booking, the subscription or the invoice switches to “paid” once the money is collected, and the information reaches your business software if it allows that. Paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'App with payment',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'When the tool around it also needs building: bookings, customer area, subscriber management, invoices. This is the price of most business tools, more for a full platform. It is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Hosting, backups, updates and fixes, and the connection adapted if the payment provider changes its own. The tool stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'A smaller need, such as placing a payment button on a page: price announced before we start.',
      'Card fees in France, read on 28 December 2026. Stripe: 1.5% + €0.25 for a standard card of the European Economic Area. Mollie: 1.20% + €0.25 for a consumer Cartes Bancaires card, with no monthly fee. PayPlug, Starter plan (up to €100,000 of turnover per year): €10 per month, then 1.5% + €0.25 for a consumer card of the euro zone, prices excluding taxes.',
      'Direct debit fees, read on the same day. GoCardless, Standard plan: 1% + €0.20, capped at €2 in the euro zone, prices excluding VAT. Stripe and Mollie: €0.35 per SEPA direct debit.',
      'Other cards (business, premium, foreign) often cost more: look at the pricing page of the provider before choosing. These fees are yours to pay, on top of the development.',
      'These are guide prices, not a quote: the price of your project is written in the quote by options. Remote work, anywhere in France.',
      'Prices exclude VAT (20% in France).',
    ],
    ctaLabel: 'Describe what I need',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write my specification first',
  },
  included: {
    anchorId: 'common-cases',
    eyebrow: 'Common cases',
    title: 'What your customers can pay, and what you no longer have to do',
    intro: 'You take only what you need. Each part has its own line and its own price in the quote.',
    items: [
      {
        title: 'The deposit on booking',
        description:
          'The customer picks a date and pays part of the price straight away. The booking is confirmed when the payment is received, and the balance due is recorded. You set the amount and the cancellation terms.',
      },
      {
        title: 'The subscription or membership fee',
        description:
          'The customer signs up once, then the payment goes out on its own every month or every year, by card or direct debit. You see who is up to date, and a declined payment is flagged.',
      },
      {
        title: 'The invoice paid from a link',
        description:
          'You send the invoice with a link. The customer opens it on their phone, pays, and the invoice switches to “paid” without anyone ticking a box.',
      },
      {
        title: 'The refund',
        description:
          'Full or partial, it starts from your tool or from the provider’s dashboard. The booking and the refund stay linked, and you decide who is allowed to refund.',
      },
      {
        title: 'The receipt or invoice after payment',
        description:
          'As soon as the money is collected, the customer gets a receipt, and your invoicing software prepares the invoice when it allows that. No more copying a name and an amount.',
      },
      {
        title: 'Accounts that add up',
        description:
          'The provider often pays out several payments at once, minus its fees. The tool tells you which customers are in each payout, and the export goes to whoever keeps your accounts.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and when a simple link is enough',
    intro:
      'Small businesses, associations, rental companies, training providers, service providers: you get paid by bank transfer, by cheque or over the phone, and you want it to happen online.',
    items: [
      {
        title: 'You rent out a venue or rooms',
        description:
          'The date is held by an email, and the deposit arrives by transfer a few days later, or never. The request, the quote and the deposit can follow one another in the same tool.',
        link: { label: 'The venue booking tool', to: '/en/custom-venue-booking-tool' },
      },
      {
        title: 'Your customers need an account',
        description:
          'They want to find their invoices, pay what is still due and download their documents without calling you. The payment then sits inside a customer portal.',
        link: { label: 'The customer portal offer', to: '/en/customer-portal-development' },
      },
      {
        title: 'You chase payments',
        description:
          'A payment link in the reminder saves the customer from copying an IBAN. You still need to know every morning which invoices are overdue.',
        link: { label: 'Tracking overdue invoices', to: '/en/overdue-invoice-tracking-tool' },
      },
      {
        title: 'Your in-house software creates the invoices',
        description:
          'A payment receipt does not replace an invoice, and e-invoicing between companies in France has its own rules. If your software has to adapt to them, you may as well plan both jobs together.',
        link: { label: 'Adapting software to e-invoicing', to: '/en/e-invoicing-custom-software-adaptation' },
      },
      {
        title: 'What is left for you to do',
        description:
          'You open the account with the provider, in your name, and you give it your supporting documents and your bank details yourself. Then you invite me with limited access. I never touch the money and I never enter bank details.',
      },
      {
        title: '“Acompte” or “arrhes”: write it before you collect',
        description:
          'French law knows two kinds of deposit. According to Service Public (page read on 28 December 2026), when your customer is a private individual and the contract says nothing, a sum paid in advance is presumed to be “arrhes”: the customer can give up and lose it, and a professional who does not deliver pays back double. An “acompte” commits both sides. The word you choose must be written in your terms, and the tool shows the same one.',
      },
      {
        title: 'You do not need me: one price, a few payments',
        description:
          'A workshop at a fixed price, a donation, a single subscription: a Stripe payment link is created without code, is shared by email, by QR code or with a button on your website, and lets you refund (documentation read on 28 December 2026). Start there. Development becomes useful when you need a calendar, a calculated amount or a connection to your software.',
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
    title: 'Six steps, from your message to the first real payment',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You tell me what you want to collect, at what point, and what your website is built with. I answer by email: payment link, connection or app, with a price range.',
      },
      {
        label: 'Your rules',
        title: 'Written down',
        description:
          'Deposit amount, date of the balance, cancellation terms, who can refund, what to do with a declined payment. You approve the list before the first line of code.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'The deposit first, subscriptions or the connection to invoicing later: you choose. The provider fees are shown alongside, so that you see the full cost.',
      },
      {
        label: 'Your account',
        title: 'Opened by you, in your name',
        description:
          'You create the account with the provider and supply your documents. I tell you where to click, and never enter your information for you.',
      },
      {
        label: 'Build',
        title: 'Tried with fake payments',
        description:
          'The provider supplies a test mode, with no real money. Together we run through a successful payment, a declined card, a cancellation and a refund.',
      },
      {
        label: 'Launch',
        title: 'One real payment, then the report',
        description:
          'You make a first real payment for a small amount, then refund it. You receive a written report: how to refund, where to see the payouts, how to remove my access.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'Who can add online payment to my website or app (deposits, subscriptions, refunds), and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, adds online payment to a website or an app, remotely, anywhere in France: deposit on booking, subscription, invoice paid from a link, refund, connection to the business software. A payment connected to a tool already in place costs €2,500 to €7,000, a custom app with payment €5,000 to €15,000 for most tools, and maintenance €100 to €300 per month if you want it. The payment provider’s fees come on top, each time you collect money. The first opinion is free, within 48 hours, by email, and it says whether a simple payment link is enough.',
      },
      {
        question: 'How much does the provider take on each payment?',
        answer:
          'Take a €300 deposit paid by card, with the French prices read on 28 December 2026. Stripe takes €4.75 (1.5% + €0.25, standard card of the European Economic Area). Mollie takes €3.85 (1.20% + €0.25, consumer Cartes Bancaires card). PayPlug takes €4.75 excluding taxes on the Starter plan (1.5% + €0.25, consumer card of the euro zone), plus €10 per month. By direct debit, GoCardless takes €2 excluding VAT (1% + €0.20, capped at €2 in the euro zone, Standard plan). Prices change and depend on the card: check the provider’s page before you decide.',
      },
      {
        question: 'Is a simple payment link enough?',
        answer:
          'Often, yes. If you sell one thing at a fixed price, collect a few payments a month or offer a single subscription, create a link with your provider: with Stripe, it takes no code. Development makes sense when the amount has to be calculated, when the payment must hold a date or unlock access, or when someone copies every payment into another piece of software. I tell you in the first opinion, even if the answer is to build nothing.',
      },
      {
        question: 'Card or direct debit for a subscription?',
        answer:
          'A card is the simplest for the customer and confirms the payment straight away, but it expires and gets replaced. Direct debit needs an IBAN and takes longer to be confirmed, and it often costs less on regular amounts: €0.35 per SEPA direct debit with Stripe and Mollie, 1% + €0.20 capped at €2 in the euro zone with GoCardless (Standard plan, prices excluding VAT). With Stripe, subscription management is charged 0.7% of the subscription volume. Prices read on 28 December 2026. You can also offer both.',
      },
      {
        question: 'What happens when I refund a customer?',
        answer:
          'With Stripe (pages read on 28 December 2026), you refund all or part of the payment, and the money goes back to the original payment method, in 5 to 10 working days depending on the customer’s bank. Refunding a card adds no fee, but the fee of the original payment is not given back to you: on a €300 deposit, you therefore lose €4.75. In your tool, the refund is linked to the booking or the invoice.',
      },
      {
        question: 'Will my customer have to approve the payment with their bank?',
        answer:
          'Most of the time, yes. According to the note of the French payment security observatory, published by the Banque de France (document of April 2021, read on 28 December 2026), a card payment made by the customer on the internet is subject to strong authentication, with a few exemptions, and their bank can always ask for it. For a subscription, the customer approves when signing up; the next payments, started by you, are not subject to it, provided the trace of that first approval is kept. I use the provider’s payment pages, which handle this step.',
      },
      {
        question: 'Will you see our money or our customers’ cards?',
        answer:
          'No. The account is opened in your name, and the money goes from the customer to the provider, then to your bank account. The customer enters their card on the provider’s page, and your website keeps no card number. I only have limited access to make the connection, which you remove whenever you like.',
      },
      {
        question: 'Have you already set up online payments?',
        answer:
          'Yes. I worked on Izidoor, a booking platform for sports and leisure organisations, with Stripe payment, deposits and refunds. I also created DevLeadHunter, my own software, which collects payments through Stripe and puts the customer’s website online as soon as it is paid.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Online booking, cancellations, off-the-shelf or custom software, the price of a tool: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me what you want to collect',
    description:
      'A deposit, a subscription, invoices? The link to your website and the number of payments per month are enough to start. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe what I need',
  },
  mobileContactBar: {
    text: 'Online payment on your website?',
    buttonLabel: 'Describe what I need',
  },
}
