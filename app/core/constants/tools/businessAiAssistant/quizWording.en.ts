import type { DibodevTradeQuizWording } from '~/core/types/DibodevTradeSoftwareQuiz'

/** English wording of the "which AI for my business" test. */
export const BUSINESS_AI_ASSISTANT_QUIZ_WORDING_EN: DibodevTradeQuizWording = {
  numberLocale: 'en-GB',
  quizName: 'Which AI for my business?',
  questions: [
    {
      id: 'pains',
      title: 'What do you want to hand over to AI?',
      helpText: '',
      leadMessageLabel: 'To hand over to AI',
      display: 'list',
      selection: 'multiple',
      maxSelected: 3,
      options: [
        { id: 'writing', label: 'Writing emails, quotes and texts', unit: '', icon: null },
        { id: 'summaries', label: 'Summing up documents or meetings', unit: '', icon: null },
        { id: 'customerReplies', label: 'Answering customers’ questions', unit: '', icon: null },
        { id: 'spreadsheets', label: 'Analysing an Excel file or figures', unit: '', icon: null },
        { id: 'documentSearch', label: 'Finding information in our documents', unit: '', icon: null },
        { id: 'repetitiveTask', label: 'Doing a task that keeps coming back', unit: '', icon: null },
      ],
    },
    {
      id: 'scope',
      title: 'Which tools do you work with every day?',
      helpText: 'For emails, texts and spreadsheets.',
      leadMessageLabel: 'Everyday tools',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: 'microsoft', label: 'Microsoft 365: Word, Excel, Outlook, Teams', unit: '', icon: 'Monitor' },
        { id: 'google', label: 'Google Workspace: Gmail, Docs, Sheets', unit: '', icon: 'Mail' },
        { id: 'other', label: 'Neither, or a bit of both', unit: '', icon: 'Laptop' },
      ],
    },
    {
      id: 'team',
      title: 'How many people would use it?',
      helpText: 'Including you.',
      leadMessageLabel: 'People',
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
      title: 'How many of your software tools should the AI read or write in?',
      helpText: 'Invoicing, customer file, schedule, stock… Not counting email, Word or Excel.',
      leadMessageLabel: 'Software to connect',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '0 or 1', unit: 'tool', icon: null },
        { id: '2-3', label: '2 or 3', unit: 'tools', icon: null },
        { id: '4+', label: '4+', unit: 'tools', icon: null },
      ],
    },
    {
      id: 'data',
      title: 'What information will you give it?',
      helpText: 'Choose what fits you best.',
      leadMessageLabel: 'Data',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: 'ordinary', label: 'Nothing sensitive', unit: '', icon: 'CheckCircle' },
        { id: 'customers', label: 'Information about our customers', unit: '', icon: 'KeyRound' },
        { id: 'sensitive', label: 'Health, legal or secret data', unit: '', icon: 'ShieldCheck' },
        { id: 'europe', label: 'Whatever it is, it has to stay in Europe', unit: '', icon: 'MapPin' },
      ],
    },
    {
      id: 'current',
      title: 'Do you already use AI at work?',
      helpText: '',
      leadMessageLabel: 'Current AI',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: 'none', label: 'No, or a free version from time to time', unit: '', icon: 'Search' },
        { id: 'enough', label: 'Yes, a subscription, and it is enough for us', unit: '', icon: 'CheckCircle' },
        {
          id: 'fit',
          label: 'Yes, and it helps, but we have to copy everything into it by hand',
          unit: '',
          icon: 'Copy',
        },
        { id: 'unfit', label: 'Yes, but it knows neither our rules nor our documents', unit: '', icon: 'AlertCircle' },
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
        { id: 'budget', label: 'Starting quickly, for under €30 per person per month', unit: '', icon: 'Zap' },
        { id: 'simple', label: 'A simple tool the whole team uses', unit: '', icon: 'Smile' },
        { id: 'rules', label: 'An AI that works in our software, with our rules', unit: '', icon: 'SlidersHorizontal' },
        { id: 'ownership', label: 'A tool of our own, not tied to a single publisher', unit: '', icon: 'KeyRound' },
      ],
    },
  ],
  conjunction: 'and',
  priceRangeTemplate: '€{min} to €{max}',
  weeksRangeTemplate: '{min} to {max} weeks',
  recapTeamWords: { '1': 'one person', '2-4': '2 to 4 people', '5-10': '5 to 10 people', '10+': 'more than 10 people' },
  recapSitesWords: {
    '1': 'one software tool to connect at most',
    '2-3': '2 or 3 software tools to connect',
    '4+': 'at least 4 software tools to connect',
  },
  recapScopeWords: { microsoft: 'on Microsoft 365', google: 'on Google Workspace', other: 'no single office suite' },
  recapScopeTemplate: '{items}',
  complementPainWords: {
    writing: 'writing',
    summaries: 'summaries',
    customerReplies: 'replies to customers',
    spreadsheets: 'analysing figures',
    documentSearch: 'searching your documents',
    repetitiveTask: 'the task that keeps coming back',
  },
  features: {
    softwareLink: 'A link between the AI and your software, read-only at first, with each person’s access rights',
    writing: 'Emails and quotes prepared with the customer’s real information, with nothing to copy',
    summaries: 'The summary of each document or meeting, filed in the right place in your software',
    customerReplies: 'A reply prepared for each customer question, based on your documents, and approved by a person',
    spreadsheets: 'Your figures read straight from your software, up to date, with no export to redo',
    documentSearch: 'Answers taken from your documents, with the source quoted, based on what each person may read',
    repetitiveTask: 'The recurring task prepared automatically, and a person who approves it before it goes out',
    europeanHosting: 'An AI model and hosting chosen in the European Union, written in black and white in the quote',
    humanApproval: 'Nothing sent or changed without a person’s approval',
    multiSite: 'A single question to search all your software at once',
  },
  checks: {
    copilotFirst:
      'Look at Microsoft Copilot first: it works inside Word, Excel, Outlook and Teams, which you already have. €18.20 excl. VAT per person per month billed yearly, on top of your apps.',
    geminiFirst:
      'Look at Gemini first: it is already in Google Workspace. The Standard plan, €13.60 excl. VAT per month billed yearly, adds it to Docs, Sheets and Drive. Check yours before paying for anything else.',
    standaloneFirst:
      'Look first at the assistants that work on their own: ChatGPT, Claude and Mistral. Each has a free version: give them the same task and keep the one that suits you.',
    europeanHosting:
      'For data that stays in Europe, Mistral hosts it in the Union by default, Copilot keeps it within Microsoft’s European zone, and Google offers the choice from Workspace Standard.',
    sensitiveData:
      'For sensitive data, take a business plan, never a personal account, and ask your adviser before putting a real file in.',
    customerData:
      'Is your customer information used to train the AI? Not by default with ChatGPT Business, Claude Team, Copilot and Google Workspace; with Mistral, switch it off in the settings.',
    writing:
      'Give it three of your real emails or quotes as examples: does it write in your tone, without making anything up?',
    summaries: 'Have it sum up a document you know well: what is missing, and what did it make up?',
    customerReplies: 'Who reads the reply before it goes to the customer?',
    spreadsheets: 'Give it a spreadsheet whose total you already know: does it find the same one?',
    documentSearch: 'Does it quote the document its answer comes from, so that you can check?',
    repetitiveTask: 'Can the subscription run this task on its own at a set time, or do you have to ask each time?',
    export: 'Start with a monthly plan: can you get your conversations and files back if you change assistant?',
  },
  market: {
    eyebrow: 'Budget to plan for',
    priceRange: 'From €6.80 excl. VAT',
    priceSuffix: 'per person per month, depending on the assistant and the plan',
    priceExamples: [
      { label: 'Gemini (Google Workspace Standard)', value: '€13.60 excl. VAT/month' },
      { label: 'Copilot Business', value: '€18.20 excl. VAT/month' },
      { label: 'ChatGPT Business', value: '€21/month' },
      { label: 'Claude Pro', value: '€18 incl. VAT/month' },
      { label: 'Mistral Vibe Team', value: '€29.99 incl. VAT/month' },
    ],
    footnote:
      'Prices per person with a one-year commitment, except Mistral, billed monthly. Copilot Business comes on top of your Microsoft 365 apps. OpenAI does not say whether VAT is included. Claude Team is listed at $20 excl. VAT.',
    footnoteLink: { label: 'See all plans', href: '#subscriptions' },
    adviceTitle: 'Where to start',
    disclaimer: 'Public prices read on 27 December 2026.',
    ctaLabel: 'Ask for free advice',
    leadFormTitle: 'Free advice to choose your AI',
    leadFormIntro:
      'I reply within 24 hours, by email first, or by phone if you prefer. Your answers to the test are attached to your message.',
    leadBudget: 'Off-the-shelf subscription, from €6.80 excl. VAT per person per month',
  },
  project: {
    eyebrow: 'Price range, fixed price',
    durationLabel: 'Lead time',
    maintenanceLabel: 'Maintenance',
    maintenanceValue: '€100 to €300/month',
    complementFootnote: 'Paid once, on top of your current subscription.',
    customFootnote:
      'Paid once: the tool and its code belong to you. The use of the AI model is paid separately, to its publisher.',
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
      title: 'A custom tool, connected to your software',
      explanation:
        'You expect the AI to follow your rules or work inside your software, and a subscription alone stops short of that. An assistant built for you reads your documents and your software, prepares the work, and a person approves it. Start with a single task, the one that comes back most often. And keep a subscription alongside for writing and summaries.',
    },
    complement: {
      title: 'Keep your subscription, add an extension',
      explanation:
        'Your AI already helps you, no need to change it. What costs you time is copying everything into it. An extension connects it to your software: it fetches the information itself{pains}.',
      painsTemplate: ', for {list}',
    },
    solo: {
      title: 'An off-the-shelf subscription is enough for you',
      explanation:
        'For one person, a subscription covers the essentials, and the free versions of ChatGPT, Claude and Mistral are enough to try it out. A custom tool would not pay off.',
      keepCurrentSentence: ' If yours helps you, keep it.',
    },
    market: {
      title: 'An off-the-shelf subscription is enough for you',
      explanation:
        'For what you describe, one subscription per person does the job. Open one or two accounts, try them for two weeks on real tasks, then decide for the rest of the team. A custom tool would cost you more than it would save you today.',
      unfitSentence:
        ' If your current AI does not know your business, first give it your documents and examples in a shared project: that is often enough.',
    },
  },
}
