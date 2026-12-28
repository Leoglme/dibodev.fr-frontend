import type { DibodevFrenchSalesDates2027PageContent } from '~/core/types/DibodevFrenchSalesDates2027Page'
import {
  SALES_DATES_SOURCE,
  SALES_REFERENCE_PRICE_SOURCE,
  SALES_RULES_SOURCE,
  SALES_STOCK_SOURCE,
  SALES_TERRITORIES_SOURCE,
  SALES_TERRITORY_RULES_SOURCE,
} from '~/core/constants/frenchSalesDates2027/pageShared'
import { NBSP } from '~/core/constants/typography'

/** English content of the 2027 French sales page; official pages read on 28 December 2026. */
export const FRENCH_SALES_DATES_2027_PAGE_CONTENT_EN: DibodevFrenchSalesDates2027PageContent = {
  meta: {
    title: 'When are the French sales in 2027? Winter and summer dates',
    description: `French winter sales 2027: 6${NBSP}January to 9${NBSP}February. Summer sales from 23${NBSP}June. Local dates and the rules for an online shop that sells in France.`,
    inLanguage: 'en-GB',
    schemaAbout: 'Dates and rules of the winter and summer sales in France in 2027, for retailers',
  },
  breadcrumbLabel: 'French sales 2027',
  hero: {
    titlePart1: 'French sales 2027: ',
    titleHighlight: 'winter and summer dates',
    titlePart2: '',
    description: `The winter sales run from Wednesday 6${NBSP}January, 8${NBSP}am, to Tuesday 9${NBSP}February 2027. Under the official rule, the summer sales will run from Wednesday 23${NBSP}June to Tuesday 20${NBSP}July.\n\nThis page is for retailers who sell in France: the local dates, the rules to follow and what to check on your online shop.`,
    cta: 'See the dates',
    ctaSecondary: 'Download the 2027 calendar',
    reassurances: [`Dates checked on 28${NBSP}December 2026`, 'Official sources linked', 'Online shops included'],
    stats: [
      { value: `6${NBSP}January`, label: `start of the winter sales, at 8${NBSP}am` },
      { value: `9${NBSP}February`, label: 'end of the winter sales' },
      { value: `23${NBSP}June`, label: 'start of the summer sales' },
    ],
  },
  weekCountTemplate: `{count}${NBSP}weeks`,
  nationalPeriods: {
    eyebrow: 'The dates',
    title: 'The two sales periods in France in 2027',
    intro:
      'In France, the law sets when shops may hold “soldes”. These dates apply in most of the country and to every online shop.',
    seasonColumnLabel: 'Sales',
    startColumnLabel: 'Start in 2027',
    endColumnLabel: 'Last day, included',
    durationColumnLabel: 'Length',
    openingTimeNote: `At 8${NBSP}am, French time`,
    items: {
      winter: { name: 'Winter sales', durationNote: 'One week longer than usual' },
      summer: { name: 'Summer sales', durationNote: 'Dates worked out from the official rule' },
    },
    callout: {
      emphasizedIntro: `The last day is 9${NBSP}February, not 2${NBSP}February:`,
      text: `a government order of 22${NBSP}December 2026 made the 2027 winter sales one week longer, as an exception. Calendars written before that date still show 2${NBSP}February.`,
      footnote: `The French administration’s website does not show the summer 2027 dates yet. The rule is the last Wednesday of June, or the Wednesday before if it falls after the 28th. In 2027 the last Wednesday is the 30th, so the sales start on the 23rd. The last day may still change: an order can extend the period, as it did this winter.`,
    },
  },
  territories: {
    eyebrow: 'Local dates',
    title: 'Where the 2027 sales dates are different',
    intro: 'These dates are for physical shops. An online shop always follows the national dates.',
    nameColumnLabel: 'Area',
    winterColumnLabel: 'Winter sales 2027',
    summerColumnLabel: 'Summer sales 2027',
    nationalDatesLabel: 'National dates',
    publishedDatesNoteTemplate: `{count}${NBSP}weeks, official dates`,
    calculatedDatesNoteTemplate: `{count}${NBSP}weeks, calculated dates`,
    items: {
      lorraine: 'Meurthe-et-Moselle (54), Meuse (55), Moselle (57) and Vosges (88)',
      corsica: 'Corsica (2A and 2B)',
      guadeloupe: 'Guadeloupe (971)',
      martinique: 'Martinique (972)',
      reunion: 'Réunion (974)',
      saintPierreAndMiquelon: 'Saint Pierre and Miquelon (975)',
      saintBarthelemyAndSaintMartin: 'Saint Barthélemy (977) and Saint Martin (978)',
    },
    callout: {
      emphasizedIntro: 'What is official and what is calculated:',
      text: `the dates marked “official dates” are published by the French Ministry of the Economy, first and last day. The other summer dates are calculated from the annex to the order of 27${NBSP}May 2019, which sets the first day in each territory. The administration does not show them yet.`,
      footnote:
        'On Réunion, the summer sales come before the winter sales, and they are the ones that were extended. French Guiana and Mayotte are not in that annex: the national dates apply there.',
    },
  },
  rules: {
    eyebrow: 'The rules',
    title: 'What a shop must respect during the French sales',
    intro: 'The rules are the same in a shop and online. Here is what they change on your website.',
    nameColumnLabel: 'Subject',
    ruleColumnLabel: 'The rule',
    onlineShopColumnLabel: 'On your online shop',
    items: {
      openingTime: {
        name: 'Dates and time',
        rule: `The sales start at 8${NBSP}am on the first day. The word “soldes” is forbidden outside the official periods.`,
        onlineShop: `National dates, wherever your company is based. No order at the sale price before 8${NBSP}am: schedule the price change.`,
      },
      stockAge: {
        name: 'Which products',
        rule: 'The product must have been on sale, and paid for to your supplier, for at least one month before the sales start.',
        onlineShop: 'Sort your products by arrival date and take the newest ones off the sales list.',
      },
      restocking: {
        name: 'Restocking',
        rule: 'You may not buy new stock during the sales to sell it at the sale price.',
        onlineShop: 'Show the real stock and block orders for a sale item that has run out.',
      },
      referencePrice: {
        name: 'Previous price',
        rule: `It is the lowest price you charged in the 30${NBSP}days before the reduction. If you cut prices in several steps, keep the price from before the first cut.`,
        onlineShop: `Check the crossed-out price your shop displays. Keep a record of your prices over the last 30${NBSP}days.`,
      },
      priceDisplay: {
        name: 'Display',
        rule: 'Customers must see the reduced price and the previous price, and be able to tell sale items from the others. Your advertising must give the start date and the type of products on sale.',
        onlineShop: 'A separate “soldes” section is enough to keep the items apart.',
      },
      resaleAtLoss: {
        name: 'Selling at a loss',
        rule: 'It is allowed during the sales. For an ordinary promotion it stays forbidden, with some exceptions.',
        onlineShop:
          'Put the normal prices back on the evening of the last day, starting with those below your purchase price.',
      },
      guaranteesAndReturns: {
        name: 'Guarantees and returns',
        rule: 'A sale item keeps the same legal guarantees as any other, for faulty goods and hidden defects.',
        onlineShop: `The customer has 14${NBSP}days to change their mind, even on a sale item. Since 19${NBSP}June 2026, they must be able to withdraw directly on the website.`,
      },
    },
    callout: {
      emphasizedIntro: 'What you risk:',
      text: 'using the word “soldes” outside the periods, or holding sales on stock less than a month old, can cost a fine of €15,000 for a sole trader and €75,000 for a company.',
      footnote:
        'An inflated previous price counts as a misleading practice, with heavier penalties. This page informs, it does not replace legal advice.',
    },
  },
  shopChecklist: {
    eyebrow: 'To check before the first day',
    title: 'Is your online shop ready?',
    items: {
      speed: {
        label: 'Speed',
        title: 'The shop opens quickly on a phone',
        description:
          'Open a product page on mobile data, without wifi. If you wait, so do your customers. Speeding it up costs €390 for an online shop, €190 for a brochure website.',
      },
      phpVersion: {
        label: 'PHP version',
        title: 'The server runs a supported version of PHP',
        description: `PHP${NBSP}8.2 gets no more security fixes after 31${NBSP}December 2026. The update is done on a copy, never the day before the sales. WooCommerce store: €390.`,
      },
      backup: {
        label: 'Backup',
        title: 'There is a recent copy outside the server',
        description:
          'Check its date and try to open it. Make a new one just before you change the prices. Maintenance with backup checks costs €100 to €300 per month.',
      },
      payment: {
        label: 'Payment',
        title: 'A real order goes all the way through',
        description:
          'Buy an item with your own card, on a phone, then refund yourself. Try a discount code too. If the order gets stuck, I repair it remotely, from €190.',
      },
      orderEmails: {
        label: 'Order emails',
        title: 'The confirmation does not land in spam',
        description:
          'Order with a Gmail address, then with an Outlook address, and see where the email arrives. Setting up your domain name costs €90, a fixed price.',
      },
      stock: {
        label: 'Stock',
        title: 'The website and the shop show the same stock',
        description:
          'Count your sale items before opening, so you do not sell the last one twice. Linking your stock software to the shop costs €2,500 to €7,000, after a quote.',
      },
    },
  },
  sources: {
    eyebrow: 'The sources',
    title: 'Where these dates and rules come from',
    intro: 'Each point links to the public page that explains it, in French.',
    facts: [
      {
        contextLabel: 'Winter 2027',
        title: `6${NBSP}January to 9${NBSP}February, over 5${NBSP}weeks`,
        text: `The page was updated on 23${NBSP}December 2026, after the order that extended the winter sales.`,
        sourceName: SALES_DATES_SOURCE.name,
        sourceUrl: SALES_DATES_SOURCE.url,
      },
      {
        contextLabel: 'Summer 2027',
        title: 'The rule that sets the first day',
        text: `The last Wednesday of June at 8${NBSP}am, one week earlier if it falls after the 28th. The sales last 4${NBSP}weeks.`,
        sourceName: SALES_RULES_SOURCE.name,
        sourceUrl: SALES_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Local dates and online sales',
        title: 'The areas with their own dates, and the rule for the web',
        text: 'The page gives the first and last day of the winter sales in each department and overseas territory with its own dates. It says that distance selling follows the national dates, wherever the company is based.',
        sourceName: SALES_TERRITORIES_SOURCE.name,
        sourceUrl: SALES_TERRITORIES_SOURCE.url,
      },
      {
        contextLabel: 'Summer by territory',
        title: `The annex to the order of 27${NBSP}May 2019`,
        text: 'It sets the first day of the summer sales in Corsica (second Wednesday of July), Guadeloupe (last Saturday of September), Martinique (first Thursday of October), Saint Pierre and Miquelon, Saint Barthélemy and Saint Martin.',
        sourceName: SALES_TERRITORY_RULES_SOURCE.name,
        sourceUrl: SALES_TERRITORY_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Stock',
        title: 'One month on sale, and already paid for',
        text: `The page also says that a website cannot take orders before 8${NBSP}am on the first day.`,
        sourceName: SALES_STOCK_SOURCE.name,
        sourceUrl: SALES_STOCK_SOURCE.url,
      },
      {
        contextLabel: 'Previous price',
        title: `The lowest price of the last 30${NBSP}days`,
        text: 'The rule comes from article L112-1-1 of the French Consumer Code. The page also compares sales and promotions.',
        sourceName: SALES_REFERENCE_PRICE_SOURCE.name,
        sourceUrl: SALES_REFERENCE_PRICE_SOURCE.url,
      },
    ],
    author: {
      emphasizedIntro: 'Who keeps this page:',
      text: 'Léo Guillaume (Dibodev), developer of websites and online shops near Rennes, France.',
      footnote: `Dates and sources checked on 28${NBSP}December 2026.`,
    },
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'French sales 2027: questions from retailers',
    questions: [
      {
        question: 'When are the winter and summer sales in France in 2027?',
        answer: `The winter sales run from Wednesday 6${NBSP}January, 8${NBSP}am, to Tuesday 9${NBSP}February 2027. Under the official rule, the summer sales will run from Wednesday 23${NBSP}June to Tuesday 20${NBSP}July 2027. A few departments and the overseas territories have other dates.`,
      },
      {
        question: 'Which sales dates apply to an online shop that sells in France?',
        answer: `The national dates, wherever the company is based. An online shop run from Nancy starts its winter sales on 6${NBSP}January 2027 at 8${NBSP}am, even though the shops in that city start on 2${NBSP}January.`,
      },
      {
        question: 'Can I choose my own sales dates in France?',
        answer: `No. Retailers used to have a few “floating” weeks of their own, but a law of 18${NBSP}June 2014 ended them on 1${NBSP}January 2015. Outside the two periods you can run a promotion, without using the word “soldes”.`,
      },
      {
        question: 'What is the difference between “soldes”, a promotion and a clearance?',
        answer:
          'The “soldes” happen twice a year, on stock you may not renew, and selling at a loss is allowed. A promotion is possible all year if it stays short and occasional. You may restock, but not sell at a loss, with some exceptions. A clearance offer (“déstockage”) outside the sales periods is a promotion: it cannot be called “soldes”.',
      },
      {
        question: 'Which crossed-out price should I show during the sales?',
        answer: `The lowest price you charged in the 30${NBSP}days before the reduction. If you make a second cut, keep the price from before the first one. For a product raised from €40 to €50 ten days before the sales, the crossed-out price is €40.`,
      },
      {
        question: 'Can I put a product I received last week in the sales?',
        answer: `No. The product must have been on sale and paid for at least one month before the sales start. For 6${NBSP}January 2027, that means by 6${NBSP}December 2026 at the latest.`,
      },
      {
        question: 'Do I have to refund a sale item?',
        answer: `In a shop, no, if the customer simply changes their mind. Online, yes: they have 14${NBSP}days to withdraw, even on a sale item. In both cases, a faulty item keeps its legal guarantees.`,
      },
      {
        question: 'What should I do if my website goes down during the sales?',
        answer:
          'Write down the time and the message on screen, then look at your host’s status page. If the fault is not theirs, think about what changed just before: a plugin, a theme, a PHP version. Keep a copy before you touch the site. I repair broken websites remotely, from €190, with a free first opinion within 24 hours.',
      },
    ],
  },
  contactCta: {
    title: 'Not sure your shop is ready for the sales?',
    description:
      'I am Léo Guillaume (Dibodev). Send me the link to your shop. Within 24 hours, I tell you by email what might cause trouble. This first opinion is free, and nothing is changed before you agree. Prices exclude VAT (20% in France).',
    button: 'Ask for a free opinion',
  },
}
