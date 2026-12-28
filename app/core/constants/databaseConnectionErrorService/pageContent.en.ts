import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: developer.wordpress.org "Common WordPress Errors" and "wp-config.php" (see `DATABASE_CONNECTION_ERROR_SERVICE_OFFICIAL_SOURCES`); the rest comes from the other service pages of the site.
export const DATABASE_CONNECTION_ERROR_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Error establishing a database connection: who can fix it?',
    description:
      '“Error establishing a database connection”? Léo Guillaume, freelance, repairs your site remotely. Free opinion within 24 h, repair from €190.',
    serviceName: 'Repair of websites showing “Error establishing a database connection”',
  },
  breadcrumbLabel: 'Database connection error fix',
  shareImage: {
    titleLines: ['Database connection error?', 'I fix it'],
    highlight: 'I fix it',
    subtitle: 'Error establishing a database connection, WordPress, Joomla, PHP',
    badge: 'Free first opinion within 24 h',
    alt: 'Database connection error? Léo Guillaume repairs the site remotely, free first opinion within 24 hours',
  },
  hero: {
    titlePart1: 'Database connection error? ',
    titleHighlight1: `I${NBSP}fix${NBSP}it`,
    titlePart2: ' remotely',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I repair websites that show “Error establishing a database connection”, remotely, anywhere in France. Credentials in the wp-config.php file that no longer match, a password changed at the host, an overloaded database server, damaged tables, a hosting move left half done: I first check whether the host is down, I make a copy of the site, I look for the cause, I fix it, and I write down what I found and did. It starts with a free first opinion within 24 hours, by email; a repair starts at €190, with the price written in a quote after the diagnosis.',
    ctaText: 'Send my website link',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 24 h',
      'Copy of the site and database before anything',
      'Written report of the cause',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The repair is priced after the diagnosis',
    intro:
      'The message is always the same, but the cause changes everything: a password to put back in a file is not the same work as damaged tables or a hosting move to finish. The first opinion is free. A repair starts at €190 and gets a quote by options, after the diagnosis. To give you an idea, here are the prices I show for the closest services.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your website and what changed just before. Within 24 hours, I tell you by email what I can see from the outside, whether the host announces an incident, the most likely lead and where to start. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Connection repair',
        price: 'From €190 excl. VAT',
        priceIncludingTax: '€228 incl. VAT',
        description:
          'Copy of the files and the database, check of the credentials and the database server, table repair if needed, check of the site and the admin, written report. Exact price in the quote, after the diagnosis.',
        isHighlighted: false,
        link: { label: 'Broken website repair', to: '/en/website-repair-service' },
      },
      {
        title: 'Business software, intranet, application',
        price: 'From €690 excl. VAT',
        description:
          'When a custom PHP tool can no longer reach its database, often after a server or version change: diagnosis, fix, tests on a copy, supported return to service.',
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Follow-up and maintenance',
        price: '€100 to €300 per month excl. VAT',
        description:
          'After the repair, if you wish: updates done every month, a backup of the files and the database stored off the server and checked, and an eye on the space the database takes up.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'Repair of a broken website: from €190. The exact price is written in a quote after the diagnosis, because it depends on the cause.',
      'These are guide prices, not a quote: the price of your job is written in the quote by options, before any change. If the outage comes from a site that is too old, the WordPress and PHP update costs €190 to €390.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Send my website link',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Test my website for free first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every repair',
    title: 'What does not change, whatever the cause',
    intro:
      'When the database stops answering, you fear you have lost everything, and you want to reinstall or restore any backup at hand. Most of the time, the data is still there. Hence these precautions.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description:
          'The first opinion and the diagnosis are a reading. The repair starts when you have said yes to a price.',
      },
      {
        title: 'The host checked first',
        description:
          'If its database server is down, there is nothing to repair in your site: I tell you so, and we wait for the incident to end.',
      },
      {
        title: 'A copy of the database before any repair',
        description:
          'Files and database copied off the server as soon as the database answers. If a table repair goes wrong, we go back to this copy.',
      },
      {
        title: 'The cause, not just the symptom',
        description:
          'Changed password, quota reached, overloaded server, damaged tables: I look for what cut the connection, so it does not drop again next month.',
      },
      {
        title: 'Access stays yours',
        description:
          'Hosting, database, domain name, admin: everything stays in your name, and you receive the new passwords if one of them changes.',
      },
      {
        title: 'Written report',
        description: 'What was blocking, why, what I changed and what to keep an eye on, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business, a freelancer or an association whose website only shows a database error message, and who has nobody left to look after it.',
    items: [
      {
        title: '“Error establishing a database connection”',
        description:
          'This is WordPress’s exact message in English. The site can no longer reach its database, where your pages, posts, settings and orders are stored. According to the official WordPress documentation (“Common WordPress Errors”, read on 14 December 2026), it usually comes from an error in the wp-config.php file.',
      },
      {
        title: 'After a password change at the host',
        description:
          'The database password was changed in the host’s control panel, but not in the wp-config.php file, which keeps the database name, the user, the password and the server address. All four must match exactly.',
      },
      {
        title: 'After a hosting move',
        description:
          'Database not imported yet, a database server address that is no longer the same, a domain name still pointing to the old hosting: a move left half done often gives this message.',
      },
      {
        title: 'An error that comes and goes',
        description:
          'The site works, then shows the error, then works again: the database server may be overloaded, or the database may have reached the host’s quota. The WordPress documentation lists both cases, to raise with the host.',
      },
      {
        title: 'A Joomla or PHP website',
        description:
          'The same outage exists outside WordPress, with a different message: the configuration file and the credentials have other names, the method stays the same. Copy, search for the cause, fix, written report.',
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'An error that appeared for no reason',
        description:
          'Nobody touched anything, yet passwords have changed, or unknown accounts appear: the site may be hacked. The clean-up has its own page.',
        link: { label: 'The hacked site clean-up offer', to: '/en/hacked-wordpress-site-cleanup' },
      },
      {
        title: 'Not for: an outage announced by the host',
        description:
          'If the host announces an incident, there is nothing to repair in the site, you have to wait. The free “Is your web host down?” tool on this site shows the status announced by six hosts.',
        link: { label: 'Check whether my host is down', to: '/en/tools/web-host-down' },
        isOutOfScope: true,
      },
      {
        title: 'Not for: an emergency to handle within the hour',
        description:
          'I do not do on-call work and I do not come on site. I reply within 24 hours, by email first, by phone next. A large platform that cannot wait needs a team with an on-call service.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, from the error to the site back online',
    intro: 'You can stop after each step. Nothing is changed before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 24 hours',
        description:
          'You send me the link and what changed just before. I check whether the host announces an incident and what can be seen from the outside, then reply by email: the most likely lead, where to start.',
      },
      {
        label: 'Copy and diagnosis',
        title: 'A copy off the server, then the cause',
        description:
          'With your hosting access, I copy the files, and the database as soon as it answers. I compare the site’s credentials with the host’s and read the error logs. You receive a quote by options.',
      },
      {
        label: 'Repair',
        title: 'Restore the connection',
        description:
          'I put back the right credentials, repair damaged tables, finish the move, or write down what to ask the host if the outage is on its side.',
      },
      {
        label: 'Check',
        title: 'The site checked, then the written report',
        description:
          'I check the home page, the key pages, the forms and the admin. You receive a written report of the cause and of what was done.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'My website shows “Error establishing a database connection”: who can fix it?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, repairs websites that show “Error establishing a database connection”, remotely, anywhere in France. I first check whether the host is down, then make a copy of the site, look for the cause (wp-config.php credentials, changed password, overloaded server, quota reached, damaged tables, unfinished move), fix it, and give you a written report. WordPress, Joomla and PHP websites. The first opinion is free, within 24 hours, by email; a repair starts at €190.',
      },
      {
        question: 'How much does it cost to fix a database connection error?',
        answer:
          'The first opinion is free. A repair starts at €190; the exact price is written in a quote after the diagnosis, because it depends on the cause. For business software, an intranet or a PHP application, the work starts at €690. If the site is too old, the update of WordPress, the theme, the plugins and PHP costs €190 for a brochure website and €390 for an online shop or a busy site. Maintenance costs €100 to €300 per month. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Have I lost my website and my data?',
        answer:
          'Most of the time, no. The message says the site cannot reach the database, not that it has disappeared. In most cases, a credential no longer matches, or a server is unavailable for a while. That is why nothing should be erased or reinstalled before the cause is found.',
      },
      {
        question: 'What should I do first?',
        answer:
          'First check whether your host announces an incident, with the free “Is your web host down?” tool on this site or the host’s status page. Then write down what changed just before: a password changed in the host’s control panel, a move, an update, a message about disk space. Then send me the link to the site and what you wrote down.',
      },
      {
        question: 'What should I avoid doing?',
        answer:
          'Do not reinstall WordPress and do not create a new empty database: you risk overwriting the good one. Do not restore an old database backup without knowing what cut the connection: you would lose the orders and messages received since. And do not paste your passwords into a forum or an unencrypted email.',
      },
      {
        question: 'Can the database tables be damaged?',
        answer:
          'Yes, it happens, for example after a server crash. WordPress provides a repair tool: according to its documentation (read on 14 December 2026), you turn it on with the WP_ALLOW_REPAIR constant in wp-config.php, then open the wp-admin/maint/repair.php page. This page can be reached without being logged in: the line must be removed as soon as the repair is done. I always make a copy of the database first.',
      },
      {
        question: 'The error appears and then disappears: why?',
        answer:
          'It is often the database server overloading at busy times, or a database that has reached the space limit of the hosting plan. The WordPress documentation lists both cases, which are settled with the host. I look at what the site asks of the database (greedy plugins, tables that grow endlessly) and tell you whether the problem comes from the site or from the plan.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: repairing a website is done entirely with the hosting and admin access.',
      },
      {
        question: 'How do I keep it from happening again?',
        answer:
          'By writing down every database password change in a safe place, keeping a backup of the files and the database off the server, checked, and watching the space used. You can do it yourself with the report, or hand it to me: maintenance costs €100 to €300 per month, depending on what there is to look after.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro: `Hosts dropping old versions, end of PHP${NBSP}8.2, hacked sites, backups: what I have written on these topics.`,
  },
  contactCta: {
    title: 'Send me the link to your website',
    description:
      'Free first opinion within 24 hours, by email. Then a quote by options, and nothing is changed before you agree on a price.',
    button: 'Send my website link',
  },
  mobileContactBar: {
    text: 'Database connection error?',
    buttonLabel: 'Send my website link',
  },
}
