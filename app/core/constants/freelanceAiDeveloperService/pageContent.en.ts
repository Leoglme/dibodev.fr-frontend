import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: CNIL generative AI Q&A (18 July 2024), European Commission AI Act page, OpenAI "Enterprise privacy" and Claude Privacy Center (see `FREELANCE_AI_DEVELOPER_SERVICE_OFFICIAL_SOURCES`); the prices come from the pricing page of the site, the projects from `public/llms.txt`.
export const FREELANCE_AI_DEVELOPER_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Which freelance AI developer for my business, at what price?',
    description:
      'Assistant, agent or automation: Léo Guillaume (Dibodev), a freelance AI developer, builds them from €2,500. Free first opinion within 48 h, remotely.',
    serviceName:
      'Freelance AI developer for small and medium businesses: assistants, agents, automations, MCP connectors and document reading',
  },
  breadcrumbLabel: 'Freelance AI developer',
  shareImage: {
    titleLines: ['Freelance AI developer', 'for your business'],
    highlight: 'for your business',
    subtitle: 'Assistants, agents, automations, connected to your software and your documents',
    badge: 'Free first opinion within 48 h',
    alt: 'Freelance AI developer for businesses: Léo Guillaume builds assistants, agents and automations, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Freelance AI developer ',
    titleHighlight1: 'for small businesses',
    titlePart2: '',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I build AI assistants, agents and automations, connected to your software and your documents, remotely, anywhere in France.\n\nFree first opinion within 48 h, by email. An assistant or an automation costs from €2,500, with a quote by options.',
    ctaText: 'Describe my need',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'I tell you if a subscription is enough',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'A price in writing before we start, not a running meter',
    intro:
      'I work at a fixed price. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You describe what you want to hand over to AI and the software you use. Within 48 hours, I tell you by email whether an off-the-shelf subscription is enough, whether something needs building, and a price range. No commitment.',
        isHighlighted: true,
        link: { label: 'The free test: which AI for my business?', to: '/en/tools/which-ai-for-my-business' },
      },
      {
        title: 'AI assistant, agent or automation',
        price: 'From €2,500 excl. VAT',
        description:
          'One precise, clearly defined need: answering questions, preparing a recurring task, reading documents, connecting AI to a software tool. This is the starting price, yours is written in the quote.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
      {
        title: 'Business software with AI inside',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'When you also need screens for the team, a history and access rights. This is the price of most business tools for small companies, set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'If you wish: hosting, backups, fixes, and changes when an AI model changes. Otherwise, the code and the access are yours, and you carry on without me.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'An add-on connected to software you keep costs €2,500 to €7,000, paid once, depending on what that software allows.',
      'The usage of the AI model is not included: it is paid directly to the model provider, on an account in your name, according to volume.',
      'These are guide prices, not a quote: the price of your project is written in the quote by options, before anything is built.',
      'Prices exclude VAT (20% in France).',
    ],
    ctaLabel: 'Describe my need',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Take the test first: which AI for my business?',
  },
  included: {
    anchorId: 'skills',
    eyebrow: 'What I can do',
    title: 'Six AI topics, each with its own page',
    intro: 'A summary of each topic. The linked page gives the details, the limits and the common questions.',
    items: [
      {
        title: 'An agent or chatbot for your customers',
        description:
          'On your website, by email or on WhatsApp. It answers what it knows and hands over to a person when it does not.',
        link: { label: 'AI agent or chatbot', to: '/en/ai-agent-chatbot-small-business' },
      },
      {
        title: 'A repetitive task prepared by AI',
        description:
          'Sorting emails, preparing quotes, reminders or meeting reports. The tool reads and suggests, a person approves.',
        link: { label: 'Automate a task with AI', to: '/en/ai-automation-small-business' },
      },
      {
        title: 'An assistant on your internal documents',
        description:
          'It answers your employees from your procedures and data sheets, quoting the document and the passage, with each person’s access rights.',
        link: { label: 'AI assistant on your documents', to: '/en/ai-assistant-internal-documents' },
      },
      {
        title: 'Claude or ChatGPT connected to your software',
        description:
          'An MCP connector gives the AI controlled access to your data. It starts read-only, and every call is recorded in a log.',
        link: { label: 'Custom MCP connector', to: '/en/custom-mcp-server-development' },
      },
      {
        title: 'Delivery notes and invoices read by AI',
        description:
          'Scan, PDF or photo: the tool picks up the lines, flags the differences, and at first nothing enters your software without approval.',
        link: { label: 'Document reading with AI', to: '/en/ai-delivery-note-invoice-reading' },
      },
      {
        title: 'An app made with AI that needs finishing',
        description:
          'Lovable, Bolt, v0 or Cursor: securing it costs €900 to €1,500, then taking it over and into production €2,500 to €6,000, after a free audit.',
        link: { label: 'Take over a Lovable or Bolt app', to: '/en/take-over-lovable-bolt-app' },
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who calls on me, and when a subscription is enough',
    intro:
      'A small company with no IT department, a department that loses hours, or a technical team missing someone on AI.',
    items: [
      {
        title: 'You run a small or medium business',
        description:
          'You know what takes time, not which tool to choose. You tell me about your work, I take care of the technical side, and you deal with one person from the first message to maintenance.',
      },
      {
        title: 'You head a department',
        description:
          'Sales administration, support, marketing: the same requests, the same files, the same copy and paste. We start with a single task, tested on your team’s real cases.',
      },
      {
        title: 'Your technical team or agency needs an extra pair of hands',
        description:
          'You have the developers, the AI part is missing. I take a clearly defined piece (an agent, a connector, a search through documents), with a price in writing, code in Python or TypeScript and a report for what comes next.',
      },
      {
        title: 'What I have already built around text and images',
        description:
          'EpiTrip understands a travel request in natural language and works out the route with SNCF (French railway) data. AI Pneumonia Detector analyses chest X-rays and compares several models. GoupixDex scans Pokémon cards and tracks their price.',
        link: { label: 'See the completed projects', to: '/en/projects' },
      },
      {
        title: 'What I have already built around agents',
        description:
          'Since April 2026, I have been building AI chats that run in production for PrePeers, a career guidance startup: Lola for students, Lily on the websites of partner schools. NightForge lets Claude Code and Cursor work on their own at night, with queues of prompts per project and a code review. DevLeadHunter generates demo websites and launches email campaigns automatically.',
        link: { label: 'The NightForge project page', to: '/en/project/nightforge' },
      },
      {
        title: 'My training',
        description:
          'I took the MSc Pro in artificial intelligence and data at Epitech. I design and build everything myself, with no subcontracting.',
        link: { label: 'My background', to: '/en/about' },
      },
      {
        title: 'You do not need me: a subscription is enough',
        description:
          'To write, summarise, translate or look for an idea, a subscription to ChatGPT, Copilot, Gemini, Claude or Mistral often does the job. The free test on this site tells you which one to look at first, and I also tell you in the first opinion.',
        link: { label: 'Which AI for my business?', to: '/en/tools/which-ai-for-my-business' },
        isOutOfScope: true,
      },
      {
        title: 'Not for: AI that decides alone, or emergencies',
        description:
          'I do not build a tool that turns down a customer, sets a price or grants a refund without a person’s approval. I work only remotely, with no repairs within the hour.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Five steps, from your message to a tool that helps',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You describe your need in a few lines. I answer by email: subscription, simple rules without AI or custom development, and where to start.',
      },
      {
        label: 'Examples',
        title: 'Your real cases, and your data',
        description:
          'You send me real examples, with the right answer. Together we look at what goes through the AI, what has no business there, and what a person always approves.',
      },
      {
        label: 'Quote',
        title: 'A quote by options',
        description: 'What is urgent, what can wait, what would be a bonus: each line has its price, and you choose.',
      },
      {
        label: 'Trial',
        title: 'Tested on your examples first',
        description:
          'I compare the tool’s answers with the right answers, then a few people try it. We fix things before opening it to everyone.',
      },
      {
        label: 'Launch',
        title: 'The team uses it, everything is yours',
        description:
          'The code and the account with the model provider are in your name. You receive a written report: what the tool reads, what it never does on its own, what to do when it gets something wrong.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'I am looking for a freelance AI developer for my business: who can build an assistant, an agent or an automation, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, builds AI assistants, agents and automations for small and medium businesses, remotely, anywhere in France. He trained in artificial intelligence and data at Epitech (MSc Pro). An assistant, an agent or an automation costs from €2,500, an add-on connected to existing software €2,500 to €7,000, a full business application €5,000 to €15,000, and maintenance €100 to €300 per month if you want it. The first opinion is free, within 48 hours, by email.',
      },
      {
        question: 'Do I need a developer, or is a ChatGPT or Copilot subscription enough?',
        answer:
          'Often the subscription is enough: to write, summarise or ask questions about a document, you have nothing to get built. Custom development makes sense when the AI has to read the data in your software, follow your own rules, answer your customers or work without anyone talking to it. And when fixed rules do the job, I do not add AI. I tell you which case is yours in the first opinion.',
      },
      {
        question: 'What is the difference between an assistant, an agent and an automation?',
        answer:
          'An assistant, or chatbot, answers questions in a conversation. An agent can also act: look up a calendar or a software tool, suggest a time slot, give the status of an order. An automation works without a conversation: it sorts emails, reads invoices or prepares quotes. You do not have to pick the right word, just describe what takes up your time.',
      },
      {
        question: 'Which AI model do you work with?',
        answer:
          'I choose the model according to the need and to your data. Several providers are possible, including models hosted in Europe. The account is opened in your name and you pay the usage directly to the provider. I write the tool in code, in Python or TypeScript, so that it can still be changed by me or by another developer.',
      },
      {
        question: 'Where does our data go, and is it used to train the AI?',
        answer:
          'The tool can run on a server in France or in Europe, and it only sends the model what is needed for the answer. That text goes to the provider of the model, unless we choose a model hosted in Europe or on your own server. According to their official pages, read on 28 December 2026, OpenAI does not train its models on API data without your agreement and may keep it for up to 30 days, and Anthropic does not use its API data to train its models by default. The CNIL, the French data protection authority, advises avoiding entering personal data as far as possible, and preferring an on-premise deployment for sensitive documents. We sort this out together before the quote.',
      },
      {
        question: 'Can the AI get things wrong, and how do you test it?',
        answer:
          'Yes, it can get things wrong. The CNIL points out that these systems can produce inaccurate results that nevertheless look plausible (Q&A of 18 July 2024, read on 28 December 2026). So I do not promise an AI without mistakes. I test the tool on your real examples before opening it, it says when it does not know, and a person approves anything that commits the business.',
      },
      {
        question: 'Do we have to tell our customers they are talking to an AI?',
        answer:
          'Yes. According to the European Commission page on the AI Act (updated on 27 November 2026, read on 28 December 2026), a person using a chatbot should know they are interacting with a machine, and that page dates these transparency rules from August 2026. An assistant I write introduces itself as an AI from its first message. I am not a lawyer: for a specific case, ask an adviser.',
      },
      {
        question: 'Can you join a technical team or an agency as extra help?',
        answer:
          'Yes, remotely, on a clearly defined part of the project: an agent, an MCP connector, a search through documents, invoice reading. You describe what exists and what is missing, I give you a free first opinion within 48 hours, then a quote by options. The code sits in your repository, with a written report so that your team can carry on without me.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'What custom AI can do with your data, off-the-shelf or custom software, the limits of no-code, apps made with AI: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me what you want to hand over to AI',
    description:
      'What takes up your time, your software and your documents. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my need',
  },
  mobileContactBar: {
    text: 'An AI project for your business?',
    buttonLabel: 'Describe my need',
  },
}
