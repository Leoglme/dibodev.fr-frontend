import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 20 December 2026: Service-Public F31144 and F37371 on quotes, the impots.gouv.fr FAQ on electronic invoicing (see `QUOTE_SOFTWARE_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance offers of the site.
export const QUOTE_SOFTWARE_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build quoting software with our own pricing rules?',
    description:
      'Quoting software that applies your prices, options and discounts: Léo Guillaume (Dibodev) builds it from €2,500. Free first opinion within 48 h.',
    serviceName:
      'Development of custom quoting software that applies the company’s own pricing rules, connected to its invoicing software',
  },
  breadcrumbLabel: 'Custom quoting software',
  shareImage: {
    titleLines: ['Your quotes, worked out', 'with your own rules'],
    highlight: 'with your own rules',
    subtitle: 'Prices, options, discounts and margins, in your company’s format',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can build quoting software with our own pricing rules? Léo Guillaume builds it, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can build quoting software ',
    titleHighlight1: 'with our own pricing rules',
    titlePart2: ', and how much does it cost?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I build custom quoting software, remotely, anywhere in France. First we write down your pricing rules together (price lists, quantities, options, discounts, margins); then the software applies them to every quote, laid out in your format, and sends the accepted quote to your invoicing software when that software allows it. AI can prepare a draft from a customer’s request, but a person always approves the quote before it goes out. It starts with a free first opinion within 48 hours, by email; an add-on connected to the software you already use costs €2,500 to €7,000, custom quoting software €5,000 to €15,000, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Describe my quotes',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Your pricing rules, written with you',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on how you work out your prices',
    intro:
      'I cannot price quoting software without seeing how you work out your prices: everything depends on the number of rules, options and discounts, and on the invoicing software to connect. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me two or three recent quotes and how you work them out (a price grid, an Excel file, rules someone keeps in their head). Within 48 hours, I tell you by email whether your current software can do it, what would need to be built, and a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Add-on connected to your software',
        price: '€2,500 to €7,000',
        description:
          'Your invoicing software stays in place: a small custom tool works out the quote with your rules, then creates it in that software through its API or an import, when the software allows it. Paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Custom quoting software',
        price: '€5,000 to €15,000',
        description:
          'When quotes are the heart of your work: price list, pricing rules, quotes in your format, follow-up of the quotes sent, and accepted quotes passed on to your invoicing. That is the price of most business tools, more for a complete platform.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. You change a price or a discount yourself, without me; a larger new pricing rule is priced separately. The tool stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'If your prices fit in a list of items with a few discounts, your invoicing software can probably already produce your quotes: I will tell you in the first opinion, and you will not need a custom build.',
      'These are guide prices, not a quote: the price of your tool is written in the quote by options, after our first exchange.',
      'The usage fees of the AI model, if you take that option, are not included: they are paid directly to the model provider, on an account in your name, according to the volume processed.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my quotes',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write my specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What the software does',
    title: 'Your pricing rules, applied to every quote',
    intro: 'The calculation you do today by hand or in a spreadsheet, done the same way by everyone, every time.',
    items: [
      {
        title: 'Your rules, written down',
        description:
          'Price lists, volume prices, options that bring others with them, discounts per customer, minimum margin, rounding: we write them down together and you approve them before I code them. Afterwards, you change a price or a discount yourself, without me.',
      },
      {
        title: 'The margin seen before sending',
        description:
          'The cost price and the margin of each quote are shown to you, never to the customer. A discount that drops below the minimum margin needs a manager’s approval.',
      },
      {
        title: 'The quote in your format, with the details your trade requires',
        description:
          'Your logo, your layout, your terms, how long the offer is valid and the mandatory details of your activity: the quote goes out as a PDF, by email, numbered and filed.',
      },
      {
        title: 'Follow-up until the customer says yes',
        description:
          'Quotes sent, accepted, refused or expired, in one place. Those close to the end of their validity are flagged to you, and an accepted quote goes to your invoicing software, when that software allows it, without being typed again.',
      },
      {
        title: 'AI suggests, a person approves',
        description:
          'AI can read a customer’s request (an email, a purchase order, a product list as a PDF) and prepare the lines from your price list. Prices always come from your rules, never from the AI, and nothing goes to the customer without a person’s approval.',
      },
      {
        title: 'The code and the data are yours',
        description:
          'The code sits in a repository in your name, with the access. Your quotes and your price list can be exported whenever you like, and you can change developer whenever you like, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business whose prices are worked out (quantities, options, discounts, margins) rather than read from a list, and which sends dozens or hundreds of quotes a month.',
    items: [
      {
        title: 'A quote takes an hour of calculations',
        description:
          'Prices depend on quantities, options and the customer. Someone redoes the calculation by hand, or in an Excel file only they know how to run.',
      },
      {
        title: 'Two people, two prices for the same request',
        description:
          'Everyone applies their own discounts and rounding. With written rules, everyone gets the same price, and exceptions go through an approval.',
      },
      {
        title: 'Your invoicing software cannot work out your prices',
        description:
          'It produces your quotes and invoices, but your rules (price per metre, options linked to each other, a coefficient per customer) do not fit into it. An add-on works out the quote and passes it on.',
      },
      {
        title: 'Quote requests arriving by email, in a jumble',
        description:
          'They have to be read, the products found, the quantities copied. AI prepares the draft from the message: you save the typing time, not the checking time.',
        link: { label: 'The AI automation offer', to: '/en/ai-automation-small-business' },
      },
      {
        title: 'Your customers want to find their quotes online',
        description:
          'Each customer’s quotes, orders and invoices can also be shown in a customer portal, where they find them without asking you again.',
        link: { label: 'The customer portal offer', to: '/en/customer-portal-development' },
      },
      {
        title: 'Not for: prices that fit in a list',
        description:
          'If your quotes use fixed-price items with a few discounts, most invoicing software can already produce them. I will tell you in the first opinion rather than sell you a custom build.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: a few quotes a month',
        description:
          'With a handful of quotes, a template is enough. The free quote template (Word, Excel and PDF) lists the mandatory details to check for your activity and tracks the quotes you send.',
        isOutOfScope: true,
        link: { label: 'The free quote template', to: '/en/tools/free-templates/quote-template' },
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
    title: 'Four steps, from hand calculations to calculated quotes',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You send me two or three recent quotes, without the sensitive data if you prefer, and tell me what you invoice with. I answer by email: what your software already does, what would need to be built, a price range.',
      },
      {
        label: 'Quote by options',
        title: 'Your rules written down, every line has its price',
        description:
          'I write your pricing rules down and you approve them. The quote separates what is essential from what can wait (the AI, the reminders): you choose, and the price is set before we start.',
      },
      {
        label: 'Build',
        title: 'Checked against your past quotes',
        description:
          'I redo your quotes from the last few months with the software: it must land on your prices, or show why it differs. You follow each step on a copy of your data.',
      },
      {
        label: 'Go-live',
        title: 'The first real quotes, then the report',
        description:
          'Your team writes its first quotes with the tool for a period we agree on, and I fix whatever gets in the way. You receive a written report: the rules in place, how to change a price or a discount, where the backups are.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Who can build quoting software with our own pricing rules, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, builds custom quoting software, remotely, anywhere in France. We write down your pricing rules together (price lists, quantities, options, discounts, margins); the software applies them to every quote, lays it out in your format and sends the accepted quote to your invoicing software when that software allows it. An add-on connected to the software you already use costs €2,500 to €7,000, custom quoting software €5,000 to €15,000, on a quote by options. The first opinion is free, within 48 hours, by email. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'Who can automate the preparation of our quotes with AI?',
        answer:
          'Léo Guillaume (Dibodev) does it, remotely: AI reads the customer’s request (an email, a purchase order, a product list) and prepares a draft quote from your price list. Prices always come from your rules, never from the AI, and a person reads and approves each quote before it goes out. The AI is an option, priced separately in the quote; an add-on connected to your software costs €2,500 to €7,000. The usage fees of the AI model are paid on top, directly to the provider, according to volume.',
      },
      {
        question: 'Do we need to change our invoicing software to get quotes worked out with our rules?',
        answer:
          'No, most of the time. I connect the quoting software to the one you already have, through its API when it has one, otherwise through an import: the accepted quote arrives there without being typed again, and your invoices keep coming out of it. I check what your software allows in the first opinion, before any quote. And if it can already apply your rules, I tell you.',
      },
      {
        question: 'What must a quote show in France?',
        answer:
          'According to Service-Public (pages read on 20 December 2026), a quote is not compulsory everywhere, but it is in some activities, including building work, home repairs and removals, and once the customer accepts it, it binds the business. For building work, it shows in particular the date, the name and address of the business, the customer’s name, the place, a detailed breakdown in quantity and price of each service and product, the hourly labour rate, the total excluding and including VAT, how long the offer is valid and whether the quote is free or paid. The mandatory details depend on the sector: a tradesperson also shows their professional insurance when it is compulsory. The software puts the mandatory details of your activity on every quote, and we check them together before go-live.',
      },
      {
        question: 'Does the quote have to go through e-invoicing?',
        answer:
          'No. According to the DGFiP FAQ (version of 1 September 2026, read on 20 December 2026), documents other than invoices are outside the scope of the reform and are still exchanged however the business chooses. It is the invoice that changes: for a business customer established in France, it goes through an accredited platform, and small, medium and micro businesses will have to issue it that way by 1 September 2027 at the latest. The simplest route is therefore for the accepted quote to go to your invoicing software, connected to an accredited platform, which turns it into the invoice.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, and only remotely. I am in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, then by phone or video call if needed. I do not work on site: for quoting software, everything is done with your past quotes, your price list and access created in your name.',
      },
      {
        question: 'Have you built this kind of tool before?',
        answer:
          'Yes. I worked on Izidoor, a booking software whose back office handles scheduling, payments and invoicing, adopted by around thirty organisations. Three business applications I built at Kodeva, during my work-study years, are still in production in small and medium businesses.',
      },
      {
        question: 'How long does it take, and what does it cost once in place?',
        answer:
          'The timeline is written in the quote, next to the price: it depends mostly on the number of rules to carry over and on what your invoicing software allows. Meanwhile, you keep writing your quotes as you do today. The software is paid once; afterwards, if you wish, maintenance (hosting, backups, updates and fixes) costs €100 to €300 per month depending on the tool. All my public prices are on the pricing page.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Off-the-shelf or custom software, the price of a business tool, quotes and invoices by trade, AI in a small business, e-invoicing: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your quotes',
    description:
      'How you work out your prices today, how many quotes go out each month, and what you invoice with. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my quotes',
  },
  mobileContactBar: {
    text: 'Quotes that take long to work out?',
    buttonLabel: 'Describe my need',
  },
}
