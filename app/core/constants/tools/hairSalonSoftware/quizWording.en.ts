import type { DibodevTradeQuizWording } from '~/core/types/DibodevTradeSoftwareQuiz'

/** English texts of the hair salon and beauty institute software test. */
export const HAIR_SALON_QUIZ_WORDING_EN: DibodevTradeQuizWording = {
  numberLocale: 'en-GB',
  quizName: 'Which software for your hair salon or beauty institute?',
  questions: [
    {
      id: 'team',
      title: 'How many of you work at the salon?',
      helpText: 'Hairdressers, beauticians, apprentices and yourself included.',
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
      title: 'How many salons or institutes?',
      helpText: 'Each salon at its own address. Home visits only: choose 1.',
      leadMessageLabel: 'Salons',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'salon', icon: null },
        { id: '2-3', label: '2 or 3', unit: 'salons', icon: null },
        { id: '4+', label: '4+', unit: 'salons', icon: null },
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
        { id: 'hairSalon', label: 'Hair salon or barber shop', unit: '', icon: 'Scissors' },
        { id: 'beautyInstitute', label: 'Beauty institute, nail bar or spa', unit: '', icon: 'Droplets' },
        { id: 'homeVisits', label: 'Hairdressing or beauty care at home', unit: '', icon: 'Car' },
        { id: 'retail', label: 'Product sales and gift cards', unit: '', icon: 'Store' },
      ],
    },
    {
      id: 'pains',
      title: 'What takes up most of your time?',
      helpText: '',
      leadMessageLabel: 'What takes time',
      display: 'list',
      selection: 'multiple',
      maxSelected: 3,
      options: [
        { id: 'onlineBooking', label: 'Taking appointments over the phone', unit: '', icon: null },
        { id: 'noShows', label: 'Dealing with no-shows and last-minute cancellations', unit: '', icon: null },
        { id: 'cashUp', label: 'Cashing up and matching payments', unit: '', icon: null },
        { id: 'staffPlanning', label: 'Planning the schedule and counting the team’s hours', unit: '', icon: null },
        { id: 'commissions', label: 'Working out each team member’s sales and commission', unit: '', icon: null },
        { id: 'stock', label: 'Tracking product stock and placing orders', unit: '', icon: null },
        {
          id: 'clientFile',
          label: 'Keeping client records (colour formulas, treatments, preferences)',
          unit: '',
          icon: null,
        },
        { id: 'dailyFigures', label: 'Copying the day’s takings into a spreadsheet', unit: '', icon: null },
      ],
    },
    {
      id: 'current',
      title: 'Do you already use salon software?',
      helpText: '',
      leadMessageLabel: 'Current software',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        {
          id: 'none',
          label: 'No, a paper diary, a till and a spreadsheet',
          unit: '',
          icon: 'FileSpreadsheet',
        },
        {
          id: 'unfit',
          label: 'Yes, but it costs too much or does not fit the way we work',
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
        { id: 'budget', label: 'Getting started fast, on a small budget', unit: '', icon: 'Zap' },
        { id: 'simple', label: 'A simple tool, used between two clients', unit: '', icon: 'Smile' },
        {
          id: 'rules',
          label: 'A tool that follows our rules (commissions, packages, several salons)',
          unit: '',
          icon: 'SlidersHorizontal',
        },
        {
          id: 'ownership',
          label: 'No longer depending on a subscription, and keeping our data',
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
    '1': 'just one person',
    '2-4': '2 to 4 people',
    '5-10': '5 to 10 people',
    '10+': 'more than 10 people',
  },
  recapSitesWords: {
    '1': 'a single salon',
    '2-3': '2 or 3 salons',
    '4+': 'at least 4 salons',
  },
  recapScopeWords: {
    hairSalon: 'hairdressing',
    beautyInstitute: 'beauty care',
    homeVisits: 'home visits',
    retail: 'product sales',
  },
  recapScopeTemplate: '{items}',
  complementPainWords: {
    onlineBooking: 'phone bookings',
    noShows: 'no-shows and cancellations',
    cashUp: 'cashing up',
    staffPlanning: 'the team’s schedule and hours',
    commissions: 'team commissions',
    stock: 'product stock',
    clientFile: 'client records',
    dailyFigures: 'the day’s takings',
  },
  features: {
    onlineBooking:
      '24/7 online booking from your website and Google, with the confirmation and the reminder sent to the client',
    noShows: 'A deposit taken at booking, cancellation terms shown, and the freed slot offered to the waiting list',
    cashUp: 'The evening till matched automatically with card and online payments, with any gaps flagged',
    staffPlanning:
      'The weekly schedule, visible to everyone on their phone, and the hours actually worked counted for payroll',
    commissions:
      'The services and products sold by each team member, and their commission calculated with your own rules',
    stock: 'Product stock updated with every sale and every colour, and the order prepared when a product runs low',
    clientFile:
      'Each client’s record on a tablet: colour formulas, treatments done, preferences and appointment history',
    dailyFigures:
      'A dashboard ready every evening: the day’s takings, average spend, share of product sales, clients who do not come back',
    chairPlanning:
      'The calendar by hairdresser and by chair, with processing times, to fit in a cut while a colour develops',
    treatmentPackages: 'Treatment rooms, packages and courses of treatment, with each client’s remaining sessions',
    homeRounds: 'The home-visit round, with addresses and travel time counted between two appointments',
    productSales: 'Product sales and gift cards, with each card’s balance tracked to the end',
    multiSite: 'Each salon’s takings side by side, with product sales and each team’s hours',
  },
  checks: {
    primary:
      'Are online booking, the till and client records in the same software, and what does each extra team member cost?',
    onlineBooking: 'Can clients book from your website and Google, with no commission on new clients?',
    noShows: 'Can you ask for a deposit or a card imprint at booking, and in which plan?',
    cashUp:
      'Is the till certified or covered by the publisher’s statement, and can the day’s close be exported to your accountant?',
    staffPlanning: 'Does the schedule count the hours actually worked, day by day, for payroll?',
    commissions:
      'Does the software calculate each team member’s commission with your rules, with services and products kept apart?',
    stock: 'Does stock go down on its own with every sale, and does the software flag the products to order?',
    clientFile: 'Can colour formulas and treatments be noted in the record and found again on a tablet?',
    dailyFigures: 'Do the day’s takings and each team member’s takings come out without a manual export?',
    chairPlanning: 'Does the calendar handle processing times, so you can take another client while a colour develops?',
    treatmentPackages: 'Can you sell packages and courses of treatment, and track each client’s remaining sessions?',
    homeRounds: 'Does the calendar allow for travel time between two home appointments?',
    productSales: 'Can gift cards be sold online, and is their balance tracked until the last service?',
    export: 'Can you export your client records and appointment history if you change software?',
  },
  market: {
    eyebrow: 'Budget to plan',
    priceRange: '€14.95 to €129',
    priceSuffix: 'per month, depending on the publisher, the plan and the size of the team',
    priceExamples: [
      { label: 'Fresha', value: 'from €14.95 excl. VAT/month' },
      { label: 'Booksy', value: '€59 excl. VAT/month' },
      { label: 'Merlin', value: '€39 to €94 excl. VAT/month' },
      { label: 'MyHAIR', value: '€39 to €89 excl. VAT/month' },
    ],
    footnote:
      'Treatwell Expert starts at €39 per month, Shortcuts at €79. On the Treatwell marketplace, count 25% of the first booking of each new client. Planity is on quote. Add extra team members, texts and payment fees.',
    footnoteLink: { label: 'See all prices', href: '#software' },
    adviceTitle: 'Check before choosing',
    disclaimer: 'Public prices checked on 13 December 2026.',
    ctaLabel: 'Ask for a free opinion',
    leadFormTitle: 'A free opinion to choose your software',
    leadFormIntro:
      'I reply within 24 hours, by email first, or by phone if you prefer. Your answers to the test are attached to your message.',
    leadBudget: 'Off-the-shelf software, €14.95 to €129 per month',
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
      'I reply within 24 hours with first ideas and a more precise budget. Your answers to the test are attached to your message.',
    leadBudgetTemplate: '{range} ({kind})',
    complementKind: 'custom extension',
    customKind: 'custom tool',
  },
  results: {
    custom: {
      title: 'A custom tool for your salons',
      explanation:
        'With several salons and a large team, off-the-shelf software handles appointments well, but your rules (commissions, packages, figures per salon) end up in a spreadsheet. A tool designed for you brings together the calendar, client records, commissions and stock of each salon, with your own rules, and it belongs to you. The certified till stays a publisher’s, connected to the tool.',
    },
    complement: {
      title: 'Keep your software, add a custom extension',
      explanation:
        'Your salon software does the basic work, there is no need to change it. A small tool connected to it can handle what still takes up your time{pains}.',
      painsTemplate: ': {list}',
    },
    solo: {
      title: 'Off-the-shelf software is enough for you',
      explanation:
        'Working alone in a salon or at clients’ homes, an online calendar with a till covers the essentials. Fresha shows €14.95 excl. VAT per month for one person, Booksy €59 excl. VAT per month with everything included. A custom tool would not pay for itself.',
      keepCurrentSentence: ' If yours suits you, keep it.',
    },
    market: {
      title: 'Off-the-shelf software is enough for now',
      explanation:
        'At your size, salon software covers the essentials: online booking, reminders, a certified till and client records. Look above all at what you pay on top: each team member, texts, payment fees or the commission on new clients. A custom tool would cost you more than it would save you today.',
      unfitSentence: ' If yours does not suit you, compare two or three with the points below before switching.',
    },
  },
}
