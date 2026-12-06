import type { DibodevTradeQuizWording } from '~/core/types/DibodevTradeSoftwareQuiz'

export const CONSTRUCTION_COMPANY_QUIZ_WORDING_EN: DibodevTradeQuizWording = {
  numberLocale: 'en-GB',
  quizName: 'Which software for your construction company?',
  questions: [
    {
      id: 'team',
      title: 'How many of you are there, job sites and office included?',
      helpText: 'Site workers, site managers, office staff and you included.',
      leadMessageLabel: 'Team',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'person', icon: null },
        { id: '2-4', label: '2 to 4', unit: 'people', icon: null },
        { id: '5-10', label: '5 to 10', unit: 'people', icon: null },
        { id: '10+', label: '10+', unit: 'people', icon: null },
      ],
    },
    {
      id: 'sites',
      title: 'How many depots or branches?',
      helpText: 'Each address your teams leave from, not counting your job sites.',
      leadMessageLabel: 'Depots and branches',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'address', icon: null },
        { id: '2-3', label: '2 or 3', unit: 'addresses', icon: null },
        { id: '4+', label: '4+', unit: 'addresses', icon: null },
      ],
    },
    {
      id: 'scope',
      title: 'What do you do?',
      helpText: '',
      leadMessageLabel: 'Activities',
      display: 'cards',
      selection: 'multiple',
      maxSelected: null,
      options: [
        { id: 'masonry', label: 'Masonry and structural work', unit: '', icon: 'Hammer' },
        { id: 'renovation', label: 'Full renovation, all trades', unit: '', icon: 'Wrench' },
        {
          id: 'finishing',
          label: 'Finishing trades: plastering, painting, tiling, flooring',
          unit: '',
          icon: 'Palette',
        },
        {
          id: 'contracts',
          label: 'Contracts with progress invoices, as main contractor or subcontractor',
          unit: '',
          icon: 'ClipboardCheck',
        },
      ],
    },
    {
      id: 'pains',
      title: 'What takes up most of your time?',
      helpText: '',
      leadMessageLabel: 'Time-consuming tasks',
      display: 'list',
      selection: 'multiple',
      maxSelected: 3,
      options: [
        { id: 'quotes', label: 'Writing quotes and pricing work items', unit: '', icon: null },
        { id: 'purchases', label: 'Tracking purchases and supplier prices', unit: '', icon: null },
        { id: 'planning', label: 'Scheduling the teams and the job sites', unit: '', icon: null },
        { id: 'siteTracking', label: 'Tracking the progress and the hours of each job', unit: '', icon: null },
        {
          id: 'progressInvoices',
          label: 'Preparing progress invoices and tracking retention money',
          unit: '',
          icon: null,
        },
        { id: 'jobCosting', label: 'Knowing whether a job made money', unit: '', icon: null },
        { id: 'payments', label: 'Invoicing deposits and chasing late payments', unit: '', icon: null },
        { id: 'snags', label: 'Following up snags after the handover', unit: '', icon: null },
      ],
    },
    {
      id: 'current',
      title: 'Do you already use management software?',
      helpText: '',
      leadMessageLabel: 'Current software',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        {
          id: 'none',
          label: 'No, quotes in Excel or Word and a site notebook',
          unit: '',
          icon: 'FileSpreadsheet',
        },
        {
          id: 'unfit',
          label: 'Yes, but it fits our jobs poorly, or our tools do not talk to each other',
          unit: '',
          icon: 'AlertCircle',
        },
        { id: 'fit', label: 'Yes, and it suits us', unit: '', icon: 'CheckCircle' },
      ],
    },
    {
      id: 'priority',
      title: 'What matters most to you?',
      helpText: '',
      leadMessageLabel: 'Priority',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: 'budget', label: 'Starting fast, on a small budget', unit: '', icon: 'Zap' },
        { id: 'simple', label: 'A simple tool, in the office and on site alike', unit: '', icon: 'Smile' },
        {
          id: 'rules',
          label: 'A tool that links our quotes, purchases, hours and progress invoices',
          unit: '',
          icon: 'SlidersHorizontal',
        },
        {
          id: 'ownership',
          label: 'No more subscription, and keeping our data',
          unit: '',
          icon: 'KeyRound',
        },
      ],
    },
  ],
  conjunction: 'and',
  priceRangeTemplate: '€{min} to €{max}',
  weeksRangeTemplate: '{min} to {max} weeks',
  recapTeamWords: {
    '1': 'a single person',
    '2-4': '2 to 4 people',
    '5-10': '5 to 10 people',
    '10+': 'more than 10 people',
  },
  recapSitesWords: {
    '1': 'a single depot',
    '2-3': '2 or 3 depots or branches',
    '4+': 'at least 4 depots or branches',
  },
  recapScopeWords: {
    masonry: 'masonry and structural work',
    renovation: 'renovation',
    finishing: 'finishing trades',
    contracts: 'contracts with progress invoices',
  },
  recapScopeTemplate: '{items}',
  complementPainWords: {
    quotes: 'quotes',
    purchases: 'purchases and supplier prices',
    planning: 'the team schedule',
    siteTracking: 'job and hours tracking',
    progressInvoices: 'progress invoices',
    jobCosting: 'the margin of each job',
    payments: 'invoices and payment reminders',
    snags: 'snags after the handover',
  },
  features: {
    quotes:
      'Quotes in a few clicks, with your work items and direct costs, VAT per line with the customer’s statement, the site waste section and the ten-year insurance certificate attached',
    purchases:
      'Your suppliers’ prices used in your work items, and each order linked to its job until the purchase invoice',
    planning: 'The schedule of the teams and the job sites, visible to everyone on their phone',
    siteTracking: 'The progress of each job and everyone’s hours, entered on the phone, with photos',
    progressInvoices:
      'Progress invoices drawn from the quote, trade by trade, with the running total, the retention money and the deposits already paid',
    jobCosting: 'The margin of each job: purchases, hours and subcontracting, compared with the quote',
    payments:
      'Deposit and final invoices drawn from the quote, with payment reminders and ready for French e-invoicing',
    snags:
      'The handover report signed on site, snags followed up until they are cleared, and the start date of the warranties',
    materials:
      'The quantities of materials drawn from the quote (concrete, blocks, steel), ordered and delivered job by job, with equipment hire',
    subcontractors:
      'Your subcontractors trade by trade, with their quotes, their reverse-charge VAT invoices and their progress',
    measurements:
      'Quantities measured on site, room by room (walls, floors, ceilings), that fill in the quote directly',
    retention:
      'The retention money of each contract with its release date, one year after the handover, the variations and the final account',
    multiSite: 'The schedule, the equipment and the orders of each depot or branch, and teams lent from one to another',
  },
  checks: {
    primary:
      'Does the accepted quote become orders, a schedule, progress invoices and then an invoice, with nothing retyped?',
    quotes: 'Does the work item library cover your trade, and can your own prices and labour times be saved in it?',
    purchases: 'Can your suppliers’ price lists be imported, and can each purchase be linked to a job?',
    planning: 'Can you see the teams, the job sites and the equipment on the same schedule?',
    siteTracking: 'Can hours be entered per job from a phone, even with no network?',
    progressInvoices:
      'Does it handle progress invoices, retention money and shared site costs (compte prorata), and in which plan?',
    jobCosting: 'Can you compare, job by job, the quote with purchases and the hours actually worked?',
    payments: 'Does it handle deposits, payment reminders and French e-invoicing (Factur-X)?',
    snags: 'Can you get the handover report signed on site and track the clearance of snags?',
    materials: 'Can you draw the quantities to order from the quote, and track deliveries and equipment hire per job?',
    subcontractors: 'Does it handle subcontractors trade by trade, with their reverse-charge VAT invoices?',
    measurements: 'Can you enter quantities room by room on a phone or tablet, and find them in the quote?',
    retention: 'Does it track retention money until its release, the variations and the final account?',
    export: 'Can you export your data (customers, work items, jobs, invoices) if you change software?',
  },
  market: {
    eyebrow: 'Budget to plan',
    priceRange: 'Free to €199',
    priceSuffix: 'per month excl. VAT, depending on the publisher and the plan',
    priceExamples: [
      { label: 'Tolteck', value: '€25 excl. VAT/month' },
      { label: 'Costructor', value: 'free to €60 excl. VAT/month' },
      { label: 'Batappli', value: '€39 or €79 excl. VAT/month' },
      { label: 'Obat', value: '€39 to €129 excl. VAT/month' },
    ],
    footnote:
      'Mediabat shows €37 to €67 per month (excl. or incl. VAT not stated), Sage Batigest Connect €36.08 to €122.25 excl. VAT and hemea Club Pro €59 to €199 excl. VAT. Extra users are often charged separately. EBP Bâtiment ELITE is on quote.',
    footnoteLink: { label: 'See all prices', href: '#software' },
    adviceTitle: 'Check before choosing',
    disclaimer: 'Public prices checked on 6 December 2026.',
    ctaLabel: 'Ask for free advice',
    leadFormTitle: 'Free advice to choose your software',
    leadFormIntro:
      'I reply within 24 hours, by email first, or by phone if you prefer. Your test answers are attached to your message.',
    leadBudget: 'Off-the-shelf software, free to €199 excl. VAT per month',
  },
  project: {
    eyebrow: 'Price range, fixed price',
    durationLabel: 'Timeline',
    maintenanceLabel: 'Maintenance',
    maintenanceValue: '€100 to €300/month',
    complementFootnote: 'Paid once, on top of your current subscription.',
    customFootnote: 'Paid once: the tool and its code belong to you.',
    adviceTitle: 'To plan first',
    disclaimer: 'Indicative result. The final price is set in the quote.',
    ctaLabel: 'Get my estimate',
    leadFormTitle: 'Get my detailed estimate',
    leadFormIntro:
      'I reply within 24 hours with first ideas and a more precise budget. Your test answers are attached to your message.',
    leadBudgetTemplate: '{range} ({kind})',
    complementKind: 'custom extension',
    customKind: 'custom tool',
  },
  results: {
    custom: {
      title: 'A custom tool for your construction company',
      explanation:
        'At your size, with your work items, your purchases and your teams spread over several job sites, off-the-shelf software makes you juggle between the quoting software, the hours spreadsheet and the progress invoice binder. A tool designed for you links the quote, purchases, hours, progress invoices and the margin of each job, and it belongs to you. Your accounts and your suppliers’ price lists stay in place, connected to the tool.',
    },
    complement: {
      title: 'Keep your software, add a custom extension',
      explanation:
        'Your software does the basic work, no need to change it. A small tool plugged into it can fix what still takes up your time{pains}.',
      painsTemplate: ': {list}',
    },
    solo: {
      title: 'Off-the-shelf software is enough for you',
      explanation:
        'Working alone, construction quoting software under €40 excl. VAT per month covers the essentials: quotes, work item library, deposits, progress invoices and invoices. A custom tool would not pay off.',
      keepCurrentSentence: ' If yours suits you, keep it.',
    },
    market: {
      title: 'Off-the-shelf software is enough for now',
      explanation:
        'At your size, construction software covers the essentials: quotes, progress invoices, purchases, scheduling and job tracking. Look at which plan includes job tracking and purchases: they are rarely in the first one. A custom tool would cost you more than it would earn you today.',
      unfitSentence: ' If yours does not suit you, compare two or three with the points below before changing.',
    },
  },
}
