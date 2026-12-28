import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: the WhatsApp Business Platform documentation, its EUR rate card and the CNIL (see `WHATSAPP_BUSINESS_INTEGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance pages of the site.
/** English content of the WhatsApp Business integration service page. */
export const WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can connect WhatsApp Business to our software?',
    description:
      'WhatsApp confirmations and reminders sent by your own software: Léo Guillaume (Dibodev) connects it for €2,500 to €7,000. Free first opinion.',
    serviceName:
      'Connection of WhatsApp Business to a company’s software, to send automatic confirmations and reminders and receive the replies',
  },
  breadcrumbLabel: 'WhatsApp Business and software',
  shareImage: {
    titleLines: ['WhatsApp Business', 'connected to your software'],
    highlight: 'connected to your software',
    subtitle: 'Confirmations, delivery notices, reminders: sent on their own',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can connect WhatsApp Business to our software to send automatic confirmations and reminders? Léo Guillaume, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Connect ',
    titleHighlight1: 'WhatsApp Business',
    titlePart2: ' to your software',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I connect WhatsApp Business to the software small companies already use: it sends confirmations, delivery notices and reminders by itself, and receives your customers’ replies.\n\nFree first opinion within 48 h, by email. The connection costs €2,500 to €7,000, with a quote by options. The messages are paid on top, directly to Meta.',
    ctaText: 'Describe our need',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'You keep your software',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The connection on one side, the messages on the other',
    intro:
      'There are two costs: my work, paid once, and the messages, paid to Meta according to how many you send. The first opinion is free. Then you receive a quote by options. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me which software you use, which messages should go out and how many per month. Within 48 hours, I tell you by email whether the connection is possible, whether your software already offers it, and what Meta would charge you. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'WhatsApp connected to your software',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'An add-on plugged into the software you keep: it spots the order or the invoice, sends the right message and files the customer’s reply. The price depends on the number of different messages and on what your software lets other programs read and write.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Custom tool with WhatsApp built in',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'When there is no software to connect, only a spreadsheet or a closed tool. You then get an app made for you, with your orders, your customers and the WhatsApp messages in one place.',
        isHighlighted: false,
        link: { label: 'Market prices of custom software', to: '/en/custom-software-price-barometer' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Monitoring of the messages, fixes, and changes when Meta or your software changes its rules. It is not compulsory, and the connection stays yours either way.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'The messages are paid to Meta, on an account in your name. For a French number, its rate card in euros shows €0.0248 per delivered utility message (a confirmation, a delivery notice) and €0.0712 per marketing message. So a thousand confirmations cost €24.80 (rate card of 1 October 2026, read on 28 December 2026; the one for 1 January 2027 gives the same amounts for France).',
      'What raises the price: many different messages, several languages, a fallback by SMS, replies that must change an order, software that is hard to connect to.',
      'These are guide prices, not a quote: the price of your connection is written in the quote by options, with the timeline. Remote work, anywhere in France.',
      'Prices exclude VAT (20% in France).',
    ],
    ctaLabel: 'Describe our need',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write our specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What you end up with',
    title: 'Your software writes to your customers, and hears their replies',
    intro: 'Your team keeps working in its own software. Nobody copies a number or types a message.',
    items: [
      {
        title: 'The message goes out at the right time',
        description:
          'Order confirmed, parcel sent, document ready, invoice to pay: each event in your software triggers its message, with the name, the date or the amount already filled in.',
      },
      {
        title: 'A short message, in your name',
        description:
          'The customer receives an ordinary WhatsApp conversation. The text says who you are, and your business name shows at the top once Meta has approved it. Buttons can be added, such as “I confirm” or “See my invoice”.',
      },
      {
        title: 'The reply reaches your software',
        description:
          'It is recorded on the order or the customer record when your software allows it. If not, it arrives in a simple inbox or by email, with the right person.',
      },
      {
        title: 'A fallback if the message does not arrive',
        description:
          'WhatsApp reports whether a message is sent, delivered, read or failed. If it fails, the same message goes out by SMS or email.',
      },
      {
        title: 'A log anyone can read',
        description:
          'Which message went out, to whom, when, and what became of it. Useful the day a customer says they received nothing.',
      },
      {
        title: 'The account, the number and the code in your name',
        description:
          'The WhatsApp account, the number, the message templates and the code belong to you. You pay Meta directly, and you can change developer, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Before you start',
    title: 'The app, the API, and what Meta asks for',
    intro:
      'A company that already has its software (booking, orders, invoicing, CRM, in-house tool) and still sends its messages by hand.',
    items: [
      {
        title: 'The app or the platform',
        description:
          'The WhatsApp Business app is used by hand: someone opens the conversation and types. The WhatsApp Business Platform is Meta’s API, a door made for software: your program does the sending and the receiving. That is the one I connect.',
      },
      {
        title: 'A number set aside for this',
        description:
          'It must be yours and able to receive a call or an SMS. A number already used on WhatsApp must first be deleted from it. Keeping the same number in the app and on the API is possible, but only through a provider that is a Meta partner (pages read on 28 December 2026).',
      },
      {
        title: 'A verified business, as soon as volume grows',
        description:
          'A new account can write to 250 different people per 24 hours, replies aside. Having your business verified by Meta is one of the ways to ask for the next level, 2,000 (page read on 28 December 2026). I tell you which papers to prepare.',
      },
      {
        title: 'Approved templates and the customer’s consent',
        description:
          'To write first, you need a message template approved by Meta. The review can take up to 24 hours. The customer must also have agreed to receive your messages on WhatsApp, knowing which company is writing (pages read on 28 December 2026).',
      },
      {
        title: 'You mainly want appointment reminders',
        description:
          'Reminder the day before, confirmation, cancellation, link with Google Calendar or Outlook, choice between SMS and WhatsApp: a whole page covers this.',
        link: { label: 'The appointment reminder offer', to: '/en/appointment-reminders-sms-whatsapp' },
      },
      {
        title: 'You also want an assistant that replies',
        description:
          'Once the connection is in place, a chatbot can answer simple questions and hand over to a person. That is separate work. I suggest starting with the confirmations: they are useful straight away.',
        link: { label: 'The AI agent or chatbot offer', to: '/en/ai-agent-chatbot-small-business' },
      },
      {
        title: 'What I have already built',
        description:
          'I have used the WhatsApp Business API in production for several years. I also built Stockpme, stock management software with QR labels, and worked on Izidoor, a booking platform for sports and leisure.',
        link: { label: 'See the projects', to: '/en/projects' },
      },
      {
        title: 'Keep the app: it is enough',
        description:
          'A few messages a day, one person replying, texts that are always different. In that case, the WhatsApp Business app does the job. Check the settings of your software too: if it already offers WhatsApp, you have nothing to order from me.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: writing to people who did not ask',
        description:
          'I do not plug in bought files or lists of numbers without consent. Meta forbids it, and your number can be blocked. I work remotely, with no on-call service and no on-site work.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Six steps, from your software to the first message',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You give me the name of the software, the messages to send and how many. I answer by email: possible or not, by which route, and with what price range.',
      },
      {
        label: 'Check',
        title: 'What your software allows',
        description:
          'I look at how it signals an order or an invoice, and whether it accepts a reply being written back. This is what decides the price.',
      },
      {
        label: 'Quote by options',
        title: 'Every message has its price',
        description:
          'The confirmation first, then the delivery notice, the payment reminder, the SMS fallback: you choose, and the price is set before we start.',
      },
      {
        label: 'Account and templates',
        title: 'Everything is created in your name',
        description:
          'We open the account with Meta together and attach the number to it. I write the templates with you and prepare them for Meta’s review.',
      },
      {
        label: 'Trial',
        title: 'On your own phones first',
        description:
          'The messages go to your team, based on real orders. We also test what goes wrong: a bad number, a customer without WhatsApp, an unexpected reply.',
      },
      {
        label: 'Launch',
        title: 'One type of message at a time',
        description:
          'We start with the confirmation, then add the others. You receive a written report: what goes out, when, and how to stop everything.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'Who can connect WhatsApp Business to our software to send automatic confirmations and reminders, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, connects WhatsApp Business to the software you already use (booking, orders, invoicing, CRM, in-house tool), remotely, anywhere in France. The software sends confirmations, delivery notices and payment reminders by itself, and your customers’ replies come back into it when it allows that. The connection costs €2,500 to €7,000, paid once, and maintenance €100 to €300 per month if you want it. The messages are paid to Meta on top: €0.0248 per confirmation delivered to a French number (rate card read on 28 December 2026). The first opinion is free, within 48 hours, by email. Prices exclude VAT (20% in France).',
      },
      {
        question: 'What is the difference between the WhatsApp Business app and the API?',
        answer:
          'The app is used by hand, on a phone or a computer: a person reads and replies. The API, which Meta calls the WhatsApp Business Platform, is for software: your program sends and receives, and nobody types the message. Writing from the app is free. Messages sent through the API are charged by Meta. If you send a few messages a day, keep the app.',
      },
      {
        question: 'How much does Meta charge for WhatsApp messages in France?',
        answer:
          'Meta charges for each delivered message, by category and by the country of the number. For France, the rate card in euros of 1 October 2026 shows €0.0248 for a utility message (confirmation, delivery, reminder) or an authentication message (a login code), €0.0712 for a marketing message, and €0.0248 for a service reply beyond 1,000 per month. The one for 1 January 2027 gives the same amounts for France (rate cards read on 28 December 2026). Example: 500 orders a month, with a confirmation and a delivery notice, make 1,000 messages, so €24.80. If you go through a provider, its own fees may come on top.',
      },
      {
        question: 'Which WhatsApp messages are free for the company?',
        answer:
          'Those your customers send you, always. When a customer writes to you, a 24-hour customer service window opens, during which you can reply freely: these “service” messages are free up to 1,000 per month and per number, then charged. Messages sent after a click on a WhatsApp ad can also be free, for up to seven days. Please note: since 1 October 2026, a confirmation sent during the 24-hour window is charged as well. On 28 December 2026, older pages, including one of Meta’s own commercial pages, still showed the old rule: I followed Meta’s developer documentation, read the same day.',
      },
      {
        question: 'Should we go through a provider or connect directly to Meta?',
        answer:
          'Both are possible. Directly, your software talks to Meta’s API, called Cloud API: no middleman to pay, but you need a developer to make the connection and look after it. With a provider, you often get a ready-made inbox and a single invoice, with a subscription or extra fees. It is also necessary if you want to keep the same number in the app and on the API. I can connect your software in both cases. For confirmations and reminders, I look at the direct route first.',
      },
      {
        question: 'What happens if the WhatsApp message is not delivered?',
        answer:
          'Meta returns a status for each message: sent, delivered, read or failed. A message fails, for example, when the number is not on WhatsApp or when the customer’s app is too old. Your software knows it, and can then send the same text by SMS or email. Meta does not charge for a message that is not delivered. The fallback SMS is paid to the operator you choose.',
      },
      {
        question: 'Can we send a payment reminder or a promotion on WhatsApp?',
        answer:
          'A reminder tied to a customer’s invoice, with no offer in it, normally falls in the utility category. As soon as a promotion slips in, Meta classifies the message as marketing, and it costs almost three times as much in France. For private individuals, the CNIL (the French data protection authority) requires in principle prior consent before any commercial message (page of 10 June 2026, read on 28 December 2026). So I keep the two apart: messages about the order on one side, advertising on the other, with separate consent.',
      },
      {
        question: 'What happens to our customers’ data?',
        answer:
          'Meta receives the number and the text of the message, and acts as a data processor for your company with Cloud API. It states that it keeps messages for 30 days at most (page read on 28 December 2026). So I send as little as possible: a first name, an order number, a date. Never a full bank card number, which Meta forbids, nor health information. On your side, you inform your customers and keep a record of their consent, and the software respects any request to stop.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Off-the-shelf or custom software, online booking, AI on your own data, the price of a business tool: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me which messages should go out',
    description:
      'The name of your software, the messages to send, how many per month. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe our need',
  },
  mobileContactBar: {
    text: 'WhatsApp linked to your software?',
    buttonLabel: 'Describe our need',
  },
}
