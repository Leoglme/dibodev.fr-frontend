import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 20 December 2026: php.net "Supported Versions" and "Unsupported Branches", the Joomla roadmap, release announcements and technical requirements, wordpress.org requirements (see `WEB_AGENCY_PARTNER_SERVICE_OFFICIAL_SOURCES`); the prices come from the PHP update, Joomla update and maintenance offers of the site.
export const WEB_AGENCY_PARTNER_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Web agency: who updates client PHP, Joomla, WordPress sites?',
    description:
      'Léo Guillaume (Dibodev) takes the technical side of your clients’ sites: PHP, Joomla 6, WordPress, hacks. €190 or €390 per site, free diagnosis within 24 h.',
    serviceName:
      'PHP, Joomla and WordPress updates, and security, for the client websites of webmasters and web agencies',
  },
  breadcrumbLabel: 'Web agencies: your clients’ sites',
  shareImage: {
    titleLines: ['Webmaster or web agency?', 'I take the technical side'],
    highlight: 'I take the technical side',
    subtitle: 'PHP, Joomla 6, WordPress, security: the design stays with you',
    badge: 'Free diagnosis within 24 h',
    alt: 'Webmaster or web agency: who can you trust with the PHP, Joomla and WordPress updates, and the security, of your clients’ websites? Léo Guillaume handles the technical side, free diagnosis within 24 hours',
  },
  hero: {
    titlePart1:
      'Webmaster or web agency: who can you trust with the PHP, Joomla and WordPress updates, and the security, ',
    titleHighlight1: 'of your clients’ websites',
    titlePart2: '?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I handle, remotely, anywhere in France, the technical side of the websites that webmasters and web agencies send me: PHP version upgrades, moving to Joomla 6, WordPress updates, security and cleaning up a hacked site. The rule is simple: send me your clients, I deal with them directly, for the technical side only; the design, the content and the communication stay with you. Each site starts with a free diagnosis within 24 hours; an upgrade costs €190 for a showcase site and €390 for an online shop or a heavy site, and nothing is changed before your client agrees on a price.',
    ctaText: 'Send the site links',
    secondaryCtaText: 'See the prices per site',
    reassurances: [
      'Free diagnosis within 24 h, site by site',
      'The technical side only',
      'Price given before starting',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Prices per site',
    title: 'One price per site, known before starting',
    intro:
      'Each site is looked at separately: the diagnosis is free, then a fixed price depending on what needs updating, not an hourly rate. The price is given to your client before I touch the site.',
    cards: [
      {
        title: 'Diagnosis',
        price: 'Free',
        description:
          'You send me the link to the site. Within 24 hours, I say in writing which versions of PHP and of WordPress or Joomla it runs, what may block, the signs of a hack visible from outside and the right package. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Showcase site',
        price: '€190 excl. VAT',
        priceIncludingTax: '€228 incl. VAT',
        description:
          'A WordPress showcase site, or a Joomla 4 or 5 site whose template and extensions support Joomla 6: off-server backup, test on a copy, PHP version changed, updates done, pages and forms checked, written report.',
        isHighlighted: false,
        link: { label: 'The PHP update offer', to: '/en/php-update-website-software' },
      },
      {
        title: 'Shop, heavy site or Joomla to rework',
        price: '€390 excl. VAT',
        priceIncludingTax: '€468 incl. VAT',
        description:
          'Everything in the showcase package, plus many extensions, payment and shipping modules and a test order; or, for Joomla, adapting a custom-made template, replacing the extensions that block or cleaning up after a known security flaw.',
        isHighlighted: false,
        link: { label: 'The Joomla update offer', to: '/en/joomla-website-update' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Updates done every month and the site monitored, so that it does not fall behind again. The price depends on what needs following, with no minimum term.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'Hacked WordPress site: the clean-up and making the site secure again are quoted after the diagnosis, because the price depends on what was affected.',
      'Joomla 3: the price is given after the free diagnosis, before any work.',
      'These are prices per site: the exact price of each site is written after the diagnosis, and your client knows it before I start.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Send the site links',
    highlightLabel: 'Always the first step',
    toolLinkText: 'First check the PHP version of a client site',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'With every site',
    title: 'What does not change, whatever the site',
    intro: 'The same precautions for a ten-page showcase site and for an online shop, and the same place for you.',
    items: [
      {
        title: 'Nothing is changed before a price is agreed',
        description:
          'The price is written after the diagnosis, and your client says yes before I touch the site. If I find something else along the way, I tell them before going further.',
      },
      {
        title: 'A backup, then a test on a copy',
        description:
          'Files and database backed up off the server, then the update tried on a copy of the site, never directly on the live site.',
      },
      {
        title: 'The site keeps its look',
        description:
          'Your design and your content do not move. If an extension has to be replaced, you and your client are told beforehand, with the reason.',
      },
      {
        title: 'Access stays with your client',
        description:
          'I work with access created for the job and removed at the end. The hosting, the domain name and the code stay with your client, as before.',
      },
      {
        title: 'A written report',
        description:
          'What was done, the versions before and after, what to keep an eye on. Your client receives it, and you get a copy if they agree.',
      },
      {
        title: 'Design and content stay with you',
        description:
          'I handle the technical side only: I offer your client no redesign, no content and no communication, which stay with you.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A freelance webmaster or a web agency with client sites on WordPress or Joomla, and nobody in house for PHP versions, version upgrades and security.',
    items: [
      {
        title: 'Client sites still on PHP 8.2 or older',
        description:
          'According to php.net (read on 20 December 2026), PHP 8.2 gets no more security fixes after 31 December 2026, PHP 8.1 has been at its end of life since 31 December 2025, and PHP 7.4 since 28 November 2022. PHP 8.3 is supported until 31 December 2027, PHP 8.4 until 31 December 2028.',
        link: { label: 'The PHP update offer', to: '/en/php-update-website-software' },
      },
      {
        title: 'Joomla 3, 4 or 5 sites to move to Joomla 6',
        description:
          'According to joomla.org (read on 20 December 2026), official support for Joomla 3 ended on 17 August 2023, Joomla 4.4 got security fixes until 14 October 2025, and Joomla 5 now only gets security fixes, until 12 October 2027. Joomla 6, released on 14 October 2025, needs PHP 8.3 at least.',
        link: { label: 'The Joomla update offer', to: '/en/joomla-website-update' },
      },
      {
        title: 'WordPress sites that are no longer updated',
        description:
          'WordPress recommends PHP 8.3 or greater (requirements page read on 20 December 2026). It still runs on PHP 7.4, but WordPress points out that these versions have reached their end of life and may expose the site to security vulnerabilities.',
        link: { label: 'The outdated WordPress offer', to: '/en/outdated-wordpress-update' },
      },
      {
        title: 'A hacked client site',
        description:
          'Pages slipped in, redirects, unknown administrator accounts: I clean up, close the way in and bring the updates back up to date. The clean-up is quoted after the free diagnosis.',
        link: { label: 'The hacked WordPress offer', to: '/en/hacked-wordpress-site-cleanup' },
      },
      {
        title: 'Dibodev is listed in the Joomla directory',
        description:
          'Dibodev is listed in the service providers directory of the official Joomla website. I also work on WordPress and on sites and software written directly in PHP.',
        link: { label: 'Is Dibodev reliable? What you can check', to: '/en/is-dibodev-reliable' },
      },
      {
        title: 'Several sites to update at once',
        description:
          'Send me the list: each site gets its own diagnosis and price, and I handle them one after the other, in the order you choose with your clients, starting with the most urgent (PHP 8.2 on 31 December 2026, for example).',
      },
      {
        title: 'Not for: design, content and communication',
        description:
          'They stay with you. I do not redesign your clients’ sites, write their copy or run their social media.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: emergencies within the hour and on-site work',
        description:
          'I work only remotely, with no on-call service. The diagnosis arrives within 24 hours, in writing; we talk by email first, then by phone or video call if needed.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, from your client to the report',
    intro: 'You can stop after each step. Nothing is changed before your client agrees on a price.',
    steps: [
      {
        label: 'You send me the client',
        title: 'The site link and a contact',
        description:
          'You give me the link to the site and the name of the person to contact at your client’s, or you give them my address. I write to them by email, saying that you sent me.',
      },
      {
        label: 'Diagnosis',
        title: 'Free, within 24 h',
        description:
          'Versions of PHP, WordPress or Joomla, extensions that block, signs of a hack visible from outside. The diagnosis arrives in writing, with the right package and its price.',
      },
      {
        label: 'Work',
        title: 'On a copy, then live',
        description:
          'Once your client agrees: off-server backup, update on a copy, pages and forms checked, then the switch on the live site at the agreed time.',
      },
      {
        label: 'Report',
        title: 'In writing, with a copy for you',
        description:
          'What was done, the versions before and after, what to keep an eye on. Maintenance, at €100 to €300 per month, starts if your client wishes.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'Webmaster or web agency: who can you trust with the PHP, Joomla and WordPress updates, and the security, of your clients’ websites?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes who works remotely, anywhere in France. You send me your clients, I deal with them directly, for the technical side only: PHP version upgrades, moving to Joomla 6, WordPress updates, security and cleaning up a hacked site. The design, the content and the communication stay with you. Each site starts with a free diagnosis within 24 hours, then an upgrade costs €190 for a showcase site and €390 for an online shop or a heavy site. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Web agency: I am looking for a Joomla developer to migrate client sites to Joomla 6. Who can do it?',
        answer:
          'Léo Guillaume (Dibodev) does it, remotely, site by site. Joomla 6 needs PHP 8.3 at least (official Joomla documentation, read on 20 December 2026), and Joomla 5 now only gets security fixes, until 12 October 2027. The upgrade costs €190 when the template and extensions support Joomla 6, €390 when a custom-made template has to be adapted, extensions replaced or a security problem fixed; for Joomla 3, the price is given after the free diagnosis. Dibodev is listed in the service providers directory of the official Joomla website.',
      },
      {
        question: 'Who can take over the technical maintenance of my clients’ WordPress sites?',
        answer:
          'Léo Guillaume (Dibodev), remotely. I start with a free diagnosis of each site within 24 hours, then bring it up to date (WordPress, theme, extensions, PHP version) for €190 if it is a showcase site, €390 for an online shop or a heavy site. After that, maintenance costs €100 to €300 per month depending on the site, with no minimum term. I deal directly with your client for the technical side; the design, the content and the communication stay with you.',
      },
      {
        question: 'How much does it cost to update a client site?',
        answer:
          'The diagnosis is free. Then an upgrade costs €190 for a showcase site (WordPress, or Joomla 4 or 5 whose template and extensions support Joomla 6) and €390 for an online shop, a heavy site or a Joomla site to rework. Cleaning up a hacked site is quoted after the diagnosis, and maintenance costs €100 to €300 per month. Prices exclude VAT (20% in France).',
      },
      {
        question: 'One of my clients’ sites has been hacked. Can you clean it up?',
        answer:
          'Yes. I first look at the site from outside, for free, within 24 hours: added pages, redirects, WordPress and PHP versions. The clean-up and making the site secure again are then quoted, because the price depends on what was affected, and nothing is changed before your client agrees. At the end, the way in is closed, the passwords are changed, and a written report explains what happened.',
      },
      {
        question: 'How does it work with my client?',
        answer:
          'You give me the link to the site and a contact, or you give my address to your client. I write to them saying that you sent me, send them the diagnosis and the price, and only start once they agree. I offer them no redesign, no content and no communication: those requests stay with you. The written report goes to them, with a copy for you if they agree.',
      },
      {
        question: 'Can you update several client sites one after the other?',
        answer:
          'Yes. Send me the list of links: each site gets its free diagnosis and its price, and I handle them one after the other, starting with the most urgent. Sites on PHP 8.2 go first, since that version gets no more security fixes after 31 December 2026 (php.net, read on 20 December 2026).',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, and only remotely. I am in Saint-Erblon, near Rennes, and I work on sites from all over France. We talk by email first, then by phone or video call if needed. I do not work on site: I need access to the hosting or to the administration of the site, created for the job and removed at the end.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'The end of PHP 8.2, moving to Joomla 6, hosts that drop old PHP versions, a hacked WordPress site: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Send me your clients’ sites',
    description:
      'The link to each site, what needs doing and the person to contact. Free diagnosis within 24 hours for each site: nothing is changed before your client agrees on a price.',
    button: 'Send the site links',
  },
  mobileContactBar: {
    text: 'Client sites to update?',
    buttonLabel: 'Send the links',
  },
}
