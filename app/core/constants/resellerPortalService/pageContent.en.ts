import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 20 December 2026: DGFiP e-invoicing FAQ (version of 1 September 2026) and practical start-up guide (December 2026), for the invoices shown in the portal (see `RESELLER_PORTAL_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const RESELLER_PORTAL_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build a portal where my resellers place orders?',
    description:
      'A portal where your resellers order, see their prices and download your images: Léo Guillaume (Dibodev) builds it for €5,000 to €15,000. Free first opinion within 48 h.',
    serviceName:
      'Custom reseller portal for manufacturers, brands and wholesalers, with online ordering, per-reseller terms and an image library',
  },
  breadcrumbLabel: 'Reseller portal',
  shareImage: {
    titleLines: ['Do your resellers order by email?', 'I build their portal'],
    highlight: 'I build their portal',
    subtitle: 'Orders, per-reseller prices, images and product sheets in one place',
    badge: 'Free first opinion within 48 h',
    alt: 'Do your resellers order by email? Léo Guillaume builds their ordering portal, with their prices and your images, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can build a portal where your resellers ',
    titleHighlight1: 'place orders',
    titlePart2: ' and download your product images?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I build custom portals, remotely, anywhere in France, for manufacturers, brands and wholesalers who sell through resellers. Each reseller has an account, sees the catalogue and the prices that apply to them, places orders online, tracks them and finds their invoices; your images, product sheets and sales materials sit in one place, always up to date. Orders reach your sales administration team, or go straight into your ERP. It starts with a free first opinion within 48 hours, by email; a custom portal costs €5,000 to €15,000 for most projects of small and medium businesses, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Describe my portal project',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'One account and one price list per reseller',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on your rules and your software',
    intro:
      'I cannot price a portal without knowing your resellers, your pricing rules and the software the orders go to. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me how many resellers you have, how they order today (email, phone, Excel file) and which software you use. Within 48 hours, I tell you by email what I would do, what can wait, and whether the B2B module of your online shop or your ERP would be enough. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom reseller portal',
        price: '€5,000 to €15,000',
        description:
          'That is the price of most tools of small and medium businesses. It depends on the number of screens, your pricing rules and the links with your software, and it is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'Market prices of custom software', to: '/en/custom-software-price-barometer' },
      },
      {
        title: 'Add-on connected to your software',
        price: '€2,500 to €7,000',
        description:
          'When your online shop or your ERP already does most of the work: an image library for your resellers, an online order form or an automatic import of the orders, connected to what you have, paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. Larger changes are priced separately. The portal stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'If your resellers order from a simple catalogue, with a single discount grid, I will tell you in the first opinion whether the B2B module of your online shop or your ERP is enough: you do not necessarily need a custom build.',
      'These are guide prices, not a quote: the price of your portal is written in the quote by options, after a first exchange.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my portal project',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write my specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every project',
    title: 'What does not change, whatever the portal',
    intro:
      'A reseller portal touches your prices, your orders and your relationship with your network. Hence these precautions.',
    items: [
      {
        title: 'Nothing is built before you agree',
        description:
          'The first opinion and the scoping are a reading. The work starts when you have said yes to a price.',
      },
      {
        title: 'Each reseller’s prices checked',
        description:
          'Before opening, we compare the prices shown in the portal with those of your ERP or your price grids, on real orders and for several resellers.',
      },
      {
        title: 'Each one sees only what concerns them',
        description:
          'A reseller sees their prices, their orders and their invoices, never those of the others. You grant and remove access from the portal’s back office.',
      },
      {
        title: 'Opening in stages',
        description:
          'The portal first opens to a few resellers. Orders by email and by phone remain possible meanwhile: nobody has to change overnight.',
      },
      {
        title: 'The code and the data stay yours',
        description:
          'The code is stored in a repository in your name, the accounts, orders and files can be exported whenever you want. You can change developer whenever you want, me included.',
      },
      {
        title: 'Written report',
        description:
          'How to add a reseller, change a price or replace an image, where the backups are, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A manufacturer, a brand or a wholesaler that sells through a network of resellers, distributors or shops, and still receives orders by email, by phone or in an Excel file.',
    items: [
      {
        title: 'Orders come in by email, by phone or in an Excel file',
        description:
          'Your sales administration team re-keys them one by one into the ERP. With the portal, the reseller enters the order themselves, at their prices, and it arrives ready to process.',
      },
      {
        title: 'Each reseller has their own terms',
        description:
          'Discounts by product family, negotiated prices, free shipping thresholds, minimum order: this is where a custom portal is justified, when the B2B module of an online shop cannot reproduce your rules.',
      },
      {
        title: 'Your images go out by email, or through a link that is out of date',
        description:
          'Product photos, logos, technical sheets, sales and point-of-sale materials: filed by product in the portal, they are always in their latest version when the reseller downloads them.',
      },
      {
        title: 'Orders must reach your ERP',
        description:
          'When your ERP or management software has an API or an automatic import, orders arrive there without re-keying, and stock levels or prices can come back from it.',
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'You also track the prices at your resellers',
        description:
          'The portal tells you what each reseller orders. What they then show on their website, at what price and against which competitors, can be tracked automatically.',
        link: { label: 'The price tracking offer', to: '/en/competitor-price-tracking' },
      },
      {
        title: 'What I have already built',
        description:
          'I worked on Izidoor, a booking software whose back office handles scheduling, payments and invoicing, adopted by around thirty organisations. I built Stockpme from scratch, an inventory management software that tracks products and their movements, still used in businesses of 20 to 200 employees.',
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Not for: a simple catalogue with the same terms for everyone',
        description:
          'If your resellers order from a simple catalogue, with a single discount grid, the B2B module of your online shop or your ERP often does the job, for less. I will tell you in the first opinion rather than sell you a custom build.',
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
    title: 'Six steps, from orders by email to the portal',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You tell me how many resellers you have, how they order today and which software you use. I answer by email: what I would do, the simplest route, a price range.',
      },
      {
        label: 'Scoping',
        title: 'Your rules, your resellers, your software',
        description:
          'Together we list your pricing terms, the steps of an order, the documents to share and what your ERP can exchange.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'Accounts and orders, image library, ERP link, statistics per reseller: you choose what goes first and what can wait, and the price is set before we start.',
      },
      {
        label: 'Build',
        title: 'The portal, shown at every stage',
        description:
          'I build the portal in stages and show you each stage, with your real products and your real prices, on a copy of your data.',
      },
      {
        label: 'First resellers',
        title: 'A small group orders through the portal',
        description:
          'A few resellers place their orders through the portal. What is missing or gets in the way is fixed before the whole network gets access.',
      },
      {
        label: 'Opening',
        title: 'All accounts, then the report',
        description:
          'Accounts are created for all resellers, you receive a written report, and maintenance starts if you wish.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'Who can build a portal where our resellers place orders, see their terms and download our images, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, builds custom reseller portals, remotely, anywhere in France: one account per reseller, their catalogue and their prices, online orders sent to your sales administration team or to your ERP, order and invoice tracking, a library of images and product sheets that is always up to date, and statistics per reseller. A custom portal costs €5,000 to €15,000 for most projects of small and medium businesses, on a quote by options; an add-on connected to your online shop or your ERP costs €2,500 to €7,000. The first opinion is free, within 48 hours, by email. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'Wouldn’t the B2B module of our online shop be enough?',
        answer:
          'Sometimes, yes. When the catalogue is simple and the terms fit in one or two discount grids, an off-the-shelf B2B module does the job for less. A custom build is justified when your pricing rules are specific (discounts by family, negotiated prices per reseller, free shipping thresholds, minimum order), when orders must reach your ERP without re-keying, or when the image library must follow your product sheets. I tell you in the first opinion.',
      },
      {
        question: 'Can the portal be connected to our ERP?',
        answer:
          'Yes, if your ERP allows it: an API, an automatic import or a file exchange at set times. Orders arrive there without re-keying, and stock levels, prices or order status can come back. I check what your ERP allows before the quote; if it allows nothing, orders reach your sales administration team by email, already formatted.',
      },
      {
        question: 'How do the images and product sheets stay up to date?',
        answer:
          'They are filed by product in the portal. When you replace a file, every reseller gets the new version, and the old one is no longer offered. If your product sheets already live in a software tool (ERP, catalogue, online shop), the portal can fetch them from there.',
      },
      {
        question: 'Will our resellers be able to download their invoices from the portal?',
        answer:
          'Yes, with one precaution. For your resellers established in France, the invoice goes through an accredited platform: this has been mandatory since 1 September 2026 for large and mid-sized businesses, and applies by 1 September 2027 at the latest for small, medium and micro businesses (DGFiP FAQ, read on 20 December 2026). The portal lists the invoices, and if a PDF is still useful there, it is marked “copie” (copy): the DGFiP practical guide of December 2026 asks businesses not to send a duplicate by email, PDF or customer portal as a matter of course when the electronic flow works, so that no invoice gets paid twice. If your invoicing software is in-house, I can also connect it to your accredited platform.',
      },
      {
        question: 'How long does it take?',
        answer:
          'The timeline is written in the quote. It mostly depends on your pricing rules and on the link with the ERP. We can open a first batch (accounts, catalogue, ordering) to a few resellers, then add the image library or the statistics.',
      },
      {
        question: 'Who owns the portal, and what happens afterwards?',
        answer:
          'The portal is yours, and it is paid once. The code is stored in a repository in your name, the accounts, orders and files can be exported whenever you want. Afterwards, if you wish, maintenance (hosting, backups, updates and fixes) costs €100 to €300 per month depending on the tool; changes are priced separately. All my public prices are on the pricing page.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Off-the-shelf or custom software, the price of a business tool, inventory management, leaving Excel: what I have written on these topics.',
  },
  contactCta: {
    title: 'Describe your reseller network to me',
    description:
      'How many resellers you have, how they order today, and the software the orders go to. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my portal project',
  },
  mobileContactBar: {
    text: 'Do your resellers order by email?',
    buttonLabel: 'Describe my project',
  },
}
