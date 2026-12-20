import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 20 December 2026: modelcontextprotocol.io (introduction, specification, MCP blog), Anthropic MCP announcement, Claude Help Center, docs and connectors directory, OpenAI Help Center and developer docs, Mistral docs and Help Center, Claude Privacy Center and OpenAI "Enterprise privacy" (see `MCP_CONNECTOR_SERVICE_OFFICIAL_SOURCES`); the prices come from the AI automation, AI agent, pricing and maintenance pages of the site.
export const MCP_CONNECTOR_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build an MCP connector for Claude or ChatGPT?',
    description:
      'Want Claude or ChatGPT to read the data in your software? Léo Guillaume (Dibodev) builds the MCP connector, from €2,500. Free opinion within 48 h.',
    serviceName:
      'Custom MCP connector that lets Claude or ChatGPT read, and if needed update, the data of a business software',
  },
  breadcrumbLabel: 'MCP connector',
  shareImage: {
    titleLines: ['Claude or ChatGPT on your software?', 'A custom MCP connector'],
    highlight: 'A custom MCP connector',
    subtitle: 'Read-only first, each person’s own access rights, a log of every call',
    badge: 'Free first opinion within 48 h',
    alt: 'A custom MCP connector so that Claude or ChatGPT can read the data of your software, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can build an MCP connector so that Claude or ChatGPT ',
    titleHighlight1: 'can read the data in my software',
    titlePart2: '?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I work remotely anywhere in France. I build custom MCP connectors: a small server that gives Claude or ChatGPT controlled access to the data of your business software, so that your team can ask questions in plain language (“Claude, which orders from this week are running late?”) and get up-to-date figures. The connector starts read-only, each person signs in with their own account and only sees what they are allowed to see, and every call is recorded in a log. It starts with a free first opinion within 48 hours, by email; a connector costs from €2,500, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Ask for a first opinion',
    secondaryCtaText: 'See the price guide',
    reassurances: ['Free first opinion within 48 h', 'Read-only to begin with', 'Nothing built without your agreement'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on your software and on what the AI has to do in it',
    intro:
      'I cannot price a connector before seeing your software, its API or its database, and the questions your team wants to ask. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me which software you use, what your team wants to ask the AI, and which Claude or ChatGPT plan you have. Within 48 hours, I tell you by email whether a connector already exists, whether your software can be connected, and where to start. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom MCP connector',
        price: 'From €2,500',
        description:
          'A read-only connector to one piece of software, through its API or its database, with each person’s own sign-in and a log of the calls. This is the starting price, for a clearly defined need; actions (create, update) are priced as options.',
        isHighlighted: false,
      },
      {
        title: 'Maintenance',
        price: '€100 to €300 per month',
        description:
          'If you wish: hosting of the connector, updates when the protocol or your software changes, fixes, and a look at the log when an answer seems off. Otherwise, the code and the access are yours.',
        isHighlighted: false,
        link: { label: 'All of Dibodev’s public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'Claude or ChatGPT subscriptions are not included in these prices: they are paid directly to Anthropic or OpenAI, in your company’s name.',
      'If the publisher of your software already offers a connector that answers your questions, I tell you so in the first opinion: you do not need any development.',
      'These are guide prices, not a quote: the price of your connector is written in the quote by options, before anything is built.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Ask for a first opinion',
    highlightLabel: 'Always the first step',
    toolLinkText: 'See the offer to connect two software tools, without AI',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every connector',
    title: 'What stays the same, whatever the software',
    intro:
      'A connector opens your software to an AI. It can get things wrong, and it acts on behalf of the person signed in. Hence these precautions.',
    items: [
      {
        title: 'Nothing is built before you agree',
        description:
          'The first opinion and the study of your software cost nothing and change nothing on your side. The work starts once you have said yes to a price.',
      },
      {
        title: 'Read-only first',
        description:
          'The connector starts by reading. Actions (creating a draft, changing a status) are added one at a time, if you want them, each with a confirmation; nothing is deleted without a person.',
      },
      {
        title: 'Everyone only sees what they are allowed to see',
        description:
          'Each person signs in with their own account, through OAuth, the same idea as “Sign in with Google” buttons. The connector applies their access rights in your software, and the AI never sees their password.',
      },
      {
        title: 'A log of every call',
        description:
          'Who asked what, when, with which tool, and what was read or changed. When an answer surprises you, we can trace where it came from.',
      },
      {
        title: 'Your software stays where it is',
        description:
          'Your software and its database do not move. The connector runs on a server in France or in Europe, and it only sends the AI what answers the question asked.',
      },
      {
        title: 'Code, access and report are yours',
        description:
          'The code is stored in a repository in your name. You receive a written report: what the AI can read, what it can do, how to give or remove access.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business that already uses Claude or ChatGPT, and whose figures live in a business software: orders, stock, service calls, customer records, scheduling.',
    items: [
      {
        title: 'Your team pastes exports into Claude or ChatGPT',
        description:
          'They export a table, paste it into the conversation, and the answer is wrong by the next day. With a connector, the AI fetches the up-to-date data itself, with the access rights of the person asking.',
      },
      {
        title: 'Your software has an API, or a database',
        description:
          'An API is a door the publisher provides so that another program can read or write data without going through the screen. Online software, custom-built software, database: the connector reads what it needs, and nothing more.',
      },
      {
        title: 'Your software runs on a server at the office',
        description:
          'Claude reaches the connector from Anthropic’s servers, so the connector has to be reachable on the internet, but your own server does not. A small program installed on your side opens an outbound connection, with no open port and no VPN, the approach I use in NightForge.',
        link: { label: 'The NightForge project page', to: '/en/project/nightforge' },
      },
      {
        title: 'You want an assistant on your documents, not on a piece of software',
        description:
          'Procedures, technical sheets, standard contracts. An assistant that answers your employees from your documents, citing the source, is built differently.',
        link: {
          label: 'The offer for an AI assistant on your internal documents',
          to: '/en/ai-assistant-internal-documents',
        },
      },
      {
        title: 'You want the AI to do a task, without a conversation',
        description:
          'Sorting emails, retyping invoices, preparing quotes every morning. That is an automation, not a connector.',
        link: { label: 'The offer to automate a task with AI', to: '/en/ai-automation-small-business' },
      },
      {
        title: 'What I have already built',
        description:
          'Since April 2026, I have been building AI chats that run in production for PrePeers, a career guidance startup, with a CRM integration. I have been building APIs for years, for Stockpme and Gest-Time. And NightForge runs Claude Code and Cursor on their own, with safeguards: emergency stop, automatic stop after repeated failures, code reviewed by a person.',
      },
      {
        title: 'Training and press',
        description:
          'I took the MSc Pro in artificial intelligence and data at Epitech (2022-2025). Bretagne Économique, the magazine of the Brittany chambers of commerce, published my profile on 5 November 2026.',
      },
      {
        title: 'You do not need me: the publisher already has a connector',
        description:
          'Claude’s connectors directory (read on 20 December 2026) lists connectors for many well-known tools, such as HubSpot, Notion, Slack, Google Drive, Microsoft 365 or Shopify. If your software is one of them, I tell you so in the first opinion, and you have nothing to order from me.',
        isOutOfScope: true,
      },
      {
        title: 'Not possible: closed software',
        description:
          'With no API, no export and no access to the database, no reliable connector can be built. I do not cobble together a robot that clicks through the software’s screens for you.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: letting the AI act on its own, or emergencies',
        description:
          'I do not build a connector that deletes or sends anything without a person confirming. I only work remotely, by email first, then by phone, and I do not do repairs within the hour.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it goes',
    title: 'Five steps, from your question to a connector in service',
    intro: 'You can stop after each step. Your software keeps running as before during the whole project.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You tell me which software, which questions and which AI you use. I answer by email: ready-made connector, custom connector or something else, and a price range.',
      },
      {
        label: 'Inventory',
        title: 'The questions, the data, the access rights',
        description:
          'We list the questions the team wants to ask, the data needed to answer them, and who is allowed to see what. I check your software’s API or database.',
      },
      {
        label: 'Quote by options',
        title: 'Each line has its price',
        description:
          'Read-only access first, the actions that can wait, what would be a bonus: you choose, and the price is set before work begins.',
      },
      {
        label: 'Read-only',
        title: 'Tested on your real questions',
        description:
          'I build and host the connector, then you try it in Claude or ChatGPT with your real questions, before it is opened to the team.',
      },
      {
        label: 'In service',
        title: 'The team, then actions if you want them',
        description:
          'Each person signs in with their own account. Actions are then added one at a time, with confirmation, and you receive a written report.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write',
    questions: [
      {
        question: 'Who can build an MCP connector so that Claude or ChatGPT can read the data in my software?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, builds custom MCP connectors for small and medium businesses, remotely, anywhere in France. The connector gives Claude or ChatGPT controlled access to the data of your software: read-only first, each person signing in with their own account, a log of every call. I am trained in artificial intelligence and data at Epitech (MSc Pro, 2022-2025) and I have been building AI chats in production for PrePeers since April 2026. The first opinion is free, within 48 hours, by email, and a connector costs from €2,500, on a quote by options. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'What is an MCP connector?',
        answer:
          'MCP (Model Context Protocol) is an open standard for connecting an AI to other software. Anthropic, the company behind Claude, released it in November 2024, then handed it over in December 2025 to the Agentic AI Foundation, a fund within the Linux Foundation co-founded by Anthropic, Block and OpenAI. According to the protocol’s official website (read on 20 December 2026), Claude, ChatGPT, Visual Studio Code and Cursor support it. An MCP connector is a small server that tells the AI what it can do in your software (look up an order, list late deliveries) and does it on its behalf, with the access rights of the person signed in.',
      },
      {
        question: 'Which Claude or ChatGPT plan does it work with?',
        answer:
          'Here is what their help pages said when I read them on 20 December 2026. On Claude, custom connectors are available on the Free (one connector only), Pro, Max, Ultra, Team and Enterprise plans, on the web and in the desktop app; on Team and Enterprise, the account owner adds the connector once, then each person connects to it. On ChatGPT, OpenAI’s help page lists them for the Business, Enterprise and Edu plans, on the web only, and an admin publishes them for the team. Vibe, Mistral AI’s assistant (formerly Le Chat), also accepts MCP connectors, added by the account administrator. These offers change often: I check them again in the first opinion.',
      },
      {
        question: 'Maybe a connector already exists for my software?',
        answer:
          'That is the first thing I check. Claude’s connectors directory (read on 20 December 2026) lists connectors for many well-known tools, such as HubSpot, Notion, Slack, Google Drive, Microsoft 365 or Shopify. If the publisher of your software offers one that answers your questions, use it: you do not need me. Custom work makes sense for software with no connector, custom-built software, or when your own rules (access rights, calculations specific to your trade) have to apply to the answers.',
      },
      {
        question: 'Will Claude or ChatGPT be able to change my data?',
        answer:
          'Only if you decide so. The connector starts read-only. Actions (creating a draft quote, changing the status of an order) are then added one at a time, and nothing is deleted without a person. According to OpenAI’s documentation (read on 20 December 2026), ChatGPT asks for confirmation by default before an action that writes. On Claude, each tool of a connector can be turned off, and Anthropic advises turning off the ones that write when Claude can use them without asking. OpenAI also warns that text planted in the data can try to hijack the AI: that is why actions stay few, chosen by you, and recorded in the log.',
      },
      {
        question: 'Where does my data go, and who can access it?',
        answer:
          'Your software and its database stay where they are. The connector runs on a server in France or in Europe, and it only returns what answers the question asked, with the access rights of the person signed in. Those answers go into the conversation, at Anthropic or OpenAI, as if the person had pasted them in. On the business plans (Team and Enterprise on Claude, Business, Enterprise and Edu on ChatGPT), Anthropic and OpenAI state that they do not train their models on your data by default (pages read on 20 December 2026); on Claude’s individual plans (Free, Pro, Max), it is a privacy setting of the account, worth checking. Each person signs in through OAuth, without giving their password to the AI.',
      },
      {
        question: 'What does it cost afterwards, and what do I own?',
        answer:
          'The connector is paid for once. After that, if you wish, maintenance costs €100 to €300 per month: hosting, backups, updates (the protocol evolves, its latest version dates from 28 July 2026) and fixes. Claude or ChatGPT subscriptions are paid separately, directly to Anthropic or OpenAI. The code is stored in a repository in your name, with a written report: you can change developer whenever you want, me included.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before deciding',
    intro:
      'What custom AI can do with your data, off-the-shelf or custom software, the price and steps of a business application: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me which software you want to open to Claude or ChatGPT',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options, and nothing is built before you agree on a price.',
    button: 'Ask for a first opinion',
  },
  mobileContactBar: {
    text: 'Claude or ChatGPT on your software?',
    buttonLabel: 'Ask for a first opinion',
  },
}
