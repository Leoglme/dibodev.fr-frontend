import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 13 December 2026: php.net "Supported Versions" (see `WEBSITE_REPAIR_SERVICE_OFFICIAL_SOURCES`); the rest comes from the other service pages of the site.
export const WEBSITE_REPAIR_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Website down or critical error: who can fix it?',
    description:
      'WordPress critical error, blank page, 500 error? Léo Guillaume, freelance, repairs your site remotely. Free first opinion, repair from €190.',
    serviceName: 'Repair of broken websites (WordPress critical error, blank page, 500 error)',
  },
  breadcrumbLabel: 'Website repair',
  shareImage: {
    titleLines: ['Your website no longer loads?', 'I fix it'],
    highlight: 'I fix it',
    subtitle: 'Critical error, blank page, 500 error, site broken after a PHP change',
    badge: 'Free first opinion within 24 h',
    alt: 'Your website no longer loads? Léo Guillaume fixes it remotely, free first opinion within 24 hours',
  },
  hero: {
    titlePart1: 'Your website no longer loads? ',
    titleHighlight1: `I${NBSP}fix${NBSP}it`,
    titlePart2: ' remotely',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I repair broken websites remotely, anywhere in France. The message “There has been a critical error on this website”, a blank page, a 500 error, a site broken after the host changed the PHP version: I first make a copy of the site off the server, I look for the cause, I fix it, and I write down what I found and did. It starts with a free first opinion within 24 hours, by email; a repair starts at €190, with the price written in a quote after the diagnosis, and the WordPress and PHP update costs €190 to €390.',
    ctaText: 'Send my website link',
    secondaryCtaText: 'See the price guide',
    reassurances: ['Free first opinion within 24 h', 'Copy of the site before anything', 'Written report of the cause'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The repair is priced after the diagnosis',
    intro:
      'A repair starts at €190. I cannot give the exact price without knowing the cause: a plugin that does not support the new PHP version is not the same work as an abandoned theme or a hacked site. The first opinion is free. The repair gets a quote by options, after the diagnosis. To give you an idea, here are the prices I show for the closest services.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your website and what you see. Within 24 hours, I tell you by email what I can see from the outside: what the site is built with, the PHP version when the server shows it, the most likely lead and where to start. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'WordPress and PHP update',
        price: '€190 to €390 excl. VAT',
        priceIncludingTax: '€228 to €468 incl. VAT',
        description:
          'WordPress, the theme, the plugins and the PHP version: €190 for a brochure website, €390 for an online shop or a busy site. Off-server backup, test on a copy and written report included.',
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Business software, intranet, application',
        price: 'From €690 excl. VAT',
        description:
          'When a custom tool no longer starts after a version change: PHP and framework upgrade, tests on a copy, supported go-live.',
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Brochure website to rebuild',
        price: 'From €1,500 excl. VAT',
        description:
          'When the site is too old to be repaired at a reasonable price, I rebuild it and keep your texts, your photos, your domain name and the addresses of your pages.',
        isHighlighted: false,
      },
    ],
    notes: [
      'Repair of a broken website: from €190. The exact price is written in a quote after the diagnosis, because it depends on the cause.',
      'These are guide prices, not a quote: the price of your job is written in the quote by options, before any change. Afterwards, if you wish, maintenance costs €100 to €300 per month.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Send my website link',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Test my website for free first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every repair',
    title: 'What does not change, whatever the breakdown',
    intro:
      'When a website no longer loads, the urge is to reinstall everything right away. That is often how pages or settings get lost. Hence these precautions.',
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
          'I look for what triggered the breakdown (a plugin, the theme, the PHP version, a modified file) so the site does not fall over again at the next update.',
      },
      {
        title: 'Fixes tested on a copy',
        description:
          'When the repair touches the PHP, WordPress or plugin versions, it goes on a copy of the site first.',
      },
      {
        title: 'Access stays yours',
        description:
          'Hosting, domain name, admin: everything stays in your name. You can change provider whenever you like, me included.',
      },
      {
        title: 'Written report',
        description: 'What was broken, why, what I changed and what to keep an eye on, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business, a freelancer or an association whose website no longer loads, or no longer loads properly, and who has nobody left to look after it.',
    items: [
      {
        title: '“There has been a critical error on this website”',
        description:
          'This is the message WordPress shows when a PHP error stops the page. It often appears right after a plugin, theme or PHP version update. The message does not give the cause: it is in the error logs.',
      },
      {
        title: 'A blank page or a 500 error',
        description:
          'The site shows nothing, or just “500”. The server crashed while building the page. The cause can come from the site’s code as well as from the hosting settings: I start by finding it.',
      },
      {
        title: 'A site broken after a PHP version change',
        description: `According to php.net (“Supported Versions” page, read on 13 December 2026), PHP${NBSP}8.2 gets no more security fixes after 31 December 2026. Hosts then withdraw the old versions and move sites to a newer one, and an old theme or plugin can then break the site.`,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'The site does not respond at all',
        description:
          'Before searching inside the site, you need to know whether the outage comes from the host. The free “Is your web host down?” tool on this site shows the status announced by six hosts.',
        link: { label: 'Check whether my host is down', to: '/en/tools/web-host-down' },
      },
      {
        title: 'A Joomla website',
        description: `The method is the same: copy, search for the cause, fix, written report. In November 2026, I moved the Joomla website of a psychology practice from Joomla${NBSP}5.4 to Joomla${NBSP}6 and from PHP${NBSP}8.2 to PHP${NBSP}8.3, with the same layout and the same forms.`,
        link: { label: 'The Joomla offer and its prices', to: '/en/joomla-website-update' },
      },
      {
        title: 'A site that does strange things',
        description:
          'A redirect to another site, pages you did not write showing in Google, a critical error that appeared without any update: the site may be hacked. The clean-up has its own page.',
        link: { label: 'The hacked site clean-up offer', to: '/en/hacked-wordpress-site-cleanup' },
      },
      {
        title: 'Not for: a site built with an online website builder',
        description:
          'With Wix, Jimdo or Shopify, the provider handles the technical side. If the site no longer loads, its support is the right contact; I tell you so in the first opinion.',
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
    title: 'Four steps, from your message to the repaired site',
    intro: 'You can stop after each step. Nothing is changed before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 24 hours',
        description:
          'You send me the link and what you see. I look at what can be seen from the outside and reply by email: what the site is built with, the most likely lead, where to start.',
      },
      {
        label: 'Copy and diagnosis',
        title: 'A copy off the server, then the cause',
        description:
          'With your access, I copy the files and the database. Then I read the error logs and look for what triggered the breakdown. You receive a quote by options.',
      },
      {
        label: 'Repair',
        title: 'Fix it, on a copy first',
        description:
          'I update, replace or fix what blocks: plugin, theme, PHP version, settings. Anything that touches versions goes on a copy first.',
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
        question: 'My website no longer loads: who can fix it?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, repairs broken websites remotely, anywhere in France: WordPress critical error, blank page, 500 error, site broken after a PHP version change. I make a full copy of the site off the server, look for the cause, fix it, and give you a written report. I work on WordPress, Joomla and PHP websites. The first opinion is free, within 24 hours, by email.',
      },
      {
        question: 'How much does it cost to repair a broken website?',
        answer:
          'The first opinion is free. A repair starts at €190; the exact price is written in a quote after the diagnosis, because it depends on the cause. To give you an idea, here are the prices I show for the closest services: the update of WordPress, the theme, the plugins and PHP costs €190 for a brochure website and €390 for an online shop or a busy site; the upgrade of business software, an intranet or an application starts at €690; a rebuilt brochure website starts at €1,500; maintenance costs €100 to €300 per month. Your price is written in a quote by options, before any change. Prices exclude VAT (20% in France).',
      },
      {
        question: '“There has been a critical error on this website”: what should I do first?',
        answer:
          'Write down what changed just before: a plugin or theme update, a message from your host about the PHP version. Do not reinstall or delete anything by hand: you risk erasing the trace of the cause, or settings. If you have a recent backup, keep it aside. Then send me the link to the site and what you wrote down.',
      },
      {
        question: 'My host changed the PHP version and my site is broken: what should I do?',
        answer: `If your host still allows it, going back to the previous version can bring the site back online while the update is done properly. But it only buys time: according to php.net (read on 13 December 2026), PHP${NBSP}8.2 gets no more security fixes after 31 December 2026, and PHP${NBSP}8.3 after 31 December 2027. The real repair is to update WordPress, the theme and the plugins on a copy, then move to a supported version: €190 for a brochure website, €390 for an online shop or a busy site.`,
      },
      {
        question: 'My website does not respond at all: is it my host’s fault?',
        answer:
          'Maybe. Start with the free “Is your web host down?” tool on this site, which shows the status announced by six hosts. If the host announces an incident, there is nothing to repair in the site: you have to wait for the incident to end. Otherwise, the outage comes from the site or its hosting, and I look for it.',
      },
      {
        question: 'Should I restore a backup?',
        answer:
          'It works if the backup predates the breakdown and if the cause is gone. If the breakdown comes from a PHP version change, the backup puts the same site back on the same version, and the same error comes back. That is why I look for the cause first, then choose between restoring and fixing.',
      },
      {
        question: 'Should I repair the website or rebuild it?',
        answer:
          'I always look first at whether it can be repaired. Rebuilding is only justified when it is too old to be repaired at a reasonable price: abandoned theme, plugins without fixes, a PHP version no longer supported. In that case, the quote shows both options with their price, and you choose. A rebuilt brochure website starts at €1,500.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: repairing a website is done entirely with the hosting and admin access.',
      },
      {
        question: 'How do I keep my website from breaking again?',
        answer:
          'By keeping it up to date every month, with a backup stored off the server and checked. A site nobody touches for years ends up breaking at the first version change at the host. You can do it yourself with the report, or hand it to me: maintenance costs €100 to €300 per month, depending on what there is to look after.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro: `End of PHP${NBSP}8.2, hosts dropping old versions, the October 2026 vulnerability, hacked sites, backups: what I have written on these topics.`,
  },
  contactCta: {
    title: 'Send me the link to your website',
    description:
      'Free first opinion within 24 hours, by email. Then a quote by options, and nothing is changed before you agree on a price.',
    button: 'Send my website link',
  },
  mobileContactBar: {
    text: 'Your website no longer loads?',
    buttonLabel: 'Send my website link',
  },
}
