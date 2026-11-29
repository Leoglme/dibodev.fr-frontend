import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  AMICABLE_RECOVERY_SOURCE,
  COMMERCIAL_LIMITATION_SOURCE,
  FORMAL_NOTICE_INTEREST_SOURCE,
  LATE_PAYMENT_PENALTIES_SOURCE,
  LIMITATION_INTERRUPTION_SOURCE,
  PAYMENT_ORDER_SOURCE,
  PAYMENT_REMINDER_LETTER_TEMPLATE_DOCX_PATH,
  PAYMENT_REMINDER_LETTER_TEMPLATE_PDF_PATH,
  PAYMENT_REMINDER_LETTER_TEMPLATE_UPDATED_AT,
  PAYMENT_REMINDER_LETTER_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/paymentReminderLetter/pageShared'

export const PAYMENT_REMINDER_LETTER_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Unpaid invoice reminder letter: free French Word template',
    description:
      '3 free French reminder letters for an unpaid invoice in Word and PDF (reminder, firm reminder, formal notice) and an Excel payment tracker counting days late.',
    inLanguage: 'en',
    schemaAbout:
      'French templates for an unpaid invoice reminder letter, a formal notice to pay and a payment follow-up sheet',
  },
  breadcrumbLabel: 'Unpaid invoice reminder letter',
  shareImage: {
    titleLines: ['Unpaid invoice', 'reminder letter'],
    highlight: 'reminder letter',
    subtitle: 'Reminder, firm reminder and formal notice in Word and PDF, payment follow-up in Excel',
    badge: 'Free, no sign-up',
    icon: 'fileText',
    alt: 'Free French reminder letter templates for an unpaid invoice: reminder, firm reminder and formal notice to pay in PDF and Word, payment follow-up sheet in Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Unpaid invoice reminder letter',
    titleAfter: ': 3 free French templates, Word and PDF (+ Excel payment tracker)',
    reassurances: [
      'Reminder, firm reminder, formal notice',
      'An Excel file that says who to chase today',
      'No sign-up, no email',
    ],
    aboutTitle: 'About the template',
    description:
      'An unpaid invoice in France is not settled with one letter, but with the right letter at the right time. The template gives three, sent one after the other: a courteous reminder that leaves room for an oversight, a firm reminder that sets a date, then a formal notice to pay (mise en demeure) that breaks down the sum due. The Excel file does the rest: one line per invoice, the days late, the reminder level reached, and every morning the list of customers to chase, oldest delay first.',
    authorIntro: 'Template prepared by',
    authorBio:
      'business software developer near Rennes, France. I read the French Commercial Code on payment terms, the Civil Code on formal notice and limitation periods, and the Service-Public pages on amicable recovery and the order for payment, so that each letter claims only what you are entitled to claim.',
    updatedAt: PAYMENT_REMINDER_LETTER_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For tradespeople, freelancers, small businesses and associations in France who invoice and wait to be paid. Three files in French, no form to fill in: the Word file holds the three letters to adapt, the PDF shows them as they print, the Excel file follows each invoice until it is paid.',
    files: [
      {
        label: 'Download the PDF template',
        href: PAYMENT_REMINDER_LETTER_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, 3 letters, in French',
      },
      {
        label: 'Download the Excel version',
        href: PAYMENT_REMINDER_LETTER_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, delays calculated, in French',
      },
      {
        label: 'Download the Word version',
        href: PAYMENT_REMINDER_LETTER_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, 3 editable letters, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your invoices and terms of sale. It does not replace the advice of a lawyer or a French court officer (commissaire de justice).',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'Three letters that step up one notch at a time, and a sheet that knows where each invoice stands',
    intro:
      'The PDF and the Word file fit on two A4 pages: the two reminders on the first, the formal notice and a memo on the second. The Excel file has no paper equivalent: it is the one that says which letter to send, to whom, and when.',
    documents: [
      {
        title: 'First and second reminder',
        format: 'Page 1 of the PDF and the Word file',
        items: [
          'A box for the late invoice: number, amount including VAT, due date',
          'First reminder, the courteous one: “unless I am mistaken”, a copy of the invoice attached, a payment date, your IBAN, and a sentence in case the payment crossed the letter',
          'An invitation to say what is unclear on the invoice: a disagreement is settled before chasing, not after',
          'Second reminder, the firm one: reference to the first, a deadline, an offer to pay in instalments in writing, notice that a formal notice will follow',
          'A paragraph marked “business customer only”: late payment penalties at the rate on your invoices and the 40 € fixed recovery fee, to remove for a consumer',
          'On each letter, sender, recipient, place, date, subject, attachments and signature',
        ],
      },
      {
        title: 'Formal notice to pay and memo',
        format: 'Page 2 of the PDF and the Word file',
        items: [
          'A posting box: registered letter number, date posted, date received',
          'The invoice, what it covers, its due date, the dates of the reminders that had no effect',
          'The wording “je vous mets en demeure de me payer”, a deadline in days from receipt, and the sum claimed',
          'A table of the sum: invoice amount, sums already paid, late payment penalties and the 40 € fee for a business customer, total to pay',
          'A “consumer” box for interest at the legal rate, and what comes next: the court, through an application for an order for payment',
          'A memo in four boxes: what a formal notice is worth, what you may claim, the order for payment, the time limits to act',
        ],
      },
      {
        title: 'Payment follow-up',
        format: '“Suivi des règlements”, “Clients à relancer” and “Synthèse” sheets of the Excel file',
        items: [
          'One line per invoice, 100 lines: customer, phone, customer type, amount, due date, already paid, date settled, dates of the three letters, notes',
          'Calculated: the balance due, the days late, the reminder level reached, the next action and the date from which to do it',
          'For a business customer, the late payment penalties estimated with your rate, the 40 € fee and the total to claim, ready to copy into the formal notice',
          'A warning column: missing due date, duplicate number, more paid than invoiced, time limit to go to court coming close',
          '“Clients à relancer”: the customers who owe money, sorted from the oldest delay to the most recent, with the phone number, the total owed and the next action',
          '“Synthèse”: the debt by age (not yet due, 1 to 30 days, 31 to 60, 61 to 90, over 90), by reminder level, and the average age of the overdue debt',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to use it',
    title: 'Chase an unpaid invoice in four steps',
    intro:
      'Everything starts from the Excel file: you type in the white columns, the grey columns are calculated. The “exemple” lines show each case, from the invoice not yet due to the formal notice; delete them before you start.',
    steps: [
      {
        label: 'Step 1',
        title: 'Enter your invoices and your delays',
        description:
          'One line per invoice sent, with its due date and the customer type. In the yellow cells, set your pace: after how many days late the first reminder goes out, how many days before the second, then before the formal notice. The suggested values (5, 10, 10 and 8 days) are a starting point; no French text imposes them.',
      },
      {
        label: 'Step 2',
        title: 'Every morning, the list of customers to chase',
        description:
          'Open the “Clients à relancer” sheet: the oldest delay is at the top, with the phone number and the next action, in red when it is due today. Read your notes again before calling: if the customer disputes the invoice, it is the disagreement that needs settling, not one more letter that needs sending.',
      },
      {
        label: 'Step 3',
        title: 'Send the letter for that level, note the date',
        description:
          'Open the Word file, keep the matching letter, fill in the blanks with the amounts from the line. The two reminders go by email or by post; the formal notice by registered letter with acknowledgment of receipt. Note the sending date in the follow-up: the level goes up and the next action is recalculated.',
      },
      {
        label: 'Step 4',
        title: 'At each payment, settle the line',
        description:
          'A partial payment goes into “Déjà réglé”, a full payment into “Soldée le”: the invoice leaves the list of customers to chase. Once a month, the summary by age shows where your cash is going, and which debts are coming close to a time limit to act.',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What the French rules say',
    title: 'What a reminder may claim in France, and what happens when it is not enough',
    intro:
      'No French text requires a reminder before taking action, nor sets a number of letters. Six rules do say what you may claim, from whom, and until when; the template does not replace the advice of a lawyer or a court officer.',
    facts: [
      {
        contextLabel: 'Between businesses, Commercial Code, L441-10',
        title: 'Late the day after the due date: penalties without a reminder, and 40 €',
        text: 'Without an agreement, an invoice is paid 30 days after the goods are received or the service performed; the agreed term cannot exceed 60 days after the invoice date, or 45 days end of month. Once the payment date has passed, late payment penalties run from the next day, without a reminder or formal notice, at the rate in your terms of sale, never less than three times the legal interest rate: the Service-Public page gives the rates for the half-year. A 40 € fixed fee for recovery costs is added, due once per invoice, even after a partial payment, and not subject to VAT.',
        sourceName: LATE_PAYMENT_PENALTIES_SOURCE.name,
        sourceUrl: LATE_PAYMENT_PENALTIES_SOURCE.url,
      },
      {
        contextLabel: 'Amicable recovery',
        title: 'A reminder is not mandatory, and one may be enough',
        text: 'For Service-Public, amicable recovery has two steps, the reminder and the formal notice, and neither is mandatory before going to court. If there is a dispute with the customer, a solution must be found first. And if the reminder does not work, there is no need to send others: the second letter of the template is for when you care about the relationship, not an obligation.',
        sourceName: AMICABLE_RECOVERY_SOURCE.name,
        sourceUrl: AMICABLE_RECOVERY_SOURCE.url,
      },
      {
        contextLabel: 'Civil Code, art. 1344 and 1344-1',
        title: 'A formal notice makes interest run at the legal rate',
        text: 'A debtor is put on notice by a formal demand or by a document that calls on them clearly enough, or by the due date alone if the contract says so. In practice: a registered letter with acknowledgment of receipt written in clear terms, or a demand served by a court officer (commissaire de justice). A formal notice to pay a sum of money makes interest run at the legal rate, without you having to prove a loss.',
        sourceName: FORMAL_NOTICE_INTEREST_SOURCE.name,
        sourceUrl: FORMAL_NOTICE_INTEREST_SOURCE.url,
      },
      {
        contextLabel: 'If nothing comes',
        title: 'The order for payment, without a hearing and whatever the amount',
        text: 'It covers a sum that is certain, of a fixed amount, due and not time-barred. The application is made on a form, with no lawyer required: cerfa no. 12946 at the commercial court between traders, with registry fees, cerfa no. 12948 at the judicial court in other cases, without registry fees. Since 1 September 2026, the order must be served by a court officer within 3 months, otherwise it lapses; the customer then has 1 month to object.',
        sourceName: PAYMENT_ORDER_SOURCE.name,
        sourceUrl: PAYMENT_ORDER_SOURCE.url,
      },
      {
        contextLabel: 'Limitation periods',
        title: '5 years between businesses, 2 years against a consumer',
        text: 'Obligations arising from trade are time-barred after five years (Commercial Code, art. L110-4). A business’s claim for the goods or services it supplies to a consumer is time-barred after two years (Consumer Code, art. L218-2): a consumer’s invoice cannot wait. The Excel file flags the lines coming close to these limits, counted from the due date; for an old debt, have a lawyer check the starting point.',
        sourceName: COMMERCIAL_LIMITATION_SOURCE.name,
        sourceUrl: COMMERCIAL_LIMITATION_SOURCE.url,
      },
      {
        contextLabel: 'Civil Code, art. 2240 to 2244',
        title: 'A letter, even registered, does not stop the clock',
        text: 'The Civil Code lists only three events that interrupt the limitation period: the customer acknowledging the debt, a court claim, even in summary proceedings, and a protective or enforcement measure. Neither the reminder nor the formal notice is among them. When a customer asks to pay in instalments, have them sign the schedule: it is a written acknowledgment of what they owe.',
        sourceName: LIMITATION_INTERRUPTION_SOURCE.name,
        sourceUrl: LIMITATION_INTERRUPTION_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Unpaid invoice reminders in France: your questions',
    questions: [
      {
        question: 'Are the reminder letter templates free, and do they come in Word?',
        answer:
          'Yes to both. The Word, PDF and Excel files download without sign-up or email address, and you can edit and reuse them as much as you like. They are written in French, for French invoices. The only thing asked in return: a “modèle proposé par Dibodev” line in the footer, which you can remove before sending your letters.',
      },
      {
        question: 'When should you chase an unpaid invoice, and how many times?',
        answer:
          'As soon as the due date has passed: no French text asks you to wait. I found no rule on the number of letters either. Service-Public even says that, if the reminder does not work, there is no need to send others before the formal notice. A courteous reminder a few days after the due date, a firm one about ten days later, then the formal notice: that is the pace suggested in the Excel file, and you change it in the yellow cells.',
      },
      {
        question: 'Can you chase an unpaid invoice by email?',
        answer:
          'Yes, for the two reminders: they are made by phone or in writing, and an email with the invoice attached arrives faster than a letter. Copy the text of the letter into the message and reuse its subject line, with the invoice number. For the formal notice, keep to the registered letter with acknowledgment of receipt or the court officer: what matters is proof of the date and of the content.',
      },
      {
        question: 'What must a formal notice to pay contain?',
        answer:
          'The French Civil Code asks for a document that calls on the debtor clearly enough, and Service-Public for a letter written in clear and formal terms. So the template writes the words “je vous mets en demeure de me payer”, the invoice concerned, the sum broken down, a precise deadline and what you will do next. Attach a copy of the invoice and of your reminders, and keep the acknowledgment of receipt.',
      },
      {
        question: 'Can you claim late payment penalties and the 40 € recovery fee?',
        answer:
          'From a business customer, yes: late payment penalties at the rate written on your invoice, due without a reminder from the day after the due date, and the 40 € fixed fee per invoice paid late. From a consumer, no: the 40 € fee does not apply, and it is interest at the legal rate that runs, from the formal notice. The Excel file tells the two apart from the customer type chosen on the line.',
      },
      {
        question: 'How long do you have to claim an unpaid invoice in France?',
        answer:
          'Five years between businesses, two years when the customer is a consumer. Be careful: your letters do not extend this limit. Only the customer acknowledging the debt, a court claim or an enforcement measure interrupt it. Hence the point of having an instalment schedule signed when a customer asks to pay in several times, and of not letting a consumer’s invoice sleep. The Excel file flags the lines coming close to the limit.',
      },
      {
        question: 'What if the customer still does not pay after the formal notice?',
        answer:
          'The simplest route is the application for an order for payment (injonction de payer): a form filed with the commercial court or the judicial court, with no hearing and no lawyer required, whatever the amount. If the judge grants it, a court officer serves the order on the customer, who has one month to object. Service-Public also mentions interim payment proceedings and a summons for payment, which take longer. For a large sum or a customer who disputes it, see a court officer or a lawyer.',
      },
      {
        question: 'How does the Excel unpaid invoice tracker work?',
        answer:
          'Three sheets. “Suivi des règlements”: one line per invoice; the balance due, the days late, the reminder level and the next action are calculated from the due date and the dates of your letters. “Clients à relancer”: the customers who owe money, sorted on their own from the oldest delay to the most recent, with the total owed per customer. “Synthèse”: the debt by age band and by reminder level. There is no macro and no password.',
      },
      {
        question: 'Shouldn’t my invoicing software send these reminders?',
        answer:
          'Some do, others stop at sending the invoice, and a sheet kept alongside is then the simplest option. Before changing software, check another point: is it ready for French e-invoicing? The checker on the tool page tells you from its name.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When invoices come by the dozen every month, reminders leave from several mailboxes and nobody knows who has been called any more, a tool that sends the right letter at the right level, on the right date, and keeps a record of every exchange gives you back hours and cash. Tell me how you invoice: I reply within 24 hours, and if an off-the-shelf tool is enough, I will tell you.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Check my invoicing software: French e-invoicing',
  },
}
