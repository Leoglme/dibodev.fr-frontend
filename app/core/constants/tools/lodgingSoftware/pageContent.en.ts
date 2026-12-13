import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  FOREIGN_GUEST_POLICE_FORM_SOURCE,
  FURNISHED_TOURIST_RENTAL_DECLARATION_SOURCE,
  GUEST_ROOMS_RULES_SOURCE,
  HOTEL_PRICE_DISPLAY_SOURCE,
  LODGING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  LODGING_PAGE_PROJECT_SLUG,
  LODGING_PAGE_RELATED_ARTICLE_SLUGS,
  LODGING_PAGE_SCREENSHOT_URL,
  LODGING_PAGE_UPDATED_AT,
  TOURIST_TAX_SOURCE,
} from '~/core/constants/tools/lodgingSoftware/pageShared'
import { E_INVOICING_SOURCE } from '~/core/constants/tools/officialSources'

/** English content of the holiday rental, guest room and small hotel software page (French market). */
export const LODGING_PAGE_CONTENT_EN: DibodevSoftwareToolPageContent = {
  meta: {
    title: 'Holiday rental and small hotel software in France: 2026',
    description:
      'Smoobu, Elloha, Lodgify, Beds24: 2026 prices of software for holiday rentals, B&Bs and small hotels in France, with a free 6-question test.',
    inLanguage: 'en',
    schemaAbout:
      'Management software for holiday rentals, B&Bs and small hotels in France (channel manager, direct booking, cleaning, tourist tax, invoices)',
  },
  breadcrumbLabel: 'Holiday rental and hotel software',
  shareImage: {
    titleLines: ['Which software for your', 'holiday rentals or hotel?'],
    highlight: 'holiday rentals',
    subtitle: 'Six questions and 2026 prices of the holiday rental, B&B and small hotel software sold in France',
    badge: 'Free test, in 2 minutes',
    icon: 'tent',
    alt: 'Which software for your holiday rentals, B&B or small hotel? Free 6-question test and 2026 prices of channel managers and hotel software in France, on dibodev.fr',
  },
  hero: {
    titleBefore: 'Which software for your ',
    titleHighlight: 'holiday rentals, B&B or small hotel',
    titleAfter: '?',
    description:
      'Answer six questions about your rentals, your booking platforms and what takes up your time. Airbnb, Booking.com, Gîtes de France or direct bookings, based on the French market the test tells you which software to choose for calendars, cleaning and check-ins, the tourist tax and invoices, and how much to budget.',
    reassurances: ['2 minutes', 'No sign-up, no email', 'Instant result'],
    authorIntro: 'Test designed by',
    authorBio:
      'a business software developer near Rennes, France. During my work-study years at Izidoor, from 2023 to 2025, I built the booking platform of around thirty sports and leisure businesses; I am now an Izidoor shareholder.',
    updatedAt: LODGING_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'software',
    eyebrow: '2026 public prices',
    title: 'Holiday rental and hotel software sold in France and its prices',
    intro:
      'The prices the publishers show on their own websites, for the software a holiday rental, a B&B or a small hotel uses most often: a channel manager, which keeps the same calendar on every platform, with a direct booking engine, or a complete hotel system. Most of them charge per rental or per room: do the maths with your own number.',
    productColumnLabel: 'Software',
    coverageColumnLabel: 'What it handles',
    priceColumnLabel: 'Public price',
    products: [
      {
        name: 'Elloha',
        coverage:
          'Single planner, direct booking engine, over 60 accommodation platforms, Google with no commission, exports and iCal, mobile app (Connect); plus a website, several users, payments and guarantees, guest file, pre- and post-stay emails (Magic)',
        price: '€49 or €59 per month',
        priceCondition:
          'Connect €49, Magic €59; 12% less when paid yearly; VAT treatment and number of rentals covered not stated; no commitment; 21-day trial, no card needed',
      },
      {
        name: 'Smoobu',
        coverage:
          'Channel manager, price sync, booking engine and booking website, guest messaging, online check-in, guest guide, statistics, mobile apps; online invoicing and two accounts in Teams Pro+',
        price: '€29 to €55 per month',
        priceCondition:
          'For one rental: Flex €29 plus 0.9% commission, Prepaid €35 (€31.50 with the discount shown), Teams Pro+ €55 (€49.50); €9.60 per month per extra rental; VAT added at checkout; 30 days’ notice; 14-day trial',
      },
      {
        name: 'Lodgify',
        coverage:
          'Unified calendar with Airbnb, Abritel and Booking.com, shared inbox; booking website and widget, secure payments, automated messages, dynamic pricing depending on the plan; task management, guest check-in and guest invoices in Ultimate',
        price: 'From €12 per month',
        priceCondition:
          'Four plans, price based on the number of rentals and the features; no commission on bookings, 1% fee on online payments; VAT treatment not stated; 7-day trial, no card needed',
      },
      {
        name: 'Beds24',
        coverage:
          'Property management system, booking engine and booking website, automated messages, shared inbox for Airbnb and Booking.com, payments, several properties, mobile app; channel manager charged per connected platform',
        price: '€14.90 per month + €3 per room',
        priceCondition:
          'Link to each platform €0.65 per month, extra user €2.30 per month; no contract, no minimum term, no set-up fee or commission; VAT not stated on the prices; free trial (length not shown)',
      },
      {
        name: 'Eviivo',
        coverage:
          'Booking calendar and property management system, booking engine or website, channel manager, mobile app; optional: payments, guest messaging, promotions and dynamic pricing, reports, housekeeping dashboard, online welcome book',
        price: 'From €40 excl. VAT per month',
        priceCondition:
          'One property from €40 excl. VAT, several properties from €110 excl. VAT; options at €1 or €2 per room; €0.50 per confirmed booking with the messaging or payment options; no minimum term shown',
      },
      {
        name: 'Thaïs PMS (hotel)',
        coverage:
          'Room planner and bookings, invoicing and NF525-certified till, housekeeping, guest relations, statistics, data hosted in France; booking engine, channel manager, restaurant and guest area as modules',
        price: '€65 excl. VAT/month for 10 rooms',
        priceCondition:
          'Publisher’s example for a 2-star hotel, €200 excl. VAT for 30 rooms; booking engine €35, channel manager €30 to €90 per month; set-up €200 to €1,000 paid once; no commitment, no commission',
      },
      {
        name: 'Amenitiz, Mews, Misterbooking',
        coverage:
          'Hotel software with booking engine and channel manager; at Amenitiz, the town’s tourist tax applied to bookings and an NF525-certified till; at Misterbooking, accounting export and online pre-check-in',
        price: 'On quote',
        priceCondition: 'Subscription price not published on the publisher’s page (price based on the number of rooms)',
      },
    ],
    calloutEmphasizedIntro: 'Before you sign:',
    calloutText:
      'put the software through a real week. An Airbnb booking and a Booking.com booking that block the same dates everywhere at once, a direct booking with its deposit, the cleaning schedule between two stays, the tourist tax counted for each stay, and the invoice sent to the guest, without copying anything by hand.',
    calloutFootnote: 'Prices checked on 13 December 2026 on the publishers’ pricing pages. Not an exhaustive list.',
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'France in 2026',
    title: 'Registration, tourist tax, police forms: the 2026 rules',
    intro:
      'Declaration at the town hall, registration number, tourist tax, police form, price display, e-invoicing: in France, for a holiday rental, a B&B or a hotel, the rules run through your listings, your bookings and your invoices. Good software keeps track of them for you.',
    facts: [
      {
        contextLabel: 'Furnished tourist rental',
        title: 'Declared at the town hall, its number in every listing',
        text: 'For a second home let as a furnished tourist rental, such as a gîte, you file a declaration at the town hall: a simple declaration (cerfa form 14004) or a declaration with registration, depending on the town. With registration you get a 13-character number, to be written in every listing, platforms included. Without a declaration, the fine can reach €450 (simple declaration) or €5,000 (registration). The same guest cannot rent for more than 90 consecutive days in a calendar year.',
        sourceName: FURNISHED_TOURIST_RENTAL_DECLARATION_SOURCE.name,
        sourceUrl: FURNISHED_TOURIST_RENTAL_DECLARATION_SOURCE.url,
      },
      {
        contextLabel: 'Guest rooms (chambres d’hôtes)',
        title: '5 rooms and 15 guests at most',
        text: 'A B&B is limited to 5 rooms and 15 guests at the same time; beyond that, you can no longer use the name. Before you start, you declare it at the town hall (cerfa form 13566), or face a €450 fine. The price of each service is displayed outside near the entrance, where guests are received and in each room, with the tourist tax rate where guests are received.',
        sourceName: GUEST_ROOMS_RULES_SOURCE.name,
        sourceUrl: GUEST_ROOMS_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Tourist tax',
        title: 'A rate per person and per night, set by the town',
        text: 'The town or group of towns decides to apply the tourist tax, on an actual or a flat-rate basis. On an actual basis, you multiply the rate of your category by the number of nights and of liable guests. 2026 scale: €0.20 to €0.80 for a B&B or a 1-star hotel, €0.50 to €1.70 for a 3-star; for an unclassified rental, 1% to 5% of the cost of the night per person. In the Paris region (Île-de-France), an extra 200% tax is added.',
        sourceName: TOURIST_TAX_SOURCE.name,
        sourceUrl: TOURIST_TAX_SOURCE.url,
      },
      {
        contextLabel: 'Foreign guests',
        title: 'A police form for every foreign guest',
        text: 'Anyone who lets tourist accommodation, professionally or not, has every guest of foreign nationality, EU citizens included, fill in and sign an individual police form on arrival. A child under 15 can be listed on the form of an accompanying adult. You keep the forms for 6 months and hand them only to the police or the gendarmerie, if they ask for them.',
        sourceName: FOREIGN_GUEST_POLICE_FORM_SOURCE.name,
        sourceUrl: FOREIGN_GUEST_POLICE_FORM_SOURCE.url,
      },
      {
        contextLabel: 'Hotels',
        title: 'Prices on display and a bill handed over on payment',
        text: 'At the reception and outside the hotel, you display the price of a night in a double room, whether breakfast is served, whether internet is available from the room, and whether they are included in the price. When the guest pays, you hand over a bill (order of 8 June 1967). No legal percentage sets the amount of a deposit.',
        sourceName: HOTEL_PRICE_DISPLAY_SOURCE.name,
        sourceUrl: HOTEL_PRICE_DISPLAY_SOURCE.url,
      },
      {
        contextLabel: '1 September 2027',
        title: 'E-invoicing',
        text: 'Every business in France must be able to receive electronic invoices since 1 September 2026; small and medium-sized businesses and micro-businesses will have to issue them from 1 September 2027.',
        sourceName: E_INVOICING_SOURCE.name,
        sourceUrl: E_INVOICING_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'What a custom tool does not replace:',
    calloutText:
      'the platforms, your channel manager or your accounting. The tool reads your bookings (through iCal, an export or the API, when the publisher allows it) and brings them together; it files nothing on your behalf and does not pay the tourist tax over.',
  },
  comparison: {
    eyebrow: 'The three options',
    title: 'Off-the-shelf software, extension or custom tool?',
    intro:
      'Each has its place. The test points you in a direction; this table shows what you gain and what you accept with each one.',
    criterionLabel: 'Criterion',
    columns: ['Off-the-shelf software', 'Off-the-shelf software + extension', 'Custom tool'],
    rows: [
      {
        label: 'Price',
        cells: [
          {
            state: 'yes',
            text: 'From €12 per month, then based on the number of rentals or rooms and the plan',
          },
          { state: 'partial', text: 'Your subscription, plus €2,500 to €7,000 paid once' },
          { state: 'partial', text: '€5,000 to €15,000 paid once, plus €100 to €300 per month for maintenance' },
        ],
      },
      {
        label: 'Airbnb and Booking.com calendars and direct bookings',
        cells: [
          { state: 'yes', text: 'The channel manager keeps them up to date' },
          { state: 'yes', text: 'Stay in your channel manager' },
          { state: 'partial', text: 'The channel manager stays a publisher’s; the tool connects to it' },
        ],
      },
      {
        label: 'An overview: occupancy, cleaning, tourist tax, revenue of each rental',
        cells: [
          { state: 'partial', text: 'Depending on the plan, often copied into a spreadsheet' },
          { state: 'yes', text: 'The extension brings together what your software lacks' },
          { state: 'yes', text: 'One tool, rental by rental' },
        ],
      },
      {
        label: 'Your rules: several sites, a cleaning contractor, owners to report to',
        cells: [
          { state: 'partial', text: 'Within the settings the publisher provides' },
          { state: 'yes', text: 'On the points the extension adds' },
          { state: 'yes', text: 'Designed around the way you work' },
        ],
      },
      {
        label: 'Getting started',
        cells: [
          { state: 'yes', text: 'A few days' },
          { state: 'partial', text: '2 to 6 weeks' },
          { state: 'partial', text: '5 to 20 weeks, in stages' },
        ],
      },
      {
        label: 'Your data',
        cells: [
          { state: 'partial', text: 'With the publisher, export depending on the software' },
          { state: 'partial', text: 'Split between your software and the extension' },
          { state: 'yes', text: 'Yours, code included' },
        ],
      },
    ],
    rowsShownOnSmallScreens: LODGING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: LODGING_PAGE_PROJECT_SLUG,
    screenshotUrl: LODGING_PAGE_SCREENSHOT_URL,
    showBrowserFrame: false,
    eyebrow: 'Already built',
    title: 'A booking platform, already in production',
    description:
      'During my work-study years at Izidoor, from January 2023 to July 2025, I built as a full-stack engineer the booking platform of around thirty sports and leisure businesses. Their customers book and pay in a module built into each business’s website; the team handles bookings, schedules, payments and the till in the back office. It is not holiday rental software. But availability calculated with no double booking, deposits and a schedule shared by the team are the heart of any accommodation business, and Izidoor already does it, for several thousand bookings every season.',
    highlights: [
      'Availability calculated by a multi-criteria engine',
      'Shared schedule and dynamic pricing',
      'Deposits and refunds through Stripe, till in the back office',
    ],
    linkLabel: 'See the Izidoor project',
    imageAlt: 'Izidoor schedule on a computer and a phone: bookings per day',
    browserBarCaption: 'Izidoor · booking schedule',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Holiday rental and hotel software: your questions',
    questions: [
      {
        question: 'How much does software for a holiday rental or a B&B cost?',
        answer:
          'From €12 to a few dozen euros per month for one rental, then based on the number of rentals or rooms. Lodgify starts at €12 per month, Beds24 at €14.90 per month plus €3 per room, Smoobu at €29 per month for one rental (€9.60 per extra rental), Eviivo at €40 excl. VAT per month and Elloha at €49 or €59 per month (prices checked on 13 December 2026, VAT treatment often not stated). A custom extension costs €2,500 to €7,000 paid once, a complete tool €5,000 to €15,000, then €100 to €300 per month for maintenance.',
      },
      {
        question: 'What is a channel manager?',
        answer:
          'It is the software that keeps the same calendar and the same prices on every platform you rent on: a booking taken on Booking.com closes the dates on Airbnb and on your website at once. Elloha announces over 60 connected accommodation platforms, Beds24 charges €0.65 per month for each connected platform, and Smoobu, Lodgify and Eviivo include it in their plans. Most of them add a booking engine so you can rent directly, with no platform commission.',
      },
      {
        question: 'How do I sync my Airbnb and Booking.com calendars?',
        answer:
          'Two ways. An iCal link copies the blocked dates from one calendar to another. A channel manager connects to the platforms and keeps availability up to date, and at Smoobu prices too: Lodgify includes the unified calendar with Airbnb, Abritel and Booking.com from its Basic plan, Elloha offers both, connected platforms and iCal. As soon as you rent on two platforms, that is what prevents double bookings.',
      },
      {
        question: 'Is there free software for a holiday rental?',
        answer:
          'Among the publishers listed on this page, none is free, but all of them can be tried without paying: 21 days at Elloha, 14 days at Smoobu, 7 days at Lodgify, and a free trial at Beds24, with no card needed. For a single rental let on a single platform, the platform’s calendar and a spreadsheet are enough to start. The smallest budget listed is Beds24’s: €14.90 per month plus €3 per room.',
      },
      {
        question: 'Which software for a small hotel?',
        answer:
          'You need hotel software (a PMS), with the room planner, invoicing and the till. Thaïs PMS shows €65 excl. VAT per month for a 2-star hotel with 10 rooms, with an NF525-certified till, and modules for the booking engine (€35 per month) and the channel manager (€30 to €90 per month). Eviivo starts at €40 excl. VAT per month, Beds24 charges €3 per room. Amenitiz, Mews and Misterbooking are on quote.',
      },
      {
        question: 'How is the tourist tax calculated in France?',
        answer:
          'On an actual basis, you multiply the rate voted by the town for your category by the number of nights and of liable guests. In 2026, the rate ranges from €0.20 to €0.80 for a B&B, and from 1% to 5% of the cost of the night per person for an unclassified rental. When a platform collects the rent, it collects and pays over the tourist tax on an actual basis; otherwise, you collect it and pay it to the town (service-public.gouv.fr). Amenitiz says it applies your town’s rate to each booking automatically.',
      },
      {
        question: 'Do I have to declare my holiday rental or B&B at the town hall?',
        answer:
          'Yes. For a second home let as a furnished tourist rental, it is a simple declaration (cerfa form 14004) or a declaration with registration, depending on the town, and the registration number must appear in every listing. For guest rooms, it is cerfa form 13566, before you start. The fine reaches €450, or €5,000 without a declaration with registration.',
      },
      {
        question: 'Do I need a police form for foreign guests?',
        answer:
          'Yes, for any tourist accommodation, holiday rentals and B&Bs included, and for every guest of foreign nationality, EU citizens included. The guest fills it in and signs it on arrival, you keep it for 6 months, and you hand it only to the police or the gendarmerie, at their request. Software with online check-in, such as Smoobu or Lodgify Ultimate, can collect this information before arrival: check that it actually produces the form.',
      },
      {
        question: 'Can my software connect to Gîtes de France?',
        answer:
          'None of the pricing pages listed says so. If part of your bookings comes through Gîtes de France, ask the publisher, before you sign, whether these bookings arrive in its calendar or have to be entered by hand, and ask your local Gîtes de France office the same question.',
      },
      {
        question: 'Can I keep my software and add what it lacks?',
        answer:
          'Yes, and it is often the best choice. Your channel manager keeps the calendars and the bookings, and a small tool connected to it (through its API, when the publisher opens it, or through its exports) handles the rest: the cleaning schedule sent to your contractor, the tourist tax ready to declare, statements for owners. Count €2,500 to €7,000 paid once.',
      },
      {
        question: 'Can the data from my current software be moved over?',
        answer:
          'If your software exports your bookings, guests and rates to Excel or CSV, I move them into the new tool; it is included in the quote. Check that export option before signing with a publisher.',
      },
    ],
  },
  relatedArticles: {
    title: 'Further reading',
    slugs: LODGING_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: 'Not sure which software suits your rentals?',
    description:
      'Describe your rentals, your platforms and your current software in a few lines. I reply within 24 hours, and if off-the-shelf software is enough for you, I will tell you.',
    button: 'Discuss my project',
  },
}
