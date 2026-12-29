import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: php.net "Supported Versions", "Unsupported Branches", the migration guides from PHP 7.0 to 8.4 and the pages of the removed mysql_* functions, Service-Public F22667 on the rights to software written by an employee (see `LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_OFFICIAL_SOURCES`); the prices come from the PHP update, custom business software and maintenance offers of the site.
export const LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Old PHP software not working: who can get it running again?',
    description:
      'In-house PHP software stopped after a new host or PHP version? Léo Guillaume (Dibodev) gets it running again, from €690. Free diagnosis within 24 hours.',
    serviceName:
      'Getting old in-house PHP software running again after a change of host or PHP version, and modernising it',
  },
  breadcrumbLabel: 'Old PHP software not working',
  shareImage: {
    titleLines: ['Old PHP software down?', 'I get it running again'],
    highlight: 'I get it running again',
    subtitle: 'Code and database copied, restarted on a copy, a frank opinion',
    badge: 'Free diagnosis within 24 h',
    alt: 'Old PHP software not working? Léo Guillaume gets it running again remotely, free diagnosis within 24 hours',
  },
  hero: {
    titlePart1: 'My old in-house PHP software stopped working after a change of host or PHP version: ',
    titleHighlight1: 'who can get it running again',
    titlePart2: '?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I get old in-house PHP software running again, remotely, anywhere in France. When a management tool, a scheduling tool or an intranet stops after a change of host or version, it is usually because PHP has removed functions it relied on, or because the new server does not have the same settings: I copy the code and the database, restart the software on a copy, fix what blocks, then we put it back into production. It starts with a free diagnosis within 24 hours, by email; getting it running again starts at €690, with the exact price written in a quote after the diagnosis.',
    ctaText: 'Describe my software',
    secondaryCtaText: 'See the price guide',
    reassurances: ['Free diagnosis within 24 h', 'Code and database copied first', 'Code and access stay yours'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'Getting it running again is priced after the diagnosis',
    intro: `I cannot give an exact price without seeing the code: a small management tool written for PHP${NBSP}7 is not the same work as a ten-year-old intranet written for PHP${NBSP}5, with its own libraries. Getting it running again starts at €690. The diagnosis is free, and the exact price is written in a quote after that diagnosis, before any change.`,
    cards: [
      {
        title: 'Diagnosis',
        price: 'Free',
        description:
          'You describe the software, what changed and the error message if there is one. Within 24 hours, I tell you by email the most likely cause, what is needed to confirm it and where to start. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Getting PHP business software running again',
        price: 'From €690 excl. VAT',
        description:
          'Copy of the code and the database, restart on a copy, replacement of what PHP has removed, setup of the new server, upgrade of PHP and of the framework if there is one, supported go-live.',
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Rewriting the software',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'When the code is too old to repair at a reasonable price: custom business software that carries over the rules and data of the old one. That is the price of most business tools, set in a quote by options.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Updates of PHP and the libraries, checked backups, monitoring and small fixes, depending on the software. No minimum term. The software stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'Getting PHP business software running again: from €690. The exact price is written in a quote after the diagnosis, because it depends on the age of the code, its size and what blocks.',
      'These are guide prices, not a quote: when both repairing and rewriting are possible, the quote shows both options with their price, and you choose.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my software',
    highlightLabel: 'Always the first step',
    toolLinkText: 'First check the PHP version of my software, if it is online',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every restart',
    title: 'What does not change, whatever the software',
    intro:
      'When an in-house tool stops, the whole team waits, and it is tempting to fix things straight on the server. That is how data gets lost. Hence these precautions.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description: 'The diagnosis is a reading. The work starts when you have said yes to a price.',
      },
      {
        title: 'Code and database copied first',
        description:
          'The code, the database and the files uploaded by users are copied off the server, as they are. If a fix goes wrong, we go back to this copy.',
      },
      {
        title: 'Restarted on a copy first',
        description:
          'The software restarts on a copy first, with your data. You check it with your real cases before it goes back into production.',
      },
      {
        title: 'An inventory of what breaks',
        description:
          'Each error noted with its cause: a function removed from PHP, an extension missing on the new server, a different setting, a library that is too old. You know what was fixed and what remains fragile.',
      },
      {
        title: 'Code and access stay yours',
        description:
          'The code sits in a repository in your name, with the hosting and database access. You can change developer whenever you like, me included.',
      },
      {
        title: 'Written report',
        description:
          'What was blocking, what I changed, how to restart the software, and my frank opinion on what comes next: keep it and maintain it, or rewrite it.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business, a non-profit or a department whose in-house tool, written in PHP years ago (management, scheduling, stock, invoicing, intranet), has stopped or shows errors, and whose author is gone.',
    items: [
      {
        title: 'Stopped after a change of host',
        description:
          'The new server does not have the same PHP version, the same extensions or the same settings as the old one. The software shows a blank page, a 500 error or a “Call to undefined function” message. I look for what is missing on the new server, or what needs changing in the code.',
      },
      {
        title: 'Stopped after a PHP version upgrade',
        description: `According to php.net (read on 20 December 2026), PHP${NBSP}5.6 has not been fixed since 31 December 2018, PHP${NBSP}7.4 since 28 November 2022, PHP${NBSP}8.1 since 31 December 2025, and PHP${NBSP}8.2 gets no more security fixes after 31 December 2026. When the host withdraws these versions, old software can stop overnight.`,
        link: { label: 'The end-of-support calendar', to: '/en/software-end-of-life-calendar' },
      },
      {
        title: 'mysql_connect() and removed functions',
        description: `According to the PHP manual, the mysql extension (mysql_connect(), mysql_query()…) was removed in PHP${NBSP}7.0, like ereg. PHP${NBSP}8.0 removed each(), create_function() and get_magic_quotes_gpc(). Software written before these versions stops at the first line that calls them: they have to be replaced, for example with MySQLi or PDO for the database.`,
      },
      {
        title: 'Extensions no longer shipped with PHP',
        description: `The mcrypt encryption extension was moved out of PHP in 7.2: php.net advises OpenSSL or Sodium instead. In PHP${NBSP}8.4, IMAP, used to read mailboxes, left the PHP distribution, as did OCI8 for Oracle databases. I list what your software uses before choosing the target version.`,
      },
      {
        title: 'Written ten years ago by an employee who has left',
        description:
          'No documentation, no code repository, sometimes a single server where everything is installed. I start from what runs: I copy the code and the database, restart it on a copy, then write down for you how it works.',
        link: { label: 'The website and app takeover offer', to: '/en/website-app-takeover' },
      },
      {
        title: 'Home-made code or an old framework',
        description:
          'PHP written without a framework, or an old version of Laravel or Symfony: the method is the same. When the version gap is large, the framework is upgraded in steps, each one checked on the copy.',
      },
      {
        title: 'Not for: large enterprise software',
        description:
          'I do not restart enterprise software such as SAP. This page is about software written in PHP for your business, whose code sits on your server or at your host. If that is not your case, I tell you in the diagnosis. Alongside SAP, I can build a web tool from the files you export from it.',
        link: { label: 'A web tool from an SAP export', to: '/en/web-tool-from-sap-export' },
        isOutOfScope: true,
      },
      {
        title: 'Not for: an emergency to handle within the hour',
        description:
          'I do not do on-call work and I do not come on site. I reply within 24 hours, by email first, by phone next.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, from stopped software to software running again',
    intro: 'You can stop after each step. Nothing is changed before you agree on a price.',
    steps: [
      {
        label: 'Diagnosis',
        title: 'Free, within 24 hours',
        description:
          'You describe the software, what changed (host, PHP version) and the error message if there is one. I reply by email: the most likely cause, what is needed to confirm it, where to start.',
      },
      {
        label: 'Copy and inventory',
        title: 'Everything copied, then the list of what breaks',
        description:
          'With your access (hosting, database, code), I copy everything off the server. I restart the software on a copy and note each error with its cause. You receive a quote, with my frank opinion on repairing or rewriting.',
      },
      {
        label: 'Restart',
        title: 'Fixing, on the copy first',
        description:
          'I replace what PHP has removed, adapt the setup to the new server and upgrade PHP. You check the software on the copy, with your real cases.',
      },
      {
        label: 'Go-live',
        title: 'The software back in service, then the report',
        description:
          'The switch-over happens at the agreed time, with a fresh backup just before. The code sits in a repository in your name, and you receive a written report.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'My old in-house PHP software stopped working after a change of host or PHP version: who can get it running again?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, gets in-house PHP software running again, remotely, anywhere in France. I first copy the code and the database, restart the software on a copy, fix what blocks (functions removed from PHP, missing extensions, settings of the new server), then put it back into production with a written report. The code and access stay in your name. The diagnosis is free, within 24 hours, by email, and getting it running again starts at €690, with the exact price written in a quote after the diagnosis.',
      },
      {
        question:
          'Our business software was built ten years ago by an employee who has since left. Who can modernise it?',
        answer:
          'Léo Guillaume (Dibodev) does it, remotely. I start from what runs today: I copy the code and the database, get it working on a copy, then write down for you how it works and what is fragile. Then there are two routes: updating it (PHP, framework, libraries), from €690, or rewriting it as custom business software, €5,000 to €15,000 for most tools. Taking over someone else’s code is part of my daily work: in my current assignment, I spend my days in code I did not write.',
      },
      {
        question: 'How much does it cost to get old PHP software running again?',
        answer:
          'The diagnosis is free. I get PHP business software running again from €690; the exact price is written in a quote after the diagnosis, because it depends on the age of the code, its size and what blocks. If the software has to be rewritten, custom business software costs €5,000 to €15,000 for most tools. Afterwards, if you wish, maintenance costs €100 to €300 per month. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Should we repair our old PHP software or rewrite it?',
        answer:
          'I always look first at whether it can be repaired, and I give you a frank opinion. Repairing is enough when the software still does what you need and the code holds up once the removed functions are replaced. Rewriting makes sense when every fix breaks something else, or when your needs have changed a lot. When both are possible, the quote shows both options with their price, and you choose.',
      },
      {
        question: 'Can we go back to the old PHP version in the meantime?',
        answer: `If your host still allows it, yes: it is often the fastest way to get the software going again while it is being repaired. But it is only a reprieve. According to php.net (read on 20 December 2026), PHP${NBSP}7.4 has had no fixes at all since 28 November 2022, and PHP${NBSP}5.6 since 31 December 2018: software that holds your company’s data should not stay on them for long. I tell you in the diagnosis whether going back is possible at your host.`,
      },
      {
        question: 'My software shows “Call to undefined function mysql_connect()”: what should I do?',
        answer: `This message means the software calls PHP’s old mysql extension, which the PHP manual lists as removed in PHP${NBSP}7.0. Most often, the server has moved to PHP${NBSP}7 or later, while the software was written for PHP${NBSP}5. The fix is to replace these calls with MySQLi or PDO, the two extensions the manual recommends, then check every screen that reads from or writes to the database. I do this work on a copy, never straight on the software in production.`,
      },
      {
        question: 'The employee who wrote it has left: are we allowed to have their code changed?',
        answer:
          'As a general rule, yes. According to Service-Public, the French government information site (page read on 20 December 2026), for software created by an employee in the course of their duties or on their employer’s instructions, the economic rights pass to the employer automatically. The real problem is often elsewhere: getting back the code, the database and the hosting access. I help you list what needs recovering, then everything is put in your name.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: I need remote access to the server, the database and the code, including when the software runs on a server at your premises.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro: `End of PHP${NBSP}8.2, hosts dropping old versions, the October 2026 vulnerability, off-the-shelf or custom software, the price of a business tool: what I have written on these topics.`,
  },
  contactCta: {
    title: 'Tell me about your software',
    description:
      'What it does, what changed (host, PHP version) and the error message if there is one. Free diagnosis within 24 hours, by email, then a quote: nothing is changed before you agree on a price.',
    button: 'Describe my software',
  },
  mobileContactBar: {
    text: 'Old PHP software down?',
    buttonLabel: 'Describe my software',
  },
}
