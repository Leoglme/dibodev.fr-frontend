import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  B2B_PAYMENT_TERMS_RULE_SOURCE,
  CONSUMER_ADVANCE_PAYMENT_SOURCE,
  MANDATORY_QUOTE_SOURCE,
  MICRO_BUSINESS_DOCUMENTS_SOURCE,
  QUOTE_PRACTICAL_SHEET_SOURCE,
  QUOTE_TEMPLATE_DOCX_PATH,
  QUOTE_TEMPLATE_PDF_PATH,
  QUOTE_TEMPLATE_UPDATED_AT,
  QUOTE_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/quoteTemplate/pageShared'
import { NBSP } from '~/core/constants/typography'

/** English content of the generic quote template page (the files themselves are in French). */
export const QUOTE_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Quote template: free French model (Word, Excel, PDF)',
    description:
      'Free French quote (devis) template in Word, Excel and PDF: VAT by rate, deposit or “arrhes”, mentions to check for your trade, follow-up of quotes sent.',
    inLanguage: 'en',
    schemaAbout: 'French quote template, checklist of mentions by trade and quote follow-up register',
  },
  breadcrumbLabel: 'Quote template',
  shareImage: {
    titleLines: ['Quote template', 'free French model'],
    highlight: 'Quote template',
    subtitle: 'Quote in PDF, Word and Excel, VAT by rate and deposit calculated, follow-up of quotes sent',
    badge: 'Free, no sign-up',
    icon: 'fileText',
    alt: 'Free French quote template: quote, mentions by trade and quote follow-up in PDF, Word and Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Quote template',
    titleAfter: `: free French model in Word, Excel and PDF (+${NBSP}quote follow-up)`,
    reassurances: ['Quote + mentions by trade', 'Excel with VAT and follow-up calculated', 'No sign-up, no email'],
    aboutTitle: 'About the template',
    description:
      'Written in French for businesses that work in France: a quote (devis) for a tradesperson, a freelancer or a small company, whatever the trade. The first page is the quote itself: your details and your insurance, the customer, the place, the lines with their VAT rate, the hourly rate and travel costs, the totals, the sum paid on order (deposit or “arrhes”, to tick) and the customer’s “bon pour accord” signature. The second makes you check, before sending, the mentions your trade requires (building work, home services, removals), recalls what the signature commits to, and tracks the quote until the invoice. The Excel file calculates the quote and follows every quote you send.',
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. French law has no single list of mentions for a quote, so I took those of the Service-Public page and of the DGCCRF (the French consumer protection authority), trade by trade, and read the articles on “arrhes” and late payment penalties on the same day.',
    updatedAt: QUOTE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For tradespeople, micro-entrepreneurs, freelancers and small companies in France that price a job before doing it. Three files in French, no form to fill in: the PDF prints, the Excel file does the maths, the Word file can be edited freely to add your logo.',
    files: [
      {
        label: 'Download the PDF template',
        href: QUOTE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: QUOTE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, totals calculated, in French',
      },
      {
        label: 'Download the Word version',
        href: QUOTE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your business. It replaces neither the official page for your trade nor the advice of a lawyer or your accountant.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'A quote, the mentions of your trade and a follow-up until the invoice',
    intro:
      'The PDF and Word files fit on two A4 pages: the quote, then the checking and follow-up page. The Excel file repeats the quote with its calculations, and adds the follow-up of all your quotes and a settings sheet.',
    documents: [
      {
        title: 'Quote (devis)',
        format: 'Page 1 of the PDF and Word files, “Devis” sheet of the Excel file',
        items: [
          'Header: quote number, date, the date it is valid until, and two boxes: free or paid, with its price',
          'You: first and last name followed by “EI” (sole trader), or company name, legal form and capital, address, SIREN, VAT number and professional insurance if your trade requires it',
          'The customer, their SIREN if they are a business, the place of work, the subject, the start date and the duration',
          '10 lines (13 in Excel): description, quantity, unit, unit price excl. VAT, VAT rate, total excl. VAT, plus a line for travel costs, the hourly rate incl. VAT and how time is counted',
          'VAT by rate, totals excl. and incl. VAT, sum paid on order and balance, and the “TVA non applicable, art. 293 B du CGI” box (VAT exemption for small businesses) with its new wording',
          'Terms: deposit or “arrhes”, payment method, balance, penalties and the 40 € fee for a business customer, your signature and the customer’s “bon pour accord”',
        ],
      },
      {
        title: 'Before you send the quote',
        format: 'Page 2 of the PDF and Word files',
        items: [
          'Six points the DGCCRF expects from any quote, to tick',
          'Three columns of mentions, one per trade where a quote is mandatory: building work and repairs, home services, removals',
          'What the signature commits to: offer of contract, deposit or “arrhes”, withdrawal after doorstep selling, fine if a mandatory quote is missing',
          'Quote follow-up: sent on, chased on, answer, decision, sum received, invoice number and date',
        ],
      },
      {
        title: 'Quote follow-up and settings',
        format: '“Suivi des devis” and “Paramètres” sheets of the Excel file',
        items: [
          '80 quotes: number, date, customer, subject, amounts excl. and incl. VAT, valid until, status (sent, accepted, refused, invoiced), date chased, invoice number',
          'A state per line: pending with the days left, expired, accepted to invoice, invoiced or refused',
          'An alert: duplicate number, invoiced quote with no invoice number, total incl. VAT below total excl. VAT, quote expiring within 7 days with no reminder',
          'At the top, pending quotes and their amount, accepted quotes, the accepted amount and the acceptance rate',
          'Settings: your details, default validity and sum on order, VAT exemption, your hourly rate, your payment term, your penalty rate and four editable VAT rates',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'Fill in a quote in four steps',
    intro:
      'The PDF is filled in by hand, the Word file on the keyboard. In Excel, only the yellow cells are typed: the validity date, totals, VAT by rate and sum on order are calculated. Lines marked “exemple” are to be deleted.',
    steps: [
      {
        label: 'Step 1',
        title: 'Check the column for your trade',
        description: `Start with page${NBSP}2: if you work in building, home services or removals, your quote has its own list of mentions. In other trades, the six DGCCRF points are the base.`,
      },
      {
        label: 'Step 2',
        title: 'Your details, the customer and the job',
        description:
          'Write your name followed by “EI” if you are a sole trader, your SIREN and, if your trade requires it, your professional insurance. Then the customer, the place, the subject, the start date and the duration. In Excel, your details are entered once, in “Paramètres”.',
      },
      {
        label: 'Step 3',
        title: 'Lines, time and VAT',
        description:
          'One line per supply or task, with a description precise enough for the customer to compare, the quantity, the unit price excl. VAT and the VAT rate. Write your hourly rate and how time is counted. Under the VAT exemption, tick the box: no VAT is calculated.',
      },
      {
        label: 'Step 4',
        title: 'Validity, sum on order and signature',
        description:
          'Set the date until which your prices hold, then tick deposit or “arrhes” for the sum paid on order. Sign, send, and log it in the Excel follow-up: it flags the quote that expires within 7 days. The customer signs with “bon pour accord”.',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What French law says',
    title: 'What a quote must say in France, and what it commits to',
    intro:
      'Six rules read on 13 December 2026 on Entreprendre.Service-Public.fr, on the DGCCRF website and on Légifrance. Each trade has its own texts, which can change: if in doubt, read the official page for yours. This is not legal advice.',
    facts: [
      {
        contextLabel: 'DGCCRF',
        title: 'A quote is an offer of contract',
        text: 'The quote firmly commits the business to the scope of the work, its cost and the planned timing. The customer is never obliged to hand over the job: they are only bound once they state they want it done. Hence the validity date at the top of the template, and the signature at the bottom.',
        sourceName: QUOTE_PRACTICAL_SHEET_SOURCE.name,
        sourceUrl: QUOTE_PRACTICAL_SHEET_SOURCE.url,
      },
      {
        contextLabel: 'Regulated trades',
        title: 'Mandatory in some trades',
        text: 'A quote is mandatory, with its own list of mentions per sector, for building work and repairs, removals, home services (from 100 € incl. VAT per month), optics, hearing aids, funerals and others. A missing mandatory quote can lead to an administrative fine of up to 3,000 € for an individual and 15,000 € for a company.',
        sourceName: MANDATORY_QUOTE_SOURCE.name,
        sourceUrl: MANDATORY_QUOTE_SOURCE.url,
      },
      {
        contextLabel: 'Content',
        title: 'What every quote must show',
        text: 'The DGCCRF expects the details of both parties, a breakdown of each service by quantity and unit price, the hourly labour rate, travel costs and how long the offer is valid, all dated and signed by the business. A quote may be charged for, provided the customer is told its price beforehand.',
        sourceName: QUOTE_PRACTICAL_SHEET_SOURCE.name,
        sourceUrl: QUOTE_PRACTICAL_SHEET_SOURCE.url,
      },
      {
        contextLabel: 'Consumer Code',
        title: 'Unless stated, the sum paid is “arrhes”',
        text: 'Between a business and a consumer, unless agreed otherwise, sums paid in advance are “arrhes”: either side can back out, the customer by losing them, the business by paying back twice the amount. A deposit (acompte), on the other hand, binds both parties. The template makes you tick one or the other.',
        sourceName: CONSUMER_ADVANCE_PAYMENT_SOURCE.name,
        sourceUrl: CONSUMER_ADVANCE_PAYMENT_SOURCE.url,
      },
      {
        contextLabel: 'Business customer',
        title: 'Late payment penalties and the 40 € fee',
        text: 'Between businesses, the agreed payment term cannot exceed 60 days after the invoice date, and the payment terms set the late penalty rate, which cannot be lower than three times the legal interest rate. A fixed recovery fee of 40 euros is added. The template announces them from the quote onwards.',
        sourceName: B2B_PAYMENT_TERMS_RULE_SOURCE.name,
        sourceUrl: B2B_PAYMENT_TERMS_RULE_SOURCE.url,
      },
      {
        contextLabel: 'Micro-business',
        title: 'VAT exemption, EI and insurance',
        text: 'Under the VAT exemption, the mention “TVA non applicable, art. 293 B du CGI” becomes “TVA non applicable, art. L. 223 et s. du CIBS” from 1 September 2026; the old one is still accepted on invoices and commercial documents until 31 December 2027. A craftsperson whose insurance is mandatory states it on quotes and invoices, with the insurer’s details and the area covered.',
        sourceName: MICRO_BUSINESS_DOCUMENTS_SOURCE.name,
        sourceUrl: MICRO_BUSINESS_DOCUMENTS_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Quote template: your questions',
    questions: [
      {
        question: 'Is the quote template free, and is there a Word version?',
        answer:
          'Yes, the three files are free and download without sign-up or email address. The Word file repeats the two pages of the PDF: type on the lines, add your logo, save it as your own template. The footer “modèle proposé par Dibodev” can be removed if you wish.',
      },
      {
        question: 'Is a quote mandatory in France?',
        answer:
          'Not always. It is in some sectors: building work and repairs, removals, home services from 100 € incl. VAT per month, optics, hearing aids, funerals, among others. For other services agreed on your premises, the DGCCRF says you must provide a detailed enough quote if the customer asks and the price cannot be set in advance. In every case, it protects both sides.',
      },
      {
        question: 'What must a French quote contain?',
        answer:
          'There is no single list: it depends on your trade. The base the DGCCRF expects: details of the parties, each service by quantity and unit price, the hourly rate, travel costs, the validity period, the date and the business’s signature. Page 2 of the template adds the lists for building work, home services and removals.',
      },
      {
        question: 'Can I charge for a quote?',
        answer:
          'In principle a quote is free, but nothing forbids a paid quote, for example when it requires a trip or an in-depth study: you must then tell the customer its price before doing it. It must be free for removals, optics and home services from 100 € incl. VAT per month, among others. Its price may be deducted from the job if the customer accepts: the template has both boxes.',
      },
      {
        question: 'Is a signed quote binding, and can the price change later?',
        answer:
          'Yes: it is an offer of contract. The business is bound to the scope, cost and timing once the customer accepts, and the customer from the moment they sign, with “bon pour accord” or “bon pour travaux”. In practice, work that was not planned gets a new quote, signed before it is done.',
      },
      {
        question: 'Deposit or “arrhes”: which box should I tick?',
        answer:
          'A deposit (acompte) binds both parties: the one that withdraws may owe damages. “Arrhes” let either side back out: the customer loses the sum, the business pays back twice the amount. With a consumer, if nothing is stated, the law treats the sum paid as “arrhes”. So tick the box that matches what you want.',
      },
      {
        question: 'Micro-entrepreneur: how do I make a quote without VAT?',
        answer:
          'Write your first and last name followed by “EI”, your SIREN, and tick “TVA non applicable, art. 293 B du CGI”: the total excl. VAT is the price to pay. Since 1 September 2026, the new wording is “TVA non applicable, art. L. 223 et s. du CIBS”; the old one remains accepted until 31 December 2027. In Excel, “Oui” in the settings removes VAT and shows the mention.',
      },
      {
        question: 'How does the Excel version work?',
        answer:
          'Three sheets. “Devis”: a four-line example at 10% and 20%; the validity date, VAT by rate, total incl. VAT, sum on order and balance are calculated, and the terms adapt to a business customer or to “arrhes”. “Suivi des devis”: a state and an alert per quote, the pending amount and the acceptance rate. “Paramètres”: your details, settings and rates.',
      },
      {
        question: 'What comes after the quote?',
        answer:
          'A signed quote does not replace the invoice: at the end of the job, you invoice, with a number from your invoice sequence, taking the sum already paid into account. The invoice template, among the free templates, repeats the same lines. That invoice falls under the French e-invoicing reform: the test “French e-invoicing: does it apply to me, and when?” gives you your date.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When quotes get retyped by hand into invoices, reminders are noted in a notebook and you no longer know which ones await an answer, a tool that links quote, deposit and invoice gives you hours back. Describe your business to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'French e-invoicing: does it apply to me, and when?',
  },
}
