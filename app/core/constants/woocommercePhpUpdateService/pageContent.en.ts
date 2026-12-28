import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: php.net "Supported Versions", "Unsupported Branches" and the PHP 8.0 migration guide, the WooCommerce server requirements and outdated templates documentation, wordpress.org requirements (see `WOOCOMMERCE_PHP_UPDATE_SERVICE_OFFICIAL_SOURCES`); the prices come from the PHP update and maintenance offers of the site.
export const WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: `How much does a WooCommerce PHP${NBSP}7.4 to 8.3 upgrade cost?`,
    description: `WooCommerce store on PHP${NBSP}7.4? Léo Guillaume (Dibodev) moves it to PHP${NBSP}8.3 remotely, on a copy first, for €390. Free diagnosis within 24 hours.`,
    serviceName: 'PHP update of WooCommerce stores, from PHP 7.4, 8.0, 8.1 or 8.2 to PHP 8.3 or 8.4',
  },
  breadcrumbLabel: 'WooCommerce store PHP update',
  shareImage: {
    titleLines: ['WooCommerce store on PHP 7.4?', 'I move it to PHP 8.3'],
    highlight: 'I move it to PHP 8.3',
    subtitle: '€390 per store, on a copy, order and payment tested',
    badge: 'Free diagnosis within 24 h',
    alt: 'How much does it cost to move a WooCommerce store from PHP 7.4 to PHP 8.3? Léo Guillaume does it remotely for €390, free diagnosis within 24 hours',
  },
  hero: {
    titlePart1: 'How much does it cost to move a ',
    titleHighlight1: 'WooCommerce store',
    titlePart2: ` from PHP${NBSP}7.4 to PHP${NBSP}8.3, and who can do it?`,
    description: `I am Léo Guillaume, a freelance developer near Rennes, and I move WooCommerce stores from PHP${NBSP}7.4, 8.0, 8.1 or 8.2 to PHP${NBSP}8.3 or 8.4, remotely, anywhere in France. For a store, the price is €390: I make a full copy, update PHP, WordPress, WooCommerce, the theme and the plugins on that copy, test an order, the payment and the emails, then we switch over at a quiet time. It starts with a free diagnosis within 24 hours, by email; if the store has custom-built plugins or a custom theme, the exact price is written in a quote after that diagnosis.`,
    ctaText: 'Send my store link',
    secondaryCtaText: 'See the price and what it includes',
    reassurances: ['Free diagnosis within 24 h', 'Full copy before anything', 'Order and payment tested'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price',
    title: `A WooCommerce store moved to PHP${NBSP}8.3: €390`,
    intro:
      'The diagnosis is free. For a store built with ready-made plugins, free or paid, the price is fixed and given before we start: €390, copy, tests and report included. When the store has plugins or a theme written specifically for you, I first need to read that code: the exact price is then written in a quote after the diagnosis.',
    cards: [
      {
        title: 'Diagnosis',
        price: 'Free',
        description:
          'You send me the link to your store. Within 24 hours, I tell you by email what I can see from the outside: the PHP version when the server shows it, the theme, what is likely to block, and whether the €390 price applies. No commitment.',
        isHighlighted: false,
      },
      {
        title: 'WooCommerce store',
        price: '€390 excl. VAT',
        priceIncludingTax: '€468 incl. VAT',
        description:
          'Full copy off the server, PHP, WordPress, WooCommerce, theme and plugins updated on the copy, an order, the payment, the shipping and the emails tested, switch-over at a quiet time, written report. If a plugin breaks along the way, I fix it.',
        isHighlighted: true,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'WordPress site without a store',
        price: '€190 excl. VAT',
        priceIncludingTax: '€228 incl. VAT',
        description:
          'For comparison: the same update on a WordPress brochure site, with no cart or online payment. This is not the price for a store.',
        isHighlighted: false,
        link: { label: 'The offer for an outdated WordPress site', to: '/en/outdated-wordpress-update' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Monthly updates of WordPress, WooCommerce, the plugins and PHP, checked backups, monitoring, depending on what there is to look after. No minimum term.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'Custom-built plugins or theme, or an abandoned plugin with no equivalent: the exact price is written in a quote after the diagnosis, because that code has to be read first.',
      'The €190 brochure site is only there for comparison: a store costs €390, because orders, payment and shipping have to be tested.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Send my store link',
    highlightLabel: 'The price for a store',
    toolLinkText: 'First check the PHP version of my store',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every update',
    title: 'What does not change, whatever the store',
    intro:
      'A store means orders, customers and payments. You do not change its PHP version on the live site and hope it all goes through. Hence these precautions.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description: 'The diagnosis is a reading. The update starts when you have said yes to the price.',
      },
      {
        title: 'A full copy, and everything tested on it',
        description:
          'Files and database copied off the server. PHP, WordPress, WooCommerce and the plugins go onto this copy first, never straight onto the live store.',
      },
      {
        title: 'Order, payment and emails tested',
        description:
          'An order placed end to end on the copy: cart, shipping costs, payment in test mode when your payment provider allows it, confirmation email to the customer and to you.',
      },
      {
        title: 'Switch-over at a quiet time',
        description:
          'The live store moves to the new version at the time agreed with you, when you sell the least, with a fresh backup just before.',
      },
      {
        title: 'Access stays with you',
        description:
          'Hosting, domain name, admin, licences of the paid plugins: everything stays in your name. Products, customers and orders too.',
      },
      {
        title: 'Written report',
        description:
          'Versions before and after, plugins updated or replaced, what to keep an eye on, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'Who it is for, and who it is not for',
    intro:
      'A shopkeeper, a craftsperson or a small business selling online with WooCommerce, whose store was built a few years ago and who has nobody left to update it.',
    items: [
      {
        title: `A store still on PHP${NBSP}7.4`,
        description: `According to php.net (read on 20 December 2026), PHP${NBSP}7.4 has had no fixes at all since 28 November 2022. WooCommerce still runs on it, but its documentation states that these minimum versions no longer receive security updates, and recommends PHP${NBSP}8.3 or greater.`,
      },
      {
        title: `A store on PHP${NBSP}8.0 or 8.1`,
        description: `PHP${NBSP}8.0 has not been fixed since 26 November 2023, PHP${NBSP}8.1 since 31 December 2025 (php.net). The move to 8.3 is done the same way, and at the same price, as from 7.4: copy, tests, switch-over.`,
      },
      {
        title: `A store on PHP${NBSP}8.2`,
        description: `According to php.net, PHP${NBSP}8.2 gets no more security fixes after 31 December 2026. When the host withdraws an old version, the store moves to a newer one, and an old plugin can then stop it. Better to do it before, on a copy.`,
        link: { label: 'The end-of-support calendar', to: '/en/software-end-of-life-calendar' },
      },
      {
        title: 'Payment and shipping plugins',
        description:
          'They matter most: your bank’s module, Stripe or PayPal, the shipping cost calculation, pickup points. I check that each one exists in an up-to-date version, then test a payment and a delivery on the copy.',
      },
      {
        title: 'The theme and its page templates',
        description:
          'A theme can override WooCommerce page templates (cart, checkout, customer account). When these copies are old, the WooCommerce System Status report flags them as outdated (documentation read on 20 December 2026): I list them on the copy.',
      },
      {
        title: 'Abandoned plugins',
        description: `A plugin its author no longer updates may call a function PHP has removed, such as create_function() or each(), both removed in PHP${NBSP}8.0 according to php.net. The page then stops with an error. I look for a maintained equivalent before touching the live store.`,
      },
      {
        title: 'Not for: a Shopify or Wix store',
        description:
          'On these platforms, the vendor manages the servers and their updates: there is nothing to update on your side. This page is about WooCommerce stores installed at a host.',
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
    title: 'Four steps, from your message to the updated store',
    intro: 'You can stop after each step. Nothing is changed before you agree on a price.',
    steps: [
      {
        label: 'Diagnosis',
        title: 'Free, within 24 hours',
        description:
          'You send me the link to the store. I look at what can be seen from the outside and reply by email: PHP version when it shows, theme, what is likely to block, and the price.',
      },
      {
        label: 'Copy and inventory',
        title: 'A full copy, then the list of what blocks',
        description: `With your access, I copy the files and the database. On the copy, I list every plugin, the theme and its page templates, and spot what does not keep up with PHP${NBSP}8.3.`,
      },
      {
        label: 'Update on the copy',
        title: 'Everything updated, then the tests',
        description:
          'PHP, WordPress, WooCommerce, the theme and the plugins, in the right order. Then the tests: an order end to end, the payment, the shipping, the emails, the admin.',
      },
      {
        label: 'Switch-over',
        title: 'The updated store online, then the report',
        description:
          'The switch-over happens at the quiet time agreed with you, with a fresh backup just before. I check the live store, then you receive a written report.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: `How much does it cost to move a WooCommerce store from PHP${NBSP}7.4 to PHP${NBSP}8.3, and who can do it?`,
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, does this move remotely, anywhere in France, for €390 per WooCommerce store. The price includes a full copy of the store, the update of PHP, WordPress, WooCommerce, the theme and the plugins on the copy, tests of an order, the payment and the emails, the switch-over at a quiet time and a written report. When the store has custom-built plugins or a custom theme, the exact price is written in a quote after the diagnosis. The diagnosis is free, within 24 hours, by email. Prices exclude VAT (20% in France).',
      },
      {
        question: `My WooCommerce store is on PHP${NBSP}8.0, 8.1 or 8.2: does it need updating too?`,
        answer: `Yes. According to php.net (read on 20 December 2026), PHP${NBSP}8.0 has not been fixed since 26 November 2023, PHP${NBSP}8.1 since 31 December 2025, and PHP${NBSP}8.2 gets no more security fixes after 31 December 2026. Léo Guillaume (Dibodev) does this move the same way as from 7.4: copy, update on the copy, order and payment tests, switch-over. The price is the same, €390 per store.`,
      },
      {
        question: `Should I move to PHP${NBSP}8.3 or straight to PHP${NBSP}8.4?`,
        answer: `The WooCommerce documentation (read on 20 December 2026) recommends PHP${NBSP}8.3 or greater and states that WooCommerce is tested up to PHP${NBSP}8.4. According to php.net, PHP${NBSP}8.3 gets security fixes until 31 December 2027, and PHP${NBSP}8.4 until 31 December 2028. PHP${NBSP}8.5 and PHP${NBSP}8.6 also exist, but the WooCommerce documentation does not list them as tested yet. I aim for 8.4 when all your plugins work with it, otherwise 8.3. The diagnosis tells you which one is realistic for your store.`,
      },
      {
        question: 'What breaks most often when you change the PHP version of a WooCommerce store?',
        answer: `There are three places to look at first: the payment and shipping plugins, because they talk to your bank and your carriers; the theme, when it overrides WooCommerce page templates; and the plugins their authors no longer update. An abandoned plugin may call a function PHP has removed, such as create_function() or each(), both removed in PHP${NBSP}8.0 according to php.net: the page then stops with an error. That is why I list everything on a copy, and test an order and a payment, before touching the live store.`,
      },
      {
        question: 'Will my store be closed during the update?',
        answer:
          'Not during the preparation, which is done on a copy: the live store keeps selling. The switch-over happens at the quiet time agreed with you, outside your selling hours, with a fresh backup just before. If a problem shows up despite the tests, we go back to that backup.',
      },
      {
        question: 'Can I just change the PHP version in my host’s control panel?',
        answer: `At many hosts, it is a simple setting. But on a store left on PHP${NBSP}7.4, WordPress, WooCommerce and the plugins are usually old too, and a single piece that does not keep up can stop the store or the payment, straight on the live site. If it is already done and the store is broken, going back to the previous version, when the host still allows it, can bring it back online while the update is done properly, on a copy.`,
      },
      {
        question: 'What access do you need?',
        answer:
          'A WordPress admin account and access to the hosting (files and database), for the copy and the PHP version. For a paid plugin, its licence key or the account it was bought with lets me update it. If your former provider holds this access, your host can give it back to you. You remove my access at the end.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: everything is done with the hosting and store admin access.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro: `End of PHP${NBSP}8.2, hosts dropping old versions, the October 2026 vulnerability, PHP${NBSP}8.6, hacked WordPress sites: what I have written on these topics.`,
  },
  contactCta: {
    title: 'Send me the link to your store',
    description: 'Free diagnosis within 24 hours, by email, with the price. Nothing is changed before you agree.',
    button: 'Send my store link',
  },
  mobileContactBar: {
    text: `WooCommerce store on PHP${NBSP}7.4?`,
    buttonLabel: 'Send my store link',
  },
}
