import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 6 December 2026: CNIL "Chatbots : les conseils de la CNIL" (19 February 2021) and its generative AI Q&A (18 July 2024), article 50 of regulation (EU) 2024/1689 on EUR-Lex, the European Commission AI Act page (updated 27 November 2026), the WhatsApp Business Platform pricing documentation.
export const AI_AGENT_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build an AI chatbot that answers my customers?',
    description:
      'An AI agent that answers your customers on your website, by email or WhatsApp? Léo Guillaume (Dibodev) builds it, from €2,500. Free opinion within 48 h.',
    serviceName: 'Custom AI agent or chatbot that answers the customers and the team of small businesses',
  },
  breadcrumbLabel: 'AI agent or chatbot',
  shareImage: {
    titleLines: ['An AI agent that answers your customers?', 'Website, email, WhatsApp'],
    highlight: 'Website, email, WhatsApp',
    subtitle: 'It answers what it knows, hands over when it does not, and a person approves what commits you',
    badge: 'Free first opinion within 48 h',
    alt: 'A custom AI agent or chatbot that answers your customers on your website, by email or on WhatsApp, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can build an AI agent or chatbot ',
    titleHighlight1: 'that answers your customers',
    titlePart2: ', and how much does it cost?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I work remotely anywhere in France. I build custom AI agents and chatbots that talk with your customers (your website chat, replies to emails, WhatsApp, appointment booking, order tracking) or with your team, based on the company’s documents: the assistant answers what it knows, says when it does not know and hands over to a person. It starts with a free first opinion within 48 hours, by email; an AI assistant costs from €2,500, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Ask for a first opinion',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'It hands over when it does not know',
      'Nothing built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what the assistant has to know and do',
    intro:
      'I cannot price an assistant before seeing the questions you get, the channels they come through and the software it has to look up. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You describe the questions that keep coming back, where they come from (website, email, WhatsApp) and the software you use. Within 48 hours, I tell you by email whether an AI assistant is worth it, or whether a form or the chat of your software is enough. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom AI agent or chatbot',
        price: 'From €2,500',
        description:
          'An assistant that answers from your documents and your rules, on one channel (website chat, mailbox or WhatsApp), and hands over to a person when it does not know. This is the starting price, for a clearly defined need.',
        isHighlighted: false,
      },
      {
        title: 'Maintenance',
        price: '€100 to €300 per month',
        description:
          'If you wish: I read the conversations where the assistant got stuck, update what it knows, fix what breaks and adapt it when an AI model changes. Otherwise, the code and the access are yours.',
        isHighlighted: false,
      },
    ],
    notes: [
      'The usage of the AI model is not included in these prices: it is paid directly to the model provider, on an account in your name, according to the number of conversations.',
      'On WhatsApp, the messages sent by the business are also paid on top, to Meta, according to the type of message and the recipient’s country (official WhatsApp Business Platform documentation, read on 6 December 2026).',
      'If a form or the chat of software you already have is enough, I tell you so in the first opinion: you do not need any development.',
      'These are guide prices, not a quote: the price of your assistant is written in the quote by options, before anything is built.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Ask for a first opinion',
    highlightLabel: 'Always the first step',
    toolLinkText: 'See the offer for an internal task',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every assistant',
    title: 'What stays the same, whatever the channel',
    intro:
      'An assistant that talks to your customers speaks in your name. It can get things wrong, and it reads what they write. Hence these precautions.',
    items: [
      {
        title: 'Nothing is built before you agree',
        description:
          'The first opinion and the reading of your examples cost nothing and change nothing on your side. The work starts once you have said yes to a price.',
      },
      {
        title: 'It says it is an AI',
        description:
          'From its first message, the assistant introduces itself as an AI. Your customers know who they are talking to, and how to reach a person.',
      },
      {
        title: 'It says when it does not know',
        description:
          'The assistant answers from what you gave it. When the answer is not there, it says so and hands over to someone on your team, with the conversation, instead of making something up.',
      },
      {
        title: 'A person approves what commits the business',
        description:
          'A quote, a refund, a confirmed appointment, a commercial gesture: the assistant prepares the request, someone on your team confirms it.',
      },
      {
        title: 'Your data, your own server if needed',
        description:
          'I write the assistant in Python and choose the AI model according to the need. It only reads what it needs, and I can host it on a dedicated server when your data calls for it.',
      },
      {
        title: 'Access, code and report are yours',
        description:
          'The account with the model provider and the code are in your name. You receive a written report: what the assistant knows, what it never does on its own, where to read the conversations.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business that gets the same questions every day, through several channels, and spends hours on them, or a team that keeps looking for the same information in its documents.',
    items: [
      {
        title: 'The same questions come in on your website',
        description:
          'Opening hours, prices, lead times, service area, questions before buying. A chat on your website answers from your pages and your documents, at any hour, and passes the request to your team when a person is needed.',
      },
      {
        title: 'Customer emails pile up',
        description:
          'The assistant reads each email received, finds the answer in your documents and prepares a draft in your mailbox. You read it and you send it. Simple replies with nothing at stake can go out on their own, if you decide so.',
      },
      {
        title: 'Your customers write to you on WhatsApp',
        description:
          'I have been using the WhatsApp Business API in production for several years. The assistant answers on your business number, keeps the history and passes the conversation to a person when needed.',
      },
      {
        title: 'Appointment booking and order tracking',
        description:
          'Connected to your calendar or your software, the assistant suggests time slots, gives the status of an order or a file, and records the request. The confirmed appointment and anything that commits you stay confirmed by your team.',
      },
      {
        title: 'An assistant for your team',
        description:
          'Procedures, product sheets, terms, past quotes. The assistant searches the company’s documents and answers while saying where the information comes from, so that nobody looks for the same thing ten times.',
        link: { label: 'For an internal task prepared by AI', to: '/en/ai-automation-small-business' },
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
        title: 'You do not need me: few requests, or a ready-made chat',
        description:
          'If you get three requests a week, a good contact form is enough. If the chat built into software you already use covers your need, I tell you so in the first opinion, and you have nothing to order from me.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: regulated advice with nobody to approve it',
        description:
          'I do not build an assistant that gives medical or legal advice on its own. In those trades, it can direct people, take a request or answer about practical matters, but a qualified person approves the rest.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: letting the AI commit the business, or emergencies',
        description:
          'I do not build an assistant that grants a refund, sets a price or confirms a commitment on its own. I do not do repairs within the hour and I do not work on site.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it goes',
    title: 'Four steps, from your message to the first customer served',
    intro: 'You can stop after each step. Your customers keep reaching you as before during the whole project.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You describe the questions that keep coming back and your channels. I answer by email: AI assistant, form or ready-made tool, and where to start.',
      },
      {
        label: 'Examples',
        title: 'Your real questions, your real answers',
        description:
          'You send me messages received, the replies you wrote and your documents. Together we set what the assistant knows, what it never says and when it hands over.',
      },
      {
        label: 'Quote',
        title: 'A quote by options',
        description:
          'The channel that takes most of your time, those that can wait, what would be a bonus: each line has its price, and you choose.',
      },
      {
        label: 'Going live',
        title: 'Internal trial, then your customers',
        description:
          'The assistant first answers your team, on your examples. Once its answers are right, it opens to your customers, and you receive a written report.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write',
    questions: [
      {
        question: 'Who can build an AI agent or a chatbot that answers my customers?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, builds custom AI agents and chatbots for small and medium businesses, remotely, anywhere in France. The assistant answers your customers on your website, by email or on WhatsApp, from your documents, and hands over to a person when it does not know. I am trained in artificial intelligence and data at Epitech (MSc Pro, 2022-2025) and I have been building AI chats in production for PrePeers since April 2026. The first opinion is free, within 48 hours, by email, and an assistant costs from €2,500, on a quote by options.',
      },
      {
        question: 'How much does a custom AI chatbot cost for a small business?',
        answer:
          'It depends on what the assistant has to know, on the channels and on the software it looks up, and I only know after seeing your examples. The first opinion is free. To give you an idea, here are the prices shown on this site: from €2,500 for an AI assistant, then €100 to €300 per month for maintenance if you want it. The usage of the AI model and, on WhatsApp, the messages sent by the business are paid on top, directly to the providers. Your price is written in a quote by options, before anything is built.',
      },
      {
        question: 'What is the difference between a chatbot, an AI agent and automating a task?',
        answer:
          'A chatbot answers questions in a conversation. An AI agent goes a little further: it can also look up a calendar or a piece of software to give the status of an order or suggest a time slot. Automating a task happens internally, without a conversation: sorting emails, retyping invoices, preparing quotes. This page is about an assistant that talks; for an internal task, see the page “Automating a repetitive task with AI” on this site.',
      },
      {
        question: 'Can an AI assistant be connected to WhatsApp?',
        answer:
          'Yes, through the official WhatsApp Business API, which I have been using in production for several years. According to the official WhatsApp Business Platform documentation (pricing page, read on 6 December 2026), Meta charges the business for each message it sends that is delivered, according to the type of message and the recipient’s country; messages from your customers are not charged. When a customer writes to you, a 24-hour window opens, during which the assistant can reply freely. Outside that window, the business can only send message templates, and only to people who agreed to receive them.',
      },
      {
        question: 'Do I have to tell my customers they are talking to an AI?',
        answer:
          'Yes. Article 50 of the European AI regulation (regulation (EU) 2024/1689, read on EUR-Lex on 6 December 2026) requires AI systems meant to interact directly with people to be designed so that those people know they are talking to an AI, unless it is obvious from the context, at the latest at the first interaction. According to the European Commission page on this regulation (updated on 27 November 2026), these transparency rules have applied since August 2026. In practice, the assistant I write introduces itself as an AI from its first message. I am not a lawyer: for a specific case, ask a legal adviser.',
      },
      {
        question: 'What does the chatbot do when it does not know the answer?',
        answer:
          'It says so, and it hands over to someone on your team, with the conversation. According to the questions and answers of the CNIL, the French data protection authority, on generative AI (published on 18 July 2024, read on 6 December 2026), these systems can produce inaccurate results that nevertheless look plausible. That is why the assistant only answers from what you gave it, why anything that commits the business is approved by a person, and why the conversations stay readable so that an error can be traced.',
      },
      {
        question: 'What happens to the conversations and to my customers’ data?',
        answer:
          'According to the CNIL’s advice on chatbots (published on 19 February 2021, read on 6 December 2026), a cookie set only when the person opens the chat, and used only for the chat, does not require consent; conversations are kept only as long as their purpose requires; and when people can write freely, they must be warned not to share sensitive data, and what arrives anyway should be purged. The CNIL also states that a conversation with a chatbot cannot on its own lead to an important decision about the person. In its questions and answers on generative AI, it recommends avoiding as far as possible entering personal data. I set up the assistant along those lines, and I can host it on a dedicated server.',
      },
      {
        question: 'Do I need custom work, or is the chat of a software on the market enough?',
        answer:
          'Often the chat built into software you already use is enough, and I tell you so in the first opinion. Custom work makes sense when the assistant has to follow rules of your own, answer on several channels with the same information, look up your business software or keep your data on a server you choose. I then write it in code (Python), so that it lasts and can be changed, by me or by another developer.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, and only remotely. I am in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, then by phone. I do not work on site: for an AI assistant, everything is done with your examples and access created in your name.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before deciding',
    intro:
      'What custom AI can do with your data, off-the-shelf or custom software, the limits of no-code, the funding that really exists: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me which questions your customers ask you',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options, and nothing is built before you agree on a price.',
    button: 'Ask for a first opinion',
  },
  mobileContactBar: {
    text: 'An AI assistant for your customers?',
    buttonLabel: 'Ask for a first opinion',
  },
}
