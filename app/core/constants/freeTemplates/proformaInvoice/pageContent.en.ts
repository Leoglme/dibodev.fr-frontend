import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { INVOICING_OBLIGATION_SOURCE } from '~/core/constants/freeTemplates/paymentReceipt/pageShared'
import {
  CALL_OFF_STOCK_PROFORMA_SOURCE,
  CUSTOMS_COMMERCIAL_INVOICE_SOURCE,
  INCOTERMS_SOURCE,
  PROFORMA_INVOICE_DEFINITION_SOURCE,
  PROFORMA_INVOICE_TEMPLATE_DOCX_PATH,
  PROFORMA_INVOICE_TEMPLATE_PDF_PATH,
  PROFORMA_INVOICE_TEMPLATE_UPDATED_AT,
  PROFORMA_INVOICE_TEMPLATE_XLSX_PATH,
  QUOTE_OFFER_SOURCE,
} from '~/core/constants/freeTemplates/proformaInvoice/pageShared'

export const PROFORMA_INVOICE_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Pro forma invoice: free French template (Word, Excel, PDF)',
    description:
      'Free French pro forma invoice template in Word, Excel and PDF: form to fill in, export version (Incoterm, origin, weight) and how it differs from a quote.',
    inLanguage: 'en',
    schemaAbout: 'French pro forma invoice template, export pro forma and register of pro formas sent',
  },
  breadcrumbLabel: 'Pro forma invoice',
  shareImage: {
    titleLines: ['Pro forma invoice', 'free French model'],
    highlight: 'Pro forma invoice',
    subtitle: 'Pro forma and export version in PDF, Word and Excel, VAT by rate and deposit calculated',
    badge: 'Free, no sign-up',
    icon: 'fileText',
    alt: 'Free French pro forma invoice template: pro forma and export version in PDF, Word and Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Pro forma invoice',
    titleAfter: ': free French template in Word, Excel and PDF (+ export version)',
    reassurances: ['Pro forma + export version', 'Excel with VAT and deposit calculated', 'No sign-up, no email'],
    aboutTitle: 'About the template',
    description:
      'Written in French for businesses that sell from France. A pro forma invoice (facture pro forma) ready to fill in, to announce a sale before it happens: ask for a deposit, back a financing application, prepare a customer’s import formalities, or give a customer a document before they order. The first page repeats the lines of the future invoice, VAT by rate, the deposit requested and the validity period, under the words “document sans valeur comptable” (no accounting value). The second is the export version (Incoterm, tariff code, origin, weight, packages), followed by a table that compares the quote, the pro forma and the invoice. It is not the invoice template: a pro forma stays out of the accounts and, in practice, keeps its own number series. The Excel file calculates it and follows each one up to the invoice.',
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. I found no Service-Public page devoted to the pro forma, so I read what French customs and the official tax bulletin (BOFiP) say about it, plus the Service-Public pages on quotes and invoices, and I write “in practice” wherever no text settles the point.',
    updatedAt: PROFORMA_INVOICE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For tradespeople, freelancers, shopkeepers and small companies in France that send a pro forma before a sale, at home or abroad. Three files in French, no form to fill in: the PDF prints, the Excel file calculates VAT and the deposit, the Word file can be edited freely to add your logo.',
    files: [
      {
        label: 'Download the PDF template',
        href: PROFORMA_INVOICE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: PROFORMA_INVOICE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, totals calculated, in French',
      },
      {
        label: 'Download the Word version',
        href: PROFORMA_INVOICE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your business. A pro forma does not replace the invoice, and this template does not replace your accountant’s advice.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'A pro forma, its export version and a register that follows each one',
    intro:
      'The PDF and the Word file fit on two A4 pages: the pro forma, then the export version with the quote, pro forma, invoice table. The Excel file repeats the pro forma with its calculations, and adds a register of the pro formas sent and a settings sheet.',
    documents: [
      {
        title: 'Pro forma invoice',
        format: 'Page 1 of the PDF and the Word file, “Pro forma” sheet of the Excel file',
        items: [
          'Header: the words “Facture pro forma, document sans valeur comptable”, the PF number, the issue date, the end of validity and your reference',
          'You: first and last name followed by “EI”, or company name, legal form and share capital, address, SIREN, VAT number; the customer, their contact and delivery address',
          'Why it is sent, in five boxes: deposit, financing application, import formalities, agreement before the order, other',
          '10 lines (12 in the Excel file): description, quantity, unit, unit price before VAT, discount, VAT rate, total before VAT, plus a line for shipping or packing costs',
          'VAT by rate, total before VAT, VAT, total including VAT, deposit requested as a percentage and an amount, balance due on the invoice, and a box for the VAT franchise',
          'Terms: deposit deadline, payment method, IBAN, planned delivery, balance, then a box “Ce que cette pro forma n’est pas” (what this pro forma is not) and the customer’s optional agreement',
        ],
      },
      {
        title: 'Export pro forma, and quote, pro forma, invoice side by side',
        format:
          'Page 2 of the PDF and the Word file; in the Excel file, a “Pour l’export” block on the “Pro forma” sheet',
        items: [
          'Exporter with their EORI number, buyer with their country and tax identifier, consignee if different',
          'The 11 Incoterms® 2020 as tick boxes, the named place, the mode of transport, the countries of departure and destination, the shipping date',
          '7 lines of goods: precise description, tariff code, country of origin, quantity, net weight, unit value and total value',
          'Packages (number, type, gross and net weight, dimensions, marks), freight, insurance, total, deposit, reason for shipping and signed certification',
          'A five-row table: who issues the quote, the pro forma and the invoice, when, what each one commits to, its number and its status',
        ],
      },
      {
        title: 'Register of pro formas and settings',
        format: '“Registre des pro forma” and “Paramètres” sheets of the Excel file, with no PDF equivalent',
        items: [
          '60 pro formas: number, date, customer, subject, amount including VAT, validity, status (sent, accepted, refused, invoiced), number and date of the invoice that followed',
          'A state on each line: waiting with the days left, expired, accepted and to invoice, invoiced or refused',
          'An alert: duplicate number, pro forma marked invoiced without an invoice number, invoice that took a pro forma number, invoice dated before the pro forma',
          'At the top, the pro formas waiting and their amount, those to invoice, those expired and the share invoiced',
          'Settings: your details, the number prefix, the default validity and deposit, the franchise, the four VAT rates and the lists (Incoterms, currencies, payment methods)',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'Fill in a pro forma invoice in four steps',
    intro:
      'The PDF is filled in by hand, the Word file on the keyboard. In the Excel file, only the yellow cells are typed in: totals, VAT by rate, end of validity, deposit and balance are calculated. The “exemple” lines are there to delete.',
    steps: [
      {
        label: 'Step 1',
        title: 'The number, the customer and the reason for sending',
        description:
          'Give the pro forma a number from its own series, such as PF-2026-001: in practice, it does not take a number in your invoice sequence. Write the issue date, the customer and their contact, then tick why you send it: deposit, financing, import or agreement before the order.',
      },
      {
        label: 'Step 2',
        title: 'The lines, as on the future invoice',
        description:
          'One line per product or service, with a precise description, the quantity, the unit price before VAT and the VAT rate. In the Excel file, the rate is picked from a list and VAT is grouped by rate. Under the VAT franchise, tick the box (in the Excel file, “Oui” in the settings): no VAT is calculated.',
      },
      {
        label: 'Step 3',
        title: 'Validity, deposit and, for abroad, page 2',
        description:
          'Set the date until which your prices hold, the deposit percentage and the deadline to pay it. For goods leaving France, fill in page 2: the Incoterm followed by a place, the tariff code, the country of origin, the weight and the packages.',
      },
      {
        label: 'Step 4',
        title: 'Follow the answer, then invoice separately',
        description:
          'Log each pro forma in the Excel register: it counts the days of validity left. The deposit received goes on an invoice, which may carry the date it was paid; on delivery comes the final invoice, with a number from the invoice sequence. Copy that number into the register.',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What French texts say',
    title: 'What a pro forma is, and what it is not',
    intro:
      'I found no official page that describes the pro forma from start to finish: here is what French customs, the official tax bulletin and Service-Public say about it, read on 6 December 2026. Where no text settles the point, the page says so: it is common practice. This is not legal advice.',
    facts: [
      {
        contextLabel: 'French customs glossary',
        title: 'An invoice “for form’s sake”, outside the accounts',
        text: 'French customs define the pro forma invoice as an invoice “for form’s sake”, or a quote, that shows every element of an ordinary invoice, but is not taken into account in company accounts and matches no payment. Hence the words “document sans valeur comptable” at the top of the template: the invoice comes later.',
        sourceName: PROFORMA_INVOICE_DEFINITION_SOURCE.name,
        sourceUrl: PROFORMA_INVOICE_DEFINITION_SOURCE.url,
      },
      {
        contextLabel: 'Invoice numbering',
        title: 'The invoice sequence skips no number',
        text: 'Every invoice carries a unique number, based on a continuous chronological sequence with no break, and is kept 10 years. A pro forma that took a number from that sequence would lock it for a sale that may never happen. No text I read sets how to number it: in practice, it has its own series, such as PF-2026-001.',
        sourceName: INVOICING_OBLIGATION_SOURCE.name,
        sourceUrl: INVOICING_OBLIGATION_SOURCE.url,
      },
      {
        contextLabel: 'Quote (devis)',
        title: 'The quote is a contract offer',
        text: 'For work in a private home, Service-Public says it plainly: the quote is a contract offer, binding the customer and the business as soon as the customer signs it with the words “bon pour travaux” or “bon pour accord”. It states how long it is valid and whether it is free or paid. I read no text that gives a pro forma that force: where a quote is required, it comes first.',
        sourceName: QUOTE_OFFER_SOURCE.name,
        sourceUrl: QUOTE_OFFER_SOURCE.url,
      },
      {
        contextLabel: 'Customs clearance',
        title: 'At customs, the pro forma waits for the final invoice',
        text: 'When goods are cleared for import into the European Union, a copy of the commercial invoice goes with the declaration. If it is not yet available, French customs state that pro forma invoices cannot be treated as commercial invoices: the final invoice must replace them later. Outside the Union, each country has its own rules; in practice, your customer or their freight forwarder tells you what to provide.',
        sourceName: CUSTOMS_COMMERCIAL_INVOICE_SOURCE.name,
        sourceUrl: CUSTOMS_COMMERCIAL_INVOICE_SOURCE.url,
      },
      {
        contextLabel: 'Incoterms® 2020',
        title: 'The Incoterm says who pays for transport, and where the risk passes',
        text: 'Published by the International Chamber of Commerce and revised about every ten years, the Incoterms® 2020 have 11 rules: 7 for any mode of transport, 4 for sea transport. The code is followed by a place: for EXW and the F rules, where the seller delivers and the risk passes to the buyer; for the C and D rules, often the destination up to which the seller arranges transport.',
        sourceName: INCOTERMS_SOURCE.name,
        sourceUrl: INCOTERMS_SOURCE.url,
      },
      {
        contextLabel: 'VAT, stock in another EU country',
        title: 'A case where the pro forma is required',
        text: 'The official French tax bulletin requires a pro forma invoice when a supplier sends goods to another EU country under call-off stock arrangements, or to an intermediary who will sell them on its behalf: it is drawn up when the goods leave. Its example: goods shipped on 2 January and sold on 15 September give a pro forma on 2 January, then a final invoice on 15 September.',
        sourceName: CALL_OFF_STOCK_PROFORMA_SOURCE.name,
        sourceUrl: CALL_OFF_STOCK_PROFORMA_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Pro forma invoice: your questions',
    questions: [
      {
        question: 'Is the pro forma invoice template free, and is there a Word version?',
        answer:
          'Yes, the three files are free and download without sign-up or email address. The Word file repeats both pages of the PDF: type straight onto the lines, add your logo, save it as your own template. The “modèle proposé par Dibodev” footer can be removed if you wish. The files are in French.',
      },
      {
        question: 'What is a pro forma invoice?',
        answer:
          'An invoice “for form’s sake”, as the Latin phrase says. French customs define it as an invoice, or a quote, that shows every element of an ordinary invoice, but is not taken into account in company accounts and matches no payment. In French it is also spelled proforma or pro-forma. It announces a sale before it happens: for a deposit, a bank, customs, or a customer who wants a document before ordering.',
      },
      {
        question: 'What is the difference between a quote, a pro forma invoice and an invoice?',
        answer:
          'In France, the quote (devis) is one of the pre-contract documents handed over before a possible purchase; for work in a private home, it binds both parties once signed “bon pour accord”. The invoice (facture) is issued by the seller to the customer, in principle on delivery: it takes a number in the invoice sequence and is kept 10 years. The pro forma sits between the two: it looks like an invoice, without entering the accounts. The table on page 2 compares them line by line.',
      },
      {
        question: 'Does a pro forma invoice commit the customer or the seller?',
        answer:
          'I found no official text that gives it the force of a contract; French customs only state that it matches no payment. In practice, it works as a priced proposal: the seller writes their prices and the date until which they hold them, and the customer sometimes signs it “bon pour accord” to confirm the order. In a sector where a quote is compulsory in France (building work, home services, removals…), make the quote first. In a dispute, ask a lawyer.',
      },
      {
        question: 'Should a pro forma be numbered and recorded in the accounts?',
        answer:
          'It stays out of the accounts: that is how French customs define it. For numbering, no text I read sets a rule; in practice, it gets its own series, such as PF-2026-001, so you can find and quote it. Do not give it a number from the invoice sequence: that sequence must stay continuous, with no break, and a pro forma that leads nowhere would leave a gap. The Excel register flags an invoice that took a pro forma number.',
      },
      {
        question: 'Can I ask for a deposit with a pro forma invoice?',
        answer:
          'Yes, that is one of its uses: it shows the customer the total and the part to pay before the order or delivery. But it proves no payment. Once the deposit is received, it goes on an invoice, which may carry the date it was paid: the deposit invoice in the invoice template is made for that. For a private customer, the payment receipt in the free templates also keeps a record of the sum.',
      },
      {
        question: 'What goes on a pro forma for export or customs?',
        answer:
          'The Incoterm followed by a place, the currency, a precise description of each item, its tariff code, its country of origin, its value and its weight, then the number of packages. The country of origin is where the goods were wholly obtained, or where they last underwent a substantial transformation. A French business needs its EORI number before any customs operation: FR followed by its SIRET or SIREN. Within the EU there are no export formalities; elsewhere, each country has its own rules, which your customer or freight forwarder knows.',
      },
      {
        question: 'How does the Excel version work, and is there a filled-in example?',
        answer:
          'Three sheets, in French. “Pro forma”: an example with three lines, two at 20% and one at 10%, and a 30% deposit; VAT by rate, the total including VAT, the deposit, the balance and the end of validity are calculated. “Registre des pro forma”: one line per pro forma sent, its state (waiting, expired, to invoice, invoiced) and an alert on the numbers. “Paramètres”: your details, your rates and your lists, which the pro forma picks up.',
      },
      {
        question: 'Is the pro forma invoice affected by French e-invoicing?',
        answer:
          'The three FAQs of the French tax administration on e-invoicing, read on 6 December 2026, do not mention the pro forma, and French customs place it outside the accounts: in practice, it is still sent as a PDF. The invoice that follows, however, will have to go through an approved platform when your customer is a business established in France and subject to VAT, from 1 September 2027 for small and medium businesses and micro-businesses. The test “French e-invoicing: does it apply to me, and when?” gives you your date in five questions.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When pro formas get retyped into invoices, deposits are matched by hand and pending offers get lost in emails, a tool that links quote, pro forma, deposit and invoice gives you hours back. Describe your business to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'French e-invoicing: does it apply to me, and when?',
  },
}
