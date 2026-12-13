import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  HAIR_AND_BEAUTY_RULES_SOURCE,
  HAIR_SALON_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  HAIR_SALON_PAGE_PROJECT_SLUG,
  HAIR_SALON_PAGE_RELATED_ARTICLE_SLUGS,
  HAIR_SALON_PAGE_SCREENSHOT_URL,
  HAIR_SALON_PAGE_UPDATED_AT,
} from '~/core/constants/tools/hairSalonSoftware/pageShared'
import { CASH_REGISTER_SOFTWARE_SOURCE } from '~/core/constants/tools/restaurantSoftware/pageShared'
import { SERVICE_NOTE_SOURCE } from '~/core/constants/freeTemplates/paymentReceipt/pageShared'
import { WORKING_TIME_DAILY_RECORD_SOURCE } from '~/core/constants/freeTemplates/timeClockSheet/pageShared'
import {
  WEEKLY_SCHEDULE_TEMPLATE_PDF_PATH,
  WEEKLY_SCHEDULE_TEMPLATE_ROUTE_NAME,
  WEEKLY_SCHEDULE_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/weeklySchedule/pageShared'
import { E_INVOICING_SOURCE } from '~/core/constants/tools/officialSources'

/** English content of the hair salon and beauty institute software page, for the French market. */
export const HAIR_SALON_PAGE_CONTENT_EN: DibodevSoftwareToolPageContent = {
  meta: {
    title: 'Hair salon software in France: 2026 prices',
    description:
      'Hair and beauty salon software in France: 2026 prices (Booksy, Fresha, Planity, Merlin…), a free 6-question test and a free weekly staff schedule.',
    inLanguage: 'en',
    schemaAbout:
      'Management software for hair salons and beauty institutes in France (online booking, till, client records, staff schedule)',
  },
  breadcrumbLabel: 'Hair salon software',
  shareImage: {
    titleLines: ['Which software for', 'your salon?'],
    highlight: 'salon',
    subtitle: 'Six questions and the 2026 prices of the hair and beauty salon software sold in France',
    badge: 'Free test, in 2 minutes',
    icon: 'sparkles',
    alt: 'Which software for your hair salon or beauty institute? Free 6-question test and 2026 prices of booking and till software in France, on dibodev.fr',
  },
  hero: {
    titleBefore: 'Which software for your ',
    titleHighlight: 'hair salon',
    titleAfter: ' or beauty institute?',
    description:
      'Answer six questions about your team, your salons and what takes up your time. Hairdressing, beauty care or home visits, based on the French market the test tells you which software to choose for online booking, reminders, the till, client records and the staff schedule, and how much to budget.',
    reassurances: ['2 minutes', 'No sign-up, no email', 'Instant result'],
    authorIntro: 'Test designed by',
    authorBio:
      'a business software developer near Rennes, France. At Izidoor I built the booking platform of around thirty sports and leisure businesses.',
    updatedAt: HAIR_SALON_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'software',
    eyebrow: '2026 public prices',
    title: 'Hair and beauty salon software sold in France and its prices',
    intro:
      'The prices the publishers show on their own websites. Most of them put online booking, reminders, the till and client records in a single subscription. What changes from one publisher to the next: the price per team member, text messages, payment fees and the commission on new clients.',
    productColumnLabel: 'Software',
    coverageColumnLabel: 'What it handles',
    priceColumnLabel: 'Public price',
    products: [
      {
        name: 'Booksy',
        coverage:
          'One subscription: 24/7 online booking, text reminders, 100 marketing texts a month, booking through Google, waiting lists, deposits and cancellation terms against no-shows, NF525-certified till; no commission on new clients who find you on the Booksy marketplace',
        price: '€59 excl. VAT per month',
        priceCondition:
          '€10 excl. VAT per month for each extra team member; online payments 1.5% + €0.25 excl. VAT per transaction; no commitment; 7-day trial, no card needed',
      },
      {
        name: 'Fresha',
        coverage:
          'Appointments, waiting lists, till, client records, forms, reviews, product sales and stock, online shop, gift cards, packages and memberships, reports; multi-column calendar in the Team plan; loyalty, Google reviews and website as paid options',
        price: '€14.95 per month, €9.95 per member',
        priceCondition:
          'Independent €14.95 per month (1 person), Team €9.95 per member per month, excl. VAT; over 20 members on quote; online payments 1.29% + €0.15; texts €0.10 beyond the 20 included; no commitment',
      },
      {
        name: 'Treatwell Expert (formerly Wavy)',
        coverage:
          'Calendar by room, chair or equipment, email and text reminders, deposits, booking from your website, Google and social media, waiting lists, online and in-salon payments, tips, newsletters; can be linked to the Treatwell marketplace',
        price: 'From €39 per month',
        priceCondition: 'VAT treatment not stated; cancel at any time; 14-day trial, no card needed',
      },
      {
        name: 'Merlin (Ikosoft)',
        coverage:
          'Merlin Pro software, online booking with payment, tablet app, e-gift card, booking through Google, training and support; team management from the Équipe pack; Excellence pack for groups and networks of several salons',
        price: '€39 to €94 excl. VAT per month',
        priceCondition:
          'Essentiel €39, Équipe €59, Performance €81, Excellence €94 excl. VAT per month; first installation with guidance; no commitment or trial shown',
      },
      {
        name: 'MyHAIR (Fiducial)',
        coverage:
          'NF525-certified till, client records, team calendar, stock, reports, accounting export; appointment book, online booking and loyalty (Bronze); group reports, website and 300 texts included (Silver)',
        price: '€39 to €89 excl. VAT per month',
        priceCondition:
          '€39, Bronze €69 or Silver €89 excl. VAT per month; reminder texts €0.06 each; 10-day trial, no commitment, no card needed',
      },
      {
        name: 'Shortcuts',
        coverage:
          'All-in-one software, reports, confirmation and marketing texts, online booking (Essentiel); multi-site client records, card imprint, tips (Premium); automated emails, newsletters and a custom mobile app (Platinum)',
        price: 'From €79 per month',
        priceCondition:
          'Essentiel from €79, Premium from €109, Platinum from €129 per month; VAT treatment not stated; some features have a setup cost or a cost per message; free demo',
      },
      {
        name: 'Treatwell (marketplace)',
        coverage:
          'Starter and Advanced plans: online booking, calendar, new clients through the marketplace, digital till, contactless payment on a phone, unlimited team members at no extra cost; website in the Advanced plan',
        price: '25% per new client',
        priceCondition:
          'Commission on the first booking of a client brought by Treatwell, 0% on returning clients, 2% on online prepayments; monthly fees mentioned with no amount shown; prices subject to VAT',
      },
      {
        name: 'Planity',
        coverage:
          'Page on planity.com, online calendar, 300 reminder texts a month, client records, deposits and prepayment (Agenda); NF525-certified till, stock, gift cards, accounting export (Agenda + Caisse); connected card terminal (+ TPE)',
        price: 'On quote',
        priceCondition:
          'Subscription not published; no commission on appointments, no setup fee, no commitment; card payment with the terminal €0.17 excl. VAT + 0.59%',
      },
    ],
    calloutEmphasizedIntro: 'Before signing:',
    calloutText:
      'run a real week through the software. Appointments booked online at night, a text reminder, a client who does not turn up and her deposit, a colour formula saved in her record, the evening till with the products sold, and at the end each team member’s takings, without copying anything by hand. Also add up what texts, payments and extra team members cost you.',
    calloutFootnote: 'Prices checked on 13 December 2026 on the publishers’ pricing pages. Non-exhaustive list.',
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'France in 2026',
    title: 'Till, price display, diploma, bill, hours: what your salon software must handle in France in 2026',
    intro:
      'Secure till, price display, qualifications, the bill handed to the client, team hours, e-invoicing: in a French hair salon or beauty institute, the rules go through the till, the price list and the schedule. Good software keeps track of them for you.',
    facts: [
      {
        contextLabel: 'French Tax Code, article 286',
        title: 'A secure till, certified or covered by the publisher’s statement',
        text: 'If you are registered for VAT and record your customers’ payments in till software or a till system, it meets four conditions: data that cannot be altered, secured, kept and archived. You prove it with a certificate from an accredited body or with the publisher’s individual statement: the 2026 finance law restored this statement, which was due to end on 31 August 2026. Businesses under the VAT exemption threshold (franchise en base) are not concerned.',
        sourceName: CASH_REGISTER_SOFTWARE_SOURCE.name,
        sourceUrl: CASH_REGISTER_SOFTWARE_SOURCE.url,
      },
      {
        contextLabel: 'Orders of 27 March and 3 December 1987',
        title: 'Prices shown outside and inside',
        text: 'In a hair salon, prices can be seen from outside as well as inside: 10 prices for a single-gender salon, 20 for a unisex salon, if you offer that many services, with at least two services broken down to justify the price. Products for sale also have their price shown. In a beauty institute, a single document lists the services and the price of each one, readable from where clients are received, and some of the prices can be read from outside.',
        sourceName: HAIR_AND_BEAUTY_RULES_SOURCE.name,
        sourceUrl: HAIR_AND_BEAUTY_RULES_SOURCE.url,
      },
      {
        contextLabel: 'French Crafts Code, article L121-1',
        title: 'A salon under the control of a qualified person',
        text: 'A hair salon works under the effective and permanent control of a person holding a BP or a BM (French master hairdressing diplomas), or failing that, with 3 years of professional practice. The owner can work without a BP if someone present in the salon holds one. For home visits, the person doing the hair holds at least the CAP in hairdressing, or failing that, has 3 years of professional practice. In beauty care, a CAP or an equivalent diploma is required (article R121-2).',
        sourceName: HAIR_AND_BEAUTY_RULES_SOURCE.name,
        sourceUrl: HAIR_AND_BEAUTY_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Order of 3 October 1983',
        title: 'A bill from €25 incl. VAT',
        text: 'For any service of €25 incl. VAT or more, you hand the client a bill (note) before payment. It is made out in duplicate, and you keep your copy for two years. Below €25, the bill is due if the client asks for it.',
        sourceName: SERVICE_NOTE_SOURCE.name,
        sourceUrl: SERVICE_NOTE_SOURCE.url,
      },
      {
        contextLabel: 'French Labour Code, article D3171-8',
        title: 'Each employee’s hours, recorded every day',
        text: 'When your employees do not all work the same posted collective schedule, you record every day, by any means, their start and end times (or the number of hours worked), and you total them every week. These records stay available to the labour inspectorate for one year (article D3171-16).',
        sourceName: WORKING_TIME_DAILY_RECORD_SOURCE.name,
        sourceUrl: WORKING_TIME_DAILY_RECORD_SOURCE.url,
      },
      {
        contextLabel: '1 September 2027',
        title: 'E-invoicing',
        text: 'Every French company must be able to receive e-invoices since 1 September 2026; small and mid-sized companies and micro-businesses will have to issue them from 1 September 2027.',
        sourceName: E_INVOICING_SOURCE.name,
        sourceUrl: E_INVOICING_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'What a custom tool does not replace:',
    calloutText:
      'your secure till, your payroll software or your accounts. The tool reads their figures (through an export or the API, when the publisher allows it) and brings them together; it takes no payments and does not produce payslips.',
  },
  freeTemplate: {
    anchorId: 'template',
    eyebrow: 'Free template',
    title: 'A weekly schedule for the salon team',
    description:
      'Who works which day, from what time to what time, and how many hours that makes against each person’s contract. In French: the PDF is printed and posted, and the Excel file calculates the hours and flags a day that is too long or a rest that is too short. The template is not specific to hairdressing: it suits any team working several shifts.',
    items: [
      'Team schedule from Monday to Sunday: name, role, contract hours, two periods a day for a split day',
      'One person’s week, hour by hour, to hand to each team member',
      'In the Excel file: daily and weekly hours calculated, gap with the contract, longest day and shortest rest',
    ],
    downloads: [
      {
        label: 'Download the PDF template',
        href: WEEKLY_SCHEDULE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: WEEKLY_SCHEDULE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, hours calculated, in French',
      },
    ],
    footnote: 'Free to use and adapt to your salon and your collective agreement. It does not replace legal advice.',
    pageLinkLabel: 'See the template page',
    pageLinkRouteName: WEEKLY_SCHEDULE_TEMPLATE_ROUTE_NAME,
  },
  comparison: {
    eyebrow: 'The three options',
    title: 'Off-the-shelf software, an extension or a custom tool?',
    intro:
      'Each one has its place. The test points you in a direction; this table shows what you gain and what you accept with each one.',
    criterionLabel: 'Criterion',
    columns: ['Off-the-shelf software', 'Off-the-shelf software + extension', 'Custom tool'],
    rows: [
      {
        label: 'Price',
        cells: [
          {
            state: 'yes',
            text: '€14.95 to €129 per month depending on the publisher and the plan, sometimes plus a price per team member, texts or a commission',
          },
          { state: 'partial', text: 'Your subscription, plus €2,500 to €7,000 paid once' },
          { state: 'partial', text: '€5,000 to €15,000 paid once, plus €100 to €300 per month for maintenance' },
        ],
      },
      {
        label: 'Online booking, reminders, till',
        cells: [
          { state: 'yes', text: 'In the software, ready on day one' },
          { state: 'yes', text: 'Stay in your current software' },
          { state: 'partial', text: 'The secure till stays a publisher’s, the tool connects to it' },
        ],
      },
      {
        label: 'The big picture: each team member’s takings, products sold, clients who do not come back',
        cells: [
          { state: 'partial', text: 'In the reports the publisher provides, copied by hand otherwise' },
          { state: 'yes', text: 'The extension reads your software and adds the missing figures' },
          { state: 'yes', text: 'One tool, salon by salon' },
        ],
      },
      {
        label: 'Your rules: in-house commissions, packages and courses of treatment, several salons',
        cells: [
          { state: 'partial', text: 'Within the settings the publisher provides' },
          { state: 'yes', text: 'For the points the extension adds' },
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
    rowsShownOnSmallScreens: HAIR_SALON_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: HAIR_SALON_PAGE_PROJECT_SLUG,
    screenshotUrl: HAIR_SALON_PAGE_SCREENSHOT_URL,
    showBrowserFrame: false,
    eyebrow: 'Already built',
    title: 'An online booking platform, already in production',
    description:
      'During my work-study years at Izidoor, from January 2023 to July 2025, I built as a full-stack engineer the booking platform of around thirty sports and leisure businesses. Their customers book and pay in a module built into each business’s website; the team handles bookings, schedules, payments and the till in the back office. It is not salon software. But time slots, a schedule per person, deposits and a till are the heart of a salon calendar, and several thousand bookings go through it every season.',
    highlights: [
      'Time slots calculated by a multi-criteria availability engine',
      'Schedule per instructor and dynamic pricing',
      'Deposits and refunds through Stripe, till in the back office',
    ],
    linkLabel: 'See the Izidoor project',
    imageAlt: 'Izidoor schedule on a computer and a phone: slots booked per instructor and per day',
    browserBarCaption: 'Izidoor · booking schedule',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Hair and beauty salon software: your questions',
    questions: [
      {
        question: 'How much does hair salon software cost in France?',
        answer:
          'From €14.95 to €129 per month with the publishers that show their prices. Fresha costs €14.95 excl. VAT per month for one person, then €9.95 excl. VAT per member per month. Booksy costs €59 excl. VAT per month, plus €10 excl. VAT for each extra team member. Merlin (Ikosoft) costs €39 to €94 excl. VAT per month, MyHAIR €39 to €89 excl. VAT, Treatwell Expert starts at €39 and Shortcuts at €79 per month. Planity is on quote (prices checked on 13 December 2026). Add texts, payment fees and, on a marketplace, the commission on new clients.',
      },
      {
        question: 'Which till software for a hair salon?',
        answer:
          'Choose software that combines the till and the calendar, so you take payment for an appointment without typing it again. Booksy, MyHAIR and Planity (Agenda + Caisse plan) state that their till is NF525-certified. At Fresha, the till is in the subscription and the card terminal is an option. In every case, ask for the publisher’s certificate or statement, and check that the end-of-day close can be exported to your accountant.',
      },
      {
        question: 'Is there free hair salon software?',
        answer:
          'Not among the publishers listed here, but several can be tried for free: 7 days at Booksy and Fresha (for teams), 10 days at MyHAIR, 14 days at Treatwell Expert, with no card needed. The cheapest is Fresha, at €14.95 excl. VAT per month for one person. For the team schedule, the free template on this page (weekly schedule, as PDF and Excel, in French) is enough to get started.',
      },
      {
        question: 'Does my till software have to be certified in France?',
        answer:
          'If you are registered for VAT and take payments from consumers with till software or a till system, yes: it must guarantee that data cannot be altered and is secured, kept and archived (article 286 of the French Tax Code). You prove it with a certificate from an accredited body or with the publisher’s individual statement, restored by the 2026 finance law. The French Ministry of the Economy quotes a fine of €7,500 per unit concerned (article 1770 duodecies of the Tax Code). Under the VAT exemption threshold, you are not concerned.',
      },
      {
        question: 'Salon booking software: with or without commission?',
        answer:
          'Booksy states that it takes no commission on new clients who find you online, and Planity none on your appointments. Treatwell, on its marketplace, takes 25% of the first booking of each new client it brings you, 0% on returning clients and 2% on online prepayments. Work out what a month of new clients costs you with each formula before choosing.',
      },
      {
        question: 'How do you reduce no-shows?',
        answer:
          'With automatic reminders and a deposit at the time of booking. Booksy offers deposits and cancellation terms, Treatwell Expert deposits, Planity deposits and prepayment from the Agenda plan, Shortcuts a card imprint in the Premium plan. Waiting lists (Booksy, Fresha, Treatwell Expert) help fill the freed slot. Write down your cancellation terms and show them to clients before they book.',
      },
      {
        question: 'Which prices must a French hair salon or beauty institute display?',
        answer:
          'In a hair salon, prices can be seen outside and inside: 10 prices for a single-gender salon, 20 for a unisex salon, if you offer that many services, with at least two broken down. The price of products for sale is shown too, and barbers show prices including all taxes. In a beauty institute, a single document lists each service and its price, readable where clients are received (DGCCRF, the French consumer protection authority, sheet of 20 November 2026).',
      },
      {
        question: 'Do you need a BP to open a hair salon in France?',
        answer:
          'The salon works under the effective and permanent control of a person holding a BP or a BM, or failing that, with 3 years of professional practice. So you can open without a BP if someone present in the salon holds one. To do hair in clients’ homes, the person doing the hair needs at least the CAP in hairdressing, or failing that, 3 years of professional practice. In beauty care, a CAP or an equivalent diploma is enough (DGCCRF).',
      },
      {
        question: 'Do you have to give the client a bill?',
        answer:
          'Yes, for any service of €25 incl. VAT or more: the bill (note) is handed over before payment, made out in duplicate, and you keep your copy for two years (order of 3 October 1983). Below €25, you give one if the client asks. Till software prints this bill for you, with each service listed.',
      },
      {
        question: 'Kiute, Flexy, Wavy: what happened to this software?',
        answer:
          'On 13 December 2026, the kiute.com and flexybeauty.com addresses redirect to the Booksy website. Wavy has become Treatwell Expert, formerly Salonized by Treatwell: Treatwell’s page says so, and wavy.co redirects there. If you still use one of them, ask the publisher where your data goes and how to export it.',
      },
      {
        question: 'Can my data be moved from my current software?',
        answer:
          'If your software exports your client records, appointment history, services and products to Excel or CSV, I import them into the new tool; it is planned in the quote. Publishers differ: Treatwell states that it only moves basic data and technical notes, Planity takes over your services, prices and stock. Check this point before signing.',
      },
    ],
  },
  relatedArticles: {
    title: 'Read next',
    slugs: HAIR_SALON_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: 'Not sure which software suits your salon?',
    description:
      'Tell me about your salon, your team and your current software in a few lines. I reply within 24 hours, and if off-the-shelf software is enough for you, I will tell you.',
    button: 'Discuss my project',
  },
}
