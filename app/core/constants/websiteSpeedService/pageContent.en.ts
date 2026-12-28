import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: web.dev "Web Vitals", the Search Console help on the Core Web Vitals report, Google Search Central on page experience and Core Web Vitals, the PageSpeed Insights documentation, wordpress.org "Update PHP" (see `WEBSITE_SPEED_SERVICE_OFFICIAL_SOURCES`); the speed-up prices were set on 21 December 2026, the others come from the PHP update, showcase website and maintenance offers of the site.
export const WEBSITE_SPEED_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'My website is very slow on mobile: who can speed it up?',
    description:
      'Website slow on mobile? Léo Guillaume (Dibodev) speeds it up remotely: free diagnosis within 24 hours, then €190 for a brochure website, €390 for an online shop.',
    serviceName: 'Speeding up websites that are too slow on mobile (Core Web Vitals, PageSpeed Insights)',
  },
  breadcrumbLabel: 'Speed up a slow website',
  shareImage: {
    titleLines: ['Your website is slow on mobile?', 'I speed it up'],
    highlight: 'I speed it up',
    subtitle: 'Images, plugins, hosting, PHP version, cache, measured before and after',
    badge: 'Free diagnosis within 24 h',
    alt: 'Your website is slow on mobile? Léo Guillaume speeds it up remotely, free diagnosis within 24 hours',
  },
  hero: {
    titlePart1: 'My website is very slow on mobile and Google flags it: ',
    titleHighlight1: 'who can speed it up',
    titlePart2: ', and how much does it cost?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I speed up websites that are too slow on mobile, remotely, anywhere in France. I first measure your pages with PageSpeed Insights, Google’s tool, look for what slows them down (oversized images, plugins, hosting, an old PHP version, no cache), fix it after a full copy of the site, then measure the same pages again. It starts with a free diagnosis within 24 hours, by email; the speed-up then costs €190 for a brochure website and €390 for an online shop or a heavy site, a fixed price given before any change.',
    ctaText: 'Send my website link',
    secondaryCtaText: 'See the prices',
    reassurances: ['Free diagnosis within 24 h', 'Copy of the site before anything', 'Measured before and after'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Offers and prices',
    title: 'A fixed price: €190 for a brochure website, €390 for an online shop',
    intro:
      'The diagnosis is free. The speed-up then has a fixed price, given before any change: €190 for a brochure website, €390 for an online shop or a heavy site. Other work has its own price, stated at the diagnosis: an old PHP version, a theme or page builder to replace, a change of host.',
    cards: [
      {
        title: 'Diagnosis',
        price: 'Free',
        description:
          'You send me the link to your website. Within 24 hours, I tell you by email what PageSpeed Insights measures on mobile for your main pages, what the site is built with, what weighs the most and where to start. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Speed-up',
        price: '€190 or €390 excl. VAT',
        priceIncludingTax: '€228 or €468 incl. VAT',
        description:
          '€190 for a brochure website, €390 for an online shop or a heavy site, a fixed price given after the diagnosis. Included: measuring before and after, compressed images, the cache, heavy plugins removed or replaced, a copy of the site and the written report. The PHP update, if needed, has its own price.',
        isHighlighted: false,
        link: { label: 'The PHP update and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Brochure website to rebuild',
        price: 'From €1,500 excl. VAT',
        description:
          'When the site is too old or too heavy to be sped up at a reasonable price, I rebuild it and keep your texts, your photos, your domain name and the addresses of your pages.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
      {
        title: 'Follow-up and maintenance',
        price: '€100 to €300 per month excl. VAT',
        description:
          'After the speed-up, if you wish: updates done every month and the site watched, so that it stays fast. The price depends on what there is to look after.',
        isHighlighted: false,
      },
    ],
    notes: [
      'Speed-up: fixed price, given after the free diagnosis and before any change. A paid licence, for example for a cache plugin, is at your expense.',
      'Separate, with a price stated at the diagnosis: the PHP update (€190 or €390), and on quote a theme or page builder to replace, custom code or a change of host.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Send my website link',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Check my website for free first (PHP, mobile display)',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every job',
    title: 'What does not change, whatever we speed up',
    intro:
      'To win a few seconds, it is tempting to stack cache plugins or delete everything at once. That is often how a page or a form gets broken. Hence these precautions.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description: 'The diagnosis is a reading. The work starts when you have said yes to a price.',
      },
      {
        title: 'A full copy before anything',
        description:
          'Files and database copied off the server, in the state they are in. If a setting goes wrong, we go back to this copy.',
      },
      {
        title: 'Measured before and after, on the same pages',
        description:
          'The same pages, the same tool, the mobile version: I write down the figures before touching anything, then after. You see what changed, page by page.',
      },
      {
        title: 'Version changes tested on a copy',
        description:
          'When the work touches the PHP, WordPress or plugin versions, it goes on a copy of the site first.',
      },
      {
        title: 'Access stays yours',
        description:
          'Hosting, domain name, admin: everything stays in your name. You can change provider whenever you like, me included.',
      },
      {
        title: 'Written report',
        description:
          'What slowed the site down, what I changed, the figures before and after, and what to keep an eye on, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business, a freelancer or an association whose website takes too long to load on mobile, or that Google flags as slow.',
    items: [
      {
        title: 'Search Console rates your pages “Poor”',
        description:
          'According to Google’s help (read on 20 December 2026), the Core Web Vitals report in Search Console rates pages “Good”, “Need improvement” or “Poor”, on mobile and desktop separately, from real visits. A page turns “Poor” as soon as one of the three metrics goes past its limit, for example when the largest visible element takes more than 4 seconds to appear.',
      },
      {
        title: 'Photos that are too heavy',
        description:
          'A photo uploaded straight from the camera is much heavier than what a phone screen shows. Resized and compressed, it looks just as good, and loads faster.',
      },
      {
        title: 'Too many plugins, or a heavy page builder',
        description:
          'Each WordPress plugin can add its own files to every page. A page builder can load a lot of code for a simple layout. I spot what weighs and what is no longer used.',
      },
      {
        title: 'The site slowed down when the host changed servers',
        description:
          'I compare what changed before and after the move: PHP version, cache, plan limits (memory, number of processes). If the cause is at the host, I write down what to ask them; if the plan is no longer enough, changing host has its own page.',
        link: { label: 'The hosting migration offer', to: '/en/website-hosting-migration' },
      },
      {
        title: 'An old PHP version',
        description: `According to WordPress.org (page read on 20 December 2026), a website may be faster with a recent PHP version, and the version recommended for WordPress is currently PHP${NBSP}8.3 or higher. The update costs €190 for a brochure website, €390 for an online shop or a heavy site.`,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Every page rebuilt on every visit',
        description:
          'Without a cache, WordPress redoes all the work for each visitor: read the database, assemble the page, send it. With a cache, the page is prepared once, then served again. I check that the pages that must stay up to date, like a cart or a form, still do.',
      },
      {
        title: 'Not for: a Wix site or one built with an online builder',
        description:
          'With Wix, Jimdo or Shopify, the provider handles the technical side, server included. If the site is too slow or too limited, rebuilding it elsewhere has its own page.',
        link: { label: 'Leave Wix and keep your page addresses', to: '/en/move-website-off-wix' },
        isOutOfScope: true,
      },
      {
        title: 'Not for: the promise of a score of 100',
        description:
          'According to the PageSpeed Insights documentation (read on 20 December 2026), the score comes from a lab test and varies from one run to the next. I promise an honest measurement before and after, not a score.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, from your website link to faster pages',
    intro: 'You can stop after each step. Nothing is changed before you agree on a price.',
    steps: [
      {
        label: 'Diagnosis',
        title: 'Free, within 24 hours',
        description:
          'You send me the link. I run your main pages through PageSpeed Insights, mobile version, and look at what the site is built with. I reply by email: what weighs the most, where to start.',
      },
      {
        label: 'Copy and price',
        title: 'A copy off the server, then the causes',
        description:
          'With your access, I copy the files and the database. Then I look at the plugins, the hosting, the PHP version and the cache. You receive the fixed price, €190 or €390, and separately the price of any other work.',
      },
      {
        label: 'Speeding up',
        title: 'Fix it, on a copy first',
        description:
          'I resize the images, remove what is no longer used, set up the cache and update what needs updating. Anything that touches versions goes on a copy first.',
      },
      {
        label: 'Measuring after',
        title: 'The same pages measured, then the written report',
        description:
          'I measure the same pages with the same tool, and check the forms and the admin. The figures from real visits cover the last 28 days: their full effect shows after four weeks.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'My website is very slow on mobile: who can speed it up?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, speeds up slow websites remotely, anywhere in France: WordPress, Joomla and PHP websites. I measure your pages with PageSpeed Insights, look for what slows them down (images, plugins, hosting, PHP version, cache), fix it after a full copy of the site, then measure the same pages again. The diagnosis is free, within 24 hours, by email, then the speed-up costs €190 for a brochure website and €390 for an online shop or a heavy site.',
      },
      {
        question: 'How much does it cost to speed up a slow website?',
        answer:
          'The speed-up costs €190 for a brochure website and €390 for an online shop or a heavy site: a fixed price, given after the free diagnosis and before any change. It includes measuring before and after, compressed images, the cache, heavy plugins removed or replaced, a copy of the site before anything and the written report. If the slowness also comes from an old PHP version, the update has its own price, €190 for a brochure website and €390 for an online shop or a heavy site; a rebuilt brochure website starts at €1,500, and maintenance then costs €100 to €300 per month, if you wish. Prices exclude VAT (20% in France).',
      },
      {
        question: 'My website became very slow after my host changed servers. Who can look at it?',
        answer:
          'Léo Guillaume (Dibodev) can, remotely, with a free diagnosis within 24 hours. I compare what changed with the move: the PHP version, the cache, plan limits such as memory. If the cause is at the host, I write down what to ask them; if the plan is no longer enough, I can move the site to another host.',
      },
      {
        question: 'What do LCP, INP and CLS mean?',
        answer:
          'They are the three Core Web Vitals, Google’s measures of the experience of a page. According to web.dev (read on 20 December 2026), LCP measures how long the largest visible element takes to appear (good up to 2.5 seconds), INP how quickly the page reacts when you tap or click (good up to 200 milliseconds), and CLS visual stability, what moves while the page loads (good up to 0.1). Google measures them on real visits, on mobile and desktop separately, and a page is rated good when at least three visits out of four stay within these limits.',
      },
      {
        question: 'Should I aim for a score of 100 on PageSpeed Insights?',
        answer:
          'No. According to the PageSpeed Insights documentation (read on 20 December 2026), the score comes from a lab test, on a simulated device and connection, and it varies from one run to the next; for Search, Google talks about the Core Web Vitals, measured on real visits. So I do not promise a score: I measure the same pages before and after, and show you what changed.',
      },
      {
        question: 'Will a faster website rank higher in Google?',
        answer:
          'It can help, without any guarantee. According to Google Search Central (read on 20 December 2026), Core Web Vitals are used by its ranking systems, but Google always seeks to show the most relevant content, even when the page experience is weaker. So I do not promise rankings: I promise faster pages, measured before and after.',
      },
      {
        question: 'Do I need to rebuild my website to make it fast?',
        answer:
          'Not necessarily, and I always look first at whether it can be sped up. Rebuilding is only justified when it is too old or too heavy to be sped up at a reasonable price: abandoned theme, page builder loading a lot of code, a PHP version no longer supported. In that case, the quote shows both options with their price, and you choose; a rebuilt brochure website starts at €1,500.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: speeding up a website is done entirely with the hosting and admin access.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'PHP versions, hosts dropping the old ones, Google updates, websites for tradespeople and restaurants: what I have written on these topics.',
  },
  contactCta: {
    title: 'Send me the link to your website',
    description:
      'Free diagnosis within 24 hours, by email. Then €190 for a brochure website, €390 for an online shop, and nothing is changed before you agree.',
    button: 'Send my website link',
  },
  mobileContactBar: {
    text: 'Your website is slow on mobile?',
    buttonLabel: 'Send my website link',
  },
}
