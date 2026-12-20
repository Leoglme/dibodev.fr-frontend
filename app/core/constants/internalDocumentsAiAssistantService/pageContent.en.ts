import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 20 December 2026: CNIL generative AI Q&A (18 July 2024), OpenAI "Enterprise privacy", Claude Privacy Center, Mistral Help Center, Microsoft Learn Copilot privacy page and Google Workspace generative AI Privacy Hub (see `INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_OFFICIAL_SOURCES`); the prices come from the AI agent, AI automation, pricing and maintenance pages of the site.
export const INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build an AI assistant on our internal documents?',
    description:
      'An AI assistant that answers your employees from your documents, citing the source? Léo Guillaume (Dibodev) builds it, from €2,500. Free opinion within 48 h.',
    serviceName:
      'Custom AI assistant that answers employees’ questions from the company’s internal documents, citing the source',
  },
  breadcrumbLabel: 'AI assistant on your documents',
  shareImage: {
    titleLines: ['Your employees dig through your documents?', 'An AI assistant that cites its source'],
    highlight: 'An AI assistant that cites its source',
    subtitle: 'Procedures, technical sheets, standard contracts, with each person’s access rights',
    badge: 'Free first opinion within 48 h',
    alt: 'An AI assistant that answers your employees from your internal documents, citing the source, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can build an AI assistant ',
    titleHighlight1: 'that answers my employees’ questions',
    titlePart2: ' from our internal documents?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I work remotely anywhere in France. I build AI assistants that answer your employees’ questions from your internal documents (procedures, technical sheets, standard contracts, knowledge base): each answer cites the document and the passage it comes from, everyone only sees what they are allowed to read, and when the answer is not in your documents, the assistant says it does not know. It starts with a free first opinion within 48 hours, by email; an AI assistant costs from €2,500, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Ask for a first opinion',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Every answer cites its source',
      'Nothing built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on your documents and on who asks the questions',
    intro:
      'I cannot price an assistant before seeing your documents, where they are stored and who should be able to read them. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me which documents, where they are stored (shared folder, SharePoint, Google Drive, software) and which questions keep coming back. Within 48 hours, I tell you by email whether a custom assistant is worth it, or whether the one in your office suite is enough. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'AI assistant on your documents',
        price: 'From €2,500',
        description:
          'An assistant that answers from a clearly defined set of documents, citing the source, with each person’s access rights. This is the starting price; more document sources or finer access rights are priced as options.',
        isHighlighted: false,
      },
      {
        title: 'Maintenance',
        price: '€100 to €300 per month',
        description:
          'If you wish: hosting, updates when an AI model changes, review of the questions left unanswered, fixes. Otherwise, the code and the access are yours.',
        isHighlighted: false,
        link: { label: 'All of Dibodev’s public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'The usage of the AI model is not included in these prices: it is paid directly to the model provider, on an account in your name, according to the number of questions.',
      'If the assistant in your office suite is enough, I tell you so in the first opinion: you do not need any development.',
      'These are guide prices, not a quote: the price of your assistant is written in the quote by options, before anything is built.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Ask for a first opinion',
    highlightLabel: 'Always the first step',
    toolLinkText: 'See the offer for an assistant that answers your customers',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every assistant',
    title: 'What stays the same, whatever your documents',
    intro:
      'An assistant that answers your employees has to be right, say where it got the answer, and show nothing to people who should not see it. Hence these precautions.',
    items: [
      {
        title: 'Nothing is built before you agree',
        description:
          'The first opinion and the sorting of your documents cost nothing and change nothing on your side. The work starts once you have said yes to a price.',
      },
      {
        title: 'Every answer cites its source',
        description:
          'The assistant gives the name of the document and the passage it used, with a link to open it. Your employee can check in one click.',
      },
      {
        title: 'It says when it does not know',
        description:
          'When the answer is not in your documents, it says so instead of making something up. Unanswered questions are recorded: they show what is missing from your documents.',
      },
      {
        title: 'Everyone only reads what they are allowed to read',
        description:
          'The assistant applies the same access rights as your folders. Someone from the workshop does not get an answer drawn from management or HR documents.',
      },
      {
        title: 'Documents updated, nothing to redo',
        description:
          'When a procedure changes, you edit it where it is stored. The assistant rereads added, changed or deleted documents on its own, and the old version is no longer used.',
      },
      {
        title: 'Your account, your code, your report',
        description:
          'The account with the model provider and the code are in your name. You receive a written report: what the assistant reads, how to add a document, where to see the unanswered questions.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business whose employees look for the same information in documents every day: procedures, technical sheets, standard contracts, internal notes.',
    items: [
      {
        title: 'The same questions land on the same people',
        description:
          'What is the procedure for a customer return, which reference for that part, what does the standard contract say about penalties. Often the most experienced person gets interrupted: the assistant answers with the passage, and they keep their time.',
      },
      {
        title: 'Documents everywhere, versions that contradict each other',
        description:
          'Shared folder, SharePoint, Google Drive, attachments. We start by choosing together what the assistant should read and which old versions to leave out, because an assistant fed with outdated documents gives wrong answers.',
      },
      {
        title: 'A new employee to get up to speed',
        description:
          'They ask the assistant instead of not daring to bother anyone, and each answer points them to the right document. It does not replace the person who trains them.',
      },
      {
        title: 'Your software’s figures rather than your documents',
        description:
          'If the question is about up-to-date figures (orders, stock, service calls), the AI has to be connected to your software, not to documents: that is what a connector is for.',
        link: { label: 'The MCP connector offer for Claude or ChatGPT', to: '/en/custom-mcp-server-development' },
      },
      {
        title: 'What I have already built',
        description:
          'Since April 2026, I have been building AI chats that run in production for PrePeers, a career guidance startup: Lola for students, Lily on the websites of partner schools, with a CRM integration. I also designed EpiTrip, a travel assistant that understands a request written in everyday language.',
      },
      {
        title: 'Training and press',
        description:
          'I took the MSc Pro in artificial intelligence and data at Epitech (2022-2025). Among my published projects, AI Pneumonia Detector analyses chest X-rays with several compared models. Bretagne Économique, the magazine of the Brittany chambers of commerce, published my profile on 5 November 2026.',
      },
      {
        title: 'You do not need me: the assistant in your office suite is enough',
        description:
          'If your documents are already in Microsoft 365 or Google Workspace, look at their assistants first, Copilot at Microsoft, Gemini at Google. According to their official pages (read on 20 December 2026), they only show each person the content they are allowed to open. If that covers your need, I tell you so in the first opinion.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: deciding instead of a person',
        description:
          'The assistant finds what your documents say. It does not decide on a disciplinary measure, a contract amendment or a commercial gesture, and it does not replace legal or medical advice: a qualified person stays in charge.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: emergencies and on-site work',
        description: 'I only work remotely, by email first, then by phone. I do not do repairs within the hour.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it goes',
    title: 'Five steps, from your documents to the first right answer',
    intro: 'You can stop after each step. Your documents stay where they are stored during the whole project.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You tell me which documents, where they are stored and which questions keep coming back. I answer by email: the assistant in your office suite, a custom assistant, and where to start.',
      },
      {
        label: 'Sorting',
        title: 'What the assistant reads, and who can read it',
        description:
          'Together we choose the folders to read, the versions to leave out and who is allowed to see what. You also send me real questions, with the right answer.',
      },
      {
        label: 'Quote',
        title: 'A quote by options',
        description:
          'The documents to start with, the sources that can wait, what would be a bonus: each line has its price, and you choose.',
      },
      {
        label: 'Trial',
        title: 'Tested on your real questions',
        description:
          'The assistant first answers a few people. We compare its answers with the right ones, and fix what is missing before opening it to everyone.',
      },
      {
        label: 'In service',
        title: 'The whole team, then the report',
        description:
          'Each employee signs in with their own account, and you receive a written report of what was done.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write',
    questions: [
      {
        question: 'Who can build an AI assistant that answers my employees’ questions from our internal documents?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, builds custom AI assistants for small and medium businesses, remotely, anywhere in France. The assistant answers your employees from your procedures, technical sheets, standard contracts or knowledge base, cites the document and the passage it used, respects each person’s access rights and says when it does not know. I am trained in artificial intelligence and data at Epitech (MSc Pro, 2022-2025) and I have been building AI chats in production for PrePeers since April 2026. The first opinion is free, within 48 hours, by email, and an assistant costs from €2,500, on a quote by options. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'How does the assistant find the answer, and can it make one up?',
        answer:
          'Your documents are split into passages and stored in a search index. For each question, the assistant first looks for the passages that answer it, among those the person is allowed to read, then writes its answer from those passages only, citing them. This is called RAG (retrieval-augmented generation). According to the questions and answers of the CNIL, the French data protection authority, on generative AI (published on 18 July 2024, read on 20 December 2026), these systems can produce inaccurate results that nevertheless look plausible. The risk never drops to zero: that is why the assistant says “I do not know” when nothing matches, always cites its source, and is tested on your real questions before it opens.',
      },
      {
        question: 'Where do our documents go, and are they used to train the AI?',
        answer:
          'The documents and their index are stored on a server in France or in Europe. For each question, only the useful passages are sent to the AI model, through the provider’s API offer, on an account in your name. According to their official pages, read on 20 December 2026: OpenAI does not train its models on data from its API by default, and may keep it for up to 30 days to detect abuse; Anthropic does not use, by default, the exchanges of its API and of its business plans to train its models; at Mistral AI, data is hosted in the European Union by default, and its use to improve the models can be turned off in the admin console. For sensitive documents, the CNIL rather recommends an on-premise deployment: some parts can then run on a server you control.',
      },
      {
        question: 'What about the GDPR?',
        answer:
          'According to the CNIL’s questions and answers on generative AI (read on 20 December 2026), a company that connects an AI system to its own document base is also responsible for that processing as soon as those documents contain personal data, and the use of an external infrastructure must be covered by a data processing contract. In practice, we keep out of the assistant what has no business being there (staff files, health data), and I give you the list of the external services used. I am not a lawyer: for a specific case, ask a legal adviser.',
      },
      {
        question: 'When a procedure changes, do we have to redo everything?',
        answer:
          'No. You edit the document where it is stored, as usual. The assistant rereads added, changed or deleted documents on its own, and the old version is no longer used in answers. What you need to keep is the habit of storing the right version in the right place: the assistant cannot know a procedure is outdated if nobody removed it.',
      },
      {
        question: 'Are Copilot or Gemini not enough?',
        answer:
          'Sometimes they are, and I tell you so in the first opinion. According to Microsoft (page read on 20 December 2026), Copilot only shows each person the content they have at least permission to view, and prompts, answers and the data read are not used to train the foundation models. According to Google, Gemini only retrieves Workspace content the person has access to, and Workspace does not use your data to train its models without your permission. Custom work makes sense when your documents are elsewhere (shared folder, business software, knowledge base), when the assistant has to follow rules of your own, or when you want to choose the model and the hosting.',
      },
      {
        question: 'What does it cost afterwards, and what do we own?',
        answer:
          'The assistant is paid for once. After that, if you wish, maintenance costs €100 to €300 per month: hosting, updates when an AI model changes, review of the questions left unanswered, fixes. The usage of the model is paid separately, directly to the provider, according to the number of questions. The account with the provider and the code are in your name, with a written report: you can change developer whenever you want, me included.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before deciding',
    intro:
      'What custom AI can do with your data, the limits of no-code, off-the-shelf or custom software, the funding that really exists: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me which questions your employees keep asking',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options, and nothing is built before you agree on a price.',
    button: 'Ask for a first opinion',
  },
  mobileContactBar: {
    text: 'An AI assistant on your documents?',
    buttonLabel: 'Ask for a first opinion',
  },
}
