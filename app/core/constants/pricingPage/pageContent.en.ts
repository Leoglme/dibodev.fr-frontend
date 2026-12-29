import type { DibodevPricingPageContent } from '~/core/types/DibodevPricingPage'

// Every amount is copied from the page that publishes it (see `PRICING_PAGE_LINE_SOURCES`), read again on 29 December 2026.
// The barometer medians are the ones written in `public/llms.txt`.
export const PRICING_PAGE_EN: DibodevPricingPageContent = {
  numberLocale: 'en-GB',
  meta: {
    title: 'Freelance developer prices 2027: websites, software, AI',
    description:
      'All the prices of Léo Guillaume (Dibodev) on 29 December 2026: from €90 for a Gmail business address to €15,000 for custom business software. Free quote.',
    serviceName: 'Websites, custom software and AI automation, updates and takeovers of existing projects',
  },
  breadcrumbLabel: 'Pricing',
  shareImage: {
    titleLines: ['Prices 2027', 'websites, software, AI'],
    highlight: 'Prices 2027',
    subtitle: 'Fixed prices, announced before the work starts',
    badge: 'Free quote',
    alt: '2027 prices of Léo Guillaume, freelance developer: websites, software, AI and one-off jobs, at a fixed price',
  },
  hero: {
    titlePart1: 'Freelance developer prices in 2027: ',
    titleHighlight1: 'websites, software, AI',
    titlePart2: ' and one-off jobs',
    description:
      'I am Léo Guillaume, a freelance developer in Saint-Erblon, near Rennes, France: I work remotely, at a fixed price, and the price is announced before the work starts. Dibodev’s prices go from €90, the starting price for setting up a business address in Gmail, to €15,000, the top of the range for custom business software. At Dibodev, the first conversation and the quote are free, and prices exclude VAT (20% in France).',
    ctaText: 'Ask for a free quote',
    secondaryCtaText: 'See all prices',
    reassurances: ['Price announced before the work', 'First conversation and quote are free', 'Remote work'],
  },
  prices: {
    eyebrow: 'All prices',
    title: 'Dibodev’s prices, family by family',
    intro:
      'This page gathers the prices already shown on the pages of this site. Each line links to the page that details the offer.',
    updatedOnTemplate: 'Prices checked on {date}.',
    nameColumnLabel: 'Service',
    coverageColumnLabel: 'What the price covers',
    priceColumnLabel: 'Price',
    families: [
      {
        anchorId: 'website-work',
        title: 'Work on an existing website',
        intro:
          'At Dibodev, a PHP, WordPress or Joomla update costs €190 for a simple site and €390 for a heavier one, and so does speeding up a slow website. The diagnosis is free, within 24 hours.',
        lines: [
          {
            id: 'phpShowcaseWebsite',
            name: 'PHP and WordPress update, showcase site',
            coverage:
              'Backup off the server, test on a copy, PHP version changed at the host, WordPress, theme and plugins updated, written report.',
            price: '€190 excl. VAT (€228 incl. VAT)',
            priceCondition: 'Fixed price, after a free diagnosis.',
            linkLabel: 'The PHP update offer',
          },
          {
            id: 'phpOnlineShop',
            name: 'PHP update, online shop or heavy site',
            coverage:
              'The showcase site package, plus the many plugins, the payment and delivery modules, and a test of an order and of the forms.',
            price: '€390 excl. VAT (€468 incl. VAT)',
            priceCondition: 'Fixed price, after a free diagnosis.',
            linkLabel: 'The PHP update offer',
          },
          {
            id: 'phpBusinessSoftware',
            name: 'PHP update, business software or intranet',
            coverage:
              'Audit of the code and its dependencies, upgrade of PHP and of the framework, tests on a copy, assisted launch in production.',
            price: 'From €690 excl. VAT',
            priceCondition: 'Quoted after a conversation.',
            linkLabel: 'The PHP update offer',
          },
          {
            id: 'joomlaSimpleUpgrade',
            name: 'Move to Joomla 6, simple upgrade',
            coverage:
              'A Joomla 4 or 5 site whose template and extensions follow Joomla 6: backup, test on a copy, PHP 8.3 then Joomla 6, pages and forms checked, written report.',
            price: '€190 excl. VAT (€228 incl. VAT)',
            priceCondition: 'Fixed price, after a free diagnosis.',
            linkLabel: 'The Joomla offer',
          },
          {
            id: 'joomlaCustomUpgrade',
            name: 'Move to Joomla 6, template or extensions to rework',
            coverage:
              'The basic package, plus the adaptation of a custom-made template, the replacement of the extensions that block, or the clean-up after a known vulnerability.',
            price: '€390 excl. VAT (€468 incl. VAT)',
            priceCondition: 'Joomla 3: price announced after the free diagnosis.',
            linkLabel: 'The Joomla offer',
          },
          {
            id: 'speedUpShowcaseWebsite',
            name: 'Speeding up a slow website, showcase site',
            coverage:
              'Measured on mobile before and after with PageSpeed Insights, compressed images, cache, heavy plugins removed or replaced, copy of the site before anything, written report.',
            price: '€190 excl. VAT (€228 incl. VAT)',
            priceCondition: 'Fixed price, after a free diagnosis. The PHP update, if needed, has its own price.',
            linkLabel: 'The speed-up offer',
          },
          {
            id: 'speedUpOnlineShop',
            name: 'Speeding up a slow website, online shop or heavy site',
            coverage:
              'The showcase site package, plus the many plugins and a test order: the cart and the payment still work with the cache.',
            price: '€390 excl. VAT (€468 incl. VAT)',
            priceCondition: 'Fixed price, after a free diagnosis. The PHP update, if needed, has its own price.',
            linkLabel: 'The speed-up offer',
          },
          {
            id: 'gmailForwarding',
            name: 'Business address in Gmail, with forwarding',
            coverage:
              'Gmail stays free: forwarding created at the host, sending and receiving tests, SPF, DKIM and DMARC records checked, written report.',
            price: 'From €90 excl. VAT (€108 incl. VAT)',
            priceCondition: 'Starting price for one address; the final price is announced after the free diagnosis.',
            linkLabel: 'The business address offer',
          },
          {
            id: 'gmailWorkspace',
            name: 'Business address in Gmail, with Google Workspace',
            coverage:
              'Gmail becomes a business account: domain name verified, addresses recreated, receiving switched to Google, sending authenticated and tested.',
            price: 'From €190 excl. VAT (€228 incl. VAT)',
            priceCondition: 'The Google Workspace subscription is paid separately, to Google.',
            linkLabel: 'The business address offer',
          },
          {
            id: 'emailAuthenticationSetup',
            name: 'Emails in spam: SPF, DKIM and DMARC setup',
            coverage:
              'Everything that sends in your name is listed: a single SPF, DKIM switched on in each software tool, DMARC, test emails and a written report.',
            price: '€90 excl. VAT (€108 incl. VAT)',
            priceCondition: 'Fixed price, after a free first opinion.',
            linkLabel: 'The emails-in-spam offer',
          },
          {
            id: 'websiteRepair',
            name: 'Broken website: remote repair',
            coverage:
              'WordPress critical error, blank page, 500 error: copy of the site off the server, search for the cause, fix and written report.',
            price: 'From €190 excl. VAT (€228 incl. VAT)',
            priceCondition: 'The exact price is written in a quote after the free diagnosis: it depends on the cause.',
            linkLabel: 'The repair offer',
          },
          {
            id: 'hackedWordpress',
            name: 'Hacked WordPress site',
            coverage:
              'Clean-up and securing after a hack: plugins, accounts, files, backups. I first tell you what I see.',
            price: 'On quote',
            priceCondition: 'After a free diagnosis.',
            linkLabel: 'The hacked WordPress clean-up offer',
          },
        ],
      },
      {
        anchorId: 'websites',
        title: 'Websites',
        intro: 'At Dibodev, a template website costs €290, paid once, and a custom showcase website starts at €1,500.',
        lines: [
          {
            id: 'templateWebsite',
            name: 'Template website, by trade',
            coverage:
              'A website built from a template designed for a trade, with your texts, your photos and your contact details. Domain name and hosting included.',
            price: '€290 excl. VAT (€348 incl. VAT)',
            priceCondition: 'Paid once, with no monthly maintenance.',
            linkLabel: 'Websites by trade',
          },
          {
            id: 'customWebsite',
            name: 'Custom showcase website',
            coverage:
              'A showcase site of a few pages, fast and well referenced, that you update yourself. The code belongs to you.',
            price: 'From €1,500 excl. VAT',
            priceCondition: 'Fixed price, written in a free quote.',
            linkLabel: 'The websites and applications offer',
          },
        ],
      },
      {
        anchorId: 'software',
        title: 'Applications and software',
        intro:
          'At Dibodev, custom business software costs €5,000 to €15,000 for most small businesses, and a mobile app starts at €3,500.',
        lines: [
          {
            id: 'mobileApp',
            name: 'Mobile app',
            coverage: 'An iOS and Android app for your field teams or your customers.',
            price: 'From €3,500 excl. VAT',
            priceCondition: 'Fixed price, written in a free quote.',
            linkLabel: 'The mobile app offer',
          },
          {
            id: 'businessSoftware',
            name: 'Business application, custom management software',
            coverage:
              'Scheduling, inventory, quotes and invoices, time tracking, online booking: a tool that replaces the Excel files.',
            price: '€5,000 to €15,000 excl. VAT',
            priceCondition: 'For most small business tools; more for a full platform.',
            linkLabel: 'The business software offer',
          },
          {
            id: 'softwareAddOn',
            name: 'Add-on connected to existing software',
            coverage:
              'A link between two software tools you keep, for example inventory and invoicing: export, automatic import or direct connection.',
            price: '€2,500 to €7,000 excl. VAT',
            priceCondition: 'Paid once, depending on what your two tools allow.',
            linkLabel: 'The offer to connect two software tools',
          },
          {
            id: 'powerAppsApp',
            name: 'App in Power Apps, in your Microsoft 365',
            coverage:
              'A form, team tracking or charts built from your files, with access rights for each person. The app is created in your company’s Microsoft space.',
            price: '€1,500 to €5,000 excl. VAT',
            priceCondition: 'Paid once, Microsoft licences not included.',
            linkLabel: 'The Power Apps developer offer',
          },
        ],
      },
      {
        anchorId: 'ai',
        title: 'AI and automation',
        intro: 'At Dibodev, a custom automation or AI assistant starts at €2,500.',
        lines: [
          {
            id: 'aiAutomation',
            name: 'Automation, AI assistant or small tool',
            coverage: 'A specific need: an automation, a dashboard or an AI integration in an existing tool.',
            price: 'From €2,500 excl. VAT',
            priceCondition: 'Fixed price, written in a free quote.',
            linkLabel: 'The websites and applications offer',
          },
        ],
      },
      {
        anchorId: 'takeover',
        title: 'Taking over an existing project',
        intro:
          'I take over a website or an application written by someone else. The first opinion is free, within 48 hours, and the price of the takeover is written in a quote by options.',
        lines: [
          {
            id: 'takeoverFirstOpinion',
            name: 'First opinion on a website or application to take over',
            coverage:
              'You send the link. I tell you by email what it is built with, where it is hosted, what is urgent and what can wait.',
            price: 'Free',
            priceCondition: 'Within 48 hours, no commitment.',
            linkLabel: 'The takeover offer',
          },
          {
            id: 'takeoverWebsiteUpdate',
            name: 'Website taken over, to be updated',
            coverage:
              'A WordPress or Joomla site, or a PHP version to change: backup off the server, test on a copy, update, written report.',
            price: '€190 to €390 excl. VAT (€228 to €468 incl. VAT)',
            priceCondition: 'Depending on the size of the site and on what blocks.',
            linkLabel: 'The takeover offer',
          },
          {
            id: 'aiAppSecurity',
            name: 'Application built with an AI tool, securing',
            coverage:
              'For an application built with Lovable, Bolt, v0 or Cursor: database access rules, keys removed from the browser, backups, accounts and permissions.',
            price: '€900 to €1,500 excl. VAT',
            priceCondition: 'Three to seven days, after a free audit.',
            linkLabel: 'The AI-built application offer',
          },
          {
            id: 'aiAppTakeover',
            name: 'Application built with an AI tool, takeover and launch',
            coverage: 'Blocking bugs fixed, duplicates removed, tests on the sensitive flows, clean deployment.',
            price: '€2,500 to €6,000 excl. VAT',
            priceCondition: 'Two to four weeks.',
            linkLabel: 'The AI-built application offer',
          },
        ],
      },
      {
        anchorId: 'maintenance',
        title: 'Maintenance',
        intro:
          'Maintenance is not mandatory: the code and the accesses are in your name. At Dibodev, it costs €100 to €300 per month for a custom website or tool.',
        lines: [
          {
            id: 'customMaintenance',
            name: 'Maintenance of a custom website or tool',
            coverage: 'Hosting, backups, updates and fixes. Larger improvements are quoted separately.',
            price: '€100 to €300 per month excl. VAT',
            priceCondition: 'Depending on what there is to follow.',
            linkLabel: 'The maintenance offer',
          },
          {
            id: 'monthlyFollowUp',
            name: 'Monthly follow-up of an updated website',
            coverage: 'Monthly updates and monitoring, after a PHP, WordPress or Joomla update.',
            price: '€100 per month excl. VAT',
            priceCondition: 'No minimum term.',
            linkLabel: 'The PHP update offer',
          },
        ],
      },
    ],
    vatNoteEmphasizedIntro: 'Prices exclude VAT (20% in France).',
    vatNoteText:
      'For the fixed prices of €90, €190, €290 and €390, the price with VAT is written next to it. The first conversation and the quote are free, and all the work is done remotely.',
  },
  included: {
    eyebrow: 'Always included',
    title: 'What is included, whatever the price',
    intro:
      'The same precautions for a €190 job and for custom software: they are the ones the page of each offer already promises.',
    items: [
      {
        title: 'A price announced before the work',
        description:
          'The diagnosis and the first opinion are a reading. The work starts when you have said yes to a price.',
      },
      {
        title: 'Backup before any work',
        description:
          'On a website or an application that already exists, the files and the database are copied somewhere other than the server before anything is touched.',
      },
      {
        title: 'Work on a copy',
        description: 'Updates and fixes are made and checked on a copy, then put online when everything passes.',
      },
      {
        title: 'Written report',
        description: 'What was done, where the accesses are and what will need watching, in plain language.',
      },
      {
        title: 'The code and the accesses in your name',
        description:
          'Domain name, hosting, administration, code: everything is in your name. You can change developer whenever you want, me included.',
      },
      {
        title: 'A single contact',
        description:
          'You talk to the person who designs and builds your tool, from the first message to maintenance. No subcontracting.',
      },
    ],
  },
  quote: {
    eyebrow: 'The quote',
    title: 'How a quote works',
    intro: 'Four steps, and you can stop after each one.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, by email first',
        description:
          'You write to me what you need, or you send me the link of your site. I reply by email: within 24 hours for the diagnosis of an update, within 48 hours for the first opinion on a takeover.',
      },
      {
        label: 'Quote',
        title: 'A free quote, by options',
        description: 'What is urgent, what can wait, what would be a plus: each line has its price, and you choose.',
      },
      {
        label: 'Agreement',
        title: 'Nothing starts before your agreement',
        description:
          'Nothing is changed on your website or your application until you have said yes to a written price.',
      },
      {
        label: 'Work',
        title: 'The work, then the invoice',
        description:
          'For an update or an email setup, the invoice comes once the work is done and is paid by bank transfer. You receive a written report.',
      },
    ],
  },
  market: {
    eyebrow: 'Market landmarks',
    title: 'Where these prices stand on the French market',
    intro:
      'To compare, this site publishes two barometers built from the prices shown by other French providers, with a link to each source.',
    websiteBarometer: {
      title: 'Price of a website',
      description:
        'According to 20 French sources recorded on 1 November 2026, the published medians go from €420 to €950 for a one-page site, from €1,000 to €2,000 for a showcase site of 3 to 6 pages, and from €2,500 to €4,600 for a full site or an online shop.',
      linkLabel: 'The website price barometer',
    },
    softwareBarometer: {
      title: 'Price of custom software',
      description:
        'According to the prices published by 14 French providers, recorded on 11 October 2026, the medians go from €5,000 to €12,500 for a simple tool, from €13,500 to €50,000 for a business application, and from €50,000 to €150,000 for a platform.',
      linkLabel: 'The custom software price barometer',
    },
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'The price questions I am asked',
    questions: [
      {
        question: 'How much does a showcase website cost?',
        answer:
          'At Dibodev, a custom showcase website costs from €1,500, and a template website costs €290, paid once, domain name and hosting included. According to the barometer of 20 French sources recorded on 1 November 2026, the published medians go from €1,000 to €2,000 for a showcase site of 3 to 6 pages. Léo Guillaume announces the price in a free quote, before the work starts.',
      },
      {
        question: 'How much does custom business software cost?',
        answer:
          'At Dibodev, custom business software costs €5,000 to €15,000 for most small businesses, and more for a full platform. A mobile app starts at €3,500. Léo Guillaume works at a fixed price: it is written in a free quote before the project starts.',
      },
      {
        question: 'How much does a PHP update cost?',
        answer:
          'Léo Guillaume (Dibodev) updates PHP remotely for €190 on a WordPress showcase site, €390 on an online shop or a heavy site, and from €690, on quote, for business software. The diagnosis is free, within 24 hours. The backup, the test on a copy and the written report are included.',
      },
      {
        question: 'How much does moving a site to Joomla 6 cost?',
        answer:
          'At Dibodev, moving a Joomla 4 or 5 site to Joomla 6 costs €190 for a simple upgrade, and €390 when a custom-made template also has to be adapted or extensions replaced. For a Joomla 3 site, Léo Guillaume announces the price after a free diagnosis. The look, the content and the forms are kept.',
      },
      {
        question: 'How much does it cost to speed up a slow website?',
        answer:
          'Léo Guillaume (Dibodev) speeds up a website that is too slow on mobile, remotely, for €190 on a showcase site and €390 on an online shop or a heavy site, a fixed price given after a free diagnosis within 24 hours. The price includes measuring before and after with PageSpeed Insights, compressed images, the cache, heavy plugins removed or replaced and a copy of the site before anything. The PHP update, if needed, has its own price.',
      },
      {
        question: 'What is the price of an automation with AI?',
        answer:
          'At Dibodev, a custom automation or AI assistant costs from €2,500. That price is for a specific need: a repetitive task automated, a dashboard or an AI integration in an existing tool. Léo Guillaume prices the project in a free quote, after a first conversation.',
      },
      {
        question: 'How much does taking over an app built with Lovable, Bolt or Cursor cost?',
        answer:
          'Léo Guillaume (Dibodev) secures an application built with an AI tool for €900 to €1,500, and takes it over up to the launch in production for €2,500 to €6,000. The audit is free, with a first opinion within 48 hours.',
      },
      {
        question: 'Are your prices with or without VAT?',
        answer:
          'Dibodev’s prices are shown excluding VAT: since 21 December 2026, French VAT of 20% is added on the quote and on the invoice. For the fixed prices of €90, €190, €290 and €390, the price with VAT is written next to it: €108, €228, €348 and €468. A business in another EU country with a valid VAT number is invoiced without French VAT (reverse charge).',
      },
      {
        question: 'Are there costs after the launch?',
        answer:
          'No imposed costs: at Dibodev, the code and the accesses are in your name, and you can stop everything after delivery. Maintenance is an option, €100 to €300 per month for a custom website or tool (hosting, backups, updates and fixes). After a PHP or Joomla update, the monthly follow-up costs €100 per month, with no minimum term. The €290 template website has no monthly maintenance.',
      },
      {
        question: 'Are your quotes free?',
        answer:
          'Yes. At Dibodev, the first conversation and the quote are free. Léo Guillaume replies by email: a free diagnosis within 24 hours for an update, a free first opinion within 48 hours for the takeover of a website or an application. Nothing starts before you agree on a price.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only remotely. Léo Guillaume (Dibodev) is based in Saint-Erblon, near Rennes, and works with businesses all over France. Exchanges happen by email first, then by phone or video call.',
      },
    ],
  },
  contactCta: {
    title: 'Tell me what you need',
    description:
      'Describe your project or send the link of your site. I reply by email with a free first opinion, then a fixed-price quote: nothing starts before you agree on a price.',
    button: 'Ask for a free quote',
  },
  mobileContactBar: {
    text: 'A price for your project?',
    buttonLabel: 'Ask for a quote',
  },
}
