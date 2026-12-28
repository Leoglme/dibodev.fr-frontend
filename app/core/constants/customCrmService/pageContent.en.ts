import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: the pricing pages of HubSpot, Pipedrive, Sellsy and Axonaut, and three CNIL pages (see `CUSTOM_CRM_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
/** English content of the custom CRM service page. */
export const CUSTOM_CRM_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build us a small custom CRM, and what does it cost?',
    description:
      'Is your customer list in Excel? Léo Guillaume (Dibodev) builds a small custom CRM, €5,000 to €15,000, with your file imported. Free first opinion.',
    serviceName:
      'Small custom CRM for a small business, including the import of the Excel or Google Sheets customer file',
  },
  breadcrumbLabel: 'Custom CRM',
  shareImage: {
    titleLines: ['Your customers are in Excel?', 'I build your small CRM'],
    highlight: 'I build your small CRM',
    subtitle: 'File imported, reminders, history, no price per user',
    badge: 'Free first opinion within 48 h',
    alt: 'Our customer file is in Excel: who can build us a small custom CRM? Léo Guillaume builds it and imports the file, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'A small custom CRM ',
    titleHighlight1: 'to replace your spreadsheet',
    titlePart2: '',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. For companies of 5 to 50 people, I turn the customer file kept in Excel or Google Sheets into a small CRM built around your own rules.\n\nFree first opinion within 48 h, by email, even if the answer is to take an off-the-shelf CRM. A custom CRM costs €5,000 to €15,000, with a quote by options.',
    ctaText: 'Describe our customer file',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Your file imported, duplicates sorted',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'A CRM of your own, or an add-on to an existing one',
    intro:
      'The first opinion is free and tells you which of the two I would choose. Then you receive a quote by options. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me how many people follow up customers, what the file contains and what gets lost. The column headings are enough, without real customer data. Within 48 hours, I tell you by email whether an off-the-shelf CRM is enough, with a price range if not. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom CRM',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'Your records, your stages, your reminders, your quotes if you issue them, access rights per person and the import of your file. The price depends on the number of screens and rules, and it is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'Market prices of custom software', to: '/en/custom-software-price-barometer' },
      },
      {
        title: 'Add-on to an off-the-shelf CRM',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'Your CRM suits you and one thing is missing: a link to your invoicing or business software, a price calculation, a document to produce. You keep the CRM, and the add-on is paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. Larger changes are priced separately. The CRM stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'With an add-on, you keep paying your CRM subscription to its vendor. With a custom CRM, there is no price per user.',
      'What raises the price: quotes with many rules, several software tools to connect, different rights for each team, a very untidy file.',
      'These are guide prices, not a quote: the price of your CRM is written in the quote by options. Remote work, anywhere in France.',
      'Prices exclude VAT (20% in France).',
    ],
    ctaLabel: 'Describe our customer file',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write our specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What the CRM does',
    title: 'What your spreadsheet cannot do',
    intro:
      'A small CRM has few screens, but they are the ones your team uses every day. You choose the parts in the quote.',
    items: [
      {
        title: 'Your file imported, duplicates sorted',
        description:
          'The same customer written three ways becomes a single record. I spot the likely duplicates, you decide on the doubtful ones, and we compare the number of records before and after.',
      },
      {
        title: 'Reminders, so nobody is forgotten',
        description:
          'A quote with no answer, a customer to call back in March, a contract to renew: each person sees their list for the day, and gets an email if you want one.',
      },
      {
        title: 'The history of each customer',
        description:
          'Calls, meetings, quotes, notes and documents on a single record, with the date and the name of the person. An absent colleague no longer holds up the follow-up.',
      },
      {
        title: 'A link to email and invoicing',
        description:
          'Find a conversation on the record, see whether an invoice is paid, stop retyping an address. It is possible when your mailbox and your software allow it. I check that before the quote.',
      },
      {
        title: 'Rights per person, no price per person',
        description:
          'A salesperson sees their customers, the assistant the contact details, management everything. Adding a colleague does not change your bill.',
      },
      {
        title: 'The data and the code in your name',
        description:
          'The code sits in a repository in your name, the hosting is in your name, and the customer file can be exported to Excel whenever you like. You can change developer, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Off-the-shelf or custom',
    title: 'When an off-the-shelf CRM is enough, and when custom pays off',
    intro:
      'A company of 5 to 50 people that follows its customers in a spreadsheet, or pays for a CRM per user and uses a tenth of it.',
    items: [
      {
        title: 'An off-the-shelf CRM is enough',
        description:
          'Few people, a standard sales process (contact, quote, follow-up, signature) and no particular link to build. Take an off-the-shelf CRM: it is ready straight away. HubSpot’s is free for up to 2 users and 1,000 contacts (page read on 28 December 2026).',
        isOutOfScope: true,
      },
      {
        title: 'Your rules do not fit the boxes',
        description:
          'A customer with several sites, a price that depends on the contract, follow-up after the sale, stages specific to your trade. If the team keeps a spreadsheet next to the CRM, that is the sign.',
      },
      {
        title: 'The price per user holds you back',
        description:
          'Ten people on Pipedrive, at €14 per month each on the Lite plan, is €1,680 a year excl. VAT: hard to beat with custom software. Thirty people on Sellsy, at €49 on the Evolution plan, is €17,640 a year excl. VAT: the question is worth asking (billed annually, pages read on 28 December 2026).',
      },
      {
        title: 'You retype between the CRM and the invoicing',
        description:
          'The quote is made twice, the address is corrected in one place out of three. If the CRM is good, a link is enough. If not, we build the customer record around your invoicing software.',
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'You mostly need to chase unpaid invoices',
        description:
          'In that case, a CRM is not the first thing to build. A tool that tracks overdue invoices and prepares the reminders answers the need more directly.',
        link: { label: 'The overdue invoice tracking offer', to: '/en/overdue-invoice-tracking-tool' },
      },
      {
        title: 'You mostly want to see your figures',
        description:
          'The data is already in your software, and an overview is missing: sales, open quotes, customers at risk. A dashboard may be enough, without changing how data is entered.',
        link: { label: 'The custom dashboard offer', to: '/en/custom-business-dashboard' },
      },
      {
        title: 'The file does much more than customers',
        description:
          'Scheduling, stock, production, calculations with macros: what you need is no longer a CRM, but an app that replaces the whole file.',
        link: { label: 'The offer to replace an Excel file', to: '/en/replace-excel-spreadsheet-with-web-app' },
      },
      {
        title: 'What I have already built',
        description:
          'Stockpme, stock management software with QR labels. Gest-Time, which tracks hours by work site. A driving school app with the lesson schedule and the hours left. And in my current assignment, I work on an integration with a CRM.',
        link: { label: 'See the projects', to: '/en/projects' },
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
    title: 'Six steps, from your spreadsheet to your CRM',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You describe the file and the way you follow up a customer. I answer by email: off-the-shelf CRM, add-on or custom CRM, with a price range.',
      },
      {
        label: 'Your rules',
        title: 'A customer’s journey, in black and white',
        description:
          'From the first call to the invoice: the stages, who does what, when to follow up, who sees what. The columns nobody fills in are left behind.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'The records, the import and the reminders first, the quotes or the link to invoicing later: you choose, and the price is set before we start.',
      },
      {
        label: 'Build',
        title: 'One part after another',
        description:
          'I show you each part as soon as it works. A first import is done on a copy of the file, to sort out the duplicates with you.',
      },
      {
        label: 'Trial',
        title: 'Two or three people first',
        description:
          'They follow real customers in the CRM while the file stays available. Whatever is missing or gets in the way is fixed before the whole team starts.',
      },
      {
        label: 'Switch',
        title: 'One last import, then the report',
        description:
          'The latest changes are imported and the file becomes read-only. You receive a written report: where the code and the backups are, how to add a person, how to export.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Our customer file is in Excel: who can build us a small custom CRM, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, builds small custom CRMs for companies of 5 to 50 people, remotely, anywhere in France. He imports your Excel or Google Sheets file, sorts out the duplicates with you, adds reminders, a history per customer and access rights per person, and leaves the code, the data and the hosting in your name. A custom CRM costs €5,000 to €15,000, an add-on to an off-the-shelf CRM €2,500 to €7,000, and maintenance €100 to €300 per month if you want it. The first opinion is free, within 48 hours, by email. Prices exclude VAT (20% in France).',
      },
      {
        question: 'How much does an off-the-shelf CRM cost per user?',
        answer:
          'Here are the prices read on 28 December 2026 on the official pages, per user per month. Pipedrive: €14 excl. VAT (Lite), €39 (Growth), €59 (Premium) or €79 (Ultimate), billed annually. Sellsy, a French CRM, for its sales product alone: €29 excl. VAT (Standard), €49 (Evolution) or €79 (Elite), billed annually. Axonaut, also French, for companies with fewer than 10 employees: €97 excl. VAT with no commitment, €77.60 with a 1-year commitment, €58.20 with a 3-year commitment, invoicing included; from 10 employees, the price is on request. HubSpot: free for up to 2 users, then 20 dollars at the regular price of the Starter plan, with discounts for new customers. These plans do not contain the same things: compare them with your need, not only with each other.',
      },
      {
        question: 'When does a custom CRM pay off?',
        answer:
          'Rarely on price alone, when the team is small. Ten people on Pipedrive’s Lite plan cost €1,680 a year excl. VAT, while the maintenance of a custom CRM already costs €1,200 to €3,600 a year excl. VAT, if you take it. The sums change with the number of people and the plan: thirty people on Sellsy’s Evolution plan is €17,640 a year excl. VAT (pages read on 28 December 2026). They also change when your rules do not fit the software and the team retypes information every day. Count that time: it is often what decides.',
      },
      {
        question: 'Can our Excel file be imported, even if it is untidy?',
        answer:
          'Yes. I do a first import on a copy, with simple rules: same email, same phone number, same company number or a very similar name. Clear duplicates are merged, doubtful ones are shown to you as a list, and nothing is deleted without your agreement. The original file is kept. The untidier it is, the longer this step takes, so it has its own line in the quote.',
      },
      {
        question: 'Can the CRM be linked to our email and our invoicing?',
        answer:
          'Often, yes, if your mailbox and your invoicing software offer a way to exchange data. The CRM can then file a conversation on the right record, create the customer in the invoicing software or show paid and overdue invoices. When the software does not allow it, a regular file import sometimes does the job. I check this before the quote, with the exact names of your software. The CRM does not replace your invoicing software.',
      },
      {
        question: 'Who owns the data and the software?',
        answer:
          'You do. The code is in a repository in your name, the hosting is in your name, and you export your customers to Excel whenever you like. There is no subscription to keep in order to reach your own customer file. What remains is the hosting, included in the maintenance if you take it. Maintenance is not compulsory.',
      },
      {
        question: 'What happens if Léo is no longer available?',
        answer:
          'I work alone, so it is a fair question. Nothing stays locked with me: you have the code, the hosting access, the backups and documentation. The CRM is written with common tools that another developer can take over. And it keeps running while you look for one, since it sits on hosting in your name.',
      },
      {
        question: 'What does the GDPR require for a customer file?',
        answer:
          'Your company is responsible for it, in Excel as in a CRM. The CNIL, the French data protection authority (pages read on 28 December 2026), recommends keeping a prospect’s data for three years after it was collected or after their last contact, and customer data used for marketing during the relationship, then three years. This guideline is not binding, but a different choice must be justified. Customer management must also appear in your record of processing activities, even with fewer than 250 employees, and a contract must cover the work of any provider who has access to the data. The CRM helps: rights per person, a list of records that are too old, export or deletion for a person who asks. For a specific case, ask the CNIL or your usual adviser.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Moving on from Excel, off-the-shelf or custom software, the price of a business tool: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your customer file',
    description:
      'How many people use it, what it contains, and what gets lost. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe our file',
  },
  mobileContactBar: {
    text: 'Are your customers in Excel?',
    buttonLabel: 'Describe our file',
  },
}
