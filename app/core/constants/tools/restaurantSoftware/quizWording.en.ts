import type { DibodevTradeQuizWording } from '~/core/types/DibodevTradeSoftwareQuiz'

export const RESTAURANT_QUIZ_WORDING_EN: DibodevTradeQuizWording = {
  numberLocale: 'en-GB',
  quizName: 'Which software for your restaurant?',
  questions: [
    {
      id: 'team',
      title: 'How many of you are there, front and back of house included?',
      helpText: 'Cooks, waiting staff, kitchen porters, regular extras and you included.',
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
      title: 'How many venues?',
      helpText: 'Each restaurant at its own address, central kitchen or production kitchen included.',
      leadMessageLabel: 'Venues',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'venue', icon: null },
        { id: '2-3', label: '2 or 3', unit: 'venues', icon: null },
        { id: '4+', label: '4+', unit: 'venues', icon: null },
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
        { id: 'tableService', label: 'Restaurant with table service', unit: '', icon: 'Utensils' },
        { id: 'quickService', label: 'Fast food, takeaway or delivery', unit: '', icon: 'Truck' },
        {
          id: 'centralKitchen',
          label: 'Central or production kitchen preparing for several outlets',
          unit: '',
          icon: 'Store',
        },
        { id: 'events', label: 'Groups, private hire or catering', unit: '', icon: 'PartyPopper' },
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
        { id: 'cashUp', label: 'Cashing up and matching the takings', unit: '', icon: null },
        { id: 'staffPlanning', label: 'Making the rota and counting the team’s hours', unit: '', icon: null },
        { id: 'purchases', label: 'Placing supplier orders', unit: '', icon: null },
        { id: 'stock', label: 'Doing stock counts and tracking waste', unit: '', icon: null },
        { id: 'recipeCosting', label: 'Working out the food cost of each dish', unit: '', icon: null },
        { id: 'hygieneRecords', label: 'Keeping temperature logs and the cleaning plan', unit: '', icon: null },
        { id: 'bookings', label: 'Handling bookings and empty tables', unit: '', icon: null },
        { id: 'dailyFigures', label: 'Copying out yesterday’s figures every morning', unit: '', icon: null },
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
        { id: 'none', label: 'No, a till, notebooks and a spreadsheet', unit: '', icon: 'FileSpreadsheet' },
        {
          id: 'unfit',
          label: 'Yes, but our tools do not talk to each other, or they do not fit the way we work',
          unit: '',
          icon: 'AlertCircle',
        },
        { id: 'fit', label: 'Yes, and they suit us', unit: '', icon: 'CheckCircle' },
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
        { id: 'simple', label: 'A simple tool, in the dining room and in the kitchen', unit: '', icon: 'Smile' },
        {
          id: 'rules',
          label: 'A tool that links the till, the rota and purchasing',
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
    '1': 'a single person',
    '2-4': '2 to 4 people',
    '5-10': '5 to 10 people',
    '10+': 'more than 10 people',
  },
  recapSitesWords: {
    '1': 'a single venue',
    '2-3': '2 or 3 venues',
    '4+': 'at least 4 venues',
  },
  recapScopeWords: {
    tableService: 'table service',
    quickService: 'fast food, takeaway or delivery',
    centralKitchen: 'central kitchen',
    events: 'groups or private hire',
  },
  recapScopeTemplate: '{items}',
  complementPainWords: {
    cashUp: 'cashing up',
    staffPlanning: 'the rota and the team’s hours',
    purchases: 'supplier orders',
    stock: 'stock counts and waste',
    recipeCosting: 'food cost',
    hygieneRecords: 'hygiene records',
    bookings: 'bookings',
    dailyFigures: 'the morning figures',
  },
  features: {
    cashUp:
      'The evening cash-up matched automatically with card payments and delivery platforms, with the gaps flagged',
    staffPlanning:
      'The weekly rota, visible to everyone on their phone, and the hours actually worked counted for payroll',
    purchases: 'Supplier orders prepared from sales and stock, then checked on delivery',
    stock: 'Stock counts on a tablet, and the gap between theoretical and counted stock, product by product',
    recipeCosting:
      'The food cost of each dish taken from recipe cards and the latest purchase prices: you see when a price rise eats into the margin',
    hygieneRecords:
      'Temperature logs and the cleaning plan on a tablet, with the alert and the corrective action noted at the time of the reading',
    bookings:
      'Bookings from your website and Google gathered on one floor plan, with the confirmation sent to the customer',
    dailyFigures:
      'A dashboard ready every morning: revenue, covers, average spend, payroll and food cost, taken from the till, the rota and purchasing',
    floorPlan: 'The floor plan and orders sent to the kitchen, station by station, from the till or a phone',
    onlineOrders:
      'Takeaway and delivery orders gathered with counter orders, and each platform’s commission deducted from revenue',
    production: 'The quantities to produce for each outlet, transfer notes and the cost price of each preparation',
    groupBookings:
      'Quotes for groups and private hire, the deposit, the chosen menu and the confirmed number of covers',
    multiSite: 'Each venue’s figures side by side, with the food cost and payroll of each one',
  },
  checks: {
    primary:
      'Do the till, the rota and purchasing talk to each other, or do you still copy figures from one tool to another?',
    cashUp:
      'Is the till secure (certificate or publisher’s statement), and does the daily close-out export to your accounts?',
    staffPlanning: 'Does the rota count the hours actually worked, day by day, and produce the payroll variables?',
    purchases: 'Are orders prepared from sales and stock, and can deliveries be checked on a phone?',
    stock:
      'Can stock be counted on a tablet, and does the gap between theoretical and counted stock show product by product?',
    recipeCosting:
      'Do recipe cards update with the latest purchase prices, and can you read the food cost dish by dish?',
    hygieneRecords: 'Can temperature logs and the cleaning plan be kept on a tablet, with the corrective action noted?',
    bookings:
      'Do bookings from your website and Google land in the same place, and at what price per month or per cover?',
    dailyFigures: 'Do the morning figures (revenue, covers, average spend, hours) come out without a manual export?',
    floorPlan: 'Does the till handle the floor plan, split bills and kitchen orders, and in which plan?',
    onlineOrders: 'Do delivery platform orders reach the till without being keyed in again?',
    production: 'Can you plan a central kitchen’s production and track transfers to each outlet?',
    groupBookings: 'Can you handle a group quote, the deposit and the chosen menu through to the invoice?',
    export: 'Can you export your data (sales, recipe cards, suppliers, customers) if you change software?',
  },
  market: {
    eyebrow: 'Budget to plan for',
    priceRange: 'Free to €249',
    priceSuffix: 'per month for each tool, depending on the publisher and the plan',
    priceExamples: [
      { label: 'SumUp (till)', value: 'free or €49 excl. VAT/month' },
      { label: 'Lightspeed (till)', value: '€89 to €249/month' },
      { label: 'Combo (rota)', value: 'from €68/month' },
      { label: 'Koust (stock)', value: '€80 to €210/month' },
    ],
    footnote:
      'Skello shows €59 to €129 per month, Yokitup is free or €159 per month per site, Zenchef costs €129 to €249 per month with a one-year commitment. Many publishers do not say whether VAT is included. Zelty, L’Addition, Popina, Inpulse and TheFork Manager are on quote.',
    footnoteLink: { label: 'See all prices', href: '#software' },
    adviceTitle: 'Check before choosing',
    disclaimer: 'Public prices checked on 13 December 2026.',
    ctaLabel: 'Ask for free advice',
    leadFormTitle: 'Free advice to choose your software',
    leadFormIntro:
      'I reply within 24 hours, by email first, or by phone if you prefer. Your answers to the test are attached to your message.',
    leadBudget: 'Off-the-shelf software, free to €249 per month for each tool',
  },
  project: {
    eyebrow: 'Price range, fixed price',
    durationLabel: 'Lead time',
    maintenanceLabel: 'Maintenance',
    maintenanceValue: '€100 to €300/month',
    complementFootnote: 'Paid once, on top of your current subscriptions.',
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
      title: 'A custom tool for your restaurants',
      explanation:
        'With several venues and a large team, each off-the-shelf tool does its own part well, but nobody sees the whole picture without copying figures. A tool designed for you links the till, the rota, purchasing and recipe cards, produces every morning the revenue, payroll and food cost of each venue, and it belongs to you. Your till and your payroll software stay in place, connected to the tool.',
    },
    complement: {
      title: 'Keep your software, add a custom extension',
      explanation:
        'Your till and your rota do the basic work, no need to change them. A small tool connected to them can sort out what still takes up your time{pains}.',
      painsTemplate: ': {list}',
    },
    solo: {
      title: 'Off-the-shelf software is enough for you',
      explanation:
        'On your own, a till and a spreadsheet cover the essentials. SumUp offers free till software, Yokitup a free plan for recipe cards and stock counts. A custom tool would not pay off.',
      keepCurrentSentence: ' If yours suits you, keep it.',
    },
    market: {
      title: 'Off-the-shelf software is enough for now',
      explanation:
        'At your size, a till, scheduling software and, if needed, stock software cover the essentials. Above all, check that they talk to each other: the till sending its sales to the stock software, the rota producing the hours for payroll. A custom tool would cost you more than it would save you today.',
      unfitSentence: ' If yours do not suit you, compare two or three using the points below before switching.',
    },
  },
}
