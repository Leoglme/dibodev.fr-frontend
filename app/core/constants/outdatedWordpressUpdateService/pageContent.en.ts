import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: php.net "Supported Versions", wordpress.org "Download", "Requirements" and "Security" (see `OUTDATED_WORDPRESS_UPDATE_SERVICE_OFFICIAL_SOURCES`); the prices come from the PHP update and maintenance pages of the site.
export const OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'WordPress not updated for years: who can do it?',
    description:
      'WordPress not updated for years? Léo Guillaume, freelance, brings it up to date without breaking it, remotely: €190 for a brochure website.',
    serviceName: 'Update of a WordPress site left without updates for years (WordPress, theme, plugins, PHP)',
  },
  breadcrumbLabel: 'Outdated WordPress site update',
  shareImage: {
    titleLines: ['WordPress not updated for years?', 'I bring it up to date'],
    highlight: 'I bring it up to date',
    subtitle: 'Copy, step-by-step update, plugins replaced, supported PHP',
    badge: 'Brochure website: €190',
    alt: 'WordPress not updated for years? Léo Guillaume brings it up to date without breaking it, €190 for a brochure website',
  },
  hero: {
    titlePart1: 'Your WordPress site has not been updated for years? ',
    titleHighlight1: `I${NBSP}bring${NBSP}it${NBSP}up${NBSP}to${NBSP}date`,
    titlePart2: ' without breaking it',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I bring WordPress sites forgotten for years back up to date, remotely, anywhere in France. Old theme, page builder, abandoned plugins, outdated PHP version: I first make a full copy of the site off the server, I update step by step on a copy, I replace what is no longer maintained, then I switch over and write down what I did. It starts with a free first opinion within 24 hours, by email; the update costs €190 for a brochure website and €390 for an online shop or a busy site.',
    ctaText: 'Send my website link',
    secondaryCtaText: 'See the prices',
    reassurances: ['Free first opinion within 24 h', 'Copy of the site before anything', 'Prices stated upfront'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Offers and prices',
    title: 'Two packages, a price known before we start',
    intro:
      'The first opinion is free. Then the update has a fixed price depending on the size of the site, not an hourly rate that drifts. The only case outside the package is a theme that is no longer maintained at all: I tell you in the first opinion, and the quote then shows two options.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your website. Within 24 hours, I tell you by email what I can see from the outside: the WordPress version when it shows, the PHP version when the server shows it, the theme, and what is likely to block. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'WordPress brochure website',
        price: '€190 excl. VAT',
        priceIncludingTax: '€228 incl. VAT',
        description:
          'Off-server backup, test on a copy, update of WordPress, the theme and the plugins, abandoned plugin replaced when it blocks, move to a supported PHP version, check of the home page, the pages and the admin, written report.',
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Online shop or busy site',
        price: '€390 excl. VAT',
        priceIncludingTax: '€468 incl. VAT',
        description:
          'Everything in the brochure website package, plus many plugins, payment and shipping modules, a test order and form tests, and the fix if a plugin breaks along the way.',
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Monthly follow-up afterwards',
        price: '€100 per month excl. VAT',
        description:
          'Updates every month and monitoring, so you do not end up back at square one in five years. No minimum term.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'Theme no longer maintained or abandoned page builder: the quote shows two options, repair it or rebuild the site. A rebuilt brochure website starts at €1,500, with your texts, your photos, your domain name and the addresses of your pages.',
      'Hacked site (redirects, unknown pages in Google): the cleanup has its own offer. Broader maintenance of a site or a tool: €100 to €300 per month.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Send my website link',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Test my website for free first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every update',
    title: 'What does not change, however old the site',
    intro:
      'A site left five years without updates rarely breaks because of one single thing. It is the pile-up: WordPress, theme, plugins and PHP all moved on without it. Hence these precautions.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description:
          'The first opinion and the inventory are a reading. The update starts when you have said yes to a price.',
      },
      {
        title: 'A full copy off the server',
        description:
          'Files and database copied somewhere other than the hosting, as they are. If a step goes wrong, we go back to that copy.',
      },
      {
        title: 'Step by step, on a copy',
        description:
          'I do not jump five years in one go on the live site. Updates go on a copy of the site first, in an order that avoids blockages: plugins, theme, WordPress, then PHP.',
      },
      {
        title: 'Abandoned plugins replaced',
        description:
          'A plugin that no longer gets updates is replaced by a maintained plugin that does the same job, keeping your settings when possible.',
      },
      {
        title: 'The access stays yours',
        description:
          'Hosting, domain name, admin: everything stays in your name. You can change provider whenever you want, me included.',
      },
      {
        title: 'Written report',
        description: 'The versions before and after, what was replaced, what remains to watch, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business, a self-employed professional or an association whose WordPress site was built years ago, and that nobody dares to update any more.',
    items: [
      {
        title: 'The “Update” button scares you',
        description:
          'Rightly so: on a site left for years without updates, clicking everything at once can bring up a critical error. An old theme, a page builder or an abandoned plugin does not always keep up with the new version of WordPress or PHP.',
      },
      {
        title: 'The person who built the site is gone',
        description:
          'A closed agency, a nephew, a former employee. The first thing is to recover the hosting and admin access: I tell you which ones I need, and they stay in your name.',
      },
      {
        title: 'Your site runs on an old PHP version',
        description: `According to php.net (“Supported Versions” page, read on 14 December 2026), PHP${NBSP}8.2 gets no more security fixes after 31 December 2026, PHP${NBSP}8.3 after 31 December 2027. Hosts then drop old versions and move sites to a newer one: a site left behind can break overnight.`,
        link: { label: 'The end-of-support calendar', to: '/en/software-end-of-life-calendar' },
      },
      {
        title: 'WordPress is several versions behind',
        description: `On wordpress.org (“Download” and “Security” pages, read on 14 December 2026), the version offered is WordPress${NBSP}7.2, and only the latest version is officially supported. Fixes sent to older versions are a courtesy of the security team, not a commitment.`,
      },
      {
        title: 'Your site is already down',
        description:
          'The message “There has been a critical error on this website”, a blank page, a 500 error: we repair first, update next. The repair has its own page.',
        link: { label: 'The repair offer', to: '/en/website-repair-service' },
      },
      {
        title: 'A site that does strange things',
        description:
          'A redirect to another site, pages you did not write showing in Google: a site left long without updates is an easy target. If so, it has to be cleaned before it is updated.',
        link: { label: `The hacked site cleanup${NBSP}offer`, to: '/en/hacked-wordpress-site-cleanup' },
      },
      {
        title: 'Not for: a site built with an online website builder',
        description:
          'With Wix, Jimdo or Shopify, the publisher does the updates. There is nothing to update on your side; I tell you in the first opinion.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: a site whose access nobody can recover',
        description:
          'Without hosting or admin access, I cannot copy or update anything; your host can often give it back to you, so that is where to start. I do not come on site and I do not do on-call work: I answer by email first, by phone next.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Five steps, from your message to an up-to-date site',
    intro: 'You can stop after each step. Nothing is changed before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 24 hours',
        description:
          'You send me the link. I look at what can be seen from the outside and answer by email: visible versions, theme, what is likely to block, the package that fits.',
      },
      {
        label: 'Copy',
        title: 'A full copy off the server',
        description:
          'With your access, I copy the files and the database, then take stock: theme, page builder, plugins, and the ones no longer maintained.',
      },
      {
        label: 'Update',
        title: 'Step by step, on a copy',
        description:
          'Plugins, theme, WordPress, then a supported PHP version. Abandoned plugins are replaced. If the theme is no longer maintained, I stop and offer you the two options of the quote.',
      },
      {
        label: 'Check',
        title: 'Pages and forms checked',
        description:
          'I compare the updated copy with the current site: home page, key pages, menus, contact forms, and the checkout for an online shop.',
      },
      {
        label: 'Switch-over',
        title: 'The updated site live, then the report',
        description:
          'The updated version replaces the old one, and I check again on the live site. You receive a written report of the versions and of what was replaced.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'My WordPress site has not been updated for 5 years: who can update it without breaking everything, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, brings WordPress sites left for years without updates back up to date, remotely, anywhere in France. I make a full copy of the site off the server, update step by step on a copy (plugins, theme, WordPress, then PHP), replace abandoned plugins, check the pages and forms, then switch over and give you a written report. It costs €190 for a brochure website and €390 for an online shop or a busy site. The first opinion is free, within 24 hours, by email. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Why not just click “Update”?',
        answer:
          'Because on a site left years behind, everything has moved at the same time. An abandoned plugin or an old page builder may not work with the new version of WordPress or PHP, and the site then shows a critical error. Without a copy off the server, going back becomes hard. That is why I update step by step, on a copy.',
      },
      {
        question: 'What is the risk of doing nothing?',
        answer: `Two things. Security holes: according to wordpress.org (“Security” page, read on 14 December 2026), only the latest version of WordPress is officially supported, and an abandoned plugin gets no fixes at all. And the host: according to php.net (read on 14 December 2026), PHP${NBSP}8.2 gets no more security fixes after 31 December 2026; when the host drops an old version, a site left behind can break without warning.`,
      },
      {
        question: 'Which PHP version should we aim for?',
        answer: `A version that is still supported. On wordpress.org (“Download” and “Requirements” pages, read on 14 December 2026), WordPress recommends PHP${NBSP}8.3 or greater; it still works with PHP${NBSP}7.4, but those versions are no longer supported. According to php.net, PHP${NBSP}8.3 gets security fixes until 31 December 2027 and PHP${NBSP}8.4 until 31 December 2028. I pick the most recent one your theme and plugins support after the update.`,
      },
      {
        question: 'What if my theme is no longer maintained?',
        answer:
          'That is the only case outside the package. The quote then shows two options with their price: repair the theme so it works with current versions, or rebuild the site. A rebuilt brochure website starts at €1,500, keeping your texts, your photos, your domain name and the addresses of your pages. You choose.',
      },
      {
        question: 'Will my site be offline during the update?',
        answer:
          'No, the site stays online during all the work on the copy. The switch-over itself is short; if it needs a minute of downtime, I warn you beforehand.',
      },
      {
        question: 'Should I rebuild the site rather than update it?',
        answer:
          'I always look first at whether the update is enough. Most of the time, it is. Rebuilding is only justified when the theme is abandoned and repairing it would cost almost as much as a new site. In that case, I show you both prices and you decide.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: everything is done with the hosting and admin access.',
      },
      {
        question: 'How do I avoid being back at the same point in five years?',
        answer:
          'By updating the site every month, with a backup stored off the server. You can do it yourself with the report, or hand it to me: the monthly follow-up of an updated site costs €100 per month, with no minimum term.',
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
      'Free first opinion within 24 hours, by email. Then a price stated upfront, and nothing is changed before you agree.',
    button: 'Send my website link',
  },
  mobileContactBar: {
    text: 'WordPress not updated for years?',
    buttonLabel: 'Send my website link',
  },
}
