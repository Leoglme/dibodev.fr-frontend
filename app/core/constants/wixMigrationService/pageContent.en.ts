import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 20 December 2026: the Wix help center on exports, backups, domains and plan cancellation, Google Search Central on site moves and 301 redirects (see `WIX_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the showcase website, trade website and maintenance offers of the site.
export const WIX_MIGRATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can rebuild my Wix site without losing my SEO?',
    description:
      'Wix site too limited? Léo Guillaume (Dibodev) rebuilds it elsewhere and redirects every old address. Custom site from €1,500, template site €290.',
    serviceName:
      'Rebuilding a Wix website that has become too limited as an independent site, with content transfer and redirects of the old addresses',
  },
  breadcrumbLabel: 'Leave Wix',
  shareImage: {
    titleLines: ['Your Wix site is too limited?', 'I rebuild it elsewhere'],
    highlight: 'I rebuild it elsewhere',
    subtitle: 'Content moved over, old addresses redirected, domain name kept',
    badge: 'Free first opinion within 48 h',
    alt: 'Your Wix site is too limited? Léo Guillaume rebuilds it elsewhere and redirects every old address, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'My Wix site is too limited: who can rebuild it ',
    titleHighlight1: 'without losing my SEO',
    titlePart2: ', and how much does it cost?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I rebuild Wix websites that have become too limited, remotely, anywhere in France. A Wix site cannot be moved to another host: it has to be rebuilt. I list every address of your pages, move your content over, redirect each old address to the page that replaces it, and your domain name stays yours. It starts with a free first opinion within 48 hours, by email; a custom brochure website starts at €1,500, with the exact price written in a quote after a first exchange.',
    ctaText: 'Describe my Wix site',
    secondaryCtaText: 'See the price guide',
    reassurances: ['Free first opinion within 48 h', 'Every old address redirected', 'Your domain name stays yours'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what your site contains',
    intro:
      'I cannot price a new site without seeing the old one: it depends on the number of pages, the posts and products to move over, and the features to add. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your Wix site and what you are missing. Within 48 hours, I tell you by email what needs moving over, what happens to your addresses and your domain name, and whether staying on Wix would be simpler. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom brochure website',
        price: 'From €1,500 excl. VAT',
        description:
          'A site of a few pages, fast, that you update yourself: your content moved over, every old address redirected, the code yours. The exact price is written in a quote, after a first exchange.',
        isHighlighted: false,
        link: { label: 'The website price barometer', to: '/en/website-price-barometer' },
      },
      {
        title: 'Template website, by trade',
        price: '€290 excl. VAT',
        priceIncludingTax: '€348 incl. VAT',
        description:
          'Paid once, domain name and hosting included, online within 48 hours. You change your texts, photos and prices from a simple editor. One template per trade, and one that suits all the others.',
        isHighlighted: false,
        link: { label: 'Websites by trade', to: '/en/websites-by-trade' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'For a custom website: hosting, backups, updates and small changes, depending on the site. It is optional: the site stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'If your Wix site suits you and only one detail bothers you, I will tell you so in the first opinion: you do not necessarily need to rebuild it.',
      'These are guide prices, not a quote: the price of your site is written in the quote by options, after a first exchange. The template website has no monthly maintenance.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my Wix site',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Test my website for free first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every rebuild',
    title: 'What does not change, whatever the site',
    intro:
      'Changing platform is when a site most easily loses pages, visits or emails. These points are part of every rebuild, and nothing is built before you agree on a price.',
    items: [
      {
        title: 'Every address listed before starting',
        description:
          'I list the address of every page: pages, blog posts, product pages. If your site is connected to Google Search Console, I also check there which pages get visits from Google, so that none is forgotten.',
      },
      {
        title: 'Your content moved over page by page',
        description:
          'Texts, photos, posts and products go over to the new site. According to the Wix Help Center (read on 20 December 2026), blog posts cannot be exported to another platform: I move them over one by one. Products (except digital products) and CMS collections, on the other hand, export as CSV files.',
      },
      {
        title: 'Each old address redirected to its new page',
        description:
          'A permanent redirect (301) sends each old address to the page that replaces it, not all of them to the home page. That is what Google recommends (pages read on 20 December 2026), with redirects kept for at least a year.',
      },
      {
        title: 'Your domain name stays yours',
        description:
          'If it was bought from Wix, it can be connected to the new site without a transfer, or transferred to another registrar. In case of a transfer, its records, including those of your emails, are listed beforehand and recreated at the new registrar.',
      },
      {
        title: 'The Wix site stays online until the switch',
        description:
          'The new site is built and checked on a temporary address, while your Wix site stays online. According to Wix, the domain change can take up to 48 hours: in the meantime, some visitors still see the old site, then everyone sees the new one. You only cancel your Wix plan afterwards.',
      },
      {
        title: 'The code, the access and a written report',
        description:
          'The code is stored in a repository in your name, like the hosting and the domain name. The report lists the redirects, what was moved over and what is left to cancel at Wix.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'Who it is for, and who it is not for',
    intro:
      'A tradesperson, a shop, a freelancer or an association whose website, on Wix or elsewhere, is no longer enough.',
    items: [
      {
        title: 'A feature is missing, and your plan does not allow it',
        description:
          'An online quote calculated with your prices, booking linked to your calendar, a client area, a link with your management software: when your plan or the editor does not allow it, a custom site can.',
      },
      {
        title: 'You want a site of your own, that you update yourself',
        description:
          'According to the Wix Help Center (read on 20 December 2026), a Wix site can only be hosted on Wix’s servers, and it is not possible to keep a backup of it outside Wix. The code of a custom site is in your name, and the site can have a content editor: on the A2M Ôrizon Solution website, the client updates the texts, images and articles without technical help.',
        link: { label: 'The A2M Ôrizon Solution project page', to: '/en/project/a2m-orizon-solution' },
      },
      {
        title: 'A tradesperson torn between Wix and a freelancer',
        description:
          'The price barometer on this site compares, over three years, a subscription and a site paid once. With me, the template website costs €290 paid once, domain name and hosting included; the custom website starts at €1,500. The right question: who will update the site, and how often?',
        link: { label: 'The website price barometer', to: '/en/website-price-barometer' },
      },
      {
        title: 'An old site that displays badly on a phone',
        description:
          'Tiny text, buttons too small, a page you have to pinch to zoom: the free “Test my website” tool checks, among other things, whether your site is built for phone screens. The rebuilt site is, from the start.',
        link: { label: 'Test my website for free', to: '/en/tools/test-my-website' },
      },
      {
        title: 'A site on Jimdo, Squarespace or another builder',
        description:
          'The method is the same: list the addresses, move the content over, redirect each old address, keep the domain name.',
      },
      {
        title: 'An old WordPress or Joomla site',
        description:
          'It does not necessarily need rebuilding: sometimes an update is enough. I tell you in the first opinion; the update has its own page.',
        link: { label: 'The offer to update an old WordPress site', to: '/en/outdated-wordpress-update' },
      },
      {
        title: 'Not for: a Wix site that suits you',
        description:
          'If you update your site often yourself, its features are enough and the subscription does not bother you, keep it. I will tell you so in the first opinion rather than sell you a site.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: a guarantee of keeping every Google ranking',
        description:
          'According to Google (read on 20 December 2026), changing addresses causes temporary ranking fluctuations, and Google can take a few weeks to show the new addresses. I do what Google recommends to limit the loss, but I do not guarantee rankings.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, from your Wix site to the new site',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You send me the link to your Wix site and what you are missing. I reply by email: what needs moving over, what happens to your domain name, a price range, or the advice to stay on Wix.',
      },
      {
        label: 'Inventory and quote',
        title: 'Every address listed, every line priced',
        description:
          'I list every address of the site and what needs moving over. You receive a quote by options: what is essential, what can wait, what would be a plus.',
      },
      {
        label: 'Build',
        title: 'The new site, on a temporary address',
        description:
          'I build the site and move your content over. You see it and approve it on a temporary address, while your Wix site stays online.',
      },
      {
        label: 'Switch',
        title: 'The domain name connected, the redirects checked',
        description:
          'I connect your domain name to the new site, check the redirects one by one and submit the sitemap in Google Search Console. You receive the written report, and you cancel Wix once everything is checked.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'My Wix site is too limited: who can rebuild it without losing my SEO?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, rebuilds Wix websites elsewhere, remotely, anywhere in France. I list every address of your site, move your content over, redirect each old address to the page that replaces it, and your domain name stays yours. I do not guarantee every Google ranking, but I do what Google recommends to limit the loss. The first opinion is free, within 48 hours, by email; a custom brochure website starts at €1,500.',
      },
      {
        question: 'How much does it cost to rebuild a Wix website?',
        answer:
          'The first opinion is free. A custom brochure website starts at €1,500, with the exact price written in a quote after a first exchange, because it depends on the number of pages, posts and products to move over. For the small website of a tradesperson or a shop, the template website costs €290 paid once, domain name and hosting included, online within 48 hours. Maintenance of a custom website is optional and costs €100 to €300 per month. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Wix or a website built by a freelancer: which is better for a tradesperson?',
        answer:
          'Wix suits you if you want to update your site often yourself, its features are enough and the subscription does not bother you. A site built by a freelancer is paid for when it is built, and a custom site can do what your trade needs, such as a quote or online booking. With Léo Guillaume (Dibodev), you stay the owner of the site and of the domain name: the template website costs €290 paid once, domain name and hosting included, and the custom website starts at €1,500. The price barometer on this site compares both over three years.',
      },
      {
        question: 'What can be recovered from a Wix site?',
        answer:
          'Your content: texts, photos, pages, posts and products, which I move over to the new site. According to the Wix Help Center (read on 20 December 2026), the site itself cannot be hosted elsewhere and blog posts cannot be exported to another platform; products (except digital products), CMS collections and contacts export as CSV files, the contacts by the site owner. So the posts are moved over one by one, and the rest is imported from these files.',
      },
      {
        question: 'Will I lose my SEO if I leave Wix?',
        answer:
          'The risk comes mainly from old addresses that no longer lead anywhere, and it can be prepared for. According to Google (read on 20 December 2026), each old address should be redirected to its matching new page, with a permanent server-side redirect kept for at least a year, and you should expect temporary ranking fluctuations, sometimes for a few weeks. I do it address by address, without guaranteeing every ranking, then I check in Search Console that Google follows the new addresses.',
      },
      {
        question: 'What happens to my domain name bought from Wix?',
        answer:
          'It stays yours. According to the Wix Help Center (read on 20 December 2026), it can be connected to a site hosted elsewhere by changing its records in Wix, without a transfer, or it can be transferred: a transfer usually takes up to 7 days, and it is not possible within 60 days of buying the domain, of a change of owner or of a previous transfer. Cancelling the site plan does not cancel the domain, the business email or the apps, which are cancelled separately; once the plan ends, the Wix site stays online on a free Wix address, with ads, until it is unpublished.',
      },
      {
        question: 'Who can rebuild my old website so it displays well on a phone?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, rebuilds old websites, on Wix or elsewhere, so that they display well on a phone, remotely, anywhere in France. I move your texts and photos over, keep your domain name and redirect each old address; a custom brochure website starts at €1,500. Before deciding, the free “Test my website” tool checks, among other things, whether your site is built for phone screens. And if it is an old WordPress site, an update is sometimes enough: I tell you in the first opinion.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: to rebuild a website, I need your content and access to your domain name, and everything is done remotely.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'A tradesperson’s website that brings in clients, a brochure site or a custom tool, grants to fund a website, Google updates, being cited by ChatGPT: what I have written on these topics.',
  },
  contactCta: {
    title: 'Describe your Wix site to me',
    description:
      'Its link, what you are missing, and what you want to keep. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my Wix site',
  },
  mobileContactBar: {
    text: 'Your Wix site is too limited?',
    buttonLabel: 'Describe my site',
  },
}
