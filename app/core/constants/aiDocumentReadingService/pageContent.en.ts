import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 20 December 2026: the impots.gouv.fr page, FAQ and DGFiP practical guide on electronic invoicing, the CNIL questions and answers on generative AI (see `AI_DOCUMENT_READING_SERVICE_OFFICIAL_SOURCES`); the prices come from the AI automation, custom business software and maintenance offers of the site.
export const AI_DOCUMENT_READING_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Can AI read scanned delivery notes and supplier invoices?',
    description:
      'Yes, with a person who reviews the discrepancies. Léo Guillaume (Dibodev) sets up the reading and the data entry, from €2,500. Free first opinion within 48 h.',
    serviceName:
      'AI reading of scanned delivery notes and supplier invoices, with approved data entry into the business software',
  },
  breadcrumbLabel: 'Delivery notes and invoices read by AI',
  shareImage: {
    titleLines: ['Delivery notes, supplier invoices?', 'AI reads them, you approve'],
    highlight: 'AI reads them, you approve',
    subtitle: 'Entry proposed, discrepancies flagged, nothing sent without approval',
    badge: 'Free first opinion within 48 h',
    alt: 'Can AI read your scanned delivery notes and supplier invoices and enter them into your software? Léo Guillaume sets it up, a person reviews the discrepancies, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Can AI read our scanned delivery notes and supplier invoices and ',
    titleHighlight1: 'enter them into our software',
    titlePart2: '? Who can set it up?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I set up, remotely, anywhere in France, tools that use AI to read delivery notes and supplier invoices, whether scanned, in PDF or photographed. It can be done, with one rule: the tool reads and proposes, a person approves. It picks up the supplier, the date, the references, the quantities and the prices, compares them with the order or the delivery note, and nothing goes into your software without approval. It starts with a free first opinion within 48 hours, by email; an AI automation costs from €2,500, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Describe my documents',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'A person reviews every discrepancy',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on your documents and your software',
    intro:
      'I cannot price a reading tool without seeing your documents: everything depends on the number of different layouts (one supplier’s delivery note looks nothing like the next one’s), on what has to be compared and on how your software accepts data. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me a few real documents (scans, PDFs or photos, with the sensitive parts hidden if you wish) and the name of your software. Within 48 hours, I tell you by email what reads well, what a person will have to check and how the data can get into your software. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'AI automation',
        price: 'From €2,500',
        description:
          'Reading your documents, comparing them with the order or the delivery note, a screen where a person approves, and sending the approved lines into your software, through an import file or through its API, the entry point the publisher provides for other programs. The price is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'The AI automation offer', to: '/en/ai-automation-small-business' },
      },
      {
        title: 'Complete custom tool',
        price: '€5,000 to €15,000',
        description:
          'When your software accepts neither an import nor an API, or when orders, deliveries and invoices are tracked nowhere: custom business software that holds everything, documents included. That is the price of most business tools, set in the quote.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. Larger changes are priced separately. The tool stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'The usage fees of the AI model are not included in these prices: they are paid directly to the model provider, on an account in your name, according to the number of documents read.',
      'If your software already reads the invoices you receive, or if they already reach you as e-invoices, I will tell you in the first opinion: you may not need AI at all.',
      'These are guide prices, not a quote: the exact price is written in a quote after a first conversation.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my documents',
    highlightLabel: 'Always the first step',
    toolLinkText: 'First check whether my software is ready for e-invoicing',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'How the tool works',
    title: 'The tool reads and proposes, a person approves',
    intro:
      'The same rule from the first document to the last: AI does the reading and the copying, a person keeps the decision.',
    items: [
      {
        title: 'The document read, the entry proposed',
        description:
          'Scan, PDF or phone photo: the tool picks up the supplier, the number, the date, then each line (reference, description, quantity, unit price) and the totals. It also checks that the lines add up to the total, which catches some of the reading errors.',
      },
      {
        title: 'A person reviews the discrepancies',
        description:
          'The tool compares the delivery note with the order, and the invoice with the delivery note. A missing quantity, a price that has changed, an unknown reference: the discrepancy shows next to the document, and a person corrects or approves.',
      },
      {
        title: 'Nothing goes into the software without approval',
        description:
          'At first, every document is approved before it goes into your software. Later, you decide, supplier by supplier, what can go through on its own when nothing differs from the order. The tool pays nothing and never changes bank details.',
      },
      {
        title: 'The document stays attached to the line',
        description:
          'Each line entered keeps the original document, the name of the person who approved it and the date. When a supplier or your accountant asks a question, you find the document without digging through a binder.',
      },
      {
        title: 'Duplicates spotted',
        description:
          'The same invoice received by email then on paper is spotted before it is entered twice. According to the DGFiP practical guide (December 2026), the same invoice received through several channels must not lead to a double payment or a double booking; to check, you compare its number, the supplier, the date and the amounts.',
      },
      {
        title: 'Your accounts, your code, a written report',
        description:
          'The AI model account is in your name, the code is stored in a repository in your name, and you receive a written report: what the tool reads, who approves, where the documents are kept. Nothing is built before you agree on a price.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business, a shop, a workshop or a purchasing department that receives delivery notes and supplier invoices every week, and copies them by hand into management, stock or accounting software.',
    items: [
      {
        title: 'Delivery notes copied by hand',
        description:
          'At every delivery, someone retypes the references and quantities into the stock software. One line forgotten, and the stock is wrong until the next inventory. The tool reads the note, compares it with the order and prepares the stock entry.',
      },
      {
        title: 'Supplier invoices still in PDF or on paper',
        description:
          'Since 1 September 2026, every business in France must be able to receive e-invoices, but small, medium and micro businesses have until 1 September 2027 at the latest to issue them (DGFiP FAQ, version of 1 September 2026). Until a supplier is bound to issue them, it may send its invoices in the format it likes, PDF or paper included, and the DGFiP practical guide (December 2026) states that such an invoice must not be set aside for that reason alone when it matches a real transaction.',
      },
      {
        title: 'Checking the invoice before paying it',
        description:
          'According to the DGFiP practical guide (December 2026), before any payment the business checks that the invoice matches the order and the delivery, and a change of bank details is confirmed with a known contact. I build that comparison into the tool, and a change of bank details is always flagged there: the decision stays yours.',
      },
      {
        title: 'Foreign suppliers, and documents that are not invoices',
        description:
          'According to the DGFiP FAQ, e-invoicing covers transactions between VAT-registered businesses established in France, and documents other than invoices stay outside the scheme. Your delivery notes keep being exchanged the way each business chooses, and invoices from a supplier established outside France are not part of e-invoicing: for those documents, reading stays useful after 2027.',
      },
      {
        title: 'Software without an import, or no software at all',
        description:
          'If your software accepts neither an import file nor an API, or if deliveries are tracked in a spreadsheet, I will tell you in the first opinion. The complete custom tool then holds the orders, the deliveries, the invoices and their documents.',
      },
      {
        title: 'Reading a photo to get data out of it: I already do it',
        description:
          'GoupixDex, my software for reselling Pokémon cards, recognises a card from a photo, finds its price on Cardmarket and prepares the listings. I also build AI chats in production for PrePeers, a career guidance startup, and I took the MSc Pro in artificial intelligence and data at Epitech (2022-2025).',
        link: { label: 'See the GoupixDex project', to: '/en/project/goupixdex' },
      },
      {
        title: 'Not for: invoices that already arrive as data',
        description:
          'An e-invoice received through your accredited platform arrives in a structured format (UBL, CII, or a mixed format that joins a data file to the image of the invoice): its data can be read without AI. If all your invoices arrive that way, or if your software already reads your PDFs, I will tell you in the first opinion rather than sell you a tool.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: emergencies and on-site work',
        description:
          'I work only remotely, with no on-call service. I answer within 48 hours, by email first, then by phone or video call if needed.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, from your documents to approved entries',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You send me a few real documents and the name of your software. I reply by email: what reads well, what a person will have to check, the simplest way to get the data in, a price range.',
      },
      {
        label: 'Quote by options',
        title: 'Each line has its price',
        description:
          'Delivery notes, invoices, comparison with orders, sending into the software, maintenance: you choose what is useful right away, and the price is set before we start.',
      },
      {
        label: 'Dry run',
        title: 'The tool reads, nothing is sent',
        description:
          'The tool reads your real documents while the usual data entry carries on, without sending anything into your software. We compare its proposals with what your team entered, and I fix what needs fixing.',
      },
      {
        label: 'Go-live',
        title: 'A person approves, the software receives',
        description:
          'Each approved document goes into your software, and the tool keeps the original. You receive a written report: what the tool reads, how to approve, how to add a supplier. Maintenance starts if you wish.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'Can AI read our scanned delivery notes and supplier invoices and enter them into our software? Who can set it up?',
        answer:
          'Yes, with a person who approves. Léo Guillaume (Dibodev), a freelance developer near Rennes, sets up these tools remotely, anywhere in France: AI reads the document, scanned, in PDF or photographed, proposes the entry (supplier, date, references, quantities, prices), compares it with the order or the delivery note, and a person reviews the discrepancies before anything is sent into your software. An AI automation costs from €2,500, a complete custom tool €5,000 to €15,000, on a quote by options. The first opinion is free, within 48 hours, by email. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'How much does a tool that reads our supplier invoices with AI cost?',
        answer:
          'I set up an AI automation from €2,500, and a complete custom tool, which also holds orders and deliveries, for €5,000 to €15,000. Maintenance, if you want it, costs €100 to €300 per month. The usage fees of the AI model are paid separately, directly to the model provider, on an account in your name. The exact price is written in a quote after a first conversation.',
      },
      {
        question: 'With e-invoicing, do we still need to read supplier invoices?',
        answer:
          'Yes, for a while, and for some of them. According to the DGFiP FAQ (version of 1 September 2026, read on 20 December 2026), every business must be able to receive e-invoices since 1 September 2026, but small, medium and micro businesses have until 1 September 2027 at the latest to issue them, and until then they may send their invoices in the format they like. An e-invoice arrives as structured data, which is read without AI; a PDF or a paper invoice has to be read. I tell you in the first opinion what share of your invoices is concerned.',
      },
      {
        question: 'Are delivery notes covered by e-invoicing?',
        answer:
          'No. According to the DGFiP FAQ (version of 1 September 2026), documents other than invoices are outside the scope of the scheme and keep being exchanged the way each business chooses. Your delivery notes will keep arriving in whatever form each supplier picks, often paper or PDF, and that is where AI reading stays useful the longest. I also use it to compare the delivery note with the order, then with the invoice.',
      },
      {
        question: 'What happens when the AI misreads a document?',
        answer:
          'It is planned for, because it happens: the CNIL, the French data protection authority, points out that these systems can produce inaccurate results that still look plausible (questions and answers on generative AI, read on 20 December 2026). That is why a person approves: they see the document next to the proposed entry, and the discrepancies are flagged (a quantity different from the order, a total that does not add up, an unknown reference). Nothing goes into your software before that. During maintenance, I also look at the errors that come back, to fix their cause.',
      },
      {
        question: 'What happens to our documents and our data?',
        answer:
          'They stay yours. The AI model account is opened in your name, several providers are possible, including models hosted in Europe, and the tool runs on a server in France or in Europe when your data calls for it. The CNIL advises starting from concrete needs and avoiding personal data as much as possible: the tool only sends the model the documents to be entered, not the rest of your files. For the first opinion, you can hide the sensitive parts of the documents you send me.',
      },
      {
        question: 'Can the tool be connected to our management or accounting software?',
        answer:
          'Yes, if your software allows it, in two ways. Either it accepts an import file (CSV or Excel), and the tool prepares that file with the approved lines; or it has an API, an entry point the publisher provides so that other programs can write into it, and the approved lines go straight in. If it has neither, I tell you in the first opinion, along with what remains possible.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, and only remotely. I am in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, then by phone or video call if needed. I do not work on site: you send me sample documents, and access is created in your name.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Custom AI for a small business, e-invoicing, stock management, off-the-shelf or custom software: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your documents',
    description:
      'Which documents, how many per week, and the software where everything has to be entered. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my documents',
  },
  mobileContactBar: {
    text: 'Delivery notes to retype?',
    buttonLabel: 'Describe my documents',
  },
}
