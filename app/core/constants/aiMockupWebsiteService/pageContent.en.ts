import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: the OpenAI, Claude, v0 and Lovable help pages on publishing, Google Search Central on mobile-first indexing and crawling, Entreprendre.Service-Public on the legal notice and cookies (see `AI_MOCKUP_WEBSITE_SERVICE_OFFICIAL_SOURCES`); the prices come from the pricing, trade websites and maintenance pages of the site.
export const AI_MOCKUP_WEBSITE_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Website mockup made with AI: who can make it a real site?',
    description:
      'Léo Guillaume (Dibodev) turns your AI mockup into a real website, from €1,500 custom or €290 on a template. Free first opinion within 48 hours.',
    serviceName: 'Turning a website mockup made with AI into a live website that you can edit and Google can read',
  },
  breadcrumbLabel: 'AI mockup to real website',
  shareImage: {
    titleLines: ['Got a mockup made with AI?', 'I make it a real website'],
    highlight: 'I make it a real website',
    subtitle: 'Domain name, phone display, contact form, legal notice, Google',
    badge: 'Free first opinion within 48 h',
    alt: 'Got a website mockup made with AI? Léo Guillaume makes it a real website, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Website mockup made with AI: who can turn it into ',
    titleHighlight1: 'a real website',
    titlePart2: '?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I start from your mockup as it is (an image, an HTML file or a link) and turn it into a real website, online on your own domain name, that you can edit yourself. I work remotely, anywhere in France.\n\nFree first opinion within 48 h, by email. A custom website starts at €1,500; a template website costs €290, paid once.',
    ctaText: 'Show my mockup',
    secondaryCtaText: 'See the prices',
    reassurances: [
      'Free first opinion within 48 h',
      'Price given before starting',
      'Site and domain name in your name',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'Two ways to get a real website, depending on your budget',
    intro:
      'If you care about the design of your mockup, you need a custom website. If you mainly want a clean site at the lowest price, you need a template website. Here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the mockup: image, file or link. Within 48 hours, I tell you by email what can be kept, what is missing, and whether your AI tool would be enough. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Your mockup as a custom website',
        price: 'From €1,500 excl. VAT',
        description:
          'A brochure site of a few pages, fast, built from your mockup and that you update yourself. The code is yours. The exact price is written in a quote, before starting.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
      {
        title: 'Template website, by trade',
        price: '€290 excl. VAT',
        priceIncludingTax: '€348 incl. VAT',
        description:
          'Paid once, domain name and hosting included, online within 48 hours. The design is the template’s, not your mockup’s: your texts, photos and colour go into it.',
        isHighlighted: false,
        link: { label: 'Websites by trade', to: '/en/websites-by-trade' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'For a custom website: hosting, backups, updates and small changes, depending on the site. It is optional: the site stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'An online shop, a booking system or a client area drawn in the mockup takes more work: the price is given after the first opinion, before starting.',
      'The template website has no monthly maintenance. For a custom website, the domain name and hosting are taken out in your name, and their cost is stated in the quote.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Show my mockup',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Already online? Test my website for free',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'From mockup to website',
    title: 'What a mockup lacks to be a website',
    intro:
      'A mockup made with AI shows a design, colours, a reading order, and often sample texts. It is a good start, and I keep it. Here is what I add.',
    items: [
      {
        title: 'A domain name of your own, and hosting',
        description:
          'A file on your computer is only visible to you. I put the site online at an address of your own, over HTTPS. The site and the domain name are in your name, not mine.',
      },
      {
        title: 'A display checked on a phone',
        description:
          'An image does not say what the page becomes on a small screen. I set it up and check it. The mobile version is also the one Google uses to rank a site (page read on 28 December 2026).',
      },
      {
        title: 'A form that really sends',
        description:
          'In a mockup, the “Send” button is often just a drawing. I connect it to your mailbox, and I send a real test message before the site goes live.',
      },
      {
        title: 'The legal notice and cookies',
        description:
          'In France, a business website must say who publishes it, how to reach you and who hosts it (Service-Public, page read on 28 December 2026). I prepare this page with you. A cookie banner is only added if the site uses trackers that need consent.',
        link: { label: 'The free legal notice generator', to: '/en/tools/legal-notice-generator' },
      },
      {
        title: 'A site that is fast and readable by Google',
        description:
          'Lighter images, real text instead of text inside an image, a title and a description for each page, a sitemap submitted to Google. I do not promise a ranking: nobody can guarantee one.',
      },
      {
        title: 'Texts you can change without me',
        description:
          'You change an opening time, a price or a photo from an editor, without touching the code or asking the AI again. The code is stored in a repository in your name: another developer can take over.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'Who it is for, and who it is not for',
    intro:
      'A tradesperson, a shop owner or a freelancer who designed their future website with AI, and is stuck when it comes to making it a website.',
    items: [
      {
        title: 'You have an image of your future site',
        description:
          'ChatGPT or another tool drew you a lovely home page, but it is an image: nothing can be clicked. I rebuild it as a real page, with real text and real buttons.',
      },
      {
        title: 'You have an HTML file that works on your computer',
        description:
          'It opens on your machine, and that is all. I read the code, keep what is clean, redo the rest, then put it online.',
      },
      {
        title: 'Your page is published, but on the tool’s address',
        description:
          'According to their help pages (read on 28 December 2026), v0 publishes on a vercel.app address by default and Lovable on a lovable.app address. You can connect your own domain name; on Lovable, that takes a paid plan.',
      },
      {
        title: 'You designed your site in Canva or a drawing tool',
        description:
          'Send me the link or an export. The colours, the fonts and the order of the blocks are my plan for building the site.',
      },
      {
        title: 'Your AI-made site is online, but nobody finds it',
        description:
          'The free “Test my website” tool reads your home page and checks eight points, including phone display, title, description and legal notice.',
        link: { label: 'Test my website for free', to: '/en/tools/test-my-website' },
      },
      {
        title: 'It is not a website, it is an application',
        description:
          'Accounts, a database, payments, made with Lovable, Bolt or Cursor: taking it over is a different job, with its own prices.',
        link: { label: 'The offer to take over an app made with AI', to: '/en/take-over-lovable-bolt-app' },
      },
      {
        title: 'Not for: a single page without a form, or a trial',
        description:
          'To test an idea or show a page to a few people, your AI tool or a website builder is enough. Keep your money: I will tell you so in the first opinion rather than sell you a site.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: emergencies and on-site work',
        description:
          'I only work remotely, with no on-call service. I reply within 48 hours, by email first, by phone next.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, from your mockup to the live site',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You send me the mockup and two lines about your business. I reply by email: what can be kept, what is missing, and the cheapest route for you.',
      },
      {
        label: 'Quote',
        title: 'A written price, with options',
        description:
          'The essential pages, what can wait, what would be a plus: you choose. The price is fixed before starting.',
      },
      {
        label: 'Build',
        title: 'Your mockup becomes a website',
        description:
          'I build the pages on a temporary address. You look at them on your phone and your computer, we replace the sample texts with yours, and you approve.',
      },
      {
        label: 'Going live',
        title: 'On your address, everything checked',
        description:
          'I connect your domain name, test the form and submit the site to Google. You receive the access details and written instructions for changing your texts.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'I made my website mockup with AI. Who can turn it into a real website on a small budget?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, starts from your mockup as it is (image, HTML file or link) and makes it a real live website, remotely, anywhere in France. A custom brochure website built from the mockup starts at €1,500. If the budget is smaller, a template website costs €290, paid once, domain name and hosting included, but with the template’s design. The first opinion is free, within 48 hours, by email, and the price is given before starting. Prices exclude VAT (20% in France).',
      },
      {
        question: 'ChatGPT wrote the code of my website, how do I put it online?',
        answer:
          'You need a domain name and hosting, then you upload the files and check the page on a phone. With a Plus or Pro plan, ChatGPT can also publish a site itself with ChatGPT Sites: according to OpenAI (page read on 28 December 2026), it is not available on the Free and Go plans, a new site is private by default, and you must already own the domain name. For a simple page, try that first. If the form sends nothing, if the page displays badly or if you want to change your texts on your own, I can take care of it: custom website from €1,500.',
      },
      {
        question: 'Why does my AI-made website not show up on Google?',
        answer:
          'Often because it is too recent, still private, or because Google has little to read on it: text inside images, the same title everywhere, no page about your trade and your town. According to Google (page read on 28 December 2026), crawling a page takes from a few days to a few weeks, and requesting it does not guarantee a place in the results. I check that Google can read the site, write a title and a description for each page, and submit the sitemap. I do not promise a ranking.',
      },
      {
        question: 'How much does a website built from an AI mockup cost?',
        answer:
          'A custom brochure website of a few pages starts at €1,500, with the exact price written in a quote. A template website costs €290, paid once, domain name and hosting included, online within 48 hours. Maintenance of a custom website is optional, €100 to €300 per month. A mockup does not always lower the price: it saves some back and forth on the design, but the site still has to be built. For a shop or online booking, the price is given after the first opinion, before starting.',
      },
      {
        question: 'Will you keep my mockup, or redo everything?',
        answer:
          'I keep the design: colours, order of the blocks, tone. For the code, it depends. If it is clean, I start from it; if it is an image, or code that is hard to build on, I rebuild the pages to look the same, or nearly. When a detail does not work on a phone or is hard to read, I show you and suggest something else. You approve before the site goes live.',
      },
      {
        question: 'Can I publish the page made with Claude, v0 or Lovable directly?',
        answer:
          'Yes, and for a trial it is often enough. According to their help pages (read on 28 December 2026), a creation published from Claude opens with a public link, without a Claude account; v0 publishes on a vercel.app address and lets you add your domain name; Lovable publishes on a lovable.app address and requires a paid plan to connect yours. It is still up to you to check the form, the legal notice, the phone display and what Google can read.',
      },
      {
        question: 'Will I be able to change my texts myself?',
        answer:
          'Yes, with the custom website as with the template website: you change your texts, photos and prices from an editor, without touching the code. The site and the domain name are in your name, and you can hand the rest over to someone else whenever you want.',
      },
      {
        question: 'What should I send you, and do you work remotely?',
        answer:
          'An image, a file or the link of the mockup, your trade, your town, and what the site should do: get calls, receive quote requests, show your work. If you already have a domain name, tell me. I only work remotely, from Saint-Erblon, near Rennes, with businesses all over France: by email first, by phone next.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'A tradesperson’s website that brings in clients, a brochure site or a custom tool, grants to fund a website, being cited by ChatGPT, moving on from Lovable: what I have written on these topics.',
  },
  contactCta: {
    title: 'Show me your mockup',
    description:
      'An image, a file or a link, and what the site should do for you. Free first opinion within 48 hours, by email, then a written price: nothing is built before you agree.',
    button: 'Show my mockup',
  },
  mobileContactBar: {
    text: 'Got a mockup made with AI?',
    buttonLabel: 'Show my mockup',
  },
}
