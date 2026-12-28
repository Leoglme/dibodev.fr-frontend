import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 6 December 2026: php.net "Supported Versions", cybermalveillance.gouv.fr guides on updates and backups (see `MAINTENANCE_SERVICE_OFFICIAL_SOURCES`).
export const MAINTENANCE_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can maintain my website or app, and what does it cost?',
    description:
      'Who can maintain your website or app? Léo Guillaume (Dibodev), remotely, for €100 to €300 per month. Free first opinion within 48 hours.',
    serviceName: 'Monthly maintenance of websites and applications',
  },
  breadcrumbLabel: 'Website or app maintenance',
  shareImage: {
    titleLines: ['Who looks after your website?', 'I do, every month'],
    highlight: 'I do, every month',
    subtitle: 'Updates, backups, monitoring and fixes',
    badge: '€100 to €300 per month',
    alt: 'Who looks after your website or app? Léo Guillaume does, every month, remotely, for €100 to €300 per month',
  },
  hero: {
    titlePart1: 'Who can maintain my website or my application? ',
    titleHighlight1: 'I look after it every month',
    titlePart2: ', for €100 to €300',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I work remotely anywhere in France. I look after your website or your application over time: every month, I run the updates, check the backups, keep an eye on it and fix what breaks. It starts with a free first opinion within 48 hours, by email; then maintenance costs €100 to €300 per month depending on what there is to look after, and nothing is changed before you agree on a price.',
    ctaText: 'Ask for a first opinion',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Monthly price written before we start',
      'Access and code in your name',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'A monthly price, based on what there is to look after',
    intro:
      'An up-to-date brochure website does not need the same care as a business tool used every day. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your website or application. Within 48 hours, I tell you by email what I can see from the outside: what it is built with, whether it is up to date, and what a monthly follow-up should cover. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Maintenance of a custom website or tool',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Hosting, backups, updates and fixes. Larger changes are priced separately. The price depends on what there is to look after.',
        isHighlighted: false,
      },
      {
        title: 'Monthly follow-up of an updated website',
        price: '€100 per month excl. VAT',
        description: 'Monthly updates and monitoring, after a PHP, WordPress or Joomla update. No minimum term.',
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Catch-up update before the follow-up',
        price: '€190 or €390 excl. VAT',
        priceIncludingTax: '€228 or €468 incl. VAT',
        description:
          'When the site has fallen behind, we bring it up to date once before looking after it: PHP and WordPress update, €190 for a brochure website, €390 for an online shop or a busy site. Off-server backup, test on a copy, written report.',
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
    ],
    notes: [
      'What maintenance does not cover: a new feature, a major change or a redesign. These are priced separately, in a quote, before any work starts.',
      'These are guide prices, not a quote: the monthly price of your maintenance is written in the quote by options, before any work.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Ask for a first opinion',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Test my website for free first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every maintenance plan',
    title: 'What stays the same, whatever the plan',
    intro: 'Maintenance is work you do not see when it is done well. Hence these rules, written in black and white.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description:
          'The first opinion only reads what is in place. Maintenance starts once you have said yes to a monthly price and to the list of what it covers.',
      },
      {
        title: 'Backups stored elsewhere',
        description: 'Files and database copied somewhere other than the website server, and checked every month.',
      },
      {
        title: 'Updates checked',
        description:
          'A backup before every update, then a check of the pages and the forms. Tricky updates go through a copy first.',
      },
      {
        title: 'The access and the code stay yours',
        description:
          'Domain name, hosting, admin area, code: everything is in your name. Maintenance is not compulsory, and you can change developer whenever you want, me included.',
      },
      {
        title: 'What is outside the plan is said beforehand',
        description:
          'If a request goes beyond maintenance, I tell you and send you a quote. Nothing extra is billed without your agreement.',
      },
      {
        title: 'Written report',
        description: 'What was updated, what was fixed and what to keep an eye on, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business, a self-employed professional or an association, with a website or a tool used every day that nobody follows closely.',
    items: [
      {
        title: 'A WordPress or Joomla site nobody updates',
        description:
          'The site runs, but nobody does the updates. In the study I ran on 19,854 French town hall websites (collected on 15 and 16 November 2026), 35.6% of the 4,887 sites that show their PHP version run a version that no longer receives security fixes.',
        link: { label: 'Read the town hall websites study', to: '/en/french-town-hall-websites-study' },
      },
      {
        title: 'A website that has just been updated',
        description:
          'After a PHP, WordPress or Joomla update, the €100 monthly follow-up keeps the site up to date every month, so you do not end up back at square one two years later.',
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'A custom business tool or application',
        description:
          'Management software, a customer area, a booking tool. Three business applications I wrote at Kodeva between 2020 and 2022 are still in production in small and medium businesses: I know what a tool that has to last for years needs.',
      },
      {
        title: 'An application used by customers',
        description:
          'From 2023 to 2025, I worked at Izidoor, an online booking software adopted by around thirty organisations. When customers use a tool every day, an update is prepared and checked.',
      },
      {
        title: 'Your developer no longer answers',
        description:
          'If nobody has the access or the code any more, the website or application has to be taken over first. Maintenance comes after.',
        link: { label: 'The website or app takeover page', to: '/en/website-app-takeover' },
      },
      {
        title: 'Not for: a site built with an online website builder',
        description:
          'With Wix, Jimdo or another online website builder, the provider handles the technical updates. You do not need me for that.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: night and weekend on-call',
        description:
          'I do not promise work at night or at weekends, nor repairs within the hour. A large platform that needs this should go to a team that provides on-call cover.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: on-site work',
        description:
          'I do not work on site. Everything is done remotely, with the access, by email first, then by phone.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it goes',
    title: 'Four steps, from your message to the monthly follow-up',
    intro: 'You can stop after each step. Your site stays online during the whole work.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You send me the link. I look at what can be seen from the outside and I answer by email: what it is built with, whether it is up to date, what is urgent.',
      },
      {
        label: 'Review',
        title: 'Access, backup, reading',
        description:
          'You give me the access, in your name. I make an off-server backup, then I look at the versions, the extensions and what is likely to break.',
      },
      {
        label: 'Catch-up',
        title: 'Only if the site has fallen behind',
        description:
          'If the site is too far behind to be looked after as it is, we bring it up to date once: €190 or €390 for a website, on quote for a custom tool.',
      },
      {
        label: 'Every month',
        title: 'Updates, backups, report',
        description:
          'The monthly price and what it covers are written before we start. Then, every month, I update, check the backups, fix, and you receive a written report.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write',
    questions: [
      {
        question: 'Who can maintain my website or my application?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, does it remotely for businesses all over France. I look after WordPress and Joomla sites, PHP websites and custom applications written with Nuxt and Vue.js, TypeScript and Node.js, Python or .NET. Every month, I run the updates, check the backups, keep an eye on the site and fix what breaks. The first opinion is free, within 48 hours, by email.',
      },
      {
        question: 'How much does website maintenance cost per month?',
        answer:
          'At Dibodev, maintenance of a custom website or tool costs €100 to €300 per month, depending on what there is to look after. After a PHP, WordPress or Joomla update, the monthly follow-up costs €100 per month, with no minimum term. If the site first has to be brought up to date, the PHP and WordPress update costs €190 for a brochure website and €390 for an online shop or a busy site. Prices exclude VAT (20% in France).',
      },
      {
        question: 'What does a maintenance plan include, and what does it not include?',
        answer:
          'Maintenance includes hosting, backups, updates and fixes, with a written report. It does not include a new feature, a major change or a redesign: these are priced separately, in a quote, before any work starts. The exact list of what your plan covers is written before we start.',
      },
      {
        question: 'Does a small website really need maintenance?',
        answer:
          'Not necessarily every month, but a site that is never updated ends up running on software without fixes. According to php.net (“Supported Versions” page, read on 6 December 2026), PHP 8.2 receives no more security fixes after 31 December 2026. In my study of 19,854 French town hall websites, 9.3% of the sites that show their PHP version run PHP 8.2. Cybermalveillance.gouv.fr, the French national assistance service for victims of cybercrime, points out that everyday software has security flaws and that updates are there to fix them.',
      },
      {
        question: 'My site has not been updated for years: can we still start maintenance?',
        answer:
          'Yes, but we start by bringing it up to date once. For a WordPress site, it costs €190 for a brochure website and €390 for an online shop or a busy site, with an off-server backup, a test on a copy and a written report. For a custom tool, the price is on quote. Then the monthly follow-up keeps the site up to date.',
      },
      {
        question: 'What happens if my website goes down?',
        answer:
          'I first check whether the problem comes from the site or from the host: the free “Is your web host down?” tool on this site shows the status announced by six hosts. If it is the site, I repair it, and the backup lets us go back to a state that worked. Cybermalveillance.gouv.fr also advises keeping a backup in a different place from the original data and checking that it can be restored. Nobody can promise zero downtime; I do not provide night or weekend on-call.',
      },
      {
        question: 'Can I stop the maintenance, or change provider?',
        answer:
          'Yes. The monthly follow-up of an updated website has no minimum term. The access and the code are in your name, and the written report says where everything is: you can take things back, or hand the site to someone else, whenever you want.',
      },
      {
        question: 'My site is built with Wix or Jimdo: do I need maintenance?',
        answer:
          'For the technical side, no: with an online website builder, the provider handles the updates. You still have to keep your texts and your information up to date. The maintenance I offer is for websites and applications whose code and hosting you have.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, and only remotely. I am in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, then by phone. I do not work on site: for a website or an application, everything is done with the access.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before deciding',
    intro:
      'End of PHP 8.2, hosts dropping old versions, backups, hacked sites, freelancer or agency: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Send me the link to your website or application',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options with the monthly price, and nothing is changed before you agree.',
    button: 'Ask for a first opinion',
  },
  mobileContactBar: {
    text: 'A website or an app to look after?',
    buttonLabel: 'Ask for a first opinion',
  },
}
