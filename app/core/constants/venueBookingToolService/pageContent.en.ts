import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: pricing pages of SuperSaaS, Lab Event, Perfect Venue and Stripe France, and the home page of Booking Shake (see `VENUE_BOOKING_TOOL_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const VENUE_BOOKING_TOOL_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build a booking tool for the private hire of our rooms?',
    description:
      'Requests, calendar, quotes and deposits for your rooms: Léo Guillaume (Dibodev) builds the tool, €5,000 to €15,000. Free first opinion within 48 h.',
    serviceName:
      'Development of a custom booking tool for the private hire of rooms and spaces, with a calendar, quotes and online deposits',
  },
  breadcrumbLabel: 'Private hire booking tool',
  shareImage: {
    titleLines: ['Your rooms for private hire', 'in a single calendar'],
    highlight: 'in a single calendar',
    subtitle: 'Online requests, quotes with options, deposits and the team schedule',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can build a booking tool for the private hire of our rooms and spaces? Léo Guillaume builds it, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can build a booking tool ',
    titleHighlight1: 'for the private hire of our rooms',
    titlePart2: '?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I build the tool that follows your private hires, from the request to the deposit: online form, calendar per space, quotes with options, online payment and the team’s schedule. I work remotely, anywhere in France.\n\nFree first opinion within 48 h, by email. A custom tool costs €5,000 to €15,000, with a quote by options.',
    ctaText: 'Describe my rooms',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Your private hire rules, written down with you',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on how you hire out your rooms',
    intro:
      'I cannot price your tool without knowing how you work: everything depends on the number of spaces, the options in the quote, the deposit and the software to connect. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You describe your spaces and send me two or three recent quotes, without the customer names if you prefer. Within 48 hours, I tell you by email whether off-the-shelf software is enough, what would need building if not, and a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom booking tool',
        price: '€5,000 to €15,000',
        description:
          'From the online request to the team schedule, with the calendar, the quote and the deposit in between. That is the price of most business tools, more for a complete platform. It is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Add-on connected to your software',
        price: '€2,500 to €7,000',
        description:
          'Your current software already does most of the job and one piece is missing: the request form, the quote with options or the deposit. A small custom tool fills the gap and connects to it, when it allows it. Paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. You change a price or an option without me; larger changes are priced separately. The tool stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'If you hire out a single room, in simple time slots, off-the-shelf software is probably enough: I will tell you in the first opinion, and you will not need a custom build.',
      'These are guide prices, not a quote: the price of your tool is written in the quote by options, after our first exchange.',
      'The fees of the payment provider are not included: you pay them, on an account in your name. For example, Stripe France shows 1.5% + €0.25 per payment for a standard card from the European Economic Area (page read on 28 December 2026).',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my rooms',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write my specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What the tool does',
    title: 'From the first request to the night of the event',
    intro: 'One record per event, instead of an email, a diary entry, a Word file and a bank transfer to track down.',
    items: [
      {
        title: 'Requests arrive complete',
        description:
          'A form on your website asks for the date, the number of guests, the space and the options. A request taken by phone goes in at the same place, in a few fields.',
      },
      {
        title: 'A calendar for each space',
        description:
          'Which room is free, on hold or confirmed, evening by evening. Two confirmed events cannot take the same space at the same time, and if two rooms open into one large one, the tool takes that into account.',
      },
      {
        title: 'The quote prepared with its options',
        description:
          'Room hire, duration, catering, drinks, equipment, cleaning: the quote is calculated with your prices and comes out in your format. You read it before it goes out, and the customer accepts it online.',
      },
      {
        title: 'The deposit paid online',
        description:
          'The customer receives a link and pays on the page of the payment provider. The money goes to your account, and the date turns to "confirmed" once the payment is received. You set the amount and the terms.',
      },
      {
        title: 'Follow-ups you no longer think about',
        description:
          'A quote with no answer, an unpaid deposit, a guest count to confirm: the tool emails the reminder at the time you chose, and stops as soon as the customer has replied.',
      },
      {
        title: 'The team schedule, and the code yours',
        description:
          'Kitchen, bar and floor staff see the event of the day: times, number of guests, options, room layout. The code sits in a repository in your name, and you can change developer whenever you like, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A venue that hires out several spaces, with quotes that carry options, and still runs it all by email, by phone and in a diary.',
    items: [
      {
        title: 'A brasserie, a restaurant or a bar',
        description:
          'The mezzanine, the terrace or the whole place can be booked privately while normal service goes on. The tool handles groups and events; your booking software keeps the tables.',
        link: { label: 'The free restaurant software test', to: '/en/tools/restaurant-software' },
      },
      {
        title: 'A hotel, an estate or a reception venue',
        description:
          'Several rooms, grounds, sometimes bedrooms, and events that run over two days. Each space has its own hours, capacity and seasonal prices.',
      },
      {
        title: 'A community space or a coworking space',
        description:
          'Meeting rooms by the hour and a large room in the evening. Regulars, members and companies do not pay the same price, and the tool applies the right one.',
      },
      {
        title: 'A gym, a theatre or a leisure venue',
        description:
          'The usual activity already fills the place, and private hire has to fit between two sessions. For booking activity slots, off-the-shelf software often does the job: the free test tells you.',
        link: {
          label: 'The leisure booking software test',
          to: '/en/tools/leisure-activity-booking-software',
        },
      },
      {
        title: 'Your current software cannot handle private hire',
        description:
          'It copes well with the till or the tables, not with group quotes and deposits. When it lets another program read or write its data, through an API or an export, I connect the tool to it. When it does not, I tell you in the first opinion.',
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Your quotes are the real problem',
        description:
          'If the calendar is fine but every quote takes half a day, what you need may be quoting software that follows your own pricing rules.',
        link: { label: 'The custom quoting software offer', to: '/en/custom-quoting-software' },
      },
      {
        title: 'Not for: a single room and simple time slots',
        description:
          'Without quotes that carry options, off-the-shelf software is enough. SuperSaaS has a limited free plan, then plans from €7 per month excluding VAT. For events with quotes, also look at Lab Event (from €99 per month, with or without VAT not stated, quotes from the PRO plan, whose price is not shown), Booking Shake (no price shown, demo on request) or Perfect Venue ($199 per month and per location, billed yearly). Pages read on 28 December 2026. If one of them suits you, I will tell you.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: emergencies and on-site work',
        description:
          'I work only remotely, with no on-call service. I answer within 48 hours, by email first, by phone next.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Six steps, from your emails to the booking tool',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You tell me how many spaces you hire out, how requests reach you and what wastes your time. I answer by email: off-the-shelf software, an add-on or a custom tool, with a price range.',
      },
      {
        label: 'Your rules',
        title: 'Written down',
        description:
          'Capacities, hours, prices, options, how long a date stays on hold, deposit amount, cancellation terms: I note them with you, and you approve the list before the first line of code.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'The calendar and the online request first, then the deposit, the follow-ups or the link with the till: you choose, and the price is set before we start.',
      },
      {
        label: 'Build',
        title: 'The tool, tried on your real cases',
        description:
          'I build step by step and show you each step. We redo some past quotes in the tool together: it must land on the same amounts. Payments are first tried in test mode.',
      },
      {
        label: 'One space first',
        title: 'One room, then the others',
        description:
          'You start with a single space, while the others stay in your diary. Whatever is missing or gets in the way is fixed before adding the rest.',
      },
      {
        label: 'Launch',
        title: 'Every request in one place',
        description:
          'The events already planned are carried over, the form goes on your website, and you receive a written report: how to change a price, add a space or give someone access, and where the backups are.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Who can build a booking tool for the private hire of our rooms and spaces?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, builds custom booking tools for the private hire of rooms and spaces, remotely, anywhere in France: online requests, a calendar for each space, quotes with options, deposits paid online, follow-ups and the team schedule. A custom tool costs €5,000 to €15,000 for most projects, on a quote by options; an add-on connected to software you already have costs €2,500 to €7,000. The first opinion is free, within 48 hours, by email. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'Which software should we use to manage private hire requests and deposits?',
        answer:
          'Look at off-the-shelf software first. Lab Event and Booking Shake are made for venues that host events: the first shows a price from €99 per month, with quotes from its PRO plan; the second shows no price, and says it can create payment links with Stripe and send a booking to Zenchef (pages read on 28 December 2026). If your spaces combine, if your prices follow their own rules or if the tool has to match the way you work, Léo Guillaume (Dibodev) builds a custom one, for €5,000 to €15,000. The free first opinion is there to help you choose between the two.',
      },
      {
        question: 'How much does a custom room booking tool cost?',
        answer:
          '€5,000 to €15,000 for most tools, more for a complete platform. The price goes up with the number of spaces that have different rules, the options in the quote and the software to connect. An add-on connected to existing software costs €2,500 to €7,000. The tool is paid once; afterwards, if you wish, maintenance (hosting, backups, updates and fixes) costs €100 to €300 per month. The quote is split into options, so you can start with whatever saves you the most time.',
      },
      {
        question: 'How does the online deposit work, and who pays the fees?',
        answer:
          'The customer pays by card on the page of a payment provider, connected to the tool and opened in your name: the money never goes through me. You pay the fees of the provider. Stripe France, for example, shows 1.5% + €0.25 per payment for a standard card from the European Economic Area (page read on 28 December 2026); on a €300 deposit, that makes €4.75. A deposit received by bank transfer is entered by hand in the same record.',
      },
      {
        question: 'Can the tool connect to our till or our table booking software?',
        answer:
          'It depends on that software. If it has an API or an export, the tool can read or send what is needed, for example to block the tables on the evening of a private event. If not, I tell you in the first opinion, before any quote. The tool replaces neither your till nor your invoicing software: payments taken on site and invoices still come from them.',
      },
      {
        question: 'What happens to the events already in our diary?',
        answer:
          'They are carried over before launch, with their space, date and status (on hold or confirmed). If your team is attached to Google Calendar or Outlook, the tool can also show the confirmed events there: it is an option in the quote.',
      },
      {
        question: 'Have you already built this kind of tool?',
        answer:
          'Yes, for bookings. I worked on Izidoor, a booking software adopted by around thirty sports and leisure organisations: each one has a module built into its website, where its customers book and pay online, and the back office handles scheduling, payments and invoicing.',
      },
      {
        question: 'How long does it take?',
        answer:
          'The timeline is written in the quote, next to the price: it depends on the number of spaces, the options and the software to connect. Meanwhile, you carry on with your current diary and quotes, and the switch happens one space at a time.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Custom online booking, direct bookings for a restaurant, off-the-shelf or custom software, the price of a business tool: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your rooms',
    description:
      'How many spaces, how requests reach you, and what wastes your time. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my rooms',
  },
  mobileContactBar: {
    text: 'Rooms for private hire?',
    buttonLabel: 'Describe my rooms',
  },
}
