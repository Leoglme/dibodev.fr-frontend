import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 20 December 2026: WhatsApp Business Platform documentation (pricing, templates, opt-in), CNIL page on electronic communications, OVHcloud SMS prices, Twilio alphanumeric senders and the Google Calendar and Microsoft Graph calendar APIs (see `AUTOMATIC_REMINDERS_SERVICE_OFFICIAL_SOURCES`); the prices come from the automation, AI agent and maintenance offers of the site.
export const AUTOMATIC_REMINDERS_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can send appointment reminders by SMS or WhatsApp?',
    description:
      'Appointment reminders by SMS or WhatsApp, connected to your calendar: Léo Guillaume (Dibodev) sets them up from €2,500. Free first opinion within 48 h.',
    serviceName:
      'Automatic reminders of appointments, due dates and invoices by SMS or WhatsApp, connected to the calendar or software of the business',
  },
  breadcrumbLabel: 'Reminders by SMS or WhatsApp',
  shareImage: {
    titleLines: ['Customers forget their appointments?', 'A reminder by SMS or WhatsApp'],
    highlight: 'A reminder by SMS or WhatsApp',
    subtitle: 'Connected to your calendar: the customer confirms, cancels or reschedules',
    badge: 'Free first opinion within 48 h',
    alt: 'Appointment reminders by SMS or WhatsApp connected to your calendar, set up by Léo Guillaume, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can automatically send ',
    titleHighlight1: 'appointment reminders',
    titlePart2: ' to your customers by SMS or WhatsApp?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I work remotely, anywhere in France. I set up automatic appointment reminders by SMS or WhatsApp, connected to the calendar or software you already use (Google Calendar, Outlook, business software, spreadsheet): the reminder goes out the day before or two hours before, your customer replies to confirm, cancel or reschedule, and the answer is written into your calendar when your software allows it. The same tool can also send a reminder for a due date or an invoice. It starts with a free first opinion within 48 hours, by email; an automation costs from €2,500, on a quote by options, and the SMS or WhatsApp messages are paid separately, directly to the operator or to Meta.',
    ctaText: 'Ask for a first opinion',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Connected to your current calendar',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on your calendar and the replies to handle',
    intro:
      'I cannot price reminders without knowing where your appointments are, what your software lets another program read and write, and what your customers should be able to reply. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me where your appointments are, how many you have per week and how your customers write to you. Within 48 hours, I tell you by email whether your software can already send reminders, whether SMS or WhatsApp suits you better, and where to start. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom automatic reminders',
        price: 'From €2,500',
        description:
          'A tool that reads your appointments, sends the reminder by SMS or WhatsApp at the chosen time and writes the customer’s answer into your calendar. That is the starting price of an automation on this site, for a well-defined need.',
        isHighlighted: false,
      },
      {
        title: 'Written replies understood by AI',
        price: 'From €2,500',
        description:
          'When your customers answer with a sentence (“can I come on Thursday instead?”) rather than a button: an AI agent understands the request, suggests another slot and prepares the change, which your team confirms. That is the starting price shown for an AI agent.',
        isHighlighted: false,
        link: { label: 'The AI agent or chatbot offer', to: '/en/ai-agent-chatbot-small-business' },
      },
      {
        title: 'Maintenance',
        price: '€100 to €300 per month',
        description:
          'If you want it: I monitor the sending, fix what breaks and adapt the tool when Meta, the SMS operator or your software changes its rules. Otherwise, the code and the access are yours.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'Sending is not included in these prices: SMS are paid to the sending operator, WhatsApp messages to Meta, directly by you, on accounts in your name, according to the number of messages. I do not re-invoice them.',
      'To give you an idea: at OVHcloud, an SMS of up to 160 characters to a mobile in mainland France costs €0.06 excl. VAT in a pack of 100, less for large volumes (prices read on 20 December 2026). On WhatsApp, Meta charges delivered messages one by one, according to their type and the recipient’s country.',
      'If your booking software already sends reminders, I tell you in the first opinion: you do not need any development.',
      'These are guide prices, not a quote: the price of your reminders is written in the quote by options, before any development.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Ask for a first opinion',
    highlightLabel: 'Always the first step',
    toolLinkText: 'See the offer to automate another task',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every project',
    title: 'What does not change, whatever your calendar',
    intro:
      'A reminder reaches your customers, in your name, on their phone. A wrong reminder, or one sent twice, shows straight away. Hence these precautions.',
    items: [
      {
        title: 'Nothing is built before your agreement',
        description:
          'The first opinion and the reading of your calendar cost nothing and change nothing on your side. The work starts when you have said yes to a price.',
      },
      {
        title: 'Tested on your own numbers first',
        description:
          'The reminders first go to your phone and your team’s, from real appointments. Your customers receive nothing until everything is right.',
      },
      {
        title: 'A reminder, not an advert',
        description:
          'The message says who you are, the day, the time, the place and how to reply. No offer slipped in: a reminder that promotes something falls under other rules, for the CNIL (the French data protection authority) as well as for Meta.',
      },
      {
        title: 'As little data as possible',
        description:
          'The tool only reads what the reminder needs: the first name, the number, the day and the time. The reason for the appointment does not appear in the message.',
      },
      {
        title: 'The accounts and the code stay yours',
        description:
          'The account with the sending operator, the WhatsApp Business account and the code are in your name. You pay for the sending directly, and you can change developer whenever you want, me included.',
      },
      {
        title: 'Sending log and written report',
        description:
          'Each reminder, each reply and each failure is recorded, and a failed sending is reported to you by email. The report says what goes out, when, and what to do if a message does not get through.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business that works by appointment (salon, practice, garage, driving school, tradesperson, coach, training centre), and that loses time calling the day before, or money with forgotten appointments.',
    items: [
      {
        title: 'Your appointments are in Google Calendar or Outlook',
        description:
          'With your authorisation, the tool reads the calendar, spots the appointments that have a phone number and sends the reminder the day before, two hours before, or both. The customer’s answer is written into the event: confirmed, cancelled or to be rescheduled.',
      },
      {
        title: 'Your appointments are in business software',
        description:
          'Scheduling, practice or management software: when it lets another program read its appointments, through an API or an export, the reminders connect to it. When it does not, I tell you in the first opinion.',
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Your appointments are in a spreadsheet',
        description:
          'An online Excel file or Google Sheets can be the source, as long as its columns stay the same, and the customer’s answer is written on the appointment’s row. It is often also the moment to move to a real online calendar.',
      },
      {
        title: 'Reminders for due dates and invoices',
        description:
          'The same tool sends a reminder for a due date, a deposit to pay or an invoice to settle, from your invoicing software. The message stays a reminder: the amount, the date, how to pay, nothing else.',
      },
      {
        title: 'What I have already built',
        description:
          'I have been using the WhatsApp Business API in production for several years. At Izidoor, I built the booking platform adopted by around thirty sports and leisure organisations, with several thousand bookings every season and its integrations with Mailjet and Twilio, email and SMS sending services.',
        link: { label: 'The Izidoor project page', to: '/en/project/izidoor' },
      },
      {
        title: 'No need for me: your booking software already does it',
        description:
          'Many online booking tools already send reminders by email or SMS, sometimes with an extra charge for SMS. If that is your case, I tell you from the first opinion, and you have nothing to order from me.',
        link: { label: 'The free tests by trade', to: '/en/tools' },
        isOutOfScope: true,
      },
      {
        title: 'Not made for: promotions in the reminders',
        description:
          'A reminder that promotes an offer can be requalified as commercial prospecting, which, towards individuals, in principle requires their prior consent. The reminders I write only talk about the appointment, the due date or the invoice.',
        isOutOfScope: true,
      },
      {
        title: 'Not made for: emergencies and on-site visits',
        description:
          'I do not do same-hour emergency fixes and I do not work on site. Everything is done remotely, by email first, by phone next, with access created in your name.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, from your calendar to the first reminder sent',
    intro: 'You can stop after each step. Your appointments carry on as before throughout the project.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You tell me where your appointments are, how many you have and how your customers write to you. I reply by email: the setting of your software if it is enough, SMS or WhatsApp, and where to start.',
      },
      {
        label: 'Scoping',
        title: 'The message, the timing, the replies',
        description:
          'We write together the text of the reminder, the sending time and what happens when the customer confirms, cancels or asks for another slot. For WhatsApp, the message template is submitted to Meta, which must approve it before the first sending.',
      },
      {
        label: 'Quote',
        title: 'A quote by options',
        description:
          'SMS, WhatsApp or both, due date reminders on top, written replies understood by AI: each line has its price, and you choose.',
      },
      {
        label: 'Going live',
        title: 'Tested on your numbers, then your customers',
        description:
          'The reminders first go to your own numbers, on real appointments. When everything is right, they go to your customers, and you receive a written report.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Who can automatically send appointment reminders to my customers by SMS or WhatsApp?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, sets up automatic appointment reminders by SMS or WhatsApp, remotely, anywhere in France. The tool reads your appointments in the calendar or software you already use (Google Calendar, Outlook, business software, spreadsheet), sends the reminder the day before or a few hours before, and writes the customer’s answer (confirmed, cancelled, to be rescheduled) into your calendar when your software allows it. I have been using the WhatsApp Business API in production for several years. The first opinion is free, within 48 hours, by email; an automation costs from €2,500, on a quote by options, and the sending is paid separately, directly to the SMS operator or to Meta. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'How much do automatic appointment reminders cost, sending included?',
        answer:
          'There are two parts. The tool first: from €2,500, paid once, on a quote by options, then €100 to €300 per month of maintenance if you want it. The sending next, paid directly by you on accounts in your name. At OVHcloud, for example, an SMS to a mobile in mainland France costs €0.06 excl. VAT in a pack of 100 (price read on 20 December 2026), that is €18 excl. VAT for 300 SMS. On WhatsApp, according to the WhatsApp Business Platform documentation (read on 20 December 2026), Meta has charged the messages of the business one by one since 1 July 2025, only when they are delivered, at a rate that depends on the type of message and the recipient’s country; your customers’ messages are not charged.',
      },
      {
        question: 'SMS or WhatsApp: which one for reminders?',
        answer:
          'SMS reaches every phone, with no app to install. WhatsApp allows “I confirm” or “I cancel” buttons in the message, but its rules are stricter. According to the WhatsApp Business Platform documentation (read on 20 December 2026), the business must have the person’s agreement before writing to them on WhatsApp; outside the 24 hours that follow a message or a call from the customer, it can only send message templates approved in advance by Meta; and a message related to a service, an order or the customer’s account remains a “utility” message as long as it contains no promotion, otherwise Meta classifies it as marketing. Often, the simplest is WhatsApp for the customers who have agreed to it, and SMS for the others.',
      },
      {
        question: 'Do I need my customers’ consent to send them a reminder by SMS?',
        answer:
          'For a simple reminder, in principle no. According to the CNIL, the French data protection authority (page on electronic communications to prospects and customers, published on 10 June 2026, read on 20 December 2026), “transactional” communications, necessary to manage or perform a contract or a service requested by the person, generally do not rely on prior consent, unlike commercial prospecting. An appointment reminder serves to perform the service your customer requested. On the other hand, a message that promotes an offer can be requalified as commercial prospecting, which, towards individuals, in principle requires their prior consent. Still tell your customers, when they give their number, that it will be used for reminders. On WhatsApp, Meta also requires their agreement before any message. I am not a lawyer: for a specific case, ask the CNIL or a legal adviser.',
      },
      {
        question: 'Can the customer confirm, cancel or reschedule by replying?',
        answer:
          'Yes, and that is often what saves the most time. On WhatsApp, the message can carry quick-reply buttons. By SMS, the customer replies “YES” or “NO” when the message comes from a number that receives replies; when it shows your business name instead, the customer cannot reply, and the SMS then contains a link to a small page to confirm, cancel or choose another slot. The answer is written into your calendar when your software allows it: Google Calendar and Outlook do, through their API. A written reply outside these cases is passed on to you, or understood by an AI agent if you have chosen one.',
      },
      {
        question: 'My booking software already sends reminders: do I need you?',
        answer:
          'Often, no. Many online booking tools already send reminders by email or SMS, sometimes with an extra charge for SMS: check their settings first, or ask me in the first opinion. The free tests by trade on this site also say what each software includes. A custom build makes sense when your software sends nothing, when you want WhatsApp and it does not offer it, when the customer’s answer must update your calendar, when your appointments come from several places, or to send reminders for due dates and invoices.',
      },
      {
        question: 'What happens to my customers’ numbers, and what belongs to me?',
        answer:
          'The numbers stay in your calendar or your software. The tool only reads what the reminder needs (the first name, the number, the day and the time) and keeps a log of the sending, to find a message that did not go out. To deliver the message, the SMS operator or Meta receives the number and the text. The operator account, the WhatsApp Business account, the message templates and the code are in your name: you can change developer whenever you want, me included. If Meta, the operator or your software changes its rules, the tool must be adapted: a failed sending is reported to you by email, and maintenance, if you want it, costs €100 to €300 per month.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Limiting cancellations, bringing customers back for servicing visits, online booking, off-the-shelf or custom software, AI on your data: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me where your appointments are',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options, and nothing is built before you agree on a price.',
    button: 'Ask for a first opinion',
  },
  mobileContactBar: {
    text: 'Automatic appointment reminders?',
    buttonLabel: 'Ask for a first opinion',
  },
}
