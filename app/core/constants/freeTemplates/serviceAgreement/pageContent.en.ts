import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  B2B_PAYMENT_TERMS_RULE_SOURCE,
  OFF_PREMISES_WITHDRAWAL_SOURCE,
} from '~/core/constants/freeTemplates/quoteTemplate/pageShared'
import {
  CONTRACT_BINDING_FORCE_SOURCE,
  PENALTY_CLAUSE_SOURCE,
  SELF_EMPLOYED_PRESUMPTION_SOURCE,
  SERVICE_AGREEMENT_TEMPLATE_DOCX_PATH,
  SERVICE_AGREEMENT_TEMPLATE_PDF_PATH,
  SERVICE_AGREEMENT_TEMPLATE_UPDATED_AT,
  SERVICE_PRICE_SETTING_SOURCE,
} from '~/core/constants/freeTemplates/serviceAgreement/pageShared'
import { NBSP } from '~/core/constants/typography'

/** English content of the service agreement template page (the files themselves are in French). */
export const SERVICE_AGREEMENT_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Service agreement: free French template (Word, PDF)',
    description:
      'Free French service agreement (contrat de prestation de services) in Word and PDF: 15 clauses to fill in, from price and payment to termination.',
    inLanguage: 'en',
    schemaAbout: 'French service agreement template between an independent provider and a client',
  },
  breadcrumbLabel: 'Service agreement',
  shareImage: {
    titleLines: ['Service agreement', 'free French model'],
    highlight: 'Service agreement',
    subtitle: 'Template in Word and PDF, 15 clauses to tick and fill in, signed by both parties',
    badge: 'Free, no sign-up',
    icon: 'clipboard',
    alt: 'Free French service agreement: 15-clause template in Word and PDF, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Service agreement',
    titleAfter: ': free French template in Word and PDF',
    reassurances: ['15 clauses to tick', 'Business or private client', 'No sign-up, no email'],
    aboutTitle: 'About the template',
    description:
      'A contract in French, under French law, between an independent provider (tradesperson, micro-entrepreneur, consultant, small company) and a client, for a job that goes beyond what a quote says. It fits on two pages and fifteen short clauses: purpose, deliverables, duration, price and payment, the provider’s independence, the client’s duties, acceptance, ownership of deliverables, confidentiality, liability, delays, termination, withdrawal and disputes. Each choice is ticked, each amount filled in: you cross out what does not apply. It is a template to adapt, not legal advice.',
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France, and an independent provider myself. I reread on Légifrance, the same day, every French legal article quoted under the contract; where no text sets the rule, the template leaves you the choice instead of making one up.',
    updatedAt: SERVICE_AGREEMENT_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For freelancers, tradespeople and small businesses in France that carry out a job for a client, business or private. Two files in French, no form to fill in: the PDF prints and is filled in by hand, the Word file can be edited clause by clause.',
    files: [
      {
        label: 'Download the Word version',
        href: SERVICE_AGREEMENT_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
      {
        label: 'Download the PDF template',
        href: SERVICE_AGREEMENT_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your job. It does not replace the advice of a lawyer, especially for a large amount, a transfer of rights or a long assignment.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'Fifteen short clauses, to tick and fill in',
    intro:
      'The PDF and Word files fit on two A4 pages, with a box for initials at the bottom of the first. Under each page, a note says where the quoted rules come from. The quote and the specification are attached as appendices.',
    documents: [
      {
        title: 'The parties, the job and the money',
        format: 'Page 1 of the PDF and Word files',
        items: [
          'Header: contract number, number of the attached quote, signing date',
          'The provider (name followed by “EI” or company name, SIREN, address, representative, insurance) and the client, with a business or private box',
          'Clauses 1 to 3: purpose, a table of six deliverables with their format and date, start date, end and place',
          'Clause 4: fixed price or hourly or daily rate, VAT or “TVA non applicable, art. 293 B du CGI” (VAT exemption), extra costs or not',
          'Clause 5: sum paid on signing (deposit or “arrhes”), schedule, payment term, and for a business client the late penalties and the 40 € fee',
          'Clauses 6 to 8: the provider’s independence, the client’s duties, acceptance of deliverables with a deadline for objections',
        ],
      },
      {
        title: 'What happens during and after the job',
        format: 'Page 2 of the PDF and Word files',
        items: [
          'Clause 9: ownership of deliverables, in three choices (stated usage rights, rights kept by the provider, not applicable)',
          'Clauses 10 and 11: confidentiality and its duration, right to name the client as a reference, liability, insurance, best-efforts or result obligation',
          'Clause 12: optional late penalty, per day and capped',
          'Clauses 13 and 14: termination after formal notice, notice period, and the 14-day withdrawal right when it applies',
          'Clause 15 and end: amicable settlement, list of appendices, place, date and “lu et approuvé” signatures of both parties',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'Fill in a service agreement in four steps',
    intro:
      'The Word file is filled in on the keyboard, the PDF by hand. An unticked box and a crossed-out clause do not apply: read the whole thing with your client before signing.',
    steps: [
      {
        label: 'Step 1',
        title: 'Start from the quote',
        description:
          'The quote gives the price and the detail; the contract gives the rest. Write its number at the top, attach it, and copy into the clause 2 table the deliverables the client expects, with a date for each.',
      },
      {
        label: 'Step 2',
        title: 'Price and payment in black and white',
        description:
          'Choose a fixed price or an hourly rate, write the VAT rate or the exemption mention, then what is paid on signing and when the rest is paid. For a business client, fill in the late penalty rate, which cannot be lower than three times the French legal interest rate.',
      },
      {
        label: 'Step 3',
        title: 'The clauses with choices',
        description:
          'Tick what applies to your job: tacit or written acceptance, ownership of deliverables, best-efforts or result obligation, late penalty or not, withdrawal or not applicable. Cross out a clause that does not concern you rather than leaving it blank.',
      },
      {
        label: 'Step 4',
        title: 'Read, initial, sign',
        description: `Print two copies, initial page${NBSP}1, write “lu et approuvé” and sign with the client. Each keeps one, with the appendices. If the job changes along the way, make an additional signed quote before doing the new work.`,
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What French law says',
    title: 'The French legal articles behind the template’s clauses',
    intro:
      'Six texts reread on Légifrance on 13 December 2026. They explain why the template makes you write the price, the payment term or the withdrawal right. The rest of the contract is up to your agreement with the client. This is not legal advice.',
    facts: [
      {
        contextLabel: 'Civil Code, art. 1103',
        title: 'The signed contract is law between you',
        text: 'Lawfully formed contracts have the force of law for those who made them. A ticked box or a written deadline therefore binds both parties as much as a statute. Hence the template’s instruction: cross out what does not apply, and sign nothing with a blank you have not read.',
        sourceName: CONTRACT_BINDING_FORCE_SOURCE.name,
        sourceUrl: CONTRACT_BINDING_FORCE_SOURCE.url,
      },
      {
        contextLabel: 'Civil Code, art. 1165',
        title: 'With no agreed price, the provider sets it and justifies it',
        text: 'In a service contract, if the parties did not agree on the price before performance, the provider may set it, but must justify it if it is disputed. In case of abuse, the court may award damages and even terminate the contract. Clause 4 of the template avoids getting there.',
        sourceName: SERVICE_PRICE_SETTING_SOURCE.name,
        sourceUrl: SERVICE_PRICE_SETTING_SOURCE.url,
      },
      {
        contextLabel: 'Labour Code, art. L8221-6',
        title: 'Independent, not a disguised employee',
        text: 'A registered person, such as a micro-entrepreneur or a tradesperson, is presumed not to be bound to the client by an employment contract. But an employment contract can be recognised if they work in permanent legal subordination. Clause 6 of the template writes down the provider’s freedom to organise the work.',
        sourceName: SELF_EMPLOYED_PRESUMPTION_SOURCE.name,
        sourceUrl: SELF_EMPLOYED_PRESUMPTION_SOURCE.url,
      },
      {
        contextLabel: 'Commercial Code, art. L441-10',
        title: 'Between businesses, 60 days at most',
        text: 'Unless agreed otherwise, payment is due 30 days after the service is performed, and the agreed term cannot exceed 60 days after the invoice date. The late penalty rate cannot be lower than three times the legal interest rate, and a fixed recovery fee of 40 € is added (article D441-5).',
        sourceName: B2B_PAYMENT_TERMS_RULE_SOURCE.name,
        sourceUrl: B2B_PAYMENT_TERMS_RULE_SOURCE.url,
      },
      {
        contextLabel: 'Consumer Code, art. L221-18',
        title: 'Signed off your premises, 14 days to withdraw',
        text: 'A consumer who signs at a distance or away from the provider’s premises has 14 days to withdraw, without giving a reason, from the conclusion of the contract for a service. Article L221-3 extends this rule to a business of five employees or fewer, when the job is outside its main activity.',
        sourceName: OFF_PREMISES_WITHDRAWAL_SOURCE.name,
        sourceUrl: OFF_PREMISES_WITHDRAWAL_SOURCE.url,
      },
      {
        contextLabel: 'Civil Code, art. 1231-5',
        title: 'A late penalty can be revised by the court',
        text: 'When the contract sets a sum to pay in case of breach, the court may, even of its own motion, reduce or increase it if it is manifestly excessive or derisory, and reduce it if the obligation was partly performed. Clause 12 of the template therefore offers a capped daily penalty, or none.',
        sourceName: PENALTY_CLAUSE_SOURCE.name,
        sourceUrl: PENALTY_CLAUSE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Service agreement: your questions',
    questions: [
      {
        question: 'Is the template free, and why no Excel?',
        answer:
          'Yes, the Word and PDF files are free and download without sign-up or email address. A contract is written and signed, not calculated: Word is enough. To price the job, the quote template, among the free templates, has an Excel version that calculates VAT and tracks your quotes.',
      },
      {
        question: 'What is a service agreement in France?',
        answer:
          'It is the agreement by which an independent provider carries out a job for a client, for a price, with no subordination. It sets what is done, when, at what price and what happens in case of delay, disagreement or termination. Once signed, it is law between the parties.',
      },
      {
        question: 'Is a signed quote enough, or do I need a contract?',
        answer:
          'For a small job, a quote signed “bon pour accord” is already an accepted offer that binds both parties. The contract becomes useful when the job lasts, delivers files or documents, involves confidential information, or when acceptance, ownership of deliverables and termination must be planned. The two work together: the quote is attached to the contract.',
      },
      {
        question: 'What happens if no price was set?',
        answer:
          'In a service contract, the French Civil Code lets the provider set the price if nothing was agreed before performance, provided they justify it if it is disputed. In case of abuse, the client can ask the court for damages. Better to avoid it: clause 4 of the template makes you write a fixed price or an hourly rate, with an estimate.',
      },
      {
        question: 'Micro-entrepreneur: how do I avoid being treated as an employee?',
        answer:
          'Once registered, you are presumed not to be your client’s employee. An employment contract can still be recognised if you work in permanent legal subordination to that client. Clause 6 of the template writes down your freedom to organise your work; the job must actually run that way. If in doubt, ask a lawyer.',
      },
      {
        question: 'What changes with a private client?',
        answer:
          'Two things. If you sign at their home or at a distance, they have 14 days to withdraw: tick the second box of clause 14 and attach the form. And a sum paid in advance is “arrhes” unless stated otherwise: they can back out by losing it, and you by paying back twice the amount. Late penalties and the 40 € fee only apply to business clients.',
      },
      {
        question: 'Can I set penalties if the provider is late?',
        answer:
          'Yes, clause 12 allows it, per day of delay and with a cap. The court may however, even of its own motion, reduce or increase a penalty that is manifestly excessive or derisory. Choose an amount in line with the price of the job, and apply it only to a delay caused by the provider, not by a client slow to send information.',
      },
      {
        question: 'Who owns the deliverables (logo, website, photos, code)?',
        answer:
          'That is for you to write, and it is often the most discussed clause. Clause 9 offers three choices: stated usage rights (uses, duration, territory) once the price is paid, rights kept by the provider, or not applicable. If the client must be able to modify or resell the deliverables, have this clause reviewed by a lawyer before signing.',
      },
    ],
  },
  excelLimits: {
    title: 'When Word is no longer enough?',
    description:
      'When contracts, quotes, jobs and invoices live in separate folders and you retype the same information for each job, a tool that links them gives you hours back. Describe your business to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Which field service software?',
  },
}
