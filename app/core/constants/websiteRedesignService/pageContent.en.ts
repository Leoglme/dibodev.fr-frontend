import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: Google Search Central on site moves, redirects and mobile-first indexing (see `WEBSITE_REDESIGN_SERVICE_OFFICIAL_SOURCES`); the market prices come from the website price barometer (1 November 2026), the others from the public pricing page of the site.
export const WEBSITE_REDESIGN_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Outdated website: who can redo it without losing my SEO?',
    description:
      'Léo Guillaume (Dibodev) rebuilds your site custom from €1,500, old addresses redirected, or on a template for €290. Free first opinion.',
    serviceName:
      'Website redesign for tradespeople, shops, independent professionals, small businesses and non-profits, keeping the addresses and texts Google already knows',
  },
  breadcrumbLabel: 'Website redesign',
  shareImage: {
    titleLines: ['Is your website outdated?', 'I rebuild it'],
    highlight: 'I rebuild it',
    subtitle: 'Addresses kept or redirected, useful texts kept, everything in your name',
    badge: 'Free first opinion within 48 h',
    alt: 'Is your website outdated? Léo Guillaume rebuilds it and keeps or redirects its addresses, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Redo your website ',
    titleHighlight1: 'without losing your SEO',
    titlePart2: '',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I rebuild outdated websites and keep what Google already knows: your page addresses, your titles and your useful texts.\n\nFree first opinion within 48 h, by email, even if a simple update is enough. A custom brochure website starts at €1,500; a template website costs €290, paid once.',
    ctaText: 'Send the link to my site',
    secondaryCtaText: 'See the prices',
    reassurances: [
      'Free first opinion within 48 h',
      'Old addresses kept or redirected',
      'Site and domain name in your name',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'Rebuild it, or just put it back in shape',
    intro:
      'An outdated website does not always need rebuilding. The first opinion is there to find out. Here are the prices already shown on this site, for both cases.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your site and what bothers you. Within 48 hours, I tell you by email whether to rebuild it, update it or speed it up, and what must not be lost. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom brochure website, rebuilt',
        price: 'From €1,500 excl. VAT',
        description:
          'A site of a few pages, fast, readable on a phone, that you edit yourself. Your texts and photos are carried over, your old addresses kept or redirected. The exact price is written in a quote, before we start.',
        isHighlighted: false,
        link: { label: 'The website price barometer', to: '/en/website-price-barometer' },
      },
      {
        title: 'Template website, by trade',
        price: '€290 excl. VAT',
        priceIncludingTax: '€348 incl. VAT',
        description:
          'Paid once, domain name and hosting included, online within 48 hours. It suits a small site that presents your business. If several of your pages get visits from Google, I tell you in the first opinion whether the template is enough.',
        isHighlighted: false,
        link: { label: 'Websites by trade', to: '/en/websites-by-trade' },
      },
      {
        title: 'Keep the site and put it back in shape',
        price: '€190 or €390 excl. VAT',
        priceIncludingTax: '€228 or €468 incl. VAT',
        description:
          '€190 for a brochure website, €390 for a shop or a heavy site: that is the price of an update, and also the price of a speed-up. When you still like the site, it is often enough.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'Maintenance of a custom website: €100 to €300 per month, optional. The site stays yours, with or without it. The template website has no monthly maintenance.',
      'An online shop, a booking system or a client area takes more work: I give you the price after the first opinion, before we start.',
      'These are guide prices, not a quote: the price of your site is written in a quote by options. Remote work, anywhere in France.',
      'Prices exclude VAT (20% in France).',
    ],
    ctaLabel: 'Send the link to my site',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Test my website for free first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every custom redesign',
    title: 'What protects your SEO, and what stays yours',
    intro:
      'A redesign mostly loses visits when pages disappear without anyone deciding it. So these points are planned from the quote onwards.',
    items: [
      {
        title: 'The list of your pages, before anything else',
        description:
          'I note the address of every page, and of the documents to download. If you have access to Google Search Console, Google’s free tool for site owners, it also shows which pages bring visits.',
      },
      {
        title: 'The same address whenever possible',
        description:
          'A page that keeps its address needs no redirect. It is the first choice, and the simplest for your customers, who may have bookmarked it or received it by email.',
      },
      {
        title: 'Otherwise, a redirect page by page',
        description:
          'The old address automatically leads to the page that replaces it. Google (page read on 28 December 2026) advises against sending everything to the home page, and recommends keeping these redirects as long as possible, generally at least a year.',
      },
      {
        title: 'The titles and texts that do the work',
        description:
          'A page that brings visits keeps its subject, its title and most of its text. We correct what is wrong or out of date; we do not empty it to make it prettier.',
      },
      {
        title: 'A check after the launch',
        description:
          'I open the old addresses one by one, test the form and the display on a phone, then send Google the list of the new pages in Search Console.',
      },
      {
        title: 'Everything is in your name',
        description:
          'Domain name, hosting, access, code of the site: it is all yours. If the domain name is in the name of a former provider, I tell you at the start, not on launch day. You can change developer whenever you like, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Rebuild or keep',
    title: 'When a redesign is useful, and when it is not',
    intro:
      'For a tradesperson, a shop, an independent professional, a small business or a non-profit whose website is several years old.',
    items: [
      {
        title: 'Rebuild: unreadable on a phone',
        description:
          'Tiny text, a menu that overflows, a page you have to pinch to zoom. According to Google (page read on 28 December 2026), the phone version of a site is the one used to rank it. The free test checks this point in ten seconds.',
        link: { label: 'Test my website for free', to: '/en/tools/test-my-website' },
      },
      {
        title: 'Rebuild: impossible to edit',
        description:
          'Nobody has the login details, or every comma goes through a provider. The new site has a simple area to change your texts and photos. Example: the website of A2M Ôrizon Solution, a social services company, with editable content and a built-in blog.',
        link: { label: 'The A2M Ôrizon Solution project page', to: '/en/project/a2m-orizon-solution' },
      },
      {
        title: 'Rebuild: it no longer looks like your business',
        description:
          'Old services, old photos, a service area that has changed. If only the texts are wrong, correcting them is enough. If the whole organisation of the site no longer works, a redesign is clearer.',
      },
      {
        title: 'Keep: you like the site but it is slow',
        description:
          'Photos that are too heavy or too many plugins can be fixed without rebuilding the site. The speed-up costs €190 for a brochure website and €390 for a shop or a heavy site.',
        link: { label: 'The offer to speed up a slow website', to: '/en/slow-website-speed-up' },
      },
      {
        title: 'Keep: a WordPress site that is only behind',
        description:
          'Years without updates do not condemn a site. If it displays well and you know how to edit it, the update costs €190 for a brochure website and €390 for a shop or a heavy site.',
        link: { label: 'The offer for an old WordPress site', to: '/en/outdated-wordpress-update' },
      },
      {
        title: 'You want to compare several quotes',
        description:
          'The free project brief generator covers redesigns. Five questions, a Word and PDF document, to send to any provider. Add one line to it: “what happens to my old addresses?”',
        link: { label: 'The project brief generator', to: '/en/tools/project-brief' },
      },
      {
        title: 'Not for: a guaranteed place in Google',
        description:
          'Nobody can promise one. Google warns (page read on 28 December 2026) that after any significant change, rankings can vary while it reads the site again. I limit the avoidable losses, I do not guarantee a position.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: emergencies and on-site work',
        description:
          'I work only remotely, with no on-call service. I answer within 48 hours, by email first, by phone next.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Six steps, from the old site to the new one',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You send me the link and what bothers you. I answer by email: rebuild, update or speed up, with a price range.',
      },
      {
        label: 'Inventory',
        title: 'What we keep, what we rewrite, what we remove',
        description:
          'I list the pages and we decide for each one. At the same time, we check who owns the domain name, the hosting and the access.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'The site first, the additions next: blog, quote request, appointment booking. You choose what is useful to you.',
      },
      {
        label: 'Build',
        title: 'Beside the old site, which stays online',
        description:
          'I build the new site on a temporary address. You look at it on your phone, we correct it, and you approve it.',
      },
      {
        label: 'Launch',
        title: 'The new site takes the place of the old one',
        description:
          'Your domain name leads to the new site, and the redirects are active at the same time. If your emails use this domain name, their settings are noted beforehand so that they are not lost.',
      },
      {
        label: 'Check',
        title: 'The old addresses, one by one',
        description:
          'I check the redirects, the form, and that Google can read the new pages. You receive a written report: your access, the redirects in place, and how to edit your pages.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'My website is outdated: who can rebuild it without losing my Google rankings, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, rebuilds the websites of tradespeople, shops, independent professionals, small businesses and non-profits, remotely, anywhere in France. In a custom redesign, he keeps the addresses of your pages or redirects them one by one, keeps the titles and texts that bring visits, and checks everything after the launch. No position in Google is guaranteed. A custom brochure website starts at €1,500, a template website costs €290 paid once, and the first opinion is free, within 48 hours, by email.',
      },
      {
        question: 'Does my website need rebuilding, or is an update enough?',
        answer:
          'If it displays well on a phone, you can edit it and it still presents your business properly, keep it. An update or a speed-up costs €190 for a brochure website and €390 for a shop or a heavy site. Rebuild it if it is unreadable on a phone, if nobody can edit it any more, or if its organisation no longer matches what you sell. I give you my answer in the first opinion, even when it is the cheapest one.',
      },
      {
        question: 'Will I lose my places in Google after the redesign?',
        answer:
          'Variations are possible. According to Google (page read on 28 December 2026), any significant change can move rankings while it reads the site again, and it can take a few weeks or more for the new addresses to replace the old ones. Google also states that permanent redirects do not lose the value of the links you have received. What costs you is deleted pages or addresses that lead nowhere, and that can be avoided.',
      },
      {
        question: 'Can I change my domain name at the same time as my website?',
        answer:
          'It is possible, but I advise against it. Google (page read on 28 December 2026) recommends not changing everything at once, and gives precisely the example of the domain name and the layout: one, then the other. So I keep your domain name during the redesign. If you really want to change it, we plan it for another time.',
      },
      {
        question: 'How much does a website redesign cost in 2027?',
        answer:
          'The barometer of this site, recorded on 1 November 2026 from 20 French sources, gives published median prices of €1,000 to €2,000 for a brochure website of 3 to 6 pages, and €2,500 to €4,600 for a full site or an online shop. With Léo Guillaume (Dibodev), a custom brochure website starts at €1,500 and a template website costs €290 paid once. Maintenance of a custom website is optional, €100 to €300 per month.',
      },
      {
        question: 'I no longer have access to my website. Is that a problem?',
        answer:
          'Not for the first opinion: the link is enough. For the launch, however, someone must be able to change the settings of the domain name. So we first look for the company where it is registered and in whose name, and you ask that company or your former provider for access. The texts and photos visible on the site can be taken from the pages, as long as they are online and belong to you.',
      },
      {
        question: 'Will my website be offline during the redesign?',
        answer:
          'The old site stays online during the whole build, since the new one is prepared on a temporary address. On launch day, your domain name moves from one to the other: during that switch, some visitors may still see the old site while others already see the new one.',
      },
      {
        question: 'My site is made with Wix, or I already have a mockup. Is it the same thing?',
        answer:
          'The method is similar, but each case has its own page. A Wix site cannot be moved, it is rebuilt elsewhere: the “Moving a website off Wix” page is linked at the bottom of this page. If you have designed your future site with an AI, I can start from that mockup: the “AI mockup to real website” page is there too. The starting prices are the same, and the link to your current site is enough to begin.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Websites for trades and shops, grants to pay for one, Google updates, being quoted by ChatGPT: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Send me the link to your website',
    description:
      'Add what bothers you and what you want to keep. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Send the link to my site',
  },
  mobileContactBar: {
    text: 'Is your website outdated?',
    buttonLabel: 'Send the link',
  },
}
