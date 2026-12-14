import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Outside facts read on 29 November 2026: articles L341-1 and L342-1 of the intellectual property code on Légifrance, the CNIL sheet on web scraping (19 June 2025), the official sites of Prisync, Price2Spy and Lengow (NetRivals).
export const PRICE_MONITORING_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Competitor price tracking at your resellers, custom-built',
    description:
      'Who can build a tool to track your competitors’ prices? Léo Guillaume, freelance developer: automatic readings, dashboard, Excel export. Free opinion in 48 h.',
    serviceName: 'Development of custom competitor price tracking and price monitoring tools',
  },
  breadcrumbLabel: 'Competitor price tracking',
  shareImage: {
    titleLines: ['Tracking your competitors’ prices?', 'A custom-built tool'],
    highlight: 'A custom-built tool',
    subtitle: 'Automatic readings, history, alerts, dashboard and Excel export',
    badge: 'Free first opinion within 48 h',
    alt: 'Tracking your competitors’ prices at your resellers: a custom-built tool, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Tracking your competitors’ prices at your resellers: ',
    titleHighlight1: 'a custom-built tool',
    titlePart2: '',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I work remotely anywhere in France. I build custom tools that read, every day or every week, the prices, promotions and availability of your products and your competitors’ products on your resellers’ websites, then put them in a dashboard with history, alerts and an Excel export. It starts with a free first opinion within 48 hours, by email, with a real trial on a few of your pages; then a quote by options, with a guide price of €5,000 to €15,000 for most custom tools for small and medium businesses.',
    ctaText: 'Ask for a first opinion',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Real trial on your pages before any quote',
      'Code and data in your name',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on your pages, not on a price list',
    intro:
      'I cannot price a price-tracking tool before reading your pages: ten tidy websites cost less than three complicated ones. The first opinion is free, and it includes a real trial. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion and real trial',
        price: 'Free',
        description:
          'You send me your spreadsheet or a few page addresses. Within 48 hours, I tell you by email what can be read, what cannot, and I show you the prices read on a few of your pages. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Simple automation',
        price: 'From €2,500',
        description:
          'This is my starting price for an automation. For example: a short list of pages read at fixed times, and an Excel file that fills itself in, with no dashboard.',
        isHighlighted: false,
      },
      {
        title: 'Custom price tracking tool',
        price: '€5,000 to €15,000',
        description:
          'This is my guide price for most custom business tools for small and medium businesses. Readings by product, reseller and country, history, comparisons, alerts, web dashboard and Excel export. The number of websites and countries sets the price.',
        isHighlighted: false,
        link: { label: 'How I price a custom tool', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Maintenance',
        price: '€100 to €300 per month',
        description:
          'Your resellers’ websites change: one redesigned page, and the tool no longer reads the price. Maintenance is there for that. It is part of the subject, and I price it in the quote from the start.',
        isHighlighted: false,
      },
    ],
    notes: [
      'These are guide prices, not a quote: the price of your tool is written in the quote by options, before any development.',
      'The quote separates what is needed to start (readings, history, export) from what can wait (alerts, other countries, a dashboard in your colours).',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Ask for a first opinion',
    highlightLabel: 'Always the first step',
    toolLinkText: 'See whether public aid can fund my software',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every project',
    title: 'What does not change, whatever the tool',
    intro:
      'A price-tracking tool reads other people’s websites. So it is done with precautions, and they are the same for every project.',
    items: [
      {
        title: 'A real trial before any quote',
        description:
          'I read a few of your real pages before talking about price. You see what the tool reads, and I know what I am pricing.',
      },
      {
        title: 'Nothing is built before your agreement',
        description: 'The first opinion and the trial are free. Work starts when you have said yes to a price.',
      },
      {
        title: 'The terms of each website, checked with you',
        description:
          'Before I propose a reading, I read the terms of use and the robots.txt file of each website, and we go through the list together. A website that refuses leaves the list.',
      },
      {
        title: 'Slow readings, at fixed times',
        description:
          'When a website offers an official file or access, I prefer it. Otherwise the tool reads the pages one by one, slowly, at fixed times, and it stops cleanly when a website refuses.',
      },
      {
        title: 'The code, the data and the access stay yours',
        description:
          'The code, the hosting and the price history are in your name. You can change developer whenever you want, me included.',
      },
      {
        title: 'Written report',
        description:
          'What the tool reads, how often, where the access is, and what to look at when a price is missing, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'who-it-is-for',
    eyebrow: 'Who it is for',
    title: 'Who it is for, and who it is not for',
    intro:
      'A brand, a manufacturer, a wholesaler or an online retailer that reads prices by hand today, in a spreadsheet.',
    items: [
      {
        title: 'You read prices by hand, in a spreadsheet',
        description:
          'Someone opens the resellers’ websites one by one, copies the prices into Excel, and starts again the following week. The spreadsheet has one row per page, and nobody has the time to keep it up to date.',
      },
      {
        title: 'A brand or manufacturer that sells through resellers',
        description:
          'You want to see at what price your products and your competitors’ products are shown at each reseller, which promotions are running, and what is out of stock.',
      },
      {
        title: 'A precise list of resellers, in several countries',
        description:
          'Not all your resellers are on the big marketplaces. The tool follows your own list, page by page, and files the readings by product, by reseller and by country.',
      },
      {
        title: 'A calculation specific to your trade',
        description:
          'Comparing a 250 ml size with a 500 ml size only makes sense at the price per 100 ml. Price per kilo, per litre, per unit in a pack: the tool does the calculation you do today in a spreadsheet column.',
      },
      {
        title: 'A dashboard to show in a meeting',
        description:
          'A web dashboard in your colours, with the history of each price, an alert when a gap goes beyond the threshold you set, and an Excel export for those who prefer the spreadsheet.',
      },
      {
        title: 'What I have already built in this field',
        description:
          'GoupixDex, my own software, reads the prices of trading cards on Cardmarket every day and follows listings on Vinted, eBay and Leboncoin, with stock and margins. I apply the same rules there as here.',
        link: { label: 'See the GoupixDex project page', to: '/en/project/goupixdex' },
      },
      {
        title: 'Not for: thousands of products on the big marketplaces',
        description:
          'For that need, subscription price monitoring software exists, for example Prisync, Price2Spy or NetRivals by Lengow, all three of which present themselves as competitor price tracking software for online retail (official sites read on 29 November 2026). If one of them covers your need, I tell you so in the first opinion.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: forcing a website that refuses, or minute-by-minute readings',
        description:
          'I do not read a website that objects to it, or pages reserved for an account that is not yours. And the tool reads every day or every week, not continuously.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it goes',
    title: 'Four steps, from your spreadsheet to the dashboard',
    intro: 'You can stop after each step. Your spreadsheet stays in use during all the work.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You send me your spreadsheet, or the list of pages you follow. I answer by email: what can be read, what raises a question, and whether off-the-shelf software would be enough.',
      },
      {
        label: 'Real trial',
        title: 'A few of your pages, for real',
        description:
          'I read a few pages from your list and send you the result. We check the terms of each website together, and we set aside those that refuse.',
      },
      {
        label: 'Quote',
        title: 'A quote by options',
        description:
          'Readings, history and export first; alerts, other countries and a dashboard in your colours as options. Each line has its price, maintenance included, and you choose.',
      },
      {
        label: 'Development',
        title: 'Launch, report, then follow-up',
        description:
          'I build, you compare the first readings with your spreadsheet, and I put the tool online when the figures match. You receive a written report. After that, maintenance repairs the readings when a website changes.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Who can build me a tool to track my competitors’ prices at my resellers?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, builds this kind of tool remotely, anywhere in France. The tool reads, every day or every week, the prices, promotions and availability on your list of pages, files them by product, reseller and country, keeps the history and alerts you about a gap. Everything is read in a web dashboard, with an Excel export. The first opinion is free within 48 hours, with a real trial on a few of your pages before any quote.',
      },
      {
        question: 'How much does a custom competitor price tracking tool cost?',
        answer:
          'It depends on the number of websites, countries and what you want to see, and I only know after the trial on your pages. To give you an idea, here are the prices shown on this site: an automation starts at €2,500, and most custom business tools for small and medium businesses cost €5,000 to €15,000. Maintenance costs €100 to €300 per month. Your price is written in a quote by options, before any development.',
      },
      {
        question: 'Do I need a custom tool or subscription price monitoring software?',
        answer:
          'If you follow thousands of products on big marketplaces, subscription software is often the right choice: Prisync, Price2Spy or NetRivals by Lengow present themselves as competitor price tracking software for online retail (official sites read on 29 November 2026). A custom tool is justified in three cases: a precise list of resellers and countries, a calculation specific to your trade such as the price per 100 ml, or a dashboard in your colours. In the first opinion, I tell you which of the two suits you, even if the answer is “take a subscription”.',
      },
      {
        question: 'Is it legal to read the prices shown on my resellers’ websites?',
        answer:
          'In French law, it depends on each website, and I am not a lawyer. Two texts are worth knowing. Articles L341-1 and L342-1 of the French intellectual property code (read on Légifrance on 29 November 2026) protect the producer of a database that required a substantial investment: the producer may prohibit the extraction or reuse of a “qualitatively or quantitatively substantial part” of its content. The CNIL, the French data protection authority, in its sheet on web scraping (published on 19 June 2025, read on 29 November 2026, written about personal data and AI systems), points out that scraping may be prohibited by other regulations and asks to exclude websites that clearly object to it. That is why I read the terms of use and the robots.txt file of each website with you before I propose a reading, and why the tool only reads prices, promotions and availability, never information about people. If you have a doubt about a website, see a lawyer before adding it to the list.',
      },
      {
        question: 'What happens when a reseller’s website changes or refuses the reading?',
        answer:
          'When a reseller redesigns its product page, the tool no longer finds the price in the same place. The tool reports it instead of saving a wrong price, and I fix the reading: that is the job of maintenance, €100 to €300 per month. When a website refuses the reading, the tool stops cleanly on that website and tells you. I do not try to get through anyway: we look for an official file or access, otherwise that reseller stays followed by hand.',
      },
      {
        question: 'Can the tool follow several countries and compare at the price per 100 ml or per kilo?',
        answer:
          'Yes, and it is one of the reasons to go custom. Each reading is filed by product, by reseller and by country, and the tool brings each price back to the unit you choose: per 100 ml, per kilo, per piece in a pack. The calculation rules are written with you, from the columns of your current spreadsheet.',
      },
      {
        question: 'Can we keep our Excel file?',
        answer:
          'Yes. Your spreadsheet is the starting point: the list of pages, the products, the resellers and your formulas. The dashboard has an Excel export, so you can keep working in the spreadsheet when it is more convenient. What changes is that nobody copies prices by hand any more.',
      },
      {
        question: 'Have you already built a price-reading tool?',
        answer:
          'Yes: GoupixDex, my own software. GoupixDex reads the prices of trading cards on Cardmarket every day and follows listings on Vinted, eBay and Leboncoin, with stock and margins. I kept four rules from it: prefer the official file or access of a website when there is one, read pages slowly and at fixed times, stop cleanly when a website refuses, and keep the history.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only remotely. I am in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone afterwards. I do not work on site: for a price tracking tool, everything is done with your list of pages and an access to the dashboard.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before deciding',
    intro:
      'Off-the-shelf or custom software, the price of software, when to leave Excel, freelancer or agency: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Send me your spreadsheet or a few page addresses',
    description:
      'Free first opinion within 48 hours, by email, with a real trial on a few of your pages. Then a quote by options, and nothing is built before you agree on a price.',
    button: 'Ask for a first opinion',
  },
  mobileContactBar: {
    text: 'Prices to read at your resellers?',
    buttonLabel: 'Ask for a first opinion',
  },
}
