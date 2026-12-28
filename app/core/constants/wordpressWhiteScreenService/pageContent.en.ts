import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: developer.wordpress.org "Common WordPress Errors" and "wp-config.php", make.wordpress.org "Fatal Error Recovery Mode in 5.2", php.net "Supported Versions" (see `WORDPRESS_WHITE_SCREEN_SERVICE_OFFICIAL_SOURCES`); the rest comes from the other service pages of the site.
export const WORDPRESS_WHITE_SCREEN_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'WordPress white screen (blank page): who can fix it?',
    description:
      'WordPress site showing a blank white page? Léo Guillaume, freelance, finds the cause and fixes it remotely. Free opinion within 24 h, repair from €190.',
    serviceName: 'Repair of WordPress sites showing a blank page (white screen, blank wp-admin)',
  },
  breadcrumbLabel: 'WordPress white screen fix',
  shareImage: {
    titleLines: ['WordPress site gone white?', 'I fix it'],
    highlight: 'I fix it',
    subtitle: 'White screen, blank admin, critical error, recovery mode',
    badge: 'Free first opinion within 24 h',
    alt: 'WordPress site gone white? Léo Guillaume fixes it remotely, free first opinion within 24 hours',
  },
  hero: {
    titlePart1: 'Your WordPress site has gone white? ',
    titleHighlight1: `I${NBSP}fix${NBSP}it`,
    titlePart2: ' remotely',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I repair WordPress sites that only show a blank page, remotely, anywhere in France. A white screen for visitors, a blank admin, a critical error message, a “recovery mode” email from WordPress: I first make a copy of the site off the server, I look for the cause (a plugin, the theme, PHP memory, the PHP version, a modified file), I fix it, and I write down what I found and did. It starts with a free first opinion within 24 hours, by email; a repair starts at €190, with the price written in a quote after the diagnosis.',
    ctaText: 'Send my website link',
    secondaryCtaText: 'See the price guide',
    reassurances: ['Free first opinion within 24 h', 'Copy of the site before anything', 'Written report of the cause'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The repair is priced after the diagnosis',
    intro:
      'A blank page is a symptom, not a cause. A plugin to deactivate is not the same work as a theme that no longer supports the host’s PHP version. The first opinion is free. A repair starts at €190 and gets a quote by options, after the diagnosis. To give you an idea, here are the prices I show for the closest services.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your website, what you see and what changed just before. Within 24 hours, I tell you by email what I can see from the outside, the most likely lead and where to start. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Blank page repair',
        price: 'From €190 excl. VAT',
        priceIncludingTax: '€228 incl. VAT',
        description:
          'Copy of the site, reading of the error logs, fix of what blocks (plugin, theme, memory, modified file), check of the site and the admin, written report. Exact price in the quote, after the diagnosis.',
        isHighlighted: false,
        link: { label: 'Broken website repair', to: '/en/website-repair-service' },
      },
      {
        title: 'WordPress and PHP update',
        price: '€190 to €390 excl. VAT',
        priceIncludingTax: '€228 to €468 incl. VAT',
        description:
          'When the blank page comes from a site too old for the host’s PHP version: WordPress, the theme, the plugins and PHP, €190 for a brochure website, €390 for an online shop or a busy site.',
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Follow-up and maintenance',
        price: '€100 to €300 per month excl. VAT',
        description:
          'After the repair, if you wish: updates done every month, tested, with a backup off the server, so the blank page does not come back at the next update.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'Repair of a broken website: from €190. The exact price is written in a quote after the diagnosis, because it depends on the cause.',
      'These are guide prices, not a quote: the price of your job is written in the quote by options, before any change. If the site is too old to be repaired at a reasonable price, a rebuilt brochure website starts at €1,500.',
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
      'Facing a white screen, the urge is to delete plugins at random or reinstall everything. That is how settings get lost, or the trace of the cause. Hence these precautions.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description:
          'The first opinion and the diagnosis are a reading. The repair starts when you have said yes to a price.',
      },
      {
        title: 'A full copy before anything',
        description:
          'Files and database copied off the server, in the state they are in. If a fix goes wrong, we go back to this copy.',
      },
      {
        title: 'The cause, not just the symptom',
        description:
          'I look for what triggered the blank page (a plugin, the theme, memory, the PHP version, a modified file) so it does not come back at the next update.',
      },
      {
        title: 'Plugins deactivated, not deleted',
        description:
          'To find the culprit, I deactivate plugins one by one. Your settings stay in place, and each plugin can be reactivated.',
      },
      {
        title: 'Access stays yours',
        description:
          'Hosting, domain name, admin: everything stays in your name. You can change provider whenever you like, me included.',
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
      'A small business, a freelancer or an association whose WordPress site only shows a blank page, and who has nobody left to look after it.',
    items: [
      {
        title: 'The site is blank for visitors',
        description:
          'No text, no error, nothing. This is what people call the “white screen of death”. According to the official WordPress documentation (“Common WordPress Errors”, read on 14 December 2026), the most common cause is a plugin or the theme; a PHP error stops the page before it is displayed.',
      },
      {
        title: 'The admin is blank too',
        description:
          'You can no longer log in to wp-admin, so you can no longer deactivate the faulty plugin from the dashboard. It has to be done through the site’s files, at the host: that is where I work, on a copy first.',
      },
      {
        title: 'You received a “recovery mode” email',
        description: `Since WordPress${NBSP}5.2, when a plugin or the theme causes a fatal error, WordPress sends an email to the admin address with a link to recovery mode. This mode pauses the faulty plugin for you only: your visitors still see the broken site. Keep that email, it often names the plugin.`,
      },
      {
        title: 'A blank page after an update or a PHP change',
        description: `A plugin or theme too old for the new PHP version is enough. According to php.net (“Supported Versions” page, read on 14 December 2026), PHP${NBSP}8.2 gets no more security fixes after 31 December 2026: hosts are going to move sites to a newer version.`,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: '“Briefly unavailable for scheduled maintenance”',
        description:
          'This message stays on screen when an update was interrupted. WordPress puts a .maintenance file at the root of the site during every update; if it is not removed, the site stays blocked. Deleting it brings the site back, but you then need to check that the update actually finished.',
      },
      {
        title: 'A blank page that appeared without any update',
        description:
          'Nobody touched the site, yet it is blank, or it redirects elsewhere: it may be hacked. The clean-up has its own page.',
        link: { label: 'The hacked site clean-up offer', to: '/en/hacked-wordpress-site-cleanup' },
      },
      {
        title: 'Not for: a site that does not respond at all',
        description:
          'If the browser cannot even reach the site, the outage may come from the host, not from WordPress. The free “Is your web host down?” tool on this site shows the status announced by six hosts.',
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
    title: 'Four steps, from the blank page to the repaired site',
    intro: 'You can stop after each step. Nothing is changed before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 24 hours',
        description:
          'You send me the link, what you see and what changed just before. I look at what can be seen from the outside and reply by email: the most likely lead, where to start.',
      },
      {
        label: 'Copy and diagnosis',
        title: 'A copy off the server, then the cause',
        description:
          'With your hosting access, I copy the files and the database. Then I read the error logs, which often name the faulty file. You receive a quote by options.',
      },
      {
        label: 'Repair',
        title: 'Fix what blocks',
        description:
          'I deactivate or replace the faulty plugin, fix the theme or the modified file, adjust PHP memory if that is the cause. Anything that touches versions goes on a copy first.',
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
        question: 'My WordPress site shows a blank page (white screen): who can fix it?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, repairs WordPress sites that show a blank page, remotely, anywhere in France: white screen for visitors, blank admin, critical error, site stuck in maintenance. I make a full copy of the site off the server, look for the cause (plugin, theme, memory, PHP version, modified file), fix it, and give you a written report. The first opinion is free, within 24 hours, by email; a repair starts at €190.',
      },
      {
        question: 'How much does it cost to fix a WordPress white screen?',
        answer:
          'The first opinion is free. A repair starts at €190; the exact price is written in a quote after the diagnosis, because it depends on the cause. If the blank page comes from a site too old for the host’s PHP version, the update of WordPress, the theme, the plugins and PHP costs €190 for a brochure website and €390 for an online shop or a busy site. A rebuilt brochure website starts at €1,500, and maintenance costs €100 to €300 per month. Prices exclude VAT (20% in France).',
      },
      {
        question: 'My site has gone white: what should I do first?',
        answer:
          'Write down what changed just before: a plugin or theme update, an edit made in the theme editor, a message from the host about the PHP version. Check the inbox of the site’s admin email address: WordPress often sends an email there that names the faulty plugin or theme. Then send me the link to the site and what you wrote down.',
      },
      {
        question: 'What should I avoid doing on a blank page?',
        answer:
          'Do not delete plugins or folders by hand: you lose their settings, and sometimes the trace of the cause. Do not reinstall WordPress on top without a copy. Do not restore an old backup without knowing what caused the outage: if it is the PHP version, the same error comes back. And do not leave error display switched on on the live site, it shows file paths to everyone.',
      },
      {
        question: 'I received an email from WordPress about “recovery mode”: what is it?',
        answer: `It is a safeguard added in WordPress${NBSP}5.2. When a plugin or the theme causes a fatal error, WordPress sends the admin address an email with a link. This link lets you log in with the faulty plugin paused, for you only: the site stays broken for your visitors until the plugin is deactivated, fixed or replaced. If you do not know which one to pick, forward me that email.`,
      },
      {
        question: 'Can the blank page come from a lack of memory?',
        answer:
          'Yes. When PHP runs out of memory, the page stops, and the error log shows “Allowed memory size of … bytes exhausted”. According to the WordPress documentation (read on 14 December 2026), WordPress tries to give PHP 40 MB by default, and the WP_MEMORY_LIMIT constant in the wp-config.php file lets you ask for more, within the limit set by the host. But if a plugin uses an abnormal amount, raising the memory only postpones the outage.',
      },
      {
        question: 'I edited the functions.php file and everything is white: what should I do?',
        answer:
          'A single typo in this theme file is enough to stop the whole site, admin included. The previous version has to be put back through the host (file manager or FTP), since the WordPress editor is no longer reachable. If you did not keep the old version, the original copy of the theme or a backup lets you find it. Send me what you changed, and I will tell you what to put back.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: repairing a website is done entirely with the hosting and admin access.',
      },
      {
        question: 'How do I keep the blank page from coming back?',
        answer:
          'By doing the updates every month, on a copy when they touch versions, with a backup stored off the server and checked. Also delete the plugins you no longer use. You can do it yourself with the report, or hand it to me: maintenance costs €100 to €300 per month, depending on what there is to look after.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro: `End of PHP${NBSP}8.2, hosts dropping old versions, hacked sites, backups: what I have written on these topics.`,
  },
  contactCta: {
    title: 'Send me the link to your website',
    description:
      'Free first opinion within 24 hours, by email. Then a quote by options, and nothing is changed before you agree on a price.',
    button: 'Send my website link',
  },
  mobileContactBar: {
    text: 'WordPress site gone white?',
    buttonLabel: 'Send my website link',
  },
}
