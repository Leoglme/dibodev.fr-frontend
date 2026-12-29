import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Prices read on 29 November 2026 in the site's own pages (inventory software test, budget estimator, llms.txt); no outside legal or publisher fact is stated.
export const SOFTWARE_INTEGRATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can connect my inventory and invoicing software?',
    description:
      'Retyping the same figures from one tool to another? I connect inventory, invoicing, online shop and accounting software. Free first opinion within 48 hours.',
    serviceName: 'Custom connection between two software tools to remove double entry',
  },
  breadcrumbLabel: 'Connect two software tools',
  shareImage: {
    titleLines: ['Your software tools don’t talk?', 'I connect them'],
    highlight: 'I connect them',
    subtitle: 'Inventory, invoicing, online shop, accounting: no more double entry',
    badge: 'Free first opinion within 48 h',
    alt: 'Your software tools don’t talk to each other? I connect them so you stop retyping, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Your software tools don’t talk to each other? ',
    titleHighlight1: 'I connect them',
    titlePart2: ' so you stop retyping',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I work remotely anywhere in France. I connect the software a small business already uses (inventory, quotes and invoices, online shop, CRM, accounting, scheduling, spreadsheet) so that the same figure is no longer typed twice: through an automatic export and import, through a direct connection between the two tools, or through a small tool placed between them. It starts with a free first opinion within 48 hours, by email; a custom add-on plugged into your software costs €2,500 to €7,000, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Ask for a first opinion',
    secondaryCtaText: 'See the price guide',
    reassurances: ['Free first opinion within 48 h', 'You keep your software', 'Nothing built without your agreement'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what your two tools allow',
    intro:
      'I cannot price a link between two software tools before seeing them: it all depends on what each one lets out and lets in. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You write me the names of your two tools and what you retype from one to the other. Within 48 hours, I tell you by email whether the link is possible, which way, and whether a ready-made connector already exists. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom add-on plugged into your software',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'This is the price range given by the inventory software test on this site: €2,500 to €4,000 for a team of 2 to 4 people on a single warehouse, €4,000 to €7,000 for a larger team or several warehouses. Paid once, on top of your current subscription.',
        isHighlighted: false,
        link: { label: 'The inventory software test', to: '/en/tools/inventory-management-software' },
      },
      {
        title: 'Automation with AI',
        price: 'From €2,500 excl. VAT',
        description:
          'When what has to be copied does not arrive in a software tool but in an email or a PDF: a purchase order, a supplier invoice, a delivery note. The tool reads it, shows it to you, and you approve before it writes it into your software.',
        isHighlighted: false,
      },
      {
        title: 'Custom business tool',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'When the real problem is the spreadsheet that acts as a bridge between all your tools. A tool built for you replaces it and stays connected to your invoicing and your accounting. This is the price of most tools for small and medium businesses.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
    ],
    notes: [
      'If a ready-made connector is enough, from the publisher of one of your tools or elsewhere, I tell you so in the first opinion: you do not need any development.',
      'Maintenance afterwards, if you wish: €100 to €300 per month.',
      'These are guide prices, not a quote: the price of your link is written in the quote by options, after I have seen both tools.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Ask for a first opinion',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Take the inventory software test first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every project',
    title: 'What stays the same, whatever your software',
    intro:
      'Connecting two software tools means touching your invoices, your stock, your customers. Hence these precautions.',
    items: [
      {
        title: 'Nothing is built before you agree',
        description:
          'The first opinion and the review only read what is in place. The work starts once you have said yes to a price.',
      },
      {
        title: 'You keep your software',
        description:
          'I do not ask you to change it. The link is added to what you already use, and your team keeps its habits.',
      },
      {
        title: 'A quote by options',
        description:
          'The link that saves you the most time, those that can wait, what would be a bonus: each line has its price, and you choose.',
      },
      {
        title: 'Tried on test data first',
        description:
          'The link first runs on an export or on a trial account. Your real invoices and your real stock are only touched once the figures add up.',
      },
      {
        title: 'The access and the code stay yours',
        description:
          'The access keys to your software are created in your name, and the code is stored in a repository in your name. You can change developer whenever you want, me included.',
      },
      {
        title: 'Written report',
        description:
          'What goes from one tool to the other, when, where to read the transfer log and what to do if a transfer fails, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business of 2 to 30 people that keeps its software and copies the same figures from one tool to another.',
    items: [
      {
        title: 'Inventory and invoicing do not talk to each other',
        description:
          'You have inventory software such as Odoo, Erplain or Dolibarr, and another tool for your quotes and invoices. Every sale is typed twice, and the stock is wrong as soon as someone forgets the second time.',
      },
      {
        title: 'Online shop orders are copied by hand',
        description:
          'An order comes in on the website, someone retypes it into the invoicing tool, then takes the items out of stock by hand. In the evening, the site is still selling a product you no longer have.',
      },
      {
        title: 'The accountant waits for a file every month',
        description:
          'You export your invoices, you fix the file in Excel and you send it to your accountant. An automatic export produces the right file, in the right format, without you thinking about it.',
      },
      {
        title: 'CRM, schedule and spreadsheet each have their own customer record',
        description:
          'The same customer exists in three places, with three phone numbers. In my current contract, I happen to be working on an integration with a CRM.',
      },
      {
        title: 'What I have already built',
        description:
          'I have been building APIs for years. Stockpme, my inventory and stock count software, tracks products and their movements across several warehouses, with QR labels. Gest-Time tracks working time per job site. In DevLeadHunter, online payment and email sending are connected to the rest of the tool.',
      },
      {
        title: 'You do not need me: a ready-made connector is enough',
        description:
          'Some software tools connect to each other through a setting or a connector sold by their publisher. When that is your case, I tell you so in the first opinion, and you have nothing to order from me.',
        isOutOfScope: true,
      },
      {
        title: 'Not possible: closed software',
        description:
          'If one of the two tools has no export, no import and no API, nothing can be plugged into it cleanly. I do not hack together a robot that clicks on the screens for you. I tell you so, and we look at whether it is better to replace that tool.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: large enterprise software, emergencies, on-site work',
        description:
          'I do not connect to enterprise software such as SAP, or to software written with a technology I do not work with. But if you can get a file out of it, I build a web tool that starts from that file. I do not do repairs within the hour and I do not work on site.',
        link: { label: 'A web tool from an SAP export', to: '/en/web-tool-from-sap-export' },
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it goes',
    title: 'Four steps, from your message to the first transfer',
    intro: 'You can stop after each step. Your software keeps running during the whole work.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You write me the names of the two tools and what you retype. I read what their publishers document and I answer by email: link possible or not, which way, ready-made connector or custom work.',
      },
      {
        label: 'Review',
        title: 'A look inside both tools',
        description:
          'You show me an export, a real invoice, an item record. We decide together which tool is the reference for each piece of data: the price, the stock, the customer record.',
      },
      {
        label: 'Quote',
        title: 'The simplest way that works',
        description:
          'A file exported and imported on its own, a direct connection when both tools have an API, or a small tool between the two. Each option has its price, and you choose.',
      },
      {
        label: 'Start-up',
        title: 'Trial, first transfer, report',
        description:
          'The link first runs on test data. Once the figures add up, it moves to your real data, and you receive a written report.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write',
    questions: [
      {
        question: 'Who can connect my inventory software to my invoicing software?',
        answer:
          'A developer who reads what the two tools let out and let in, then writes the link between them. I am Léo Guillaume, a freelance developer near Rennes, and I do it remotely, anywhere in France, for small businesses. The first opinion is free, within 48 hours, by email: I tell you whether the link is possible and which way. A custom add-on plugged into your software costs €2,500 to €7,000, on a quote by options.',
      },
      {
        question: 'How do you connect two software tools that do not talk to each other?',
        answer:
          'There are three ways. The first: tool A exports a file (Excel or CSV) and tool B imports it, and a small program does it on its own, every night or every hour. The second: a direct connection, when both tools have an API, that is, a door provided by the publisher so that another program can read or write data without going through the screen; the sale then reaches the other tool almost at once. The third: a small tool placed between the two, when neither lends itself to it as it is, which receives the data from one, reshapes it and sends it to the other. I always choose the simplest way that works.',
      },
      {
        question: 'How much does a custom connector between two software tools cost?',
        answer:
          'It depends on what the two tools allow, and I only know after seeing them. The first opinion is free. To give you an idea, here are the prices shown on this site: €2,500 to €7,000, paid once, for a custom add-on plugged into your software, from €2,500 for an automation with AI, €5,000 to €15,000 for most custom business tools, then €100 to €300 per month for maintenance if you want it. Your price is written in a quote by options, before anything is built.',
      },
      {
        question: 'Can two software tools always be connected?',
        answer:
          'No. If one of the two has no export, no import and no API, there is no door to plug into, and I will not sell you a fragile link. To find out, look in the settings or the help pages of each tool for the words “export”, “import”, “API”, “integrations” or “connectors”, and check whether your subscription plan includes them. If you cannot find them, send me the names of the two tools: I read their documentation and I answer in the first opinion.',
      },
      {
        question: 'Do I have to change software to avoid double entry?',
        answer:
          'Most of the time, no. If each of your tools does its own job well, connecting them costs less than replacing them, and your team keeps its habits. Sometimes a ready-made connector already exists, and I tell you so. I suggest changing when a tool is closed, or when a spreadsheet alone does the job of a tool you do not have. The free test “Which software to manage your inventory?” on this site tells you in 2 minutes whether a custom add-on is enough.',
      },
      {
        question: 'Can my software be connected to my online shop?',
        answer:
          'Often, yes. The goal is simple: an order placed on the website creates the invoice and takes the items out of stock, and the stock in your software updates the one shown on the website. What can be done depends on the shop and on the software, and on what each one lets a program read and write. Send me their two names: I answer within 48 hours, for free.',
      },
      {
        question: 'Can my invoices be sent to my accounting automatically?',
        answer:
          'Yes, in most cases, through an automatic export. Your accountant tells you which file their software can import, and the link produces that file from your invoicing, as often as you want. You no longer fix anything in Excel before sending it. If your invoicing software already offers that export, I show it to you and there is nothing to build.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, and only remotely. I am in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, then by phone. I do not work on site: to connect two software tools, everything is done with access created in your name.',
      },
      {
        question: 'What happens if one of the two tools changes?',
        answer:
          'A publisher can change its export or its API, and the link then has to be adapted. That is why every transfer is written to a log and an error is reported to you by email, instead of going unnoticed. The code and the access are in your name: you, another developer or I can make the fix. If you want me to look after the link, maintenance costs €100 to €300 per month.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before deciding',
    intro:
      'Inventory software, off-the-shelf or custom software, the spreadsheet that overflows, electronic invoicing: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Write me the names of your two software tools',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options, and nothing is built before you agree on a price.',
    button: 'Ask for a first opinion',
  },
  mobileContactBar: {
    text: 'Two software tools to connect?',
    buttonLabel: 'Ask for a first opinion',
  },
}
