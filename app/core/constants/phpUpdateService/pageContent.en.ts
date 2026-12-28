import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

export const PHP_UPDATE_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'PHP Update for Your Website or Software: Done Within 24 h',
    description:
      'Who can update PHP on your WordPress or PrestaShop site? Léo Guillaume, freelance developer: remotely, from €190. Free diagnosis within 24 hours.',
    serviceName: 'PHP update for websites, online stores and business software',
  },
  breadcrumbLabel: 'PHP update',
  shareImage: {
    titleLines: ['PHP update', 'for your website or software'],
    highlight: 'From €190, reply within 24 h',
    subtitle: 'Backup, test on a copy, written report',
    badge: 'Remote work',
    alt: 'PHP update for your website or software: remote work from €190, reply within 24 hours',
  },
  hero: {
    titlePart1: 'PHP update for your website, store or software: ',
    titleHighlight1: 'remote work',
    titlePart2: ' within 24 h',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I work remotely anywhere in France. I update PHP when your host says “no action required”, your provider does not answer, or your site is still on PHP 8.1 or older: free diagnosis within 24 hours, backup, test on a copy, written report, prices announced up front.',
    ctaText: 'Send my website link',
    secondaryCtaText: 'See the prices',
    reassurances: ['Reply within 24 h', 'Backup first', 'Fixed prices, announced up front'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Offers and prices',
    title: 'Four packages, a price known before starting',
    intro:
      'The diagnosis is free and without commitment. Then a fixed price depending on what has to be updated, not an hourly rate that drifts.',
    cards: [
      {
        title: 'Diagnosis',
        price: 'Free',
        description:
          'You send me the link to the site. Within 24 hours I tell you in writing whether it is affected by the 21 October 2026 vulnerability, which PHP version it serves and what to do. No commitment.',
        isHighlighted: false,
      },
      {
        title: 'WordPress showcase site',
        price: '€190 excl. VAT',
        priceIncludingTax: '€228 incl. VAT',
        description:
          'Backup outside the server, test on a copy, PHP version change at the host, WordPress, theme and plugin updates, fix check, test of the home page and the admin, written report.',
        isHighlighted: true,
      },
      {
        title: 'Online store or heavy site',
        price: '€390 excl. VAT',
        priceIncludingTax: '€468 incl. VAT',
        description:
          'The whole showcase package, plus the many plugins, the payment and shipping modules, a test order and the forms, and the repair when a plugin breaks along the way.',
        isHighlighted: false,
      },
      {
        title: 'Business software, intranet, application',
        price: 'From €690 excl. VAT',
        description:
          'Audit of the code and dependencies, PHP and framework upgrade (Laravel, Symfony or custom), tests on a copy, assisted release. Quote within 48 hours after a call.',
        isHighlighted: false,
      },
    ],
    notes: [
      'Follow-up: monthly updates and monitoring for €100 a month, no minimum term.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France and Europe.',
    ],
    ctaLabel: 'Send my website link',
    highlightLabel: 'Most requested',
    toolLinkText: 'Check my site for free first',
  },
  included: {
    anchorId: 'included',
    eyebrow: 'In every job',
    title: 'What is included, whatever the package',
    intro: 'The same precautions for a showcase site and for a store, because that is where updates go wrong.',
    items: [
      {
        title: 'Backup outside the server',
        description: 'Files and database copied somewhere else than the hosting before anything is touched.',
      },
      {
        title: 'Test on a copy',
        description: 'The new PHP version is first tried on a copy of the site, never directly in production.',
      },
      {
        title: 'Rollback possible',
        description:
          'If a plugin breaks and cannot be replaced the same day, the site goes back to its previous state.',
      },
      {
        title: 'Fix verified',
        description: 'The version served is checked after the work: 8.2.35, 8.3.36, 8.4.27 or 8.5.12 at least.',
      },
      {
        title: 'Written report',
        description: 'What was done, what was updated, what remains to watch, in plain language.',
      },
      {
        title: 'No unannounced downtime',
        description: 'The site stays online during preparation. If a switch needs a minute of downtime, you are told.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Sites, stores, software and hosts covered',
    intro: 'Everything that runs on PHP, at any host that lets you choose the version.',
    items: [
      {
        title: 'WordPress and WooCommerce',
        description: 'Themes and plugins updated along with PHP, and an old plugin replaced when it blocks.',
      },
      {
        title: 'Hacked WordPress site',
        description: `Clean-up and hardening after a hack (extensions, accounts, files, backups), quoted after the free diagnosis: I tell you first what I see.`,
      },
      {
        title: 'Joomla 3, 4 and 5',
        description: 'Move to Joomla 6 and PHP 8.3 in the same job, with the same design and working forms.',
        link: { label: 'The Joomla offer and its prices', to: '/en/joomla-website-update' },
      },
      {
        title: 'PrestaShop, Magento, Drupal',
        description: 'PHP upgrade compatible with the CMS version, payment modules tested.',
      },
      {
        title: 'Business software, intranet, extranet',
        description: 'Laravel, Symfony or custom-built applications, with a dependency audit before the upgrade.',
      },
      {
        title: 'Shared hosting or server',
        description: 'OVHcloud, o2switch, IONOS, Hostinger, Infomaniak, PlanetHoster, VPS or dedicated server.',
      },
    ],
  },
  method: {
    eyebrow: 'How it goes',
    title: 'Five steps, from your message to the report',
    intro:
      'Nothing to install on your side. Access to the hosting is enough, and you take it back at the end if you wish.',
    steps: [
      {
        label: 'Link',
        title: 'You send me the link to the site',
        description: 'Through the form, with your host if you know it. Otherwise I find it.',
      },
      {
        label: 'Diagnosis',
        title: 'Written answer within 24 h',
        description: 'PHP version served, platform, host, and the right package. Free, no commitment.',
      },
      {
        label: 'Preparation',
        title: 'Backup and copy of the site',
        description: 'Everything is copied outside the server, then the new version is tested on a copy.',
      },
      {
        label: 'Update',
        title: 'Version change and checks',
        description: 'PHP, the CMS, the theme and the plugins, then the fix and the key pages are verified.',
      },
      {
        label: 'Report',
        title: 'What was done, in writing',
        description: 'And what to keep an eye on. The invoice comes after, not before.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write',
    questions: [
      {
        question: 'Who can update the PHP version of my WordPress site?',
        answer:
          'Two people can: you, from your host’s control panel (step-by-step guides for OVHcloud, o2switch, IONOS, Hostinger, Infomaniak and PlanetHoster are on this site), or a developer like me, who first tests the site on a copy, updates WordPress, the theme and the plugins, then switches the version and sends you a written report. The host provides the version selector but does not check that your site supports it, and switching without that test is what most often breaks a site. The diagnosis is free and you know the price before the work starts.',
      },
      {
        question: 'My site runs on Joomla: can you update it, including to Joomla 6?',
        answer:
          'Yes. A Joomla site from 2015 or 2018 often still runs Joomla 3 or 4 on an old PHP, and both are updated together: full backup, test copy, latest release of the current branch, then Joomla 5 or 6 and PHP 8.3, extensions and template checked one by one (forms, editor, cache, URL rewriting), go-live once everything passes on the copy. I did it in November 2026 for a psychology practice: Joomla 5.4 to 6, PHP 8.2 to 8.3, identical layout and forms, written report. A straightforward version upgrade is billed at the base package, 190 €; the price goes up when the template also has to be adapted, extensions replaced or a security issue fixed, and it is given after the free diagnosis.',
      },
      {
        question: `My WordPress site looks hacked: is it the same job?`,
        answer: `No, and not at the same price. I start with the free diagnosis (the “Has my WordPress site been hacked?” tool, plus a look from the inside if you give me access), then I send a quote for the clean-up: extensions and accounts checked, unknown files removed, passwords and keys changed, a clean backup restored when needed, then PHP, WordPress and the extensions updated. The price depends on what the diagnosis finds.`,
      },
      {
        question: 'My host says no action is required. Why do anything?',
        answer:
          'Because that message holds for the PHP branches the PHP project still fixes, 8.2 to 8.5. A site left on PHP 8.1, 8.0 or 7.4 has no fixed version to receive, at any host, except Infomaniak which backports an in-house fix. The free diagnosis tells you within 24 hours which case you are in.',
      },
      {
        question: 'How long does the work take?',
        answer:
          'One to two hours for a showcase site, half a day for a store with many modules, and a quote after an audit for business software. Preparation happens without taking the site down.',
      },
      {
        question: 'Will my site go down?',
        answer:
          'Not during preparation and tests, which happen on a copy. The version change itself takes a few minutes at most hosts, and you are told the time.',
      },
      {
        question: 'What if a plugin or theme breaks?',
        answer:
          'That is exactly what the test on a copy reveals before production. A broken plugin is updated, replaced by an equivalent or, if nothing is possible the same day, the site goes back to its previous state and we decide together what comes next.',
      },
      {
        question: 'Which hosts do you work with?',
        answer:
          'Every host that lets you choose the PHP version: OVHcloud, o2switch, IONOS, Hostinger, Infomaniak, PlanetHoster, LWS, Gandi, and VPS or dedicated servers. Step-by-step guides for each are on this site if you prefer to do it yourself.',
      },
      {
        question: 'I do not know my PHP version or my host.',
        answer:
          'Not a problem. The free check tool reads the version when the server shows it and recognises the host, and the diagnosis does the rest. All you need is the link to the site.',
      },
      {
        question: 'Do you also update WordPress, the theme and the plugins?',
        answer:
          'Yes, it is included in the showcase and store packages. Changing PHP without updating the rest is the best way to break a site, and the opposite does not protect from the vulnerability.',
      },
      {
        question: 'Do you work with webmasters and agencies?',
        answer:
          'Yes. If one of your clients needs a version upgrade, a security check or a clean-up after a hack, you can send them to me, and I will deal with them directly if you wish, for the technical side only. Design, content and communication of course stay with you.',
      },
      {
        question: 'How does payment work?',
        answer:
          'A free diagnosis, a price announced before the work, then an invoice afterwards, paid by bank transfer. Prices exclude VAT (20% in France). No subscription imposed: the monthly follow-up is an option you can cancel whenever you want.',
      },
    ],
  },
  relatedArticles: {
    title: 'To do it yourself, or understand what is going on',
    intro: 'The 21 October 2026 vulnerability explained, and the step by step at each host.',
  },
  contactCta: {
    title: 'Send me the link to your site',
    description: 'Free diagnosis within 24 hours, then a fixed price announced before any work.',
    button: 'Send my website link',
  },
  mobileContactBar: {
    text: 'Need an update?',
    buttonLabel: 'Send my website link',
  },
}
