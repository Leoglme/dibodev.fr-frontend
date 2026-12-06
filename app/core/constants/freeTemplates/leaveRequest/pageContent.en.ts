import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  DEPARTURE_ORDER_SOURCE,
  FAMILY_EVENT_LEAVE_SOURCE,
  LEAVE_PERIOD_SOURCE,
  LEAVE_REFUSAL_SOURCE,
  LEAVE_REQUEST_TEMPLATE_DOCX_PATH,
  LEAVE_REQUEST_TEMPLATE_PDF_PATH,
  LEAVE_REQUEST_TEMPLATE_UPDATED_AT,
  LEAVE_REQUEST_TEMPLATE_XLSX_PATH,
  PUBLIC_HOLIDAY_DURING_LEAVE_SOURCE,
  UNPAID_LEAVE_SOURCE,
} from '~/core/constants/freeTemplates/leaveRequest/pageShared'

export const LEAVE_REQUEST_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Leave request form: free French template (Word, PDF, Excel)',
    description:
      'Leave or absence request in Word and PDF, unpaid leave letter and reply, Excel leave planner with balances: free French template for employers in France.',
    inLanguage: 'en',
    schemaAbout: 'French leave request form, unpaid leave letter and team leave planner template',
  },
  breadcrumbLabel: 'Leave request',
  shareImage: {
    titleLines: ['Leave request form', 'free French template'],
    highlight: 'Leave request form',
    subtitle: 'Request form and unpaid leave letters in Word and PDF, leave planner and balances in Excel',
    badge: 'Free, no sign-up',
    icon: 'fileText',
    alt: 'Free French leave request template: request form and unpaid leave letters in Word and PDF, team leave planner in Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Leave request form',
    titleAfter: ': free French template, Word, PDF and Excel (+ unpaid leave letter and leave planner)',
    reassurances: [
      'Paid leave, RTT, unpaid leave, family events',
      'Team leave planner in the Excel file',
      'No sign-up, no email',
    ],
    aboutTitle: 'About the template',
    description:
      'A one-page form, written in French for employers in France, for any planned absence (demande de congé): paid leave, RTT days, unpaid leave, family event or other. The employee fills in the top and signs, the employer answers in the box at the bottom, and each keeps a copy. Page 2 holds the unpaid leave request letter (congé sans solde) and the employer’s reply. The Excel file keeps the team’s leave planner, each employee’s balance and the request log: days and balances are calculated on their own.',
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. I read the French Labour Code on paid leave and family event leave, then the Service-Public and Code du travail numérique pages on refusals, unpaid leave and public holidays, so that the form follows those rules.',
    updatedAt: LEAVE_REQUEST_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For employees asking for leave in France, and for the company heads, managers and HR staff who answer them. Three files in French, no sign-up: the PDF prints, the Word file takes your letterhead, the Excel file counts the team’s days, balances and absences.',
    files: [
      {
        label: 'Download the PDF template',
        href: LEAVE_REQUEST_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: LEAVE_REQUEST_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, days and balances calculated, in French',
      },
      {
        label: 'Download the Word version',
        href: LEAVE_REQUEST_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your collective agreement and company agreements. It is not legal advice: if in doubt or in a dispute, ask a lawyer.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'A request form, two unpaid leave letters and a leave planner',
    intro:
      'The PDF and the Word file hold two A4 pages: the leave or absence request with the employer’s decision, then the two unpaid leave letters and a memo of the rules. The Excel file turns it into a team tool: leave planner, balance per employee and request log.',
    documents: [
      {
        title: 'Leave or absence request',
        format: 'Page 1 of the PDF and the Word file',
        items: [
          'Company, request number, date received; employee, job or department, person the request goes to, replacement during the absence',
          'Type in one box: paid leave (congés payés), RTT days, unpaid leave, family event (marriage or PACS, birth or adoption, death, other) or other absence, with the minimum durations of article L3142-4 of the French Labour Code',
          'Dates: first and last day of absence, from the morning or from noon, all day or until noon, return to work, number of days in jours ouvrables (Monday to Saturday) or jours ouvrés (Monday to Friday)',
          'Balance before the request, days requested and balance after, for paid leave, RTT days or another counter',
          'Notes (files to hand over), “supporting document attached” box, employee’s signature and acknowledgement of receipt',
          'Employer’s decision: granted, refused or postponed to other dates, reason, date and way of answering, signature',
        ],
      },
      {
        title: 'Unpaid leave letters and memo of the rules',
        format: 'Page 2 of the PDF and the Word file',
        items: [
          'Unpaid leave request letter (congé sans solde), from the employee to the employer: dates, return, optional extension, handover of files, no reason to give',
          'Employer’s reply to tick: acceptance (contract suspended without being ended, return to the same or a similar job), refusal or another period offered',
          'Follow-up box: request handed in on, answer given on, return planned on',
          'Memo of the rules read on 6 December 2026: leave period, order of departures, changing dates already set, what the collective agreement decides',
        ],
      },
      {
        title: 'Leave planner, balance and request log',
        format: 'Excel, 3 sheets, not in the PDF',
        items: [
          '“Planning des congés”: 20 employees in rows, 12 months in columns from the month chosen in a yellow cell, each person’s days granted and days pending, the month’s total and the number of employees absent',
          'Public holidays of the two years of the period calculated on their own, Easter, Ascension and Whit Monday included, with “Oui” or “Non” depending on whether you close on that day, and the two days specific to Alsace-Moselle',
          '“Compteur”: months of actual work, paid leave earned (2.5 jours ouvrables a month, 30 at most, adjustable), carry-over, extra days, days granted, balance, balance if everything pending is granted, and RTT days',
          '“Journal des demandes”: 100 requests with date, employee, type, from, to, half-day, days calculated, decision, date of answer, and a check that flags an overlap, more than 24 jours ouvrables in a row, a balance too low or dates outside the planner’s 12 months',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'A leave request in four steps',
    intro:
      'The form goes from the employee to their manager and to the person who keeps the leave balance, then comes back signed. In the Excel file, you only type in the white and yellow cells: days, balances and the planner follow.',
    steps: [
      {
        label: 'Step 1',
        title: 'The employee fills in the top and signs',
        description:
          'Name, job, the person the request goes to and who replaces you; one type box per request, then the first and last day of absence, the half-day if any and the return date. Count the days in jours ouvrables or jours ouvrés, as your company does. Date and sign.',
      },
      {
        label: 'Step 2',
        title: 'The manager acknowledges receipt and checks the balance',
        description:
          'Whoever receives the request dates and initials it: that is an acknowledgement, not yet the answer. With the person who keeps the balance, they fill in the balance before and after the request, for paid leave, RTT days or another counter. The “Compteur” sheet of the Excel file gives these figures for each employee.',
      },
      {
        label: 'Step 3',
        title: 'The employer answers in writing, before the departure',
        description:
          'Tick granted, refused or postponed, with the new dates offered and the reason for a refusal or postponement, then the date and way of answering (by hand, email, post). Sign, give one copy to the employee and keep the other. For unpaid leave, use the two letters on page 2 instead.',
      },
      {
        label: 'Step 4',
        title: 'The log and the team planner follow',
        description:
          'Note each request on a line of the Excel log: employee, type, dates, half-day, decision. Days are counted without Sundays or weekends and without the public holidays you close on; a request marked “Accordé” (granted) fills in the month-by-month planner and the employee’s balance, and a column flags an overlap or a balance too low.',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What the French rules require',
    title: 'Leave period, order of departures, refusal: the French rules behind a leave request',
    intro:
      'Six rules that weigh on a leave request in France: when to place it, who sets the order of departures, when the employer may refuse, how to count the days. I read them on 6 December 2026 on official French sources. Your collective agreement or a company agreement may set other rules or give more, and this template is not legal advice.',
    facts: [
      {
        contextLabel: 'French Labour Code, L3141-13 and D3141-5',
        title: 'A leave period announced two months ahead',
        text: 'Paid leave is taken in a period that always includes 1 May to 31 October. A company agreement or, failing that, a branch agreement sets it; without one, the employer does, after consulting the social and economic committee (CSE) if there is one. Employees know it at least two months before it opens: the dates of a paid leave request are placed within that period.',
        sourceName: LEAVE_PERIOD_SOURCE.name,
        sourceUrl: LEAVE_PERIOD_SOURCE.url,
      },
      {
        contextLabel: 'French Labour Code, L3141-16 and D3141-6',
        title: 'The order of departures, known one month ahead',
        text: 'Without a collective agreement deciding it, the employer sets the order of departures taking into account family situation, length of service with them and work for one or more other employers. Each employee receives it, by any means, one month before their departure. After that, except in exceptional circumstances, the employer may no longer change the order and dates of departure less than one month before the planned date; a collective agreement may set other time limits.',
        sourceName: DEPARTURE_ORDER_SOURCE.name,
        sourceUrl: DEPARTURE_ORDER_SOURCE.url,
      },
      {
        contextLabel: 'Employer’s refusal',
        title: 'A refusal is possible, if it is not abusive',
        text: 'The employer may refuse the dates requested, but the refusal must not be abusive: continuity of service, a busy period in the company or exceptional circumstances can justify it, in line with the collective agreement. The leave is then taken at another date. Leave for a family event, such as a marriage, a birth or a death, cannot be refused. Hence the “refusé” (refused) and “reporté” (postponed) boxes, with a reason and other dates.',
        sourceName: LEAVE_REFUSAL_SOURCE.name,
        sourceUrl: LEAVE_REFUSAL_SOURCE.url,
      },
      {
        contextLabel: 'Unpaid leave',
        title: 'Not provided for by law: the employer’s agreement decides',
        text: 'Unpaid leave (congé sans solde) is not provided for by French law. If your collective agreement organises it, the employer follows its rules; otherwise, their agreement is needed, and they may refuse without giving a reason. During the leave, the employment contract is suspended without being ended, no salary is paid and the employee may not carry out an activity that competes with their employer’s. At the end, they get their job back or a similar one, with at least equivalent pay.',
        sourceName: UNPAID_LEAVE_SOURCE.name,
        sourceUrl: UNPAID_LEAVE_SOURCE.url,
      },
      {
        contextLabel: 'Jours ouvrables or jours ouvrés',
        title: 'A public holiday you close on is not deducted from leave',
        text: 'A week counts 6 jours ouvrables, usually Monday to Saturday, or 5 jours ouvrés, usually Monday to Friday. Leave may be counted in jours ouvrés if the rights stay at least equal to those counted in jours ouvrables. A public holiday usually not worked in the company that falls during paid leave is not deducted; if it is usually worked, it is. In the Excel file, a column next to each public holiday says whether you close on that day.',
        sourceName: PUBLIC_HOLIDAY_DURING_LEAVE_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAY_DURING_LEAVE_SOURCE.url,
      },
      {
        contextLabel: 'French Labour Code, L3142-4',
        title: 'Family events: minimum durations in jours ouvrables',
        text: 'A collective agreement sets the length of these leaves, without going below the Code’s minimums: 4 days for your own marriage or PACS, 1 day for a child’s marriage, 3 days for a birth or the arrival of a child placed for adoption, 3 days for the death of a spouse, PACS partner, cohabiting partner, parent, parent-in-law, brother or sister. For the death of a child, 12 days, or 14 if the child was under 25 or was a parent; for the announcement of a disability, a chronic illness requiring therapeutic education or a cancer in a child, 10 days. They are jours ouvrables.',
        sourceName: FAMILY_EVENT_LEAVE_SOURCE.name,
        sourceUrl: FAMILY_EVENT_LEAVE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Leave request: your questions',
    questions: [
      {
        question: 'Is the leave request template really free?',
        answer:
          'Yes. The Word, PDF and Excel files download without sign-up or email address, and you can edit, print and reuse them as much as you want. The only trade-off: a “template by Dibodev” line in the footer, which you may remove.',
      },
      {
        question: 'Leave request or absence request: which form?',
        answer:
          'The same one. Page 1 covers any planned absence: paid leave, that is annual leave, RTT days, unpaid leave, family event or other absence, such as time off in lieu. For paid leave, I found no French text that imposes a form: Service-Public only says that the employee informs the employer of the dates they wish to take. The form signed by both sides keeps a record of the dates requested and of the answer. Make one request per period of absence, with a single type ticked.',
      },
      {
        question: 'How do I write an unpaid leave request letter?',
        answer:
          'Give the start and end dates, the return date and, if you wish, the option to extend: these are the points Service-Public advises putting in writing, along with the conditions of return. You do not have to give a reason, and there is no notice period, unless your collective agreement organises this leave. Hand the letter over against signature or send it by post, and keep a copy: the written request will serve as proof. Page 2 of the template holds this letter, in French, and the employer’s reply to tick: acceptance, refusal or another period.',
      },
      {
        question: 'How far in advance should I ask for leave?',
        answer:
          'I found no legal time limit in France for the request itself, nor for the employer’s answer: check your collective agreement, your company agreements or the memo that opens the leave period. Two markers exist: the leave period is known at least two months before it opens, and the order of departures is given to each employee one month before their departure. Asking early gives the employer time to answer before those dates.',
      },
      {
        question: 'What if the employer does not answer?',
        answer:
          'According to the Code du travail numérique, the official French labour law site, if the employer knew the dates requested and raised no refusal, an employee who goes on leave commits no misconduct, and their absence is not job abandonment. A written answer is still better: the “Décision de l’employeur” box and the acknowledgement of receipt on page 1 are there for that. Keep a dated copy of your request.',
      },
      {
        question: 'How many days of paid leave per year in France?',
        answer:
          'Each month of actual work gives 2.5 jours ouvrables, that is 30 jours ouvrables, 5 weeks, for a full year, and a result with decimals is rounded up to the next whole number. The reference period runs from 1 June to 31 May, unless an agreement sets other dates, and leave can be taken from hiring, within the leave period and the order of departures. During sick leave that is not work-related, the employee also earns leave, up to 2 jours ouvrables a month, 24 a year. The “Compteur” sheet of the Excel file does this calculation, with the settings in yellow cells.',
      },
      {
        question: 'Can leave be taken in several parts?',
        answer:
          'Yes, within limits. No more than 24 jours ouvrables can be taken in a row, except for individual exceptions set by the French Labour Code (article L3141-17), and a leave of at least 12 jours ouvrables is taken continuously between 1 May and 31 October. Beyond 12 days, the main leave may be split with the employee’s agreement, which is not needed while the establishment is closed. According to Service-Public, days of the main leave taken outside that period give 1 extra day for 3 to 5 days, and 2 for 6 days or more. The Excel log flags a request of more than 24 jours ouvrables.',
      },
      {
        question: 'How does the Excel version work?',
        answer:
          'Three linked sheets. In “Planning des congés”, you choose the first month in a yellow cell, whether to count in jours ouvrables or jours ouvrés, and the public holidays you close on, then you type the names: they flow into the balance sheet and into the log’s drop-down list. In “Journal des demandes”, one line per request: the days are calculated, and a request marked “Accordé” (granted) fills in the planner and the balance. “Compteur” gives each person’s rights, days granted and balance, with a warning if the balance goes negative. The “Exemple” lines show the calculation: delete them.',
      },
      {
        question: 'And for a whole team?',
        answer:
          'For a few employees, the form and the Excel file are enough. Beyond that, retyping each request, checking overlaps and keeping balances up to date takes time, especially when leave must also show in the weekly schedule and in the time sheets. The “Which scheduling and time tracking software?” test starts from your team and your hours to tell you which type of software to choose, leave included, and how much to budget.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When requests arrive by email, text message and on paper, each approval gets copied into the planner and then into the balance sheet, and nobody knows which balance is right any more, a tool where the employee asks, the manager approves and the planner updates itself saves you from retyping everything. Describe your organisation to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Compare scheduling and time tracking software',
  },
}
