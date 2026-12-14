import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: PrestaShop news posts and devdocs, GitHub releases, php.net (see `PRESTASHOP_UPDATE_SERVICE_OFFICIAL_SOURCES`); prices come from the other service pages of the site.
export const PRESTASHOP_UPDATE_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: `PrestaShop${NBSP}1.7 unmaintained: who can upgrade my shop?`,
    description: `Shop on PrestaShop${NBSP}1.7, no longer maintained? Léo Guillaume, freelance, moves it to a supported version remotely, on a copy. Free first opinion within 48 hours.`,
    serviceName: 'Upgrade of PrestaShop 1.7 shops to PrestaShop 8 or 9',
  },
  breadcrumbLabel: 'PrestaShop 1.7 upgrade',
  shareImage: {
    titleLines: ['Shop on PrestaShop 1.7?', 'I upgrade it'],
    highlight: 'I upgrade it',
    subtitle: 'To PrestaShop 8 or 9, on a copy, orders and payment tested',
    badge: 'Free first opinion within 48 h',
    alt: 'Shop on PrestaShop 1.7? Léo Guillaume upgrades it remotely, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: `Is your shop on PrestaShop${NBSP}1.7? `,
    titleHighlight1: `I${NBSP}upgrade${NBSP}it`,
    titlePart2: ' remotely',
    description: `I am Léo Guillaume, a freelance developer near Rennes, and I upgrade PrestaShop shops remotely, anywhere in France. Version 1.7 has not been maintained since PrestaShop${NBSP}9 came out, and it does not run on PHP${NBSP}8: I make a full copy of the shop, upgrade it on that copy, test orders, payment and emails, then we switch over. It starts with a free first opinion within 48 hours, by email; the upgrade is priced in a quote after the diagnosis, because it depends on your theme and your modules.`,
    ctaText: 'Send my shop link',
    secondaryCtaText: 'See the price guide',
    reassurances: ['Free first opinion within 48 h', 'Full copy before anything', 'Orders and payment tested'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The upgrade is priced after the diagnosis',
    intro: `I cannot give a fixed price to move from PrestaShop${NBSP}1.7 to 8 or 9: a shop with the Classic theme and five modules is not the same work as a shop with a purchased theme, twenty modules and overrides in the code. The first opinion is free. The upgrade gets a quote by options, after the diagnosis. To give you an idea, here are the prices I show for the closest services.`,
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your shop. Within 48 hours, I tell you by email what I can see from the outside: the platform, the PHP version when the server shows it, the theme, and where to start. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Update of a shop that keeps its version',
        price: '€390',
        description: `For a shop already on PrestaShop${NBSP}8 or 9: PHP, modules and theme updated, payment and shipping modules checked, a test order, backup and report included. This is not the price of an upgrade from 1.7 to 8 or 9.`,
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Maintenance after the upgrade',
        price: '€100 to €300 per month',
        description:
          'Monthly updates of PrestaShop, the modules and PHP, checked backups, monitoring, depending on what there is to look after. No minimum term.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      `Upgrade from PrestaShop${NBSP}1.7 to 8 or 9: quoted after the diagnosis. When too many modules do not exist for the target version, the quote shows two options with their price, and you choose.`,
      'These are guide prices, not a quote: the price of your job is written in the quote by options, before any change.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Send my shop link',
    highlightLabel: 'Always the first step',
    toolLinkText: 'First check the platform and PHP version of my shop',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every upgrade',
    title: 'What does not change, whatever the shop',
    intro:
      'A shop means orders, customers and payments. You do not update it straight on the live site and hope it all goes through. Hence these precautions.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description:
          'The first opinion and the diagnosis are a reading. The upgrade starts when you have said yes to a price.',
      },
      {
        title: 'A full copy before anything',
        description: 'Files and database copied off the server. If anything goes wrong, we go back to this copy.',
      },
      {
        title: 'The upgrade done on a copy',
        description: 'The whole upgrade is done on a copy of the shop first, never straight on the live shop.',
      },
      {
        title: 'Orders, payment and emails tested',
        description: 'An order placed end to end on the copy: cart, carrier, payment, confirmation email, invoice.',
      },
      {
        title: 'Your data kept',
        description:
          'Products, customers, orders, page addresses: everything stays. Hosting and access stay in your name.',
      },
      {
        title: 'Written report',
        description:
          'Versions before and after, modules updated or replaced, what to keep an eye on, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business or a shopkeeper whose PrestaShop shop was built several years ago, and who has nobody left to update it.',
    items: [
      {
        title: `PrestaShop${NBSP}1.7: no longer maintained`,
        description: `In January 2023, PrestaShop wrote that maintenance of 1.7.8 would end when PrestaShop${NBSP}9 came out; version 9 was announced on 10 June 2025. The last release published is 1.7.8.11 (official sources read on 14 December 2026).`,
        link: { label: 'The end-of-support calendar', to: '/en/software-end-of-life-calendar' },
      },
      {
        title: `1.7 does not run on PHP${NBSP}8`,
        description: `According to the PrestaShop documentation, 1.7.8 accepts PHP${NBSP}7.1 to 7.4. And php.net states that PHP${NBSP}7.4 has had no fixes at all since 28 November 2022. The shop therefore runs on a PHP that nobody fixes any more.`,
      },
      {
        title: `PrestaShop${NBSP}8: in extended support`,
        description: `Since 4 July 2025, 8.2 only gets critical and security fixes, until PrestaShop${NBSP}10 comes out. Its documentation lists PHP${NBSP}7.2 to 8.1, and PHP${NBSP}8.1 has not been fixed since 31 December 2025.`,
      },
      {
        title: `PrestaShop${NBSP}9: the supported version`,
        description: `It runs on PHP${NBSP}8.1 to 8.4. According to php.net, PHP${NBSP}8.2 is fixed until 31 December 2026, 8.3 until 31 December 2027 and 8.4 until 31 December 2028. It is the version I aim for when your modules exist for it.`,
      },
      {
        title: 'Theme, modules and overrides',
        description:
          'This is where things break: a theme bought for 1.7, modules whose publisher has gone, “override” files that change the PrestaShop core. I list them one by one on the copy before pricing.',
      },
      {
        title: 'Payment and shipping modules',
        description:
          'The bank and carrier modules must exist for the target version. I check each one, then test a payment and a shipment on the copy.',
      },
      {
        title: 'A host dropping old PHP versions',
        description: `When the host withdraws PHP${NBSP}7.4, a 1.7 shop can stop overnight. Better to upgrade before, on a copy, than after an outage.`,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Not for: a large shop with lots of custom development',
        description:
          'Dozens of modules built for you, a link with a management system or marketplaces: a PrestaShop agency with a team is better placed. I tell you so in the first opinion.',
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
    title: 'Five steps, from your message to the upgraded shop',
    intro: 'You can stop after each step. Nothing is changed before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You send me the link to the shop. I look at what can be seen from the outside and reply by email: platform, PHP version when it shows, theme, where to start.',
      },
      {
        label: 'Copy and inventory',
        title: 'A full copy, then the list of what blocks',
        description:
          'With your access, I copy the files and the database. I list the exact version, the theme, every module and every override, and what exists for the target version.',
      },
      {
        label: 'Quote',
        title: 'A quote by options',
        description:
          'The price of the upgrade, and when too many modules do not exist for the target version, two options with their price. You choose.',
      },
      {
        label: 'Upgrade on the copy',
        title: 'Upgrade and tests on the copy',
        description:
          'PrestaShop, PHP, theme and modules upgraded on the copy. Then the tests: orders, payment, carriers, emails, back office.',
      },
      {
        label: 'Switch-over',
        title: 'The upgraded shop online, then the report',
        description:
          'The switch-over happens at the agreed time, with a fresh backup just before. You receive a written report of what was done.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: `My shop is on PrestaShop${NBSP}1.7 and no longer maintained: who can upgrade it to PrestaShop${NBSP}8 or 9?`,
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, upgrades PrestaShop shops remotely, anywhere in France. I make a full copy of the shop, list the theme, the modules and the overrides, then upgrade on the copy and test orders, payment and emails before switching over. You receive a written report. The first opinion is free, within 48 hours, by email, and the upgrade is priced in a quote after the diagnosis.',
      },
      {
        question: `How much does it cost to upgrade a PrestaShop${NBSP}1.7 shop?`,
        answer:
          'The first opinion is free. The upgrade from 1.7 to 8 or 9 is priced in a quote after the diagnosis, because it depends on the theme, the number of modules and the overrides. To give you an idea, here are the prices I show for the closest services: updating PHP, the modules and the theme of a shop that keeps its version costs €390; maintenance costs €100 to €300 per month. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'My 1.7 shop still works: why change?',
        answer: `Because it no longer gets fixes, and neither does the PHP it runs on. According to the PrestaShop documentation, 1.7.8 accepts PHP${NBSP}7.1 to 7.4, and php.net states that PHP${NBSP}7.4 has not been fixed since 28 November 2022 (sources read on 14 December 2026). A shop takes payments and stores customer data: it is the first thing to keep up to date. And the day the host withdraws old PHP versions, the shop can stop.`,
      },
      {
        question: `Should I move to PrestaShop${NBSP}8 or straight to 9?`,
        answer: `I aim for 9 when your modules exist for it. Version 8.2 has been in extended support since 4 July 2025 (critical and security fixes only, until PrestaShop${NBSP}10 comes out), and its documentation lists PHP${NBSP}7.2 to 8.1, a PHP version no longer fixed since 31 December 2025. Version 9 runs on PHP${NBSP}8.1 to 8.4, versions that are still fixed. The diagnosis tells you which one is realistic for your shop.`,
      },
      {
        question: 'Can I use the official upgrade module myself?',
        answer:
          'Yes, PrestaShop provides an official module, “Update Assistant” (formerly “1-Click Upgrade”). It moves PrestaShop to a newer version, but it does not make a theme or modules bought years ago compatible, and PrestaShop itself advises testing thoroughly first. That is why I use it on a copy, never straight on the live shop.',
      },
      {
        question: `What if my theme or some modules do not exist for PrestaShop${NBSP}9?`,
        answer:
          'It is the most common case with an old shop. An abandoned module can be replaced by an equivalent, a purchased theme can be adapted or replaced. When too many modules are missing, the quote shows two options with their price, for example keeping the theme while replacing the modules, or starting again from a recent theme, and you choose.',
      },
      {
        question: 'Will I keep my products, customers and orders?',
        answer:
          'Yes. An upgrade keeps the database: products, categories, customers, orders, page addresses. I check it on the copy before the switch-over, with an order placed end to end.',
      },
      {
        question: 'Will my shop be closed?',
        answer:
          'Not during the preparation, which is done on a copy. The switch-over happens at a time agreed with you, outside your selling hours, with a fresh backup just before.',
      },
      {
        question: 'What access do you need?',
        answer:
          'A PrestaShop admin account and access to the hosting (files and database), for the copy and the PHP version. If your former provider holds them, your host can give them back to you. You remove them at the end.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: everything is done with the hosting and admin access.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro: `End of PHP${NBSP}8.2, hosts dropping old versions, the October 2026 vulnerability: what I have written on these topics.`,
  },
  contactCta: {
    title: 'Send me the link to your shop',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options, and nothing is changed before you agree on a price.',
    button: 'Send my shop link',
  },
  mobileContactBar: {
    text: `Shop on PrestaShop${NBSP}1.7?`,
    buttonLabel: 'Send my shop link',
  },
}
