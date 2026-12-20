import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 20 December 2026 on impots.gouv.fr (DGFiP pages, FAQs of 1 September 2026, practical start-up guide of December 2026, external specifications of 18 December 2026) and on Service-Public (see `E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, PHP update, custom business software and maintenance pages of the site.
export const E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'French e-invoicing: who can adapt our in-house software?',
    description:
      'Invoices issued by in-house software? Léo Guillaume (Dibodev) adapts it and connects it to an accredited platform, from €2,500. Free first opinion within 48 h.',
    serviceName:
      'Adaptation of in-house invoicing software to French e-invoicing and connection to the accredited platform chosen by the business',
  },
  breadcrumbLabel: 'Adapt software to e-invoicing',
  shareImage: {
    titleLines: ['E-invoicing in 2027?', 'I adapt your in-house software'],
    highlight: 'I adapt your in-house software',
    subtitle: 'New mandatory details, the right format, sent through the accredited platform you choose',
    badge: 'Free first opinion within 48 h',
    alt: 'Must your business issue e-invoices in 2027? Léo Guillaume adapts your in-house software and connects it to the accredited platform you choose, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'E-invoicing in September 2027: who can ',
    titleHighlight1: 'adapt your in-house software',
    titlePart2: '?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I adapt custom invoicing software (in-house tool, business software, intranet) to French e-invoicing, remotely, anywhere in France. Your software keeps its role: it prepares the invoice with the new mandatory details, in an accepted format (UBL, CII or Factur-X), sends it to the accredited platform you have chosen, usually through its API, and collects its feedback (invoice rejected, refused, paid). Small, medium and micro businesses must issue their e-invoices by 1 September 2027 at the latest, and every business has had to be able to receive them since 1 September 2026. It starts with a free first opinion within 48 hours, by email; connecting existing software costs €2,500 to €7,000, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Describe my invoicing software',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Tested before the first real invoice',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what your software already does',
    intro:
      'I cannot price the adaptation of software without seeing it: everything depends on the data it already holds (customers’ SIREN numbers, addresses, VAT), the state of its code and the platform you choose. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me how your invoices are produced today (software, programming language if known, number of invoices per month) and who you invoice (businesses, consumers, public sector, abroad). Within 48 hours, I tell you by email what needs to change, whether you had better keep your software or move to off-the-shelf software, and a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Connection to your accredited platform',
        price: '€2,500 to €7,000',
        description:
          'New mandatory details, invoice format, sending to the platform and status feedback, added to your existing software. That is the price of a custom add-on connected to software you keep, paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Prior update of PHP software',
        price: 'From €690',
        description:
          'If your software runs on an old version of PHP or of its framework (Laravel, Symfony or in-house), we update it first: audit of the code and dependencies, version upgrade, tests on a copy, supported go-live.',
        isHighlighted: false,
        link: { label: 'The PHP update offer', to: '/en/php-update-website-software' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. If the platform or the rules change, the adaptation is priced separately. The software stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'If your tool only produces invoices (a Word or Excel template, a small Access database), I will tell you in the first opinion whether off-the-shelf software already connected to an accredited platform would cost you less than an adaptation.',
      'If the software needs to be largely rewritten, the quote says so before we start: a full rebuild is then a custom application, €5,000 to €15,000.',
      'Any subscription to the accredited platform is paid directly to it.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my invoicing software',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Take the test first: does it apply to me, and when?',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every project',
    title: 'What does not change, whatever the software',
    intro: 'Touching invoicing means touching the money coming in. Hence these precautions.',
    items: [
      {
        title: 'Nothing is built before you agree',
        description:
          'The first opinion and the inventory are a reading. The work starts when you have said yes to a price.',
      },
      {
        title: 'Tested before the first real invoice',
        description:
          'Sending is first done with test invoices, in the platform’s test environment when it has one, then compared with your current invoices: amounts, VAT, mandatory details.',
      },
      {
        title: 'Your invoicing rules kept',
        description:
          'Numbering, payment terms, credit notes, layout: what works for you stays in place. We add what the reform requires, nothing more.',
      },
      {
        title: 'No duplicate invoices',
        description:
          'Once the e-invoice has gone through, no extra PDF sent every time: the DGFiP practical guide (December 2026) asks businesses to avoid duplicates, and to mark the ones still needed, for example “copie” (copy).',
      },
      {
        title: 'The code and the data stay yours',
        description:
          'The code is stored in a repository in your name, your invoices and their statuses stay in your software. You can change developer whenever you want, me included.',
      },
      {
        title: 'Written report',
        description:
          'What is sent, through which route, how to read the statuses, what to do when an invoice is rejected or refused, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business that issues its invoices with software built for it (in-house tool, business software, intranet), and must move to French e-invoicing.',
    items: [
      {
        title: 'Your invoices come out of business software built for you',
        description:
          'Scheduling, field jobs, stock or contracts: the invoice is produced from your activity, and nobody wants to re-key it elsewhere. We keep that and add sending through the platform.',
      },
      {
        title: 'A PHP tool written years ago',
        description:
          'Before touching invoicing, we check the version of PHP and of the framework. If it is no longer supported, the update comes first.',
        link: { label: 'The PHP update offer', to: '/en/php-update-website-software' },
      },
      {
        title: 'You also invoice the public sector',
        description:
          'Chorus Pro remains the receiving platform of the State, local authorities and public bodies. Since 1 September 2026, your accredited platform can also send your invoices there (public works contracts aside), in UBL, CII or Factur-X (DGFiP practical guide, December 2026).',
      },
      {
        title: 'You also sell to consumers or abroad',
        description:
          'These sales do not give rise to an e-invoice, but their data goes to the tax authority through the platform (e-reporting), on the same calendar. Your software can send it along with the invoices.',
      },
      {
        title: 'You are weighing up off-the-shelf software',
        description:
          'Type its name into the site’s checker: accredited platform, connected to one, or nothing, according to the official list and the publishers’ pages.',
        link: { label: 'Check off-the-shelf software', to: '/en/tools/e-invoicing-software-check' },
      },
      {
        title: 'Not for: a simple Word or Excel invoice template',
        description:
          'A Word, Excel or PDF template does not produce e-invoices, and adapting it would cost more than off-the-shelf software already connected to an accredited platform. I will tell you in the first opinion.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: tax advice',
        description:
          'I take care of the software, not of your VAT rules: the category of your transactions or the option to pay VAT on invoicing are for your accountant to confirm.',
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
    title: 'Six steps, from your current software to e-invoicing',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You tell me how your invoices are produced, how many per month, and who you invoice. I answer by email: keep and connect your software, or move to off-the-shelf software, the steps, a price range.',
      },
      {
        label: 'Inventory',
        title: 'What your software has, what it lacks',
        description:
          'Customers’ SIREN numbers, transaction categories, delivery addresses, option to pay VAT on invoicing, numbering, credit notes: we look at your data and your code before pricing.',
      },
      {
        label: 'Platform',
        title: 'You choose it, I check its API',
        description:
          'Choosing the accredited platform is up to you, and you can change it. I read its documentation and the DGFiP specifications (version 3.3 of 18 December 2026), and check that your software can talk to it before the quote.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'Issuing, receiving supplier invoices, e-reporting, code update: you choose what is essential for your deadline and what can wait, and the price is set before we start.',
      },
      {
        label: 'Build',
        title: 'Test invoices first',
        description:
          'I add the mandatory details, the format and the sending, then the reading of the statuses. Everything is tested on test invoices before the first real invoice.',
      },
      {
        label: 'Go-live',
        title: 'The first invoices followed together',
        description:
          'The first real invoices go out, we check their statuses together, and you receive a written report. Maintenance starts if you wish.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'In September 2027 my business will have to issue e-invoices: who can adapt our in-house software, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, adapts custom invoicing software to French e-invoicing, remotely, anywhere in France: new mandatory details, an accepted format (UBL, CII or Factur-X), sending to the accredited platform chosen by the business, usually through its API, and status feedback. Connecting existing software costs €2,500 to €7,000, paid once; a prior update of PHP business software, when needed, from €690; maintenance €100 to €300 per month. The first opinion is free, within 48 hours, by email. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'Isn’t a PDF sent by email enough any more?',
        answer:
          'No. According to the DGFiP FAQ (version of 1 September 2026, read on 20 December 2026), a simple PDF sent electronically is not an e-invoice within the meaning of the reform. The invoice goes through an accredited platform, in a structured format: UBL, CII, or Factur-X, which attaches the invoice data to a PDF. It also carries four new mandatory details: the customer’s SIREN number, the category of the transaction (supply of goods, provision of services, or both), the option to pay VAT on invoicing rather than on payment, where applicable, and the delivery address if it differs from the billing address.',
      },
      {
        question: 'Does our software have to become an accredited platform?',
        answer:
          'No. An accredited platform is an operator registered by the French State: it sends your invoices and extracts the data the tax authority needs. Your software must become what the DGFiP calls a “compatible solution”: it does what the reform expects (details, format, statuses) and it is connected to at least one accredited platform. You choose the platform freely, you sign with it, and you can change it. My work is your software and its connection: I do not replace the platform.',
      },
      {
        question: 'Should we keep our software or move to off-the-shelf software?',
        answer:
          'It depends on what it does besides invoices. If it produces your invoices from your activity (scheduling, field jobs, stock, contracts), keeping and connecting it usually costs less than changing everything, and your team keeps its habits. If it only produces invoices, or if its code is too old to work on, off-the-shelf software already connected to an accredited platform is often simpler. I tell you frankly in the first opinion, and the site’s checker tells you where off-the-shelf software stands.',
      },
      {
        question: 'How long does it take, and when should we start?',
        answer:
          'The timeline is written in the quote. It mostly depends on your data (each business customer’s SIREN number, for example), the state of the code and the tests with the platform. For a small or medium business, issuing becomes mandatory by 1 September 2027 at the latest: starting in the first half of 2027 leaves time to test on real invoices. Receiving has been mandatory for every business since 1 September 2026.',
      },
      {
        question: 'Do we risk a fine if our software is not ready?',
        answer:
          'Yes, once the obligation applies. According to the DGFiP FAQ “J’approfondis la facturation électronique” (version of 1 September 2026), an invoice not issued electronically carries a €50 fine, capped at €15,000 per calendar year, and the first offence is not fined. The DGFiP practical guide updated in December 2026 adds that no penalty will be applied for 2026 breaches, and that from 1 January 2027 the administration will tell apart the businesses that act from those that have done nothing. The calendar itself does not move.',
      },
      {
        question: 'Who owns the work, and what happens afterwards?',
        answer:
          'You do. The code is stored in a repository in your name, and your invoices and their statuses stay in your software. Afterwards, if you wish, maintenance (hosting, backups, updates and fixes) costs €100 to €300 per month depending on the tool; if the platform changes its API or the rules change, the adaptation is priced separately. All my public prices are on the pricing page.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'What e-invoicing changes, invoicing for a garage, off-the-shelf or custom software, the price of a business tool: what I have written on these topics.',
  },
  contactCta: {
    title: 'Describe your invoicing software to me',
    description:
      'How your invoices are produced, how many per month, and who you invoice. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my invoicing software',
  },
  mobileContactBar: {
    text: 'E-invoicing in 2027?',
    buttonLabel: 'Describe my software',
  },
}
