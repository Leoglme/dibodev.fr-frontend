import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  DEPOSIT_INVOICE_SOURCE,
  E_INVOICING_CALENDAR_SOURCE,
  INVOICE_NUMBERING_SOURCE,
  INVOICE_TEMPLATE_DOCX_PATH,
  INVOICE_TEMPLATE_PDF_PATH,
  INVOICE_TEMPLATE_UPDATED_AT,
  INVOICE_TEMPLATE_XLSX_PATH,
  LATE_PAYMENT_PENALTIES_SOURCE,
  MICRO_BUSINESS_INVOICE_SOURCE,
} from '~/core/constants/freeTemplates/invoiceTemplate/pageShared'
import { INVOICE_MENTIONS_SOURCE } from '~/core/constants/vatCalculator/pageShared'

export const INVOICE_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'French invoice template: free Word, Excel and PDF',
    description:
      'Free French invoice template in Word, Excel and PDF: mandatory mentions, VAT by rate, VAT franchise wording, deposit invoice and numbered register.',
    inLanguage: 'en',
    schemaAbout: 'French invoice template with the mandatory mentions, deposit invoice and invoice register',
  },
  breadcrumbLabel: 'Invoice template',
  shareImage: {
    titleLines: ['Invoice template', 'free French model'],
    highlight: 'Invoice template',
    subtitle: 'Invoice and deposit invoice in PDF, Word and Excel, VAT by rate and amount due calculated',
    badge: 'Free, no sign-up',
    icon: 'fileText',
    alt: 'Free French invoice template: invoice with the mandatory mentions and deposit invoice in PDF, Word and Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Invoice template',
    titleAfter: ': free French model in PDF, Word and Excel (+ deposit invoice)',
    reassurances: ['Every mandatory French mention', 'With VAT or under the VAT franchise', 'No sign-up, no email'],
    aboutTitle: 'About the template',
    description:
      'Written in French for businesses that invoice in France. A commercial invoice (facture) ready to fill in, for a sale or a service. The first page carries every mention French rules ask for, lines at several VAT rates, the totals excluding VAT, VAT and including VAT, the payment terms, and a box to tick if you are under the VAT franchise (franchise en base), like many micro-entrepreneurs. The second is a deposit invoice (facture d’acompte), followed by an 18-point checklist to run before each invoice goes out. The Excel file calculates the invoice and keeps the register of numbers, without gaps.',
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. I re-read the Service-Public pages on invoice mentions, payment terms and the VAT franchise, and the French General Tax Code on numbering and deposits, so that nothing is missing on the day of an audit.',
    updatedAt: INVOICE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For tradespeople, freelancers, micro-entrepreneurs and small companies in France who write their own invoices. Three files in French, no form to fill in: the PDF prints, the Excel file calculates VAT and numbers the invoices, the Word file can be edited freely to add your logo.',
    files: [
      {
        label: 'Download the PDF template',
        href: INVOICE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: INVOICE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, totals calculated, in French',
      },
      {
        label: 'Download the Word version',
        href: INVOICE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your business. It is not an electronic invoice, and it does not replace your accountant’s advice.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'An invoice, a deposit invoice and a register that keeps the numbering',
    intro:
      'The PDF and the Word file fit on two A4 pages: the invoice, then the deposit invoice with its checklist. The Excel file repeats the invoice with its calculations, and adds an invoice register and a summary by month.',
    documents: [
      {
        title: 'Invoice',
        format: 'Page 1 of the PDF and the Word file, “Facture” sheet of the Excel file',
        items: [
          'At the top: number, issue date, date of the sale or service, purchase order number if there is one',
          'You: first and last name followed by “EI”, or company name, legal form and share capital, address, SIREN number, VAT number; the customer: name, address, SIREN number, VAT number, delivery address if different',
          'Nature of the transaction in three boxes (goods, services, both) and a box for the option to pay VAT on invoicing (option pour les débits)',
          '11 lines (15 in the Excel file): description, quantity, unit, unit price excluding VAT, discount, VAT rate, total excluding VAT, plus a line for transport or packaging costs',
          'VAT broken down by rate, total excluding VAT, total VAT, total including VAT, deposits already invoiced and amount due',
          'VAT franchise variant: a box with the mention “TVA non applicable, art. 293 B du CGI” and its new wording',
          'Payment: due date, method, IBAN, early payment discount or “néant”, late payment penalty rate, recovery fee, other mentions (tradesperson’s insurance, legal guarantee)',
        ],
      },
      {
        title: 'Deposit invoice and checklist',
        format: 'Page 2 of the PDF and the Word file; in the Excel file, an “Acompte” line on the “Facture” sheet',
        items: [
          'Number, issue date and date the deposit was paid, seller and customer in short form',
          'The original quote or order: number, acceptance date, total excluding VAT, VAT, total including VAT, purpose',
          'The deposit: percentage of the quote, amount excluding VAT, VAT rate and amount, amount including VAT, and what is left to invoice',
          'A box on the final invoice, which repeats the whole quote and then deducts each deposit with its number',
          'An 18-box checklist: every mention to check before sending an invoice, including those that come with French e-invoicing',
        ],
      },
      {
        title: 'Invoice register and summary',
        format: '“Registre des factures” and “Synthèse par mois” sheets of the Excel file, with no PDF equivalent',
        items: [
          '60 invoices: number, date, customer, type (invoice, deposit invoice, credit note), purpose, amount excluding VAT, VAT, calculated total, due date, payment date',
          'A status on each line: paid, to be paid, or late with the number of days',
          'A warning column: duplicate number, gap in the sequence, date earlier than the invoice above, missing date or customer',
          'Summary of the year typed in the yellow cell: for each month, the number of invoices, the amount invoiced excluding VAT, the VAT, the total, the amount collected and what is still unpaid',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'Fill in a French invoice in four steps',
    intro:
      'The PDF is filled in by hand, the Word file on screen. In the Excel file, only the yellow cells are typed: the totals, the VAT by rate, the due date and the amount due are calculated. The “exemple” lines are to be deleted.',
    steps: [
      {
        label: 'Step 1',
        title: 'Your details, once and for all',
        description:
          'Write your name followed by “EI”, or the name, legal form and share capital of your company, then the address, the SIREN number and the VAT number. Under the VAT franchise, tick the box of the mention (in the Excel file, choose “Oui”): no VAT is calculated any more. Save this file as your own template.',
      },
      {
        label: 'Step 2',
        title: 'The number, the dates, the customer',
        description:
          'Take the number that follows your last invoice, without skipping any. Write the issue date and the date of the sale or service, then the customer: name or company name, address, and SIREN number for a business.',
      },
      {
        label: 'Step 3',
        title: 'One line per product or service',
        description:
          'On each line, a precise description, the quantity, the unit price excluding VAT and the VAT rate. In the Excel file, the rate is picked from a list and each total is calculated. By hand, add up the lines by rate in the small VAT table, then work out the total excluding VAT, the VAT and the total including VAT.',
      },
      {
        label: 'Step 4',
        title: 'Payment, then the register',
        description:
          'Write the payment due date, the early payment discount or “néant”, and your late payment penalty rate. Deduct the deposits already invoiced, with their numbers. Run the checklist on page 2, send, then add a line to the register: it will tell you which invoices are late.',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What the French rules require',
    title: 'The mandatory mentions of a French invoice, and what a template cannot do for you',
    intro:
      'In France an invoice is a regulated document: each missing mention can cost a fine. Six rules explain the boxes of the template; it does not replace your accountant’s advice.',
    facts: [
      {
        contextLabel: 'Mandatory mentions',
        title: 'A 15 € fine per missing or inaccurate mention',
        text: 'A French invoice states its issue date, a unique number, the date of the sale or service, the identity of the seller and of the customer, the detail of each line (quantity, description, unit price excluding VAT, VAT rate), the totals excluding and including VAT, the payment date, the early payment discount and the late payment penalties. The VAT number is not required up to 150 € excluding VAT. Each omission or inaccuracy costs 15 €, up to a quarter of the invoice amount.',
        sourceName: INVOICE_MENTIONS_SOURCE.name,
        sourceUrl: INVOICE_MENTIONS_SOURCE.url,
      },
      {
        contextLabel: 'French General Tax Code, annex II, art. 242 nonies A',
        title: 'A unique number, in a chronological and continuous sequence',
        text: 'Each invoice has a unique number, based on a chronological and continuous sequence: no duplicate, no gap. Separate series remain allowed when the way the business operates justifies them. That is why an invoice that has been sent is never deleted: it is corrected by an amending invoice or by a credit note (avoir), each with its own number.',
        sourceName: INVOICE_NUMBERING_SOURCE.name,
        sourceUrl: INVOICE_NUMBERING_SOURCE.url,
      },
      {
        contextLabel: 'Late payment',
        title: 'A penalty rate and a 40 € recovery fee',
        text: 'The invoice announces the late payment penalty rate; penalties are due from the day after the payment date, without any reminder. The rate cannot be lower than three times the French legal interest rate, which changes every six months: read it on the official page before filling in the box. A business customer who pays late also owes a fixed fee of 40 € per invoice, due even after a partial payment, and not subject to VAT.',
        sourceName: LATE_PAYMENT_PENALTIES_SOURCE.name,
        sourceUrl: LATE_PAYMENT_PENALTIES_SOURCE.url,
      },
      {
        contextLabel: 'VAT franchise, micro-entrepreneur',
        title: 'No VAT, but a mention to write on every invoice',
        text: 'Under the VAT franchise (franchise en base), you invoice without VAT and the invoice carries “TVA non applicable, art. 293 B du CGI”. Service-Public announces a new wording since 1 September 2026, “TVA non applicable, art. L. 223 et s. du CIBS”, the old one being tolerated until 31 December 2027. A sole trader adds “Entrepreneur individuel” or “EI” after their name.',
        sourceName: MICRO_BUSINESS_INVOICE_SOURCE.name,
        sourceUrl: MICRO_BUSINESS_INVOICE_SOURCE.url,
      },
      {
        contextLabel: 'French General Tax Code, art. 289',
        title: 'A business customer’s deposit has its own invoice',
        text: 'Between businesses subject to VAT, an invoice is issued for each deposit paid before the delivery or the service, and it states the date of that payment. It takes a number in the normal sequence, and the final invoice deducts its amount. Article 289 is repealed on 1 January 2027 by an order of 17 December 2025: the reference of the rule will change on that date.',
        sourceName: DEPOSIT_INVOICE_SOURCE.name,
        sourceUrl: DEPOSIT_INVOICE_SOURCE.url,
      },
      {
        contextLabel: 'French e-invoicing',
        title: 'A PDF or Word file will soon no longer be an invoice between businesses',
        text: 'Since 1 September 2026, every business in France must be able to receive electronic invoices, and large and mid-sized companies issue them. Small and medium businesses and micro-businesses will have to issue them from 1 September 2027, through an accredited platform, for their sales to other businesses established in France and subject to VAT. Sales to individuals and to customers established abroad fall outside this obligation: the template keeps its place there.',
        sourceName: E_INVOICING_CALENDAR_SOURCE.name,
        sourceUrl: E_INVOICING_CALENDAR_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'French invoice template: your questions',
    questions: [
      {
        question: 'Is the invoice template free, and is there a Word and an Excel version?',
        answer:
          'Yes. The PDF, Word and Excel files download without sign-up or email address, and you can edit them, add your logo and reuse them as much as you want. The only trade-off: a “template by Dibodev” line in the footer, which you may remove.',
      },
      {
        question: 'What are the mandatory mentions on a French invoice?',
        answer:
          'The issue date, a unique number, the date of the sale or service, your identity (name or company name, address, SIREN number, legal form and share capital for a company), the customer’s identity, the VAT number above 150 € excluding VAT, the detail of the lines with their VAT rate, the totals excluding and including VAT, the payment date, the early payment discount, the late payment penalty rate and, for a business customer, the 40 € fee. The checklist on page 2 goes through them one by one.',
      },
      {
        question: 'How do I invoice as a French micro-entrepreneur?',
        answer:
          'With the same template. Write your first and last name followed by “EI”, your address and your SIREN number. If you are under the VAT franchise, tick the box of the mention “TVA non applicable, art. 293 B du CGI”: no rate, no VAT, and the total excluding VAT is what the customer pays. The turnover thresholds of the franchise change: they are on the Service-Public page “Franchise en base de TVA”.',
      },
      {
        question: 'How should invoices be numbered in France?',
        answer:
          'In sequence, with no gap and no duplicate, in date order. Many put the year first, as in F-2026-001. Deposit invoices take their number in the same sequence. The Excel register compares each number with the one on the line above and flags a gap, a duplicate or a date that goes backwards.',
      },
      {
        question: 'When is a deposit invoice needed, and how do I make one?',
        answer:
          'When a business customer pays you part of the price before the delivery or the service. Use page 2: the quote number, the deposit amount excluding VAT, the VAT and the total, and the date of the payment. The final invoice then repeats the whole quote and deducts the deposit, quoting the number of its invoice. For an advance from an individual, the deposit receipt, among the free templates, keeps a record of the amount paid.',
      },
      {
        question: 'Which late payment penalty rate should I write on the invoice?',
        answer:
          'The one in your terms of sale, as long as it is not lower than three times the French legal interest rate. The Commercial Code gives as a reference the European Central Bank refinancing rate plus 10 points. Both rates move every six months, so I do not write them here: the Service-Public page on payment terms gives the current ones. Penalties run without you having to send a reminder.',
      },
      {
        question: 'Can I correct an invoice already sent, and how long should I keep it?',
        answer:
          'You do not delete it and you do not reuse its number. Before payment, you issue an amending invoice that states “annule et remplace la facture n°…” and has a new number; after payment, a credit note. A paper invoice is made in two copies, the original for the customer. Service-Public gives 10 years of retention for invoices issued and received.',
      },
      {
        question: 'How does the Excel version work?',
        answer:
          'Three sheets. “Facture”: you type the lines and pick a VAT rate per line; the VAT by rate, the total, the due date and the amount due are calculated, and “Oui” in the franchise cell removes all VAT and displays the mention. “Registre des factures”: one line per invoice, with its status and a warning on the numbering. “Synthèse par mois”: what you invoiced and collected over the year. The four rates offered can be changed in their yellow cells.',
      },
      {
        question: 'Will this template be enough with French e-invoicing?',
        answer:
          'For your individual customers and your customers established abroad, yes. For your business customers in France, no: from 1 September 2027 for small and medium businesses and micro-businesses, even under the VAT franchise, the invoice will have to go through an accredited platform, or face a fine of 50 € per invoice, capped at 15,000 € a year. The test on the tool page tells you, in five questions, what applies to you and from which date.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When quotes, deposits and invoices get copied from one file to the next, numbers are tracked by hand and late payments are found too late, a tool that links the quote, the invoice and the payment gives you hours back. Describe your business to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Take the test: does French e-invoicing apply to me?',
  },
}
