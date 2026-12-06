import type { DibodevTradeQuizWording } from '~/core/types/DibodevTradeSoftwareQuiz'

export const TIME_TRACKING_QUIZ_WORDING_EN: DibodevTradeQuizWording = {
  numberLocale: 'en-GB',
  quizName: 'Which time tracking and scheduling software for your team?',
  questions: [
    {
      id: 'team',
      title: 'How many people work in the company?',
      helpText: 'Employees, apprentices and casual staff included, and you too.',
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
      title: 'How many locations or sites?',
      helpText: 'Each address where part of the team works: office, shop, restaurant, workshop or depot.',
      leadMessageLabel: 'Locations',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'location', icon: null },
        { id: '2-3', label: '2 or 3', unit: 'locations', icon: null },
        { id: '4+', label: '4+', unit: 'locations', icon: null },
      ],
    },
    {
      id: 'scope',
      title: 'How does your team work?',
      helpText: '',
      leadMessageLabel: 'Work organisation',
      display: 'cards',
      selection: 'multiple',
      maxSelected: null,
      options: [
        { id: 'fixedHours', label: 'Fixed hours, in the office or the workshop', unit: '', icon: 'Monitor' },
        {
          id: 'rotatingShifts',
          label: 'Rotating shifts, in retail, restaurants or at a front desk',
          unit: '',
          icon: 'Store',
        },
        {
          id: 'fieldWork',
          label: 'Out in the field: job sites, rounds, travel',
          unit: '',
          icon: 'MapPin',
        },
        { id: 'partTime', label: 'Part-timers, casual and seasonal staff', unit: '', icon: 'CalendarCheck' },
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
        { id: 'weeklyPlanning', label: 'Drawing up the weekly rota', unit: '', icon: null },
        { id: 'hoursCollection', label: 'Collecting and copying out hours', unit: '', icon: null },
        { id: 'overtime', label: 'Counting overtime', unit: '', icon: null },
        { id: 'leaveTracking', label: 'Tracking leave and absences', unit: '', icon: null },
        {
          id: 'lastMinuteReplacements',
          label: 'Replacing an absent employee at the last minute',
          unit: '',
          icon: null,
        },
        { id: 'payrollPreparation', label: 'Preparing the items for payroll', unit: '', icon: null },
        { id: 'shiftSwaps', label: 'Answering shift swap requests', unit: '', icon: null },
        { id: 'hoursRecords', label: 'Finding the hours for an inspection or a dispute', unit: '', icon: null },
      ],
    },
    {
      id: 'current',
      title: 'Do you already use scheduling or time tracking software?',
      helpText: '',
      leadMessageLabel: 'Current software',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        {
          id: 'none',
          label: 'No, rotas in Excel and hours on paper',
          unit: '',
          icon: 'FileSpreadsheet',
        },
        {
          id: 'unfit',
          label: 'Yes, but it fits our working hours poorly, or our tools do not talk to each other',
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
        { id: 'simple', label: 'A simple tool that everyone uses on their phone', unit: '', icon: 'Smile' },
        {
          id: 'rules',
          label: 'A tool that follows our rules: collective agreement, cycles, bonuses',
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
    '1': 'a single location',
    '2-3': '2 or 3 locations',
    '4+': 'at least 4 locations',
  },
  recapScopeWords: {
    fixedHours: 'fixed hours',
    rotatingShifts: 'rotating shifts',
    fieldWork: 'teams in the field',
    partTime: 'part-timers',
  },
  recapScopeTemplate: '{items}',
  complementPainWords: {
    weeklyPlanning: 'the weekly rota',
    hoursCollection: 'collecting hours',
    overtime: 'overtime calculation',
    leaveTracking: 'leave tracking',
    lastMinuteReplacements: 'last-minute replacements',
    payrollPreparation: 'payroll items',
    shiftSwaps: 'shift swaps',
    hoursRecords: 'the hours history',
  },
  features: {
    weeklyPlanning:
      'The weekly rota built from a template and everyone’s availability, then published on each person’s phone',
    hoursCollection: 'Hours clocked on a phone, tablet or badge, compared with the rota, with nothing copied out',
    overtime: 'Overtime calculated week by week, at 25% then 50% or at the rates of your agreement',
    leaveTracking:
      'Leave requested on the phone, approved in one click, with everyone’s balance and absences shown on the rota',
    lastMinuteReplacements:
      'An absent employee replaced in a few minutes: available people suggested, then notified on their phone',
    payrollPreparation:
      'The month’s payroll items drawn from clocked hours: normal hours, overtime, absences and bonuses, sent to your payroll software or your accountant',
    shiftSwaps: 'Shift swaps requested between employees and approved by the manager, with the rota updated at once',
    hoursRecords:
      'The history of each employee’s rotas and hours, kept and found in one click for an inspection or a dispute',
    timeClock:
      'Arrival, break and departure clocked in one move, on a tablet at the entrance or on the computer, without biometrics',
    shiftRules:
      'The rules checked on every rota: 11 hours of rest between two working days, 10 hours a day, 48 hours a week, and those of your collective agreement',
    mobileClockIn:
      'Clocking in on the phone from the job site or the round, with hours linked to the right job, without tracking movements',
    partTimeNotice:
      'Part-timers and casual staff tracked separately: contract hours, additional hours, and each rota change dated to respect the notice period',
    multiSite: 'The rota and hours of each location, and employees lent from one to another',
  },
  checks: {
    primary: 'Do clocked hours become the month’s payroll items, with nothing retyped?',
    weeklyPlanning: 'Can the weekly rota be rebuilt from a template, and does everyone receive it on their phone?',
    hoursCollection: 'Are clocked hours compared with the rota, with late arrivals and missed clock-ins flagged?',
    overtime: 'Is overtime calculated week by week, at the rates of your collective agreement or company agreement?',
    leaveTracking: 'Can leave be requested on the phone, with everyone’s balance kept up to date?',
    lastMinuteReplacements:
      'Does the software suggest available people to replace an absent employee, and notify them?',
    payrollPreparation:
      'Is the export to payroll included in the plan, and can your payroll software or your accountant read it?',
    shiftSwaps: 'Can employees swap a shift with each other, with the manager’s approval?',
    hoursRecords: 'Can you find each employee’s rotas and clocked hours over at least a year, and export them?',
    timeClock: 'Can staff clock in on a tablet, computer or badge, without biometrics or a photo?',
    shiftRules: 'Does the rota flag a rest period that is too short, a day over 10 hours or a week over 48 hours?',
    mobileClockIn:
      'Can staff clock in from their phone on a job site or a round, without the software tracking movements?',
    partTimeNotice: 'Does the software keep the date of each rota change, and notify part-time employees?',
    export: 'Can you export your data (employees, rotas, clocked hours) if you change software?',
  },
  market: {
    eyebrow: 'Budget to plan',
    priceRange: 'Free to €129',
    priceSuffix: 'per month depending on the publisher and the plan, or €2.99 to €11.60 per employee with others',
    priceExamples: [
      { label: 'Shiftbase', value: 'free to €75/month' },
      { label: 'Skello', value: '€59 to €129/month' },
      { label: 'Combo', value: '€68 or €89/location/month' },
      { label: 'Planday', value: '€2.99 or €4.99/user/month' },
    ],
    footnote:
      'Eurécia shows €4.20 excl. VAT per user per month for the HR portal, €11.20 excl. VAT with time and scheduling, Kelio €3.05 to €11.60 excl. VAT per employee for 50 employees, and Lucca €3.00 excl. VAT per employee for timesheets, above 100 employees. Shiftbase, Skello, Combo and Planday do not state whether their prices include VAT.',
    footnoteLink: { label: 'See all prices', href: '#software' },
    adviceTitle: 'Check before choosing',
    disclaimer: 'Public prices checked on 6 December 2026.',
    ctaLabel: 'Ask for free advice',
    leadFormTitle: 'Free advice to choose your software',
    leadFormIntro:
      'I reply within 24 hours, by email first, or by phone if you prefer. Your test answers are attached to your message.',
    leadBudget: 'Off-the-shelf software, free to €129 per month',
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
      title: 'A custom tool for your rotas and your hours',
      explanation:
        'At your size, with several working patterns, part-timers or several locations, off-the-shelf software makes you squeeze your rules into its settings, and hours often end up copied out again for payroll. A tool designed for you follows your collective agreement, your cycles and your bonuses, from the rota to the payroll items, and it belongs to you. Your payroll software and your accountant stay in place, connected to the tool.',
    },
    complement: {
      title: 'Keep your software, add a custom extension',
      explanation:
        'Your software does the basic work, no need to change it. A small tool plugged into it can fix what still takes up your time{pains}.',
      painsTemplate: ': {list}',
    },
    solo: {
      title: 'A free tool is enough for you',
      explanation:
        'Working alone, you have no team rota to keep. To track your own hours, the free timesheet on this page or the free plan of Jibble or Shiftbase is enough. A custom tool would not pay off.',
      keepCurrentSentence: ' If yours suits you, keep it.',
    },
    market: {
      title: 'Off-the-shelf software is enough for now',
      explanation:
        'At your size, the scheduling and time tracking software on the market covers the essentials: rotas, clocking in on a phone or a tablet, leave and the export to payroll. Look at which plan includes clocking in and the payroll export: they are not always in the first one. A custom tool would cost you more than it would earn you today.',
      unfitSentence: ' If yours does not suit you, compare two or three with the points below before changing.',
    },
  },
}
