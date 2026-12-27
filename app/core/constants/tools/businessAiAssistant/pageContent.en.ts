import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  BUSINESS_AI_ASSISTANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  BUSINESS_AI_ASSISTANT_PAGE_PROJECT_SLUG,
  BUSINESS_AI_ASSISTANT_PAGE_RELATED_ARTICLE_SLUGS,
  BUSINESS_AI_ASSISTANT_PAGE_SCREENSHOT_URL,
  BUSINESS_AI_ASSISTANT_PAGE_UPDATED_AT,
  CHATGPT_BUSINESS_DATA_SOURCE,
  CLAUDE_DATA_LOCATION_SOURCE,
  CNIL_GENERATIVE_AI_SOURCE,
  GOOGLE_WORKSPACE_DATA_REGIONS_SOURCE,
  MICROSOFT_COPILOT_DATA_SOURCE,
  MISTRAL_DATA_LOCATION_SOURCE,
} from '~/core/constants/tools/businessAiAssistant/pageShared'

/** English content of the "which AI for my business" page (French market). */
export const BUSINESS_AI_ASSISTANT_PAGE_CONTENT_EN: DibodevSoftwareToolPageContent = {
  meta: {
    title: 'Which AI for my business in 2027? Free test and prices',
    description:
      'Which AI for a small business? ChatGPT, Copilot, Gemini, Claude or Mistral, from €6.80 excl. VAT per month: the free test by Léo Guillaume (Dibodev).',
    inLanguage: 'en',
    schemaAbout:
      'Choosing an AI assistant for a small business (ChatGPT, Microsoft Copilot, Gemini, Claude, Mistral Vibe, formerly Le Chat)',
  },
  breadcrumbLabel: 'Which AI for my business',
  shareImage: {
    titleLines: ['Which AI for', 'my business?'],
    highlight: 'my business',
    subtitle: 'Seven questions and the prices of ChatGPT, Copilot, Gemini, Claude and Mistral',
    badge: 'Free test, 2 minutes',
    icon: 'sparkles',
    alt: 'Which AI for my business? Free 7-question test and prices of ChatGPT, Copilot, Gemini, Claude and Mistral, on dibodev.fr',
  },
  hero: {
    titleBefore: 'Which AI for ',
    titleHighlight: 'my business',
    titleAfter: ': ChatGPT, Copilot, Gemini, Claude or Mistral?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France, and I designed this test for owners of small businesses. Seven questions about what you want to hand over to AI, your tools and your data: the test tells you which assistant to look at first, how much to budget, and whether a subscription is enough. It often is. If not, the AI has to be connected to your software, and you also see what that costs.',
    reassurances: ['2 minutes', 'No sign-up, no email', 'Instant result'],
    authorIntro: 'Test designed by',
    authorBio:
      'a business software developer near Rennes, France, trained in artificial intelligence and data at Epitech (MSc Pro, 2022-2025). Since April 2026, I have been building AI chats that run in production for PrePeers, a career guidance startup.',
    updatedAt: BUSINESS_AI_ASSISTANT_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'subscriptions',
    eyebrow: 'Public prices, December 2026',
    title: 'ChatGPT, Copilot, Gemini, Claude, Mistral: the plans and their prices',
    intro:
      'The prices each publisher shows on its own website for France, per person and per month. Take care when comparing: Microsoft and Google show prices without VAT, Mistral and Claude Pro include VAT, and OpenAI does not say.',
    productColumnLabel: 'Plan',
    coverageColumnLabel: 'What it includes, and where the data goes',
    priceColumnLabel: 'Public price',
    products: [
      {
        name: 'ChatGPT Plus (OpenAI)',
        coverage:
          'For one person: texts, images, deep research, scheduled tasks, help inside Excel, Word, PowerPoint and Google Sheets. Your conversations may be used to train the models unless you opt out',
        price: '€23 per month',
        priceCondition:
          'No yearly commitment shown; VAT included or not is not stated; there is also a free version and the Go plan at €8, which may contain ads',
      },
      {
        name: 'ChatGPT Business (OpenAI)',
        coverage:
          'For 1 to 200 people: shared workspace, central billing and administration, links with Google Workspace, Microsoft 365 and Slack. No training on your data by default. Storage region chosen when the workspace is created, where the option is offered, with a copy kept for a time in the United States',
        price: '€21 or €26 per month',
        priceCondition:
          'Standard seat: €21 billed yearly, €26 billed monthly; Premium seat €105 or €130; VAT included or not is not stated',
      },
      {
        name: 'Microsoft 365 Copilot Business',
        coverage:
          'AI inside Word, Excel, PowerPoint, Outlook and Teams, based on your files and emails. Added to your Microsoft 365 apps, which are not included. In the European Union, exchanges stay within Microsoft’s European zone',
        price: '€18.20 or €21.84 excl. VAT per month',
        priceCondition:
          '€18.20 excl. VAT billed yearly, €21.84 excl. VAT monthly; some advanced features are billed on top, by usage',
      },
      {
        name: 'Microsoft 365 Business Standard with Copilot',
        coverage:
          'Word, Excel, PowerPoint, Outlook, Teams and business email, with Copilot already inside, for up to 300 people. Same data rules as Copilot Business',
        price: '€20.36 or €24.43 excl. VAT per month',
        priceCondition:
          '€20.36 excl. VAT billed yearly, €24.43 excl. VAT monthly; one-month free trial with a bank card; some advanced features are billed on top, by usage',
      },
      {
        name: 'Google Workspace with Gemini',
        coverage:
          'Starter: Gemini in Gmail and as a chat. Standard: Gemini also in Docs, Sheets, Slides, Drive and Meet. Business email included. No training on your data without your permission. Storage in the European Union available from the Standard plan',
        price: '€6.80 or €13.60 excl. VAT per month',
        priceCondition:
          'Starter €6.80, Standard €13.60 excl. VAT with a one-year commitment; €8.10 and €16.20 without; 14-day trial; launch discounts for new customers not counted',
      },
      {
        name: 'Claude Pro (Anthropic)',
        coverage:
          'For one person: texts, documents, spreadsheets and presentations, projects, research, help inside Microsoft 365, Outlook and Google Workspace (beta). Your conversations may be used to train the models unless you opt out',
        price: '€18 or €21.60 incl. VAT per month',
        priceCondition:
          '€18 incl. VAT per month paid yearly (€216 upfront), €21.60 incl. VAT monthly; there is also a free version',
      },
      {
        name: 'Claude Team (Anthropic)',
        coverage:
          'For 2 to 150 people: everything in Claude Pro, central administration and billing, links with Microsoft 365, Google Drive, Gmail and Slack. No training on your data by default. Data stored in the United States',
        price: '$20 or $25 excl. VAT per month',
        priceCondition:
          'Standard seat: $20 excl. VAT billed yearly, $25 monthly; price published in dollars, the euro price shows when you subscribe',
      },
      {
        name: 'Mistral Vibe Pro (formerly Le Chat)',
        coverage:
          'For one person: chat, web search, documents, spreadsheets, slides and more than 100 connectors. Data hosted in the European Union by default. Model training to be switched off in the settings',
        price: '€17.99 incl. VAT per month',
        priceCondition: 'Monthly price for France; there is also a free version',
      },
      {
        name: 'Mistral Vibe Team (formerly Le Chat)',
        coverage:
          'For a team: shared workspace, higher limits, up to 30 GB per person, data export. Data hosted in the European Union by default. Model training to be switched off in the settings',
        price: '€29.99 incl. VAT per month',
        priceCondition: 'Monthly price per person, for France; Enterprise plan on quote',
      },
    ],
    calloutEmphasizedIntro: 'Before paying for the whole team:',
    calloutText:
      'try it with one or two people for two weeks, on three real tasks from your business. A quote to write, a long document to sum up, a spreadsheet to analyse. If the time saved is obvious, open the other accounts. If not, stop there.',
    calloutFootnote:
      'Prices read on 27 December 2026 on the publishers’ pages. These plans change often: check the price on their website before subscribing. Not an exhaustive list.',
  },
  rules: {
    anchorId: 'data',
    eyebrow: 'Your data',
    title: 'Where does the data you give to AI go?',
    intro:
      'Ask this question before the one about price. Here is what each publisher writes about its business plans, and what the CNIL, the French data protection authority, advises.',
    facts: [
      {
        contextLabel: 'ChatGPT Business',
        title: 'A storage region of your choice, and a copy in the United States',
        text: 'Where the option is offered, you choose the storage region when you create the workspace. You cannot change it afterwards. That choice does not say where requests are processed. And if you choose a region outside the United States, a copy of every question and every answer is still kept there for a limited time, for safety.',
        sourceName: CHATGPT_BUSINESS_DATA_SOURCE.name,
        sourceUrl: CHATGPT_BUSINESS_DATA_SOURCE.url,
      },
      {
        contextLabel: 'Microsoft Copilot',
        title: 'Exchanges from the European Union stay there',
        text: 'Microsoft writes that traffic from users in the European Union stays within its European data zone, and that your questions do not train the models. Copilot can also use Anthropic’s models. In that case, your administrator can choose the ones hosted in the Union.',
        sourceName: MICROSOFT_COPILOT_DATA_SOURCE.name,
        sourceUrl: MICROSOFT_COPILOT_DATA_SOURCE.url,
      },
      {
        contextLabel: 'Gemini in Google Workspace',
        title: 'Storage in Europe available from the Standard plan',
        text: 'With Business Standard or Business Plus, the administrator can ask for the data to be stored in the European Union. Questions asked to Gemini and its answers are covered. The Starter plan is not on the list. Keeping the processing in Europe as well depends on the edition.',
        sourceName: GOOGLE_WORKSPACE_DATA_REGIONS_SOURCE.name,
        sourceUrl: GOOGLE_WORKSPACE_DATA_REGIONS_SOURCE.url,
      },
      {
        contextLabel: 'Claude',
        title: 'Data stored in the United States',
        text: 'For its business plans, Anthropic writes that data is stored in the United States, and that requests may be processed in the United States, Europe, Asia or Australia. If your data has to stay in Europe, settle this point before subscribing.',
        sourceName: CLAUDE_DATA_LOCATION_SOURCE.name,
        sourceUrl: CLAUDE_DATA_LOCATION_SOURCE.url,
      },
      {
        contextLabel: 'Mistral',
        title: 'Hosting in the European Union by default',
        text: 'Mistral, a French publisher, hosts your data in the European Union by default. Depending on the feature you use, it may leave the Union for a time, to the countries listed by the publisher. Customers of the Enterprise plan can switch off some of these features.',
        sourceName: MISTRAL_DATA_LOCATION_SOURCE.name,
        sourceUrl: MISTRAL_DATA_LOCATION_SOURCE.url,
      },
      {
        contextLabel: 'Advice from the CNIL',
        title: 'A written list of what is allowed and what is not',
        text: 'The CNIL advises starting from a concrete need, writing down which uses are allowed and which are not (for example, not giving personal data to the AI), checking whether the publisher can reuse what you give it, and training the people who use it. It points out that a wrong answer can look right.',
        sourceName: CNIL_GENERATIVE_AI_SOURCE.name,
        sourceUrl: CNIL_GENERATIVE_AI_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'In every case:',
    calloutText:
      'the AI prepares, a person reads it over. A quote, an email to a customer, a figure: nothing goes out until a human has checked it. That is true of a €20 subscription and of a custom tool.',
  },
  comparison: {
    eyebrow: 'The three options',
    title: 'Subscription, extension or custom tool?',
    intro:
      'Each has its place, and most small businesses can start with the first. This table shows what you gain and what you accept with each one.',
    criterionLabel: 'Criterion',
    columns: ['A subscription', 'A subscription + an extension', 'A custom tool'],
    rows: [
      {
        label: 'Price',
        cells: [
          { state: 'yes', text: 'From €6.80 excl. VAT per person per month, depending on the assistant and the plan' },
          { state: 'partial', text: 'Your subscription, plus €2,500 to €7,000 paid once' },
          { state: 'partial', text: '€5,000 to €15,000 paid once, plus €100 to €300 per month for maintenance' },
        ],
      },
      {
        label: 'Writing, summing up, translating, analysing a spreadsheet',
        cells: [
          { state: 'yes', text: 'What it does best, from day one' },
          { state: 'yes', text: 'Stays in your subscription' },
          { state: 'partial', text: 'Only for the planned tasks; keep a subscription for the rest' },
        ],
      },
      {
        label: 'Reading and filling in your software: invoicing, customer file, schedule',
        cells: [
          { state: 'partial', text: 'For software the publisher knows; otherwise you copy and paste' },
          { state: 'yes', text: 'The extension connects the AI to the software you use' },
          { state: 'yes', text: 'All your software, with your rules' },
        ],
      },
      {
        label: 'Answering from your documents',
        cells: [
          { state: 'partial', text: 'Yes for the files you give it or connect' },
          { state: 'yes', text: 'On the folder connected by the extension' },
          { state: 'yes', text: 'With the source quoted and each person’s access rights' },
        ],
      },
      {
        label: 'Getting started',
        cells: [
          { state: 'yes', text: 'The same day' },
          { state: 'partial', text: '2 to 6 weeks' },
          { state: 'partial', text: '5 to 20 weeks, in stages' },
        ],
      },
      {
        label: 'Your data',
        cells: [
          { state: 'partial', text: 'With the publisher, under its rules and your settings' },
          {
            state: 'partial',
            text: 'Between your software and the AI publisher, with access limited to what is needed',
          },
          {
            state: 'partial',
            text: 'The tool and its code are yours; the AI publisher receives what the tool sends it',
          },
        ],
      },
    ],
    rowsShownOnSmallScreens: BUSINESS_AI_ASSISTANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: BUSINESS_AI_ASSISTANT_PAGE_PROJECT_SLUG,
    screenshotUrl: BUSINESS_AI_ASSISTANT_PAGE_SCREENSHOT_URL,
    showBrowserFrame: true,
    eyebrow: 'Already built',
    title: 'AI that works on its own, with safeguards',
    description:
      'NightForge is an application I built for my own projects. It makes two AI assistants, Claude Code and Cursor, work on my computers at night from a list of tasks, and it is controlled from a phone. It is a developer’s tool, not an office tool. But the rule is the same in a business: clear tasks, a stop button, and a person who reads everything over in the morning.',
    highlights: [
      'A list of tasks prepared in advance, project by project',
      'Emergency stop, and automatic stop after repeated failures',
      'Every change read over by a person',
    ],
    linkLabel: 'See the NightForge project',
    imageAlt: 'NightForge dashboard, the application that makes AI assistants work at night',
    browserBarCaption: 'NightForge · dashboard',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Which AI for a small business: your questions',
    questions: [
      {
        question: 'Which AI should a small business choose?',
        answer:
          'Start from your tools. If you work in Word, Excel and Outlook, look at Microsoft Copilot first. If you use Gmail and Google Docs, Gemini is already included in Google Workspace. If you use neither, try the free versions of ChatGPT, Claude or Mistral. If your data has to stay in Europe, start with Mistral, which hosts it in the European Union by default, or with Copilot. None of them is the best for everyone.',
      },
      {
        question: 'How much does AI cost for a business?',
        answer:
          'Roughly €6.80 to €30 per person per month for the common plans. Google Workspace with Gemini starts at €6.80 excl. VAT, Microsoft 365 Copilot Business is €18.20 excl. VAT, Claude Pro €18 incl. VAT, ChatGPT Business €21 and Mistral Vibe Team €29.99 incl. VAT (prices read on 27 December 2026, often with a one-year commitment). Connecting the AI to your software costs €2,500 to €7,000 once, a custom tool €5,000 to €15,000, then €100 to €300 per month for maintenance.',
      },
      {
        question: 'ChatGPT or Copilot: which one for my business?',
        answer:
          'Copilot works inside Word, Excel, Outlook and Teams, with your files and emails: it is simpler if that is where you spend your day. ChatGPT opens separately, and the Business plan also connects to Microsoft 365 and Google Workspace: it is simpler if you have no Microsoft suite. Copilot Business costs €18.20 excl. VAT per month billed yearly, without the Microsoft 365 apps. ChatGPT Business costs €21 per month billed yearly.',
      },
      {
        question: 'Is there a free AI for businesses?',
        answer:
          'Yes, to try it out. ChatGPT, Claude and Mistral Vibe have a free version, with usage limits. Before putting company information in, open the settings: with these three publishers, your conversations may be used to train the models, and you can opt out. For daily use as a team, take a plan made for businesses.',
      },
      {
        question: 'Which AI keeps my data in Europe?',
        answer:
          'Mistral hosts data in the European Union by default, with temporary transfers possible depending on the feature. Microsoft writes that Copilot exchanges from the Union stay within its European zone. Google lets you choose storage in the Union from Business Standard. ChatGPT Business offers a storage region but keeps a copy for a time in the United States. Claude stores data in the United States.',
      },
      {
        question: 'Can I give customer data to ChatGPT or another AI?',
        answer:
          'With care. The CNIL, the French data protection authority, advises writing down what is allowed and what is not, and gives as an example of a banned use giving personal data to the AI. In practice, remove names, addresses and numbers when they serve no purpose, and do not use a personal account. For health data or a legal file, ask your adviser before you start.',
      },
      {
        question: 'Is a subscription enough, or do I need a custom tool?',
        answer:
          'To write, sum up, translate or analyse a file, a subscription is enough. A custom tool becomes useful when someone spends their time copying information between the AI and your software, or when the answers have to follow your own rules. Always start with the subscription: after a few weeks, you will know which task is worth connecting.',
      },
      {
        question: 'Can AI read my invoicing software or my customer file?',
        answer:
          'Yes, if your software allows it. ChatGPT Business, Claude Team, Copilot and Mistral have ready-made connectors for well-known tools. If yours is not among them, I build an extension that connects the AI to your software, read-only at first. Budget €2,500 to €7,000 once, on top of your subscription.',
      },
      {
        question: 'Do I have to train my employees to use AI?',
        answer:
          'Yes. The European AI Act asks businesses that use AI to take measures so that their staff know how to use it. The European Commission says this also applies to a company whose employees write texts with ChatGPT: they should know the risks, such as made-up answers. No certificate is required, and you can simply keep a written record of what you did.',
      },
      {
        question: 'Should I take several AI assistants at once?',
        answer:
          'Rarely. Try two for two weeks with the same tasks, keep the one the team really opens, and stop the other. Take a monthly plan first: it costs a little more, but you can leave. Switch to yearly once the habit is there.',
      },
    ],
  },
  relatedArticles: {
    title: 'Further reading',
    slugs: BUSINESS_AI_ASSISTANT_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: 'Not sure which AI suits your business?',
    description:
      'Tell me in a few lines what you want to hand over to it and which software you use. I reply within 24 hours, and if a subscription is enough for you, I will tell you.',
    button: 'Discuss my project',
  },
}
