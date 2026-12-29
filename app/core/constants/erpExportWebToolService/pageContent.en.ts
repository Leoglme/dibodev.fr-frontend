import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 29 December 2026: the Sage knowledge base and marketplace, the EBP product pages and an EBP technical document of April 2021 (see `ERP_EXPORT_WEB_TOOL_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
/** English content of the page on a web tool built from Sage 100, EBP or ERP exports. */
export const ERP_EXPORT_WEB_TOOL_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build a web tool from Sage 100 or EBP exports?',
    description:
      'Léo Guillaume (Dibodev), freelance developer in France, builds a web tool from your Sage 100, EBP or ERP exports, from €2,500 excl. VAT. Free first opinion.',
    serviceName: 'Custom web tool built from the exports of Sage 100, EBP or another ERP',
  },
  breadcrumbLabel: 'Web tool alongside Sage or EBP',
  shareImage: {
    titleLines: ['Your Sage 100 or EBP exports?', 'I turn them into a web tool'],
    highlight: 'I turn them into a web tool',
    subtitle: 'File dropped in as it is, a status on every line, open to the whole team',
    badge: 'Free first opinion within 48 h',
    alt: 'Which freelance developer in France can build a web tool from Sage 100 exports? Léo Guillaume builds it alongside Sage 100, EBP or your ERP, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'A web tool ',
    titleHighlight1: 'alongside Sage 100, EBP or your ERP',
    titlePart2: '',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. You keep your management software (your ERP) for quotes, invoices and accounting. Alongside it, I build the tool you are missing, from the files that software can already export.\n\nFree first opinion within 48 h, by email, even if the answer is that a ready-made module exists. A small companion tool costs €2,500 to €7,000 excl. VAT; an app with several screens, €5,000 to €15,000 excl. VAT. Always with a quote by options.',
    ctaText: 'Describe our need',
    secondaryCtaText: 'Try the demo',
    reassurances: [
      'Free first opinion within 48 h',
      'Your management software does not change',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'A small companion tool, or an app with several screens',
    intro:
      'The first opinion is free and tells you what I would choose in your place. Then you receive a quote by options. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me which software you keep, what it does not cover and who would use the tool. The column headings of an export are enough, without real data. Within 48 hours, I answer by email: an extra field, a ready-made module or a companion tool, with a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom web application',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'Several screens, several teams or several exports to combine: for example the workshop schedule, the deliveries and an overview for management. The price is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'Market prices of custom software', to: '/en/custom-software-price-barometer' },
      },
      {
        title: 'Add-on to your management software',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'One need, from one export: tracking deliveries, checking before dispatch or sharing a list. You keep Sage 100, EBP or your ERP, and the add-on is paid once.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. Larger changes are priced separately. The tool stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'These are guide prices, not a quote. What raises the price: several exports to combine, different rights for each team, photos, a file to prepare for import into your software.',
      'You keep paying the publisher for your management software. The companion tool has no price per user.',
      'Sage and EBP are trademarks of their publishers. Dibodev is neither a partner nor an affiliate.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe our need',
    highlightLabel: 'Always the first step',
    toolLinkText: 'See my own file as a web app',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What the tool does',
    title: 'From the export to a screen people work in',
    intro:
      'Your management software remains the reference. The tool adds the day-to-day tracking: who is on it, where it stands, what is holding it up. The quote says what your tool includes.',
    items: [
      {
        title: 'The export dropped in as it is',
        description:
          'Nothing to rename or sort first. You drop in the file from your software, and the tool finds its columns. If the same export arrives in the same place every day, the import can run on its own.',
      },
      {
        title: 'A check on arrival',
        description:
          'A missing column, a duplicate line, an unreadable date, yesterday’s file dropped in a second time: the tool shows you the problem before it saves anything.',
      },
      {
        title: 'The follow-up stays with the next export',
        description:
          'Quantities and dates are updated, the team’s statuses and comments stay. This needs a reference on each line of the export, for example the delivery note number and the line number. We check it before starting.',
      },
      {
        title: 'A status, a comment, a date',
        description:
          'Prepared, loaded, delivered, incomplete: you choose what each line should say. It is filled in on a phone or a tablet, in the workshop, at the depot or on a work site. Photos can be added as an option.',
      },
      {
        title: 'An account for everyone, with or without a licence',
        description:
          'The driver, the workshop manager or the picker logs in to the tool and finds only their own lines. They do not need to open the management software.',
      },
      {
        title: 'Your lists still in Excel, the code in your name',
        description:
          'Every list downloads to Excel, with the follow-up next to the original data. The code sits in a repository in your name, and you can change developer, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'When a companion tool is useful, and when it is not',
    intro:
      'A company of 5 to 100 people, happy with its management software, where part of the work still happens in an Excel file on the side.',
    items: [
      {
        title: 'Deliveries are prepared and checked in a separate file',
        description:
          'You export the day’s delivery notes, you add a “prepared” column, and tomorrow you start again with the new export. With the tool, items are ticked off as they are picked, and a forgotten line shows up before the truck leaves.',
      },
      {
        title: 'The workshop schedule is on the wall',
        description:
          'The orders are in the software, the sequence of jobs is on a whiteboard. The tool brings in the orders, you place them by day and by workstation, and the office sees the same schedule as the workshop.',
      },
      {
        title: 'Site jobs and delivery rounds are tracked by phone',
        description:
          'Who goes where, with what, and is it done? Each team opens its lines for the day, adds a photo or a note, and the office no longer needs to call.',
      },
      {
        title: 'A spreadsheet goes out by email every Monday',
        description:
          'The other branch, an installer, a subcontractor: each of them receives a file that is already out of date when they open it. With access to the tool, they see the list from the latest export, with the follow-up of the day, and nothing else.',
      },
      {
        title: 'You would rather connect two software tools',
        description:
          'Connecting means that the same information goes from one tool to the other without being retyped. Here, you get one more screen to work in, built from your data.',
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Your ERP is SAP',
        description:
          'The principle is the same, with different exports, different terms and different questions. A separate page answers them.',
        link: { label: 'A web tool from an SAP export', to: '/en/web-tool-from-sap-export' },
      },
      {
        title: 'The Excel file has become software in its own right',
        description:
          'Macros, dozens of sheets, several teams working in it: you no longer need a companion tool, but an app that replaces the whole file.',
        link: { label: 'The offer to replace an Excel file', to: '/en/replace-excel-spreadsheet-with-web-app' },
      },
      {
        title: 'What I have already built',
        description:
          'At Kodeva, where I used to work, three business apps still in production in small and medium businesses. Among them, Stockpme, stock management with QR labels, and Gest-Time, which tracks hours by work site. They have no link with Sage or EBP.',
        link: { label: 'See the projects', to: '/en/projects' },
      },
      {
        title: 'No need for me: a field or a module is enough',
        description:
          'Sage 100 lets you add your own fields (“informations libres”), and EBP Gestion Commerciale ELITE has custom fields (“champs personnalisés”), according to their pages read on 29 December 2026. If you are only missing a column, start there. And if you have Microsoft 365, Power Apps is another route to look at.',
        isOutOfScope: true,
        link: { label: 'Power Apps or a custom web app', to: '/en/power-apps-or-custom-web-app' },
      },
      {
        title: 'Not for: modifying Sage or EBP, emergencies, on-site work',
        description:
          'I do not modify these packages, configure them, train people to use them or connect to their database. Invoicing and accounting stay there. I work remotely, with no on-call service, and I answer within 48 hours.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Six steps, from your export to the team’s tool',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You tell me what you do in Excel next to the software, and why. I answer by email: existing module, small tool or app, with a price range.',
      },
      {
        label: 'Your export',
        title: 'Your file, read column by column',
        description:
          'You send me an export, with names and amounts replaced if you prefer. I check its columns, its dates and the number that identifies each row from one export to the next. How to get it out of Sage 100 or EBP is explained in the questions below.',
      },
      {
        label: 'Your rules',
        title: 'Who does what, in black and white',
        description:
          'The statuses, who sees what, what should raise an alert, what happens to an order when it disappears from the export. You approve this list before I build anything.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'The import and the main screen first, the photos or a second export later: you choose, and the price is set before we start.',
      },
      {
        label: 'Build and trial',
        title: 'Two or three people first',
        description:
          'I show you each part as soon as it works. Then a small team uses it with real exports, while the Excel file stays available. Whatever does not work as set out in the quote is fixed before the tool opens to everyone.',
      },
      {
        label: 'Go live',
        title: 'The whole team, then the report',
        description:
          'The Excel file becomes read-only. You receive a written report: which export to drop in and when, how to add a person, where the code and the backups are.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Which freelance developer in France can build a web tool from Sage 100 exports?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, can build it, remotely, anywhere in France, for companies of 5 to 100 people. You keep Sage 100 for quotes, invoices and accounting. The tool takes the file you export from it (Excel, CSV or text), checks it on arrival and turns it into a working list: each person opens their own lines and adds a status, a comment or a date, on a computer, a tablet or a phone. An add-on of this kind costs €2,500 to €7,000, paid once; an app with several screens, €5,000 to €15,000; maintenance, if you want it, €100 to €300 per month. The first opinion is free, within 48 hours, by email. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Which freelance developer in France can build a tracking tool from EBP exports?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, can build it, remotely, anywhere in France. According to EBP, its Gestion Commerciale PRO software exports lists to Excel, text, XML or HTML, and offers configurable exports for customers, items and sales documents (page read on 29 December 2026). The tool starts from that file: an order or a delivery note becomes a line to follow, with a person, a status and a date. EBP stays your management software, and nothing is changed in it. Allow €2,500 to €7,000 excl. VAT for a tracking tool built from a single export, on a quote by options, after a free first opinion.',
      },
      {
        question:
          'Sage 100 does not cover a need specific to our company. Who can build a small web tool alongside it?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, if that need starts from data you can get out of Sage 100: a list of orders, items or customers. I begin by checking that a tool is useful. Sage 100 lets you add your own fields, called “informations libres” (Sage page read on 29 December 2026): if you are missing a single piece of information, that is the simplest answer. A companion tool makes sense when you need a screen you do not have, when some people do not open Sage 100, or when the statuses change several times a day. For a single need, it costs €2,500 to €7,000 excl. VAT, paid once.',
      },
      {
        question: 'Which freelance developer in France can build a tool alongside our ERP?',
        answer:
          'Léo Guillaume (Dibodev), remotely, on one condition: your ERP (the software that runs quotes, stock, invoices and accounts) must be able to export your data to an Excel, CSV or text file. To find out, look for “export” in its menus or in its help, or send me its name. The tool is not installed inside the ERP and does not connect to its database: it works on the file. Your software, its version and its contract therefore stay as they are. And if you change ERP one day, the tool stays: it will have to learn to read the new export. An add-on costs €2,500 to €7,000 excl. VAT; an app with several screens, €5,000 to €15,000 excl. VAT. The first opinion is free.',
      },
      {
        question: 'How do I get data out of Sage 100 into Excel?',
        answer:
          'The Sage knowledge base for France (pages read on 29 December 2026) describes several ways; the menu names below are in French, as in the software. The simplest: in a list, select the lines, choose “Copier les éléments sélectionnés” (copy the selected items) in the right-click menu or press CTRL+C, then paste into Excel. The titles of the displayed columns come along. For an export you repeat often: in Gestion commerciale, Fichier > Exporter > Format sage, with the “format Excel” option; in Comptabilité, Fichier > Export > Format Sage, HTML…, then the “Fonctions” button to choose Excel. To exchange data with another publisher’s software, Sage recommends the configurable format: you create it in Fichier > Format import/export paramétrable, you use it in Fichier > Exporter > Format Paramétrable, and you get a text file. Each of these gives you a file that a companion tool can read. In the first opinion, I tell you which one to send me.',
      },
      {
        question: 'How do I get data out of EBP into Excel?',
        answer:
          'According to EBP, Gestion Commerciale, in its PRO and ELITE versions, exports lists to Excel, text, XML or HTML, and offers configurable exports (pages read on 29 December 2026). According to EBP’s online help, a configurable export starts from Imports / Exports > Exports paramétrables; in a technical document dated April 2021, it was Outils > Exports paramétrables. You choose the data and the fields once, keep that template, then produce the same file whenever you like. It is a text file, which Excel can open. Orders, delivery notes, invoices, manufacturing orders and projects can all be exported this way. For a companion tool, prefer the template to the list: its columns stay the same every time.',
      },
      {
        question: 'Can the tool write to Sage or EBP?',
        answer:
          'Not directly, and that is on purpose. A tool built alongside Sage or EBP can prepare a file in the format your software knows how to import, when it has one, and you are the one who starts the import. In Sage 100, that goes through Fichier > Importer > Format Paramétrable (Sage page read on 29 December 2026). EBP also offers configurable imports in Gestion Commerciale, PRO and ELITE versions (pages read the same day), and strongly advises against writing to its database other than through the software or its developer module (technical document of April 2021). So you stay in control: you read the file first, and nothing enters your invoices or your accounts without you. This part has its own line in the quote.',
      },
      {
        question: 'Is there a ready-made module?',
        answer:
          'Often, yes, to connect an online shop or a cash register. On the Sage marketplace in France (pages read on 29 December 2026), you find for example, for Sage 100, an app that posts the sales made on Shopify, WooCommerce or PrestaShop to the accounts (the entries, not the invoices), a cash register synchronised with Gestion commerciale, and a mobile app for preparing orders. EBP, for its part, offers a point-of-sale module. The first opinion starts there: if a module does the job, I tell you, and there is nothing to buy from me. If you need a link made for you between two tools, that is another offer on this site, “Connect two software tools”. The companion tool is for a need that is specific to the way you work.',
      },
      {
        question: 'Our colleagues have no Sage or EBP licence. Can they use the tool?',
        answer:
          'Yes. Each person has an account in the tool and does not need to open the management software. Only one person, who already has a licence, runs the export. A driver sees their round, a workshop manager their orders, management the whole list, and a subcontractor only the lines that concern them. You add or remove a person yourself, with no price per user. If you have a doubt about what your licence contract allows, ask the publisher before we start.',
      },
      {
        question: 'How much does a web tool alongside Sage 100, EBP or another ERP cost?',
        answer:
          '€2,500 to €7,000, paid once, for an add-on that answers a single need from a single export. €5,000 to €15,000 for an app with several screens, several teams or several exports to combine. Then, if you want it, maintenance (hosting, backups, updates and fixes) costs €100 to €300 per month. Without it, you only pay for hosting. There is no price per user, and you keep paying the publisher for your management software, as you do today. Your price is written in a quote by options, after the free first opinion and before anything is built. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Do you work remotely, and do we have to give you access to our software?',
        answer:
          'I work only remotely, from Saint-Erblon, near Rennes, for companies all over France: by email first, by phone next. And you do not have to give me any access to Sage, to EBP or to your server. An exported file is enough, and for the first opinion it can be emptied of its data or filled with a few made-up lines. The tool is then hosted in France or in Europe, with a provider chosen with you. I do not work on site.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Moving on from Excel, off-the-shelf or custom software, the price of a business tool, stock, field work, work sites: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me what your software does not cover',
    description:
      'The name of the software, what you do next to it in Excel, and who would use the tool. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe our need',
  },
  mobileContactBar: {
    text: 'A tool alongside Sage or EBP?',
    buttonLabel: 'Describe our need',
  },
}
