import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 20 December 2026: the CNIL pages on passwords, authentication, access rights and logging, the impots.gouv.fr FAQ and the DGFiP practical guide on electronic invoicing (see `CUSTOMER_PORTAL_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance offers of the site.
export const CUSTOMER_PORTAL_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build a customer portal with orders and invoices?',
    description:
      'A customer portal where your customers track orders and download invoices: Léo Guillaume (Dibodev) builds it from €2,500. Free first opinion within 48 h.',
    serviceName:
      'Development of a custom online customer portal connected to the company’s software, with order tracking, invoices and documents to download, and messages',
  },
  breadcrumbLabel: 'Customer portal',
  shareImage: {
    titleLines: ['Your customers track', 'their orders online'],
    highlight: 'their orders online',
    subtitle: 'One account per customer, invoices and documents to download, messages',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can build an online customer portal where my customers track their orders and download their invoices? Léo Guillaume builds it, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can build an online customer portal where my customers ',
    titleHighlight1: 'track their orders and download their invoices',
    titlePart2: ', and how much does it cost?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I build custom online customer portals, remotely, anywhere in France. Each customer has an account: they track their orders, read from the software you already use, download their invoices and documents, and write to you about a specific order. Everyone sees only what concerns them, access follows the recommendations of the CNIL, the French data protection authority, and the data stays yours. It starts with a free first opinion within 48 hours, by email; an add-on connected to your software costs €2,500 to €7,000, a custom customer portal €5,000 to €15,000, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Describe my customer portal',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Connected to the software you already have',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what your customers need to find there',
    intro:
      'I cannot price a customer portal without knowing where your orders and invoices are today, how many customers will have an account and what they need to be able to do there. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me which software you use for orders and invoices, how many customers would have an account, and what they ask you most often. Within 48 hours, I tell you by email what your software lets me read, what would need to be built, and a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Add-on connected to your software',
        price: '€2,500 to €7,000',
        description:
          'Your management software stays in place: the portal reads its orders and invoices, through its API or an automatic export, and shows them to each customer. Paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Custom customer portal',
        price: '€5,000 to €15,000',
        description:
          'When the portal does more than show: messages per order, documents uploaded by your customers, requests to approve, several software tools to connect. That is the price of most business tools, more for a complete platform.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month',
        description:
          'Hosting, backups, security updates and fixes, and the connection adapted if your software changes its API or its export. The portal stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'Some management or invoicing software already offers a customer portal: if yours shows what your customers need, I will tell you in the first opinion, and you will not need a custom build.',
      'These are guide prices, not a quote: the price of your portal is written in the quote by options, after our first exchange.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my customer portal',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write my specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What your customers find',
    title: 'One account per customer, and everything that concerns them',
    intro:
      'Orders and invoices are still made in your software. The portal reads them and shows them to the right customer, and only to them.',
    items: [
      {
        title: 'One account per customer, one login per person',
        description:
          'At a business customer, the buyer, the accounts department and the management each have their own login, never a shared account, as the CNIL recommends. You choose who sees what: orders for one, invoices for another.',
      },
      {
        title: 'Orders tracked without a phone call',
        description:
          'The status of each order (received, being prepared, shipped, delivered) is read from your software, through its API or an automatic export. The customer sees it at any time, without calling your team.',
      },
      {
        title: 'Invoices and documents to download',
        description:
          'Invoices, credit notes, delivery notes, certificates, data sheets, contracts: each customer finds their own, filed by order, without asking you again.',
      },
      {
        title: 'Messages attached to the order',
        description:
          'The customer asks their question from the order concerned, your team answers from the same screen, and the exchange stays visible to both. An email announces each new message.',
      },
      {
        title: 'Protected access',
        description:
          'Passwords never stored in plain text, access blocked for a while after several failed attempts, two-factor authentication for your team, a log of logins and downloads that your customers are told about: I apply the recommendations of the CNIL.',
      },
      {
        title: 'The data and the code are yours',
        description:
          'The portal runs on a server in France or in Europe, chosen with you. The code sits in a repository in your name, the data can be exported whenever you like, and you can change developer whenever you like, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business that sells to businesses or to individuals, manages its orders in management software, and gets the same questions every day by phone or email.',
    items: [
      {
        title: '“Where is my order?”, ten times a day',
        description:
          'Each call means opening the software, finding the order and calling back. The customer finds the answer alone, and your team only handles the real questions.',
      },
      {
        title: 'Invoices sent again and again',
        description:
          'A customer’s accounts department has lost the March invoice; someone looks for it and sends it again. In the portal, they download it themselves.',
      },
      {
        title: 'Documents to send with every order',
        description:
          'Certificates of conformity, data sheets, reports, drawings or photos: they are filed with the order instead of going out as attachments, and can be found months later.',
      },
      {
        title: 'Information scattered across several software tools',
        description:
          'Orders in one, invoices in another, documents in a shared folder: the portal brings them together for each customer, without typing anything again.',
      },
      {
        title: 'Your customers are resellers who order from you',
        description:
          'When your customers order online with their own prices and download your product images, it is a reseller portal: the same base, with the catalogue and online ordering on top.',
        link: { label: 'The reseller portal offer', to: '/en/reseller-portal-development' },
      },
      {
        title: 'Not for: a need your software already covers',
        description:
          'Some management or invoicing software already has a customer portal, sometimes as an option. If it shows what your customers need, I will tell you in the first opinion rather than sell you a custom build.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: the customers of an online shop',
        description:
          'If your customers order on your online shop, its “My account” area usually already shows their orders, and often their invoices. A custom portal makes sense when orders go through your team and your management software.',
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
    title: 'Four steps, from the phone to the customer portal',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You tell me which software you use for orders and invoices, how many customers would have an account and what they ask you most. I answer by email: what your software lets me read, what would need to be built, a price range.',
      },
      {
        label: 'Quote by options',
        title: 'Every screen has its price',
        description:
          'Order tracking, invoices, documents, messages, rights per person: you choose what serves your customers, and the price is set before we start.',
      },
      {
        label: 'Build',
        title: 'Tried by a few customers',
        description:
          'I build the portal on a copy of your data and show you each step. Then a few trusted customers try it with their real orders, and whatever gets in the way is fixed before it opens to everyone.',
      },
      {
        label: 'Opening',
        title: 'The invitations, then the report',
        description:
          'Each customer receives an invitation by email and chooses their password. You receive a written report: what is connected, how to open or close an account, where the backups are.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'Who can build an online customer portal where my customers track their orders and download their invoices, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, builds custom online customer portals, remotely, anywhere in France. Each customer has an account, with one login per person: they track their orders, read from your management software, download their invoices and documents, and write to you about an order. An add-on connected to your software costs €2,500 to €7,000, a custom customer portal €5,000 to €15,000, on a quote by options. The first opinion is free, within 48 hours, by email. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'Can the portal read the orders from our management software?',
        answer:
          'Yes, if the software allows it: through its API when it has one, otherwise through an automatic export (a CSV or Excel file) picked up at regular intervals. The portal reads that data; it changes nothing in your software unless you have decided so. I check what your software allows in the first opinion, before any quote, and if the publisher changes its API or its export, maintenance adapts the connection.',
      },
      {
        question: 'Can we put our invoices in the customer portal with e-invoicing?',
        answer:
          'Yes, following one rule. According to the DGFiP FAQ (version of 1 September 2026, read on 20 December 2026), an invoice to a business customer established in France goes through an accredited platform, by 1 September 2027 at the latest for small and medium-sized businesses and micro-businesses, and a simple PDF sent electronically is not an electronic invoice under the reform. The portal therefore does not replace that channel: it shows the list of invoices and, if a PDF is still useful, a copy marked “copie” (copy) or “duplicata” (duplicate), without sending it systematically, as the DGFiP practical guide of December 2026 asks. For your customers who are individuals or established abroad, the same FAQ says you can keep sending them the invoice through the channel of your choice: the portal is one of them.',
      },
      {
        question: 'How do we protect our customers’ data in a customer portal?',
        answer:
          'I apply the recommendations of the CNIL, the French data protection authority (read on 20 December 2026). Each person has their own login, passwords are never stored in plain text, and access is blocked for a while after several failed attempts. The CNIL advises favouring multi-factor authentication when people log in from outside: I put it on your team’s accounts and offer it to your customers. Someone who is no longer authorised loses their access, and rights are reviewed at least once a year. Logins and downloads are recorded in a log, kept between six months and one year as the CNIL recommends.',
      },
      {
        question: 'Who owns the customer portal and our customers’ data?',
        answer:
          'You do. The portal runs on a server in France or in Europe, chosen with you, the code sits in a repository in your name, and the data can be exported whenever you like. You can change developer whenever you like, me included: the written report says where everything is.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, and only remotely. I am in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, then by phone or video call if needed. I do not work on site: for a customer portal, everything is done on a copy of your data, with access created in your name.',
      },
      {
        question: 'Have you already built tools that customers use themselves?',
        answer:
          'Yes. I worked on Izidoor, a booking software adopted by around thirty organisations: each one has a module built into its website, where its customers book and pay online, and the back office handles scheduling, payments and invoicing. I also designed Driving School during my training at Epitech, a driving school application where each student has an account and sees their schedule and remaining driving hours.',
      },
      {
        question: 'How long does it take, and what does it cost once in place?',
        answer:
          'The timeline is written in the quote, next to the price: it depends mostly on what your software lets me read and on the number of screens. Meanwhile, your customers keep calling you as they do today. The portal is paid once; afterwards, if you wish, maintenance (hosting, backups, security updates and fixes) costs €100 to €300 per month depending on the tool. All my public prices are on the pricing page.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Off-the-shelf or custom software, the price of a business tool, online booking, e-invoicing, database security: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your customer portal',
    description:
      'Where your orders and invoices are today, how many customers would have an account, and what they ask you most often. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my customer portal',
  },
  mobileContactBar: {
    text: 'Do your customers call about their orders?',
    buttonLabel: 'Describe my project',
  },
}
