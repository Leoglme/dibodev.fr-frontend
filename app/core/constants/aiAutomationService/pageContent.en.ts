import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Legal facts read on 29 November 2026 on cnil.fr: "Les questions-réponses de la CNIL sur l'utilisation d'un système d'IA générative" (18 July 2024) and "Profilage et décision entièrement automatisée" (29 May 2018).
export const AI_AUTOMATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can automate a repetitive task with AI in my business?',
    description:
      'Who can automate a repetitive task with AI in your business? Léo Guillaume, freelance developer: emails, invoices, quotes. Free opinion in 48 h, from €2,500.',
    serviceName: 'Automation of a repetitive task with AI for small and medium businesses',
  },
  breadcrumbLabel: 'Automation with AI',
  shareImage: {
    titleLines: ['A task that always comes back?', 'AI prepares it, you approve'],
    highlight: 'AI prepares it, you approve',
    subtitle: 'Emails, documents, invoices, quotes, reminders: custom-built for small businesses',
    badge: 'Free first opinion within 48 h',
    alt: 'Automating a repetitive task with AI in a small business: AI prepares, you approve, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Automating a repetitive task ',
    titleHighlight1: 'with AI',
    titlePart2: ' in a small business',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I work remotely anywhere in France. I automate with AI the tasks that always come back in a small business (answering the same requests, sorting emails and documents, retyping delivery notes or invoices, preparing quotes, chasing customers, writing meeting notes): the tool reads and suggests, and a person approves anything that commits the business. It starts with a free first opinion within 48 hours, by email; an automation with AI costs from €2,500, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Ask for a first opinion',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'A person approves what commits you',
      'Nothing built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on the task and on what the tool has to read',
    intro:
      'I cannot price an automation before seeing the task: what comes in, in what form, and what has to be done with it. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You describe the task that keeps coming back and the software you use. Within 48 hours, I tell you by email whether AI is the right answer, whether simple rules are enough, or whether a ready-made tool already does the job. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Automation with AI',
        price: 'From €2,500',
        description:
          'A tool that reads your emails, your documents or your messages and prepares the work: a reply, a filing, an entry, a quote, a reminder. You read it over and you approve. This is the starting price, for one clearly defined task.',
        isHighlighted: false,
      },
      {
        title: 'Custom business tool',
        price: '€5,000 to €15,000',
        description:
          'When the automation needs its own tool around it: screens for the team, a history, access rights, a link with your software. This is the price of most tools for small and medium businesses.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Maintenance',
        price: '€100 to €300 per month',
        description:
          'If you wish: I watch the tool, fix what breaks and adapt it when an AI model or one of your software tools changes. Otherwise, the code and the access are yours, and you carry on without me.',
        isHighlighted: false,
      },
    ],
    notes: [
      'The usage fees of the AI model are not included in these prices: they are paid directly to the model provider, on an account in your name, according to the volume processed.',
      'If a ready-made tool is enough, I tell you so in the first opinion: you do not need any development.',
      'Shop or craft business in Ille-et-Vilaine: the free simulator on this site tells you whether your project can be supported by the Pass Commerce et Artisanat. The answer depends on your local authority, and the application is filed before any quote is signed.',
      'These are guide prices, not a quote: the price of your automation is written in the quote by options, before anything is built.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Ask for a first opinion',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Check whether my project can be supported',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every project',
    title: 'What stays the same, whatever the task',
    intro:
      'An AI reads fast, but it can get things wrong, and it sometimes reads data about your customers. Hence these precautions.',
    items: [
      {
        title: 'Nothing is built before you agree',
        description:
          'The first opinion and the reading of your examples cost nothing and change nothing on your side. The work starts once you have said yes to a price.',
      },
      {
        title: 'A person approves what commits the business',
        description:
          'The tool prepares, someone on your team reads and sends. A quote, a reply to a complaint, an invoice reminder do not leave without a click from you. The AI makes no decision about a customer on its own.',
      },
      {
        title: 'First we look at which data goes through the AI',
        description:
          'Before starting, I look with you at what the tool is going to read. I choose the AI model according to the need: several providers are possible, including models hosted in Europe. The tool runs on a server in France or in Europe when your data calls for it.',
      },
      {
        title: 'Code, so that the tool lasts',
        description:
          'I write the tool in code (Python, TypeScript) rather than assembling no-code tools. It stays readable and can be changed, by me or by another developer, the day your way of working changes.',
      },
      {
        title: 'The access and the code stay yours',
        description:
          'The account with the AI model provider is created in your name, and the code is stored in a repository in your name. You can change developer whenever you want, me included.',
      },
      {
        title: 'Written report',
        description:
          'What the tool reads, what it suggests, what it never does on its own, where to read its log and what to do when it gets something wrong, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business of 2 to 50 people, where someone spends hours on a task that always comes back the same way.',
    items: [
      {
        title: 'The same requests come in every day',
        description:
          'Opening hours, lead times, order tracking, documents to provide. An AI assistant (a custom chatbot) answers from your documents on your website, or prepares the reply in your mailbox so that you only have to read it over.',
      },
      {
        title: 'Emails and documents to sort and file',
        description:
          'Quote requests, complaints, job applications, attachments. The tool reads each message, files it in the right place, pulls out the useful information and flags what is urgent.',
      },
      {
        title: 'Delivery notes and invoices to retype',
        description:
          'A purchase order, a delivery note or a supplier invoice arrives as a PDF or a photo. The tool reads the document, fills in the fields, and you check before it writes them into your software.',
      },
      {
        title: 'Quotes, reminders and meeting notes to write',
        description:
          'From your notes, your rates and your past documents, the tool prepares a draft quote, reminder or report, in your tone. You correct it, then you send it.',
      },
      {
        title: 'What I have already built',
        description:
          'In my current contract for PrePeers, a career guidance startup, I build AI chats that run in production and are connected to the CRM: one for students, one on the websites of partner schools. DevLeadHunter, my own software, generates demo websites and sends email campaigns automatically. GoupixDex recognises cards from a photo and prepares the listings.',
      },
      {
        title: 'Training, press and listing',
        description:
          'I took the MSc Pro in artificial intelligence and data at Epitech (2022-2025). Bretagne Économique, the magazine of the Brittany chambers of commerce, published a profile on 5 November 2026 that covers the custom artificial intelligence I design for businesses. Dibodev is listed as an Activateur France Num, the French government directory for the digital transition of small businesses.',
      },
      {
        title: 'You do not need me: a ready-made tool is enough',
        description:
          'Sometimes the feature you need already exists in your mailbox or in your software, or a tool on the market does the job with a few settings. When that is your case, I tell you so in the first opinion, and you have nothing to order from me.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: letting the AI decide alone, or emergencies',
        description:
          'I do not build a tool that turns down a customer, sets a price or settles a dispute without a person having read it. I do not do repairs within the hour and I do not work on site.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it goes',
    title: 'Four steps, from your message to going live',
    intro: 'You can stop after each step. Your team keeps working as before during the whole project.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You describe the task and your software. I answer by email: AI, simple rules or a ready-made tool, and where to start.',
      },
      {
        label: 'Examples',
        title: 'Seeing the task on real cases',
        description:
          'You send me a few real examples: emails received, documents, the replies you wrote. We look together at which data goes through the AI and at what a person must always approve.',
      },
      {
        label: 'Quote',
        title: 'A quote by options',
        description:
          'The task that weighs on you most, those that can wait, what would be a bonus: each line has its price, and you choose.',
      },
      {
        label: 'Going live',
        title: 'Trial, adjustments, report',
        description:
          'The tool first runs on your examples, then alongside your usual way of working. Once its suggestions are right, your team starts using it, and you receive a written report.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write',
    questions: [
      {
        question: 'Who can automate a repetitive task in my small business with AI?',
        answer:
          'A developer who looks at the task, chooses the right AI model and writes the tool that prepares it for you. I am Léo Guillaume, a freelance developer near Rennes, trained in artificial intelligence and data at Epitech (MSc Pro, 2022-2025), and I do it remotely, anywhere in France, for small and medium businesses of 2 to 50 people. The first opinion is free, within 48 hours, by email. An automation with AI costs from €2,500, on a quote by options.',
      },
      {
        question: 'How much does an automation with AI cost for a small business?',
        answer:
          'It depends on the task, and I only know after seeing it. The first opinion is free. To give you an idea, here are the prices shown on this site: from €2,500 for an automation with AI, €5,000 to €15,000 for most custom business tools, then €100 to €300 per month for maintenance if you want it. The usage fees of the AI model come on top, paid to the provider, according to the volume. Your price is written in a quote by options, before anything is built.',
      },
      {
        question: 'What is the difference between a classic automation and an automation with AI?',
        answer:
          'A classic automation follows fixed rules: “if an invoice is paid, send the receipt”. It always does the same thing, and it can only handle data that already sits in neat fields. An automation with AI reads free text, a document or a message, understands what it is about and suggests what comes next: a reply, a filing, an entry. So it is useful where fixed rules stop, but it can get things wrong, which a fixed rule does not. When rules are enough, I do not add AI.',
      },
      {
        question: 'Which tasks can be handed to an AI assistant in a small business?',
        answer:
          'Those that always come back and that start with reading something. Answering the same requests, sorting and filing emails or documents, retyping delivery notes or invoices, preparing quotes, chasing customers, writing meeting notes. It can take the form of a custom chatbot on your website, an assistant in your mailbox or an AI agent plugged into your software. In every case, the tool prepares and a person approves anything that commits the business.',
      },
      {
        question: 'Can AI get things wrong?',
        answer:
          'Yes. According to the questions and answers of the CNIL, the French data protection authority, on using a generative AI system (published on 18 July 2024, read on 29 November 2026), these systems can produce inaccurate results that nevertheless look plausible, and a good practice is never to reuse their output as it is. That is why the tool I write suggests and does not decide: a person reads before anything is sent to a customer. The tool also keeps a log of what it read and suggested, so that an error can be traced.',
      },
      {
        question: 'Can an AI be left to decide alone about a customer?',
        answer:
          'I do not do that. According to the CNIL page “Profilage et décision entièrement automatisée” (published on 29 May 2018, read on 29 November 2026), a person has in principle the right not to be subject to a decision taken with no human involvement when it produces legal effects or significantly affects them, apart from the exceptions provided for by the texts, and they can ask for a human to step in. Turning down a customer, setting a price or settling a complaint therefore stays a decision of your team. I am not a lawyer: for a specific case, ask the CNIL or a legal adviser.',
      },
      {
        question: 'What happens to my customers’ data when it goes through an AI?',
        answer:
          'It is the first thing I look at with you, before starting. In its questions and answers of 18 July 2024 (read on 29 November 2026), the CNIL recommends starting from concrete needs, avoiding as far as possible entering personal data into a generative AI system, and informing people when they are interacting with an AI system. In practice, the tool only reads what it needs, your chatbot says that it is an AI, and I choose the model and the hosting according to your data: models hosted in Europe exist, and the tool can run on a server in France or in Europe.',
      },
      {
        question: 'Do I need custom work, or is a ready-made tool enough?',
        answer:
          'Often a ready-made tool is enough, and I tell you so in the first opinion. The feature sometimes already exists in your mailbox or your software, and tools on the market such as Zapier, Make or n8n connect two services with a few settings. Custom work makes sense when the task follows rules of your own, when it touches data you do not want to hand to just any service, or when the tool has to fit into your business software. I then write the tool in code (Python, TypeScript), so that it lasts and can be changed.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, and only remotely. I am in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, then by phone. I do not work on site: for an automation, everything is done with your examples and access created in your name.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before deciding',
    intro:
      'Off-the-shelf or custom software, the funding that really exists, an app built with AI, a website quoted by ChatGPT: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Describe the task that always comes back',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options, and nothing is built before you agree on a price.',
    button: 'Ask for a first opinion',
  },
  mobileContactBar: {
    text: 'A repetitive task to automate?',
    buttonLabel: 'Ask for a first opinion',
  },
}
