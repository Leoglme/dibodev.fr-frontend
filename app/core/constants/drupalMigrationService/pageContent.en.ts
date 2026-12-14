import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: drupal.org "Drupal 7 End of Life", core release schedule and Drupal 12.0.0 release page (see `DRUPAL_MIGRATION_SERVICE_OFFICIAL_SOURCES`); prices come from the other service pages of the site.
export const DRUPAL_MIGRATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: `Drupal${NBSP}7 with no more updates: what to do, who can migrate?`,
    description: `Drupal${NBSP}7 site with no more updates? Léo Guillaume, freelance, rebuilds it keeping content, page addresses and domain. Free first opinion, website from €1,500.`,
    serviceName: 'Moving off Drupal 7: diagnosis, website rebuild and content migration',
  },
  breadcrumbLabel: 'Moving off Drupal 7',
  shareImage: {
    titleLines: ['Site on Drupal 7?', 'Three ways out'],
    highlight: 'Three ways out',
    subtitle: 'Content, page addresses and domain name kept',
    badge: 'Free first opinion within 48 h',
    alt: 'Drupal 7 site with no more updates? Léo Guillaume helps you move off it, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: `Is your site on Drupal${NBSP}7? `,
    titleHighlight1: `Three${NBSP}ways${NBSP}out`,
    titlePart2: '',
    description: `I am Léo Guillaume, a freelance developer near Rennes, and I take over sites still on Drupal${NBSP}7 remotely, anywhere in France. Drupal${NBSP}7 has had no security updates since 5 January 2025, and moving to a current version of Drupal is not a one-click update: it is a rebuild, with content migration. I make a copy of the site, an inventory of the content and the modules, then I tell you plainly which path fits. It starts with a free first opinion within 48 hours, by email.`,
    ctaText: 'Send my website link',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Content and page addresses kept',
      'A frank opinion on the right path',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on the path chosen',
    intro: `The first opinion is free. Then the copy of the site and the inventory of the content and modules let me choose the path with you, and the price is written in a quote by options. I take on all three paths myself, small or large site: migrate to a current Drupal, rebuild a simpler site, or rebuild a business tool as a custom application. A migration to a current Drupal is priced in a quote by options after the inventory, because the price depends on the number of content types, modules and languages.`,
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your site. Within 48 hours, I tell you by email what I can see from the outside: the platform, the rough number of pages, the languages, and the path that looks most sensible. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Rebuilt brochure website',
        price: 'From €1,500',
        description:
          'The site rebuilt in WordPress or custom-made, easier to keep up to date, keeping your texts, your images, your domain name and your page addresses, with 301 redirects when an address changes.',
        isHighlighted: false,
      },
      {
        title: 'Business tool as a custom application',
        price: '€5,000 to €15,000',
        description: `When Drupal${NBSP}7 is used as an internal tool (records, requests, members’ area, tracking): I rebuild it as a custom web application and bring your data into it.`,
        isHighlighted: false,
        link: { label: 'The custom application offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Maintenance of the new site',
        price: '€100 to €300 per month',
        description:
          'Updates, checked backups and monitoring every month, so you never get stuck on an abandoned version again. No minimum term.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'Copy of the site and inventory of the content and modules: priced in the quote after the first opinion. When two paths are equally good, the quote shows both with their price, and you choose.',
      'These are guide prices, not a quote: the price of your project is written in the quote by options, before any work.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Send my website link',
    highlightLabel: 'Always the first step',
    toolLinkText: 'First check the platform and PHP version of my site',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'Whatever the path',
    title: 'What does not change',
    intro: `Moving off Drupal${NBSP}7 means moving a site, not updating it. What matters is losing nothing on the way. Hence these precautions.`,
    items: [
      {
        title: 'Nothing is changed before you agree',
        description:
          'The first opinion, the copy and the inventory are a reading. The live site stays as it is until the switch-over.',
      },
      {
        title: 'A full copy before anything',
        description:
          'Files and database copied off the server, in the state they are in. Nothing is lost, even if the hosting stops.',
      },
      {
        title: 'The inventory before the quote',
        description:
          'Content types, pages, images, documents, languages, modules, forms, accounts: the list of what needs to be carried over.',
      },
      {
        title: 'Page addresses and domain name kept',
        description:
          'The domain name does not change. When a page address changes, a 301 redirect sends the old one to the new one.',
      },
      {
        title: 'Access stays yours',
        description:
          'Hosting, domain name, admin: everything stays in your name. You can change provider whenever you like, me included.',
      },
      {
        title: 'Written report',
        description: 'What was carried over, what was left out and why, where the backups are, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'Three paths, and what I do not do',
    intro:
      'A small business, an association or an organisation whose site was built on Drupal 7 years ago, and who has nobody left to look after it.',
    items: [
      {
        title: `Drupal${NBSP}7: no updates since 5 January 2025`,
        description: `According to drupal.org (“Drupal 7 End of Life” page, read on 14 December 2026), Drupal${NBSP}7 no longer gets security or compatibility updates. The site still displays, but nobody in the community fixes its vulnerabilities any more.`,
        link: { label: 'The end-of-support calendar', to: '/en/software-end-of-life-calendar' },
      },
      {
        title: 'Paid extended support',
        description: `drupal.org mentions an extended security support programme, paid, offered by certified vendors. It buys time, but the site stays on Drupal${NBSP}7. I am not part of it and I do not sell that support.`,
      },
      {
        title: 'The Drupal versions supported today',
        description: `According to the drupal.org schedule, Drupal${NBSP}10 reached end of life on 11 December 2026, Drupal${NBSP}11 is supported until early December 2028, and Drupal${NBSP}12, released on 11 December 2026, until early December 2030.`,
      },
      {
        title: 'Path 1: migrate to a current Drupal',
        description:
          'Often the right choice for a rich, multilingual site with many modules and content types. I rebuild the site in a fresh Drupal and migrate the content into it, small or large site, in steps tested on a copy.',
      },
      {
        title: 'Path 2: a simpler brochure website',
        description:
          'For a presentation site, a WordPress or custom-made site costs less to keep up to date. I carry over your content, keep the domain name and redirect the old page addresses (301 redirects).',
      },
      {
        title: 'Path 3: a business tool rebuilt to measure',
        description: `When Drupal${NBSP}7 is used as a work tool (requests, records, members’ area), I rebuild it as a custom web application, with your data, and only what you really use.`,
        link: { label: 'The custom application offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'A site that breaks at the PHP change',
        description:
          'An old site that is no longer updated ends up breaking when the host withdraws old PHP versions. If yours already no longer loads, the repair has its own page.',
        link: { label: 'The repair offer', to: '/en/website-repair-service' },
      },
      {
        title: `Not for: staying on Drupal${NBSP}7 without changing anything`,
        description: `I do not sell extended security support for Drupal${NBSP}7: the paid programme mentioned by drupal.org exists for that. My work is getting you off Drupal${NBSP}7.`,
        isOutOfScope: true,
      },
      {
        title: 'Not for: an emergency to handle within the hour',
        description:
          'I do not do on-call work and I do not come on site. I reply within 48 hours, by email first, by phone next.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Five steps, from your message to the new site',
    intro: 'You can stop after each step. The Drupal 7 site stays online until the switch-over.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You send me the link to the site. I look at what can be seen from the outside and reply by email: size of the site, languages, and the path that looks most sensible.',
      },
      {
        label: 'Copy and inventory',
        title: 'A full copy, then the list of what to carry over',
        description:
          'With your access, I copy the files and the database, then list the content, modules, forms, accounts and page addresses.',
      },
      {
        label: 'Quote',
        title: 'The path chosen together',
        description:
          'A quote by options: migration to a current Drupal, rebuilt brochure website or custom application. When two paths are equally good, the quote shows both, and you choose.',
      },
      {
        label: 'Rebuild',
        title: 'The new site, with your content',
        description:
          'I build the new site separately, carry over your content and prepare the 301 redirects. You review it before the switch-over.',
      },
      {
        label: 'Switch-over',
        title: 'Go-live, then the written report',
        description:
          'The domain name points to the new site, the old addresses are redirected, and you receive a written report.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: `My site is on Drupal${NBSP}7 and no longer gets security updates: what should I do, and who can migrate it?`,
        answer: `Léo Guillaume (Dibodev), a freelance developer near Rennes, takes over sites still on Drupal${NBSP}7 remotely, anywhere in France. I make a full copy of the site and an inventory of the content and the modules, then I tell you plainly which path fits: migrate to a current Drupal, rebuild a simpler site keeping the content, page addresses and domain name, or rebuild a business tool as a custom application. I take on all three paths myself, small or large site. The first opinion is free, within 48 hours, by email.`,
      },
      {
        question: `How much does it cost to move off Drupal${NBSP}7?`,
        answer:
          'The first opinion is free. Then the price depends on the path, and it is written in a quote by options: a rebuilt brochure website starts at €1,500, a custom business application costs €5,000 to €15,000, and maintenance of the new site costs €100 to €300 per month. A migration to a current Drupal is priced in a quote by options after the inventory, because the price depends on the number of content types, modules and languages. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: `My Drupal${NBSP}7 site still displays: is it serious?`,
        answer: `It displays, but according to drupal.org (read on 14 December 2026), Drupal${NBSP}7 has had no security or compatibility updates since 5 January 2025. A vulnerability found today will no longer be fixed by the community. And a site that is no longer updated often ends up breaking the day the host withdraws old PHP versions.`,
      },
      {
        question: `Can Drupal${NBSP}7 be updated to Drupal${NBSP}11 or 12 in one click?`,
        answer: `No. Between Drupal${NBSP}7 and the current versions, the way a site is built has changed: theme, modules and settings do not carry over from one version to the other. The site has to be rebuilt, then the content migrated into it. That is why the question becomes: since we are rebuilding, what should we rebuild it in?`,
      },
      {
        question: `Is paid extended support for Drupal${NBSP}7 a solution?`,
        answer: `drupal.org mentions an extended security support programme, paid, offered by certified vendors. It is a way to buy time when the migration cannot happen right away. But the site stays on Drupal${NBSP}7 and the move still has to be made. I am not part of it and I do not sell that support.`,
      },
      {
        question: 'Do you also handle large Drupal sites?',
        answer:
          'Yes, small or large site. I work every day with PHP, CMSs and custom applications. A large site (multilingual, many modules) mainly needs a longer inventory and a step-by-step migration, tested on a copy before the switch-over. The quote splits this work into options.',
      },
      {
        question: 'Will I lose my search rankings?',
        answer:
          'I cannot promise a ranking in Google. But I keep the domain name, carry over the content, and every old page address that changes is redirected to the new one with a 301 redirect: links to your site and your visitors’ bookmarks keep working.',
      },
      {
        question: 'What happens to my content, images and documents?',
        answer:
          'They are listed in the inventory, then carried over into the new site. What is no longer used (old pages, unused modules) is flagged in the inventory, and you decide whether to keep it. The report says what was carried over and what was left out.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses and associations all over France. We talk by email first, by phone next. I do not come on site.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro: `Hosts dropping old PHP versions, end of PHP${NBSP}8.2, the October 2026 vulnerability: what I have written on these topics.`,
  },
  contactCta: {
    title: 'Send me the link to your Drupal 7 site',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options, and a frank opinion on the path that suits you.',
    button: 'Send my website link',
  },
  mobileContactBar: {
    text: `Site on Drupal${NBSP}7?`,
    buttonLabel: 'Send my website link',
  },
}
