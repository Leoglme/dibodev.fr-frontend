import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  ALLERGEN_INFORMATION_SOURCE,
  CASH_REGISTER_SOFTWARE_SOURCE,
  FOOD_HYGIENE_TRAINING_SOURCE,
  RESTAURANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  RESTAURANT_PAGE_PROJECT_SLUG,
  RESTAURANT_PAGE_RELATED_ARTICLE_SLUGS,
  RESTAURANT_PAGE_SCREENSHOT_URL,
  RESTAURANT_PAGE_UPDATED_AT,
  RESTAURANT_TEMPLATE_PDF_PATH,
  RESTAURANT_TEMPLATE_XLSX_PATH,
} from '~/core/constants/tools/restaurantSoftware/pageShared'
import { RESTAURANT_PRICE_DISPLAY_SOURCE } from '~/core/constants/tradeWebsites/restaurant/pageShared'
import { WORKING_TIME_DAILY_RECORD_SOURCE } from '~/core/constants/freeTemplates/timeClockSheet/pageShared'
import { E_INVOICING_SOURCE } from '~/core/constants/tools/officialSources'

export const RESTAURANT_PAGE_CONTENT_EN: DibodevSoftwareToolPageContent = {
  meta: {
    title: 'Restaurant software in France: 2026 prices',
    description:
      'Restaurant software in France: 2026 prices (Lightspeed, SumUp, Combo, Koust, Zenchef…), a free 6-question test and a free temperature log template.',
    inLanguage: 'en',
    schemaAbout:
      'Management software for restaurants in France (till, staff scheduling, purchasing and stock, bookings)',
  },
  breadcrumbLabel: 'Restaurant software',
  shareImage: {
    titleLines: ['Which software for', 'your restaurant?'],
    highlight: 'restaurant',
    subtitle: 'Six questions, 2026 prices of the restaurant software sold in France and a free temperature log',
    badge: 'Free test, in 2 minutes',
    icon: 'receipt',
    alt: 'Which software for your restaurant? Free 6-question test, 2026 prices of till, scheduling, stock and booking software in France, and a temperature log template, on dibodev.fr',
  },
  hero: {
    titleBefore: 'Which software for your ',
    titleHighlight: 'restaurant',
    titleAfter: '?',
    description:
      'Answer six questions about your team, your venues and what takes up your time. Table service, takeaway or central kitchen, based on the French market the test tells you which software to choose for the till, staff scheduling, purchasing and stock, bookings and the morning figures, and how much to budget.',
    reassurances: ['2 minutes', 'No sign-up, no email', 'Instant result'],
    authorIntro: 'Test designed by',
    authorBio:
      'a business software developer near Rennes, France. At Kodeva I built from scratch time-tracking software, still used by small and mid-sized companies.',
    updatedAt: RESTAURANT_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'software',
    eyebrow: '2026 public prices',
    title: 'Restaurant software sold in France and its prices',
    intro:
      'The prices the publishers show on their own websites, for the four tools a restaurant most often puts together: the till, staff scheduling, purchasing and stock, and bookings. Each one does its own part well; it is up to you to check that they talk to each other.',
    productColumnLabel: 'Software',
    coverageColumnLabel: 'What it handles',
    priceColumnLabel: 'Public price',
    products: [
      {
        name: 'Lightspeed Restaurant (till)',
        coverage:
          'Till, sales tracking app, reports and AI assistant (Basic); QR code ordering and management of stock, orders and costed recipes (Core); takeaway, delivery, loyalty and gift cards (Pro); handheld till, kitchen display and bookings as extras',
        price: '€89 to €249 per month',
        priceCondition:
          'Basic €89 (1 till), Core €159 (2 tills), Pro €249 (3 tills); extra till €49; VAT treatment not stated; no commitment or trial shown',
      },
      {
        name: 'SumUp (till)',
        coverage:
          'Free till software: catalogue, orders, split payments, real-time stock, kitchen display can be connected; Caisse Plus: floor plan and tables, orders sent straight to the kitchen, QR code ordering, cash book, costs and margins, accounting links',
        price: 'Free or €49 excl. VAT per month',
        priceCondition:
          'Caisse Plus €49 excl. VAT per month or €588 per year; payment fees on top (1.75% without a payment plan); Caisse Plus commitment not stated',
      },
      {
        name: 'Combo (scheduling)',
        coverage:
          'Shared schedule, hours tracking, productivity ratios, payroll export and till link (Time); attendance sheets signed online, leave, hours averaging, accounting export (People); time clock as an option',
        price: 'From €68 per month per venue',
        priceCondition:
          'Time from €68, People from €89 per venue per month; time clock €2 per employee per month; VAT treatment not stated; free trial (length not shown)',
      },
      {
        name: 'Skello (scheduling)',
        coverage:
          'Compliant schedule, time and absences, payroll variables and staff app (Planning); clocking in on a tablet, phone or computer (Badgeuse); both (Duo); forecasts and automatic scheduling in Max',
        price: '€59 to €129 per month',
        priceCondition:
          '“From” prices: Badgeuse €59 or €89, Planning €79 or €109, Duo €99 or €129; VAT treatment and unit not stated; 10% off with a yearly commitment; 14-day trial',
      },
      {
        name: 'Koust (purchasing and stock)',
        coverage:
          'Recipe cards, stock counts, gap between theoretical and actual stock, till link, invoice scans (Essentiel); profitability, menu engineering, production planning (Professionnel); multi-site reporting, transfers, sales forecasts (Entreprise)',
        price: '€80 to €210 per month per site',
        priceCondition:
          '€80, €130 or €180 per month per site with a yearly commitment, €90, €150 or €210 month to month; Hygiene and traceability option €38 per month; VAT treatment not stated; 14-day trial, no setup fee',
      },
      {
        name: 'Yokitup (purchasing and stock)',
        coverage:
          'Stock counts, recipe cards, allergens and cost prices (Lite); supplier orders, forecasts, waste, production kitchens and analysis (Offre complète)',
        price: 'Free or €159 per month per site',
        priceCondition:
          'Lite free for independent restaurants, Offre complète €159 per month per site; no commitment; VAT treatment not stated',
      },
      {
        name: 'Zenchef (bookings)',
        coverage:
          'Bookings from your website and Google, no commission per cover, phone booking assistance, reviews (Reserve); table plan and waiting list (Manage); email campaigns, advanced customer file, several restaurants (Grow)',
        price: '€129 to €249 per month',
        priceCondition:
          'Reserve €129, Manage €169, Grow €249 per month (€1,548 to €2,988 per year); one-year minimum commitment; options from €19 to €99 per month; VAT treatment not stated',
      },
      {
        name: 'Zelty, L’Addition, Popina, Inpulse, TheFork Manager',
        coverage:
          'Restaurant till (Zelty, L’Addition, Popina); purchasing, stock and forecasts (Inpulse); bookings (TheFork Manager, with a commission on the average spend of each customer it brings and a €400 setup fee shown)',
        price: 'On quote',
        priceCondition: 'Subscription price not published on the publisher’s page',
      },
    ],
    calloutEmphasizedIntro: 'Before signing:',
    calloutText:
      'run a real week through the software. An evening service rung up with split bills and delivery orders, the till close-out exported to your accounts, the weekly schedule with the hours actually worked, a supplier order checked on delivery, a stock count, and at the end the food cost and payroll of the week, without copying anything by hand.',
    calloutFootnote: 'Prices checked on 13 December 2026 on the publishers’ pricing pages. Non-exhaustive list.',
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'France in 2026',
    title:
      'Till, hygiene, allergens, price display, hours: what your restaurant software must handle in France in 2026',
    intro:
      'Secure till, hygiene training, allergens, price display, team hours, e-invoicing: in a French restaurant, the rules go through the till, the menu, the schedule and your invoices. Good software keeps track of them for you.',
    facts: [
      {
        contextLabel: 'French Tax Code, article 286',
        title: 'A secure till, certified or covered by the publisher’s statement',
        text: 'If you are registered for VAT and record your customers’ payments in till software or a till system, it meets four conditions: data that cannot be altered, secured, kept and archived. You prove it with a certificate from an accredited body or with the publisher’s individual statement: the 2026 finance law restored this statement, which was due to end on 31 August 2026. Businesses under the VAT exemption threshold (franchise en base) are not concerned.',
        sourceName: CASH_REGISTER_SOFTWARE_SOURCE.name,
        sourceUrl: CASH_REGISTER_SOFTWARE_SOURCE.url,
      },
      {
        contextLabel: 'French Rural Code, article L233-4',
        title: 'One person trained in food hygiene in each restaurant',
        text: 'Everyone who handles food is trained in good hygiene practice. In a commercial restaurant, at least one person on the premises has also taken a specific 14-hour course with a body approved by the regional prefect, unless they have 3 years of experience as a manager or operator, or a diploma on the official list. One person in the company, trained in the HACCP method, keeps the internal procedures or applies the sector’s good hygiene practice guide.',
        sourceName: FOOD_HYGIENE_TRAINING_SOURCE.name,
        sourceUrl: FOOD_HYGIENE_TRAINING_SOURCE.url,
      },
      {
        contextLabel: 'French Consumer Code, R412-12 to R412-16',
        title: 'The 14 allergens, in writing',
        text: 'For each dish served, customers can read, directly and freely, which of the 14 listed allergens it contains: gluten, crustaceans, eggs, fish, peanuts, soy, milk, tree nuts, celery, mustard, sesame, sulphites, lupin and molluscs. A board, an allergen book or a note on the menu: the medium is free, written information is compulsory.',
        sourceName: ALLERGEN_INFORMATION_SOURCE.name,
        sourceUrl: ALLERGEN_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'Order of 27 March 1987',
        title: 'Prices outside and inside, the origin of meat stated',
        text: 'Outside, throughout service and at least from 11:30 am and 6 pm, the set menus or the menu of the day and the price of five wines (or five drinks). Inside, the same menus, the words “Prix service compris” (service included) and whether drinks are included; never a QR code on its own. The origin of beef, pork, lamb and poultry is stated, and a bill is handed over at the end of the meal.',
        sourceName: RESTAURANT_PRICE_DISPLAY_SOURCE.name,
        sourceUrl: RESTAURANT_PRICE_DISPLAY_SOURCE.url,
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
    title: 'A temperature log and a cleaning plan, ready to fill in',
    description:
      'The cold storage log, morning and evening, over a month, with what to do when a reading is out of range; the cleaning and disinfection plan, area by area, with frequency, product and sign-off. In French: the PDF is printed, and in the Excel file every reading that is too warm is flagged automatically, with a sheet for checking deliveries.',
    items: [
      'Temperature log: 4 fridges or cold rooms, morning and evening, 31 days, target temperature of each unit, corrective action and what happened to the food',
      'Cleaning and disinfection plan: area or equipment, frequency, product and dilution, method, person in charge, weekly sign-off',
      'Official benchmarks: +3 °C for dishes prepared in advance, +4 °C for highly perishable food, −18 °C for deep-frozen food, at least 63 °C for food kept hot',
    ],
    downloads: [
      {
        label: 'Download the PDF template',
        href: RESTAURANT_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: RESTAURANT_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, deviations flagged, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your restaurant. It does not replace your food safety plan or your sector’s good hygiene practice guide.',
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
            text: 'Free to €249 per month for each tool (till, scheduling, stock, bookings), depending on the publisher and the plan',
          },
          { state: 'partial', text: 'Your subscriptions, plus €2,500 to €7,000 paid once' },
          { state: 'partial', text: '€5,000 to €15,000 paid once, plus €100 to €300 per month for maintenance' },
        ],
      },
      {
        label: 'Taking payments, scheduling, bookings',
        cells: [
          { state: 'yes', text: 'Each in its own software' },
          { state: 'yes', text: 'Stay in your current software' },
          { state: 'partial', text: 'The secure till stays a publisher’s, the tool connects to it' },
        ],
      },
      {
        label: 'The big picture: revenue, covers, payroll, food cost',
        cells: [
          { state: 'partial', text: 'In each tool separately, to copy into a spreadsheet' },
          { state: 'yes', text: 'The extension gathers your tools’ figures every morning' },
          { state: 'yes', text: 'One tool, venue by venue' },
        ],
      },
      {
        label: 'Your rules: in-house recipe cards, several venues, central kitchen',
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
          { state: 'partial', text: 'With each publisher, export depending on the software' },
          { state: 'partial', text: 'Split between your software and the extension' },
          { state: 'yes', text: 'Yours, code included' },
        ],
      },
    ],
    rowsShownOnSmallScreens: RESTAURANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: RESTAURANT_PAGE_PROJECT_SLUG,
    screenshotUrl: RESTAURANT_PAGE_SCREENSHOT_URL,
    showBrowserFrame: true,
    eyebrow: 'Already built',
    title: 'Time-tracking software, already in production',
    description:
      'Gest-Time is the working-time software I built from scratch at Kodeva, during my work-study years. Teams enter their hours by project on a tablet, and managers approve them every week. It is not restaurant software. But alongside purchases, the other big cost line of a restaurant is payroll: you read it in each venue’s hours, week after week. Counting those hours, approving them and turning them into reports is what Gest-Time already does.',
    highlights: [
      'Hours entered by project, designed for tablets',
      'Weekly approval, alerts on missing hours',
      'Reporting by project, Excel and PDF exports',
    ],
    linkLabel: 'See the Gest-Time project',
    imageAlt: 'Gest-Time report: hours, absences and travel time by employee and by week, with Excel export',
    browserBarCaption: 'Gest-Time · hours report by employee',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Restaurant software: your questions',
    questions: [
      {
        question: 'How much does restaurant software cost in France?',
        answer:
          'From €0 to €249 per month for each tool, depending on the publisher and the plan. For the till, SumUp has free software and a Caisse Plus plan at €49 excl. VAT per month, Lightspeed Restaurant costs €89 to €249 per month. For scheduling, Combo starts at €68 per month per venue, Skello at €59 per month. For stock, Koust costs €80 to €210 per month per site, Yokitup is free or €159. For bookings, Zenchef costs €129 to €249 per month (prices checked on 13 December 2026, VAT treatment often not stated). A custom extension costs €2,500 to €7,000 paid once, a complete tool €5,000 to €15,000, then €100 to €300 per month for maintenance.',
      },
      {
        question: 'Which till software for a restaurant?',
        answer:
          'Start with the way you serve. Table service needs a floor plan, split bills and orders sent to the kitchen: at SumUp, they are in Caisse Plus (€49 excl. VAT per month); at Lightspeed Restaurant, the handheld till and the kitchen display are extras from the Basic plan (€89 per month). For takeaway, Innovorder shows a Starter plan from €79 per month (1 outlet, hardware excluded), with the kiosk and online ordering in the Growth plan, from €299. Zelty, L’Addition and Popina do not publish their prices. In every case, ask for the publisher’s certificate or statement.',
      },
      {
        question: 'Is there free restaurant software?',
        answer:
          'Yes, for part of the work. SumUp offers free till software (payment fees still apply), and Yokitup Lite is free for independent restaurants: stock counts, recipe cards, allergens and cost prices. Others can be tried for free: 14 days at Skello and at Koust. For hygiene, the free template on this page (temperature log and cleaning plan, as PDF and Excel, in French) is enough to get started.',
      },
      {
        question: 'Does my till software have to be certified in France?',
        answer:
          'If you are registered for VAT and take payments from consumers with till software or a till system, yes: it must guarantee that data cannot be altered and is secured, kept and archived (article 286 of the French Tax Code). You prove it with a certificate from an accredited body or with the publisher’s individual statement, restored by the 2026 finance law (impots.gouv.fr, page modified on 14 October 2026). The French Ministry of the Economy quotes a fine of €7,500 per unit concerned (article 1770 duodecies of the Tax Code). Software developed in-house is covered too.',
      },
      {
        question: 'Which software for staff scheduling and hours?',
        answer:
          'Combo (from €68 per month per venue) and Skello (from €59 per month) are built for restaurants: scheduling, hours actually worked, payroll variables, a time clock as an option at Combo and in the Badgeuse and Duo plans at Skello. Check that the software keeps each person’s daily start and end times and the weekly total: that is what the French Labour Code requires when the team does not work a posted collective schedule (article D3171-8), with one year of retention (article D3171-16).',
      },
      {
        question: 'Which software for stock, recipe cards and food cost?',
        answer:
          'Koust (€80 to €210 per month per site) links recipe cards, stock counts and the till to show the gap between theoretical and actual stock. Yokitup has a free Lite plan and a full plan at €159 per month per site, with orders and forecasts. Melba sells modules at €49 or €99 excl. VAT per month (recipes and sales, stock and orders, traceability). Lightspeed includes stock management in its Core plan (€159 per month), and Inpulse is on quote. The key point: the till’s sales must flow into the stock software on their own.',
      },
      {
        question: 'Which booking software, with or without commission?',
        answer:
          'Zenchef shows “€0 commission per cover” and a subscription of €129 to €249 per month, with a one-year minimum commitment. TheFork Manager does not publish a subscription: its page mentions a commission based on the average spend of each customer it brings and a €400 setup fee. At Lightspeed Restaurant, bookings are a paid extra. Work out what a month of covers costs you with each formula before choosing.',
      },
      {
        question: 'Which hygiene records must a restaurant keep in France?',
        answer:
          'The French Ministry of Agriculture expects at least one probe thermometer, temperature checks of each fridge or cold room at least once a day (or an alarm), continuous recording for freezers holding deep-frozen food, a cleaning and disinfection plan, and a record of each deviation with the action taken and what happened to the food (commercial catering, December 2022 version). Temperature benchmarks: +3 °C for dishes prepared in advance, +4 °C for highly perishable food, +2 °C for minced meat, −18 °C for deep-frozen food. The free template on this page follows these points.',
      },
      {
        question: 'How do you show the origin of meat in a French restaurant?',
        answer:
          'The decree of 13 February 2025 extended to pork, lamb and poultry the obligation that already applied to beef. If the animal was born, raised and slaughtered in the same country, you state that country; otherwise “né: …, élevé: …, abattu: …” (born, raised, slaughtered) with each country (economie.gouv.fr, 18 February 2025). A well-kept recipe card keeps the origin of each meat bought, so you do not have to look for it when writing the menu.',
      },
      {
        question: 'How do you gather the till, scheduling and purchasing figures every morning?',
        answer:
          'With a dashboard that reads your software and sorts everything by venue: revenue, covers, average spend, payroll and food cost, compared with the previous week. It connects to the tools you already have, through an export or their API when the publisher allows it, and changes nothing in the till. A dashboard that reads one or two tools costs €2,500 to €7,000 paid once; it is all explained on my “Custom business dashboard” page.',
      },
      {
        question: 'Can my data be moved from my current software?',
        answer:
          'If your software exports your sales, items, recipe cards and suppliers to Excel or CSV, I import them into the new tool; it is planned in the quote. Check this export option before signing with a publisher.',
      },
    ],
  },
  relatedArticles: {
    title: 'Read next',
    slugs: RESTAURANT_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: 'Not sure which tools suit your restaurant?',
    description:
      'Tell me about your restaurant, your team and your current software in a few lines. I reply within 24 hours, and if off-the-shelf software is enough for you, I will tell you.',
    button: 'Discuss my project',
  },
}
