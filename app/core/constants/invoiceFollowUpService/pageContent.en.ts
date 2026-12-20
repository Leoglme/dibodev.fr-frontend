import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 20 December 2026: Entreprendre.Service-Public pages on payment terms between businesses and on electronic invoicing (see `INVOICE_FOLLOW_UP_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance pages of the site.
export const INVOICE_FOLLOW_UP_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'What tool tracks overdue invoices, without a spreadsheet?',
    description:
      'The list of overdue invoices every morning, without a spreadsheet: Léo Guillaume (Dibodev) connects it to your invoicing, from €2,500. Free first opinion within 48 h.',
    serviceName:
      'Overdue invoice and payment reminder tracking tool, connected to the invoicing software and the bank statements',
  },
  breadcrumbLabel: 'Overdue invoice tracking',
  shareImage: {
    titleLines: ['Your overdue invoices,', 'every morning, no spreadsheet'],
    highlight: 'every morning, no spreadsheet',
    subtitle: 'Connected to your invoicing and your bank, reminders in stages',
    badge: 'Free first opinion within 48 h',
    alt: 'What tool tells me every morning which invoices are overdue, without a spreadsheet? Léo Guillaume connects it to your invoicing, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'What tool tells me every morning which invoices are overdue, ',
    titleHighlight1: 'without a spreadsheet',
    titlePart2: '?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I build tools that tell you every morning which invoices are overdue, remotely, anywhere in France. The tool connects to your invoicing software and to your bank statements: it lists the overdue invoices with the customer, the amount and the number of days late, prepares the reminders step by step, and takes an invoice off the list as soon as its payment arrives. It starts with a free first opinion within 48 hours, by email; an add-on connected to your software costs €2,500 to €7,000, on a quote by options, and if your invoicing software already does it, I tell you so.',
    ctaText: 'Describe my invoice follow-up',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Connected to your software, no retyping',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what needs connecting',
    intro:
      'I cannot price the tool without knowing what you invoice with, how your bank provides its statements and how many invoices go out each month. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me which software you invoice with, which bank you use, and how you track late payments today. Within 48 hours, I tell you by email whether your software already does it, what would need connecting, and a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Add-on connected to your software',
        price: '€2,500 to €7,000',
        description:
          'Your invoicing software stays in place: a small custom tool reads its invoices and your bank statements, gives you the morning list and prepares the reminders. Paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Custom application',
        price: '€5,000 to €15,000',
        description:
          'When payment tracking is part of a wider tool: quotes, orders, invoices and reminders in one place. That is the price of most business tools, more for a complete platform.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month',
        description:
          'Hosting, backups, updates and fixes, and the connection adjusted if your software or your bank changes its export. The tool stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'Many invoicing tools already list overdue invoices and send reminders: if yours does, I will tell you in the first opinion, and you will not need a custom build.',
      'These are guide prices, not a quote: the price of your tool is written in the quote by options, after the first exchange.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my invoice follow-up',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Start with the free payment tracker (Excel)',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What the tool does',
    title: 'Every morning, what you need to know about your invoices',
    intro:
      'Invoices are still made in your software. The tool reads them, compares them with the payments received and tells you what to do.',
    items: [
      {
        title: 'The morning list',
        description:
          'Invoices past their due date and unpaid, with the customer, the amount and the number of days late, oldest first. By email every morning, or on a screen.',
      },
      {
        title: 'Reminders in stages',
        description:
          'A polite reminder shortly after the due date, a firm reminder next, then the formal notice, at the intervals you choose. Each reminder is prepared: you read it before it goes out, or it leaves on its own if you decide so.',
      },
      {
        title: 'Payments matched',
        description:
          'Incoming transfers are compared with the invoices, from the bank statements or from your software. A paid invoice leaves the list, and a payment with no reference is flagged to you instead of being forgotten.',
      },
      {
        title: 'Plugged into what you have',
        description:
          'Your invoicing or accounting software, through its API when it has one, otherwise through its export, and the export of your bank statements. Nothing to retype.',
      },
      {
        title: 'History per customer',
        description:
          'Reminders sent, payment promises, disputes in progress, all in one place. Whoever calls the customer knows where things stand.',
      },
      {
        title: 'Penalties and the fixed fee calculated',
        description:
          'For your business customers, the tool calculates the penalties at the rate written on your invoices and the €40 fixed recovery fee per invoice paid late: you then decide whether to claim them.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business that invoices other businesses, issues dozens or hundreds of invoices a month, and tracks late payments in a spreadsheet or from memory.',
    items: [
      {
        title: 'The unpaid invoices spreadsheet is never up to date',
        description:
          'Someone copies the invoices and ticks the payments when they have time. The day reminders are due, nobody knows which figure is right.',
      },
      {
        title: 'Reminders go out too late, or not at all',
        description:
          'A late payment gets noticed while doing the cash flow, weeks after the due date, and the reminder goes out at the wrong time, or never.',
      },
      {
        title: 'Transfers you cannot match',
        description:
          'One customer pays three invoices in a single transfer, another with no reference. The tool suggests the match, you confirm.',
      },
      {
        title: 'Electronic invoicing changes your tools',
        description:
          'According to Service-Public (page published on 2 September 2026), every business in France must be able to receive electronic invoices since 1 September 2026, and issuing them becomes compulsory on 1 September 2027 for SMEs and micro-businesses. If you change invoicing software for the occasion, the follow-up tool connects to the new one.',
        link: { label: 'E-invoicing: check my software', to: '/en/tools/e-invoicing-software-check' },
      },
      {
        title: 'You also want to see your cash flow',
        description:
          'Late payments belong on a dashboard, next to revenue and cash flow, with the figures from your other software.',
        link: { label: 'The custom dashboard offer', to: '/en/custom-business-dashboard' },
      },
      {
        title: 'Not for: a need your software already covers',
        description:
          'Many invoicing tools list overdue invoices and send reminders. If yours does, it is often just a matter of switching it on: I will tell you in the first opinion rather than sell you a custom build.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: a few invoices a month',
        description:
          'With a handful of invoices, a spreadsheet is enough. The free Excel payment tracker sorts the customers to chase, oldest delay first, and comes with French reminder letters.',
        isOutOfScope: true,
        link: {
          label: 'The free reminder letters and payment tracker',
          to: '/en/tools/free-templates/payment-reminder-letter',
        },
      },
      {
        title: 'Not for: debt collection on your behalf',
        description:
          'I build the tool; I do not call your customers and I do not handle court recovery. I work only remotely, and I answer within 48 hours, by email first, by phone next.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, from the spreadsheet to the morning list',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You tell me what you invoice with, which bank you use and how you track late payments today. I answer by email: what your software already does, what would need connecting, a price range.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'The morning list, the reminders, payment matching, penalties: you choose what is useful, and the price is set before we start.',
      },
      {
        label: 'Build',
        title: 'Tested on your invoices',
        description:
          'I connect the tool to a copy of your data and compare it with your current tracking: the same invoices must come out as overdue. You read the reminder templates before the first one goes out.',
      },
      {
        label: 'Start-up',
        title: 'The first list, then the report',
        description:
          'The tool sends its first morning list, you use it for a period agreed together, and I fix whatever gets in the way. You receive a written report: what is connected, how to change a reminder, where the backups are.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'What tool tells me every morning which invoices are overdue, without a spreadsheet?',
        answer:
          'Often, your invoicing software already does it: many list overdue invoices and send reminders. When it does not, when your invoices come from several tools or when payments land in a bank it cannot read, Léo Guillaume (Dibodev), a freelance developer near Rennes, builds a tool connected to your invoicing software and your bank statements: every morning, the list of overdue invoices with the customer, the amount and the days late, reminders prepared in stages and payments matched. An add-on connected to your software costs €2,500 to €7,000, a custom application €5,000 to €15,000, on a quote by options. Free first opinion within 48 hours, by email. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'Can you connect the tool to our invoicing software and our bank?',
        answer:
          'Yes, if the software allows it: through its API when it has one, otherwise through the export it can produce (a CSV or Excel file), and through the export of your bank statements. I check what your software allows in the first opinion, before any quote. If the vendor changes its export, maintenance adjusts the connection.',
      },
      {
        question: 'What penalties can a French business claim from a customer who pays late?',
        answer:
          'According to Service-Public (page checked on 7 August 2026, read on 20 December 2026), between businesses, late payment penalties are due without any reminder being needed, at a rate that cannot be lower than three times the legal interest rate, and each invoice paid late entitles you to a fixed €40 recovery fee. As a rule, the payment term is 30 days after delivery or service; a term agreed between you cannot exceed 60 days from the invoice date, or 45 days end of month. The tool calculates these amounts; you decide whether to claim them.',
      },
      {
        question: 'Do the reminders go out on their own?',
        answer:
          'As you wish. At first, I advise reading each reminder before it goes out: a customer who has just paid, or who disputes an invoice, must not receive a formal notice. Once the matching is reliable, the first reminders can go out on their own, and the firm ones stay approved by you.',
      },
      {
        question: 'Is our bank data safe?',
        answer:
          'The tool only reads what it needs: the invoices, the payments received and their references. It reads the statements; it cannot make any payment. It runs on a server in France or in Europe, chosen with you, and the code and the data stay yours.',
      },
      {
        question: 'Have you built this kind of tool before?',
        answer:
          'Yes. I worked on Izidoor, a booking software whose back office handles scheduling, payments and invoicing, adopted by around thirty organisations. Three business applications I created are still in production in small and medium businesses.',
      },
      {
        question: 'How long does it take, and what does it cost once in place?',
        answer:
          'The timeline is written in the quote, next to the price: it mostly depends on what your invoicing software and your bank can export. Meanwhile, the free payment tracker can do the job. The tool is paid once; afterwards, if you wish, maintenance (hosting, backups, updates, fixes, and the connection adjusted if an export changes) costs €100 to €300 per month depending on the tool. All my public prices are on the pricing page.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Electronic invoicing, off-the-shelf or custom software, leaving Excel, invoicing tools by trade: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me how you track your invoices',
    description:
      'Which software you invoice with, how many invoices a month, and how you track late payments today. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my invoice follow-up',
  },
  mobileContactBar: {
    text: 'Overdue invoices to keep track of?',
    buttonLabel: 'Describe my need',
  },
}
