import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  BUSINESS_TRAVEL_TIME_SOURCE,
  LONG_DISTANCE_TRAVEL_SOURCE,
  MISSION_ACCIDENT_SOURCE,
  MISSION_ORDER_TEMPLATE_DOCX_PATH,
  MISSION_ORDER_TEMPLATE_PDF_PATH,
  MISSION_ORDER_TEMPLATE_UPDATED_AT,
  MISSION_ORDER_TEMPLATE_XLSX_PATH,
  POSTED_EMPLOYEE_SOURCE,
  SYNTEC_MISSION_ORDER_SOURCE,
  TEMPORARY_ASSIGNMENT_SOURCE,
} from '~/core/constants/freeTemplates/missionOrder/pageShared'

export const MISSION_ORDER_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Mission order: free French template (Word, PDF, Excel)',
    description:
      'Blank mission order for an employee’s business trip in France: free French template in Word, PDF and Excel, with a standing order and a filled example.',
    inLanguage: 'en',
    schemaAbout:
      'French mission order template for an employee’s business trip, with a standing order and an end-of-mission report',
  },
  breadcrumbLabel: 'Mission order',
  shareImage: {
    titleLines: ['Mission order', 'free French template'],
    highlight: 'Mission order',
    subtitle:
      'Mission order, standing order and end-of-mission report in Word, PDF and Excel, with a register that calculates the gaps',
    badge: 'Free, no sign-up',
    icon: 'fileText',
    alt: 'Free French mission order template: one-off order, standing order and end-of-mission report in Word, PDF and Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Mission order',
    titleAfter: ': free French template, PDF, Word and Excel (+ standing order and end-of-mission report)',
    reassurances: ['One-off order + standing order', 'Register with cost gaps calculated', 'No sign-up, no email'],
    aboutTitle: 'About the template',
    description:
      'A mission order (ordre de mission), written in French for employers in France, says before departure who is leaving, where, when, to do what, by which transport and who pays for what. This template is written for the employer of a small private business who sends an employee to a customer, a worksite, a trade fair or a training course, not for a civil servant. Page 1 is the one-off order, page 2 the standing order and the end-of-mission report to hand in on return; the Excel file adds the register of orders and a summary per employee.',
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. Before drawing the boxes, I read on Légifrance and the Code du travail numérique what French law says about travel time, accidents during a mission, long-distance travel and the Syntec collective agreement, and on Service-Public what changes outside France.',
    updatedAt: MISSION_ORDER_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For tradespeople, service businesses, engineering firms and SMEs in France whose employees travel to a customer, a worksite, a trade fair or a training course. Three files in French, no form to fill in: the Word file can be edited freely, the PDF prints blank, the Excel file calculates the duration, the planned total and the gap between planned and actual cost.',
    files: [
      {
        label: 'Download the PDF template',
        href: MISSION_ORDER_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: MISSION_ORDER_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, gaps calculated, in French',
      },
      {
        label: 'Download the Word version',
        href: MISSION_ORDER_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your business and your collective agreement. It is not legal advice: for a specific case, ask a lawyer.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'A mission order, a standing order, an end-of-mission report and, in the Excel file, the register of orders',
    intro:
      'The PDF and the Word file hold two A4 pages: the one-off order on the front, the standing order, the end-of-mission report and a memo of the rules on the back. The Excel file holds the order with a filled example, then adds two sheets paper cannot do: the register of all orders, with the gap between planned and actual cost, and a summary per employee.',
    documents: [
      {
        title: 'Mission order',
        format: 'Page 1 of the PDF and Word file, “Ordre de mission” sheet of the Excel file',
        items: [
          'Order number, date, cost allocation (department, worksite, customer), business and SIRET number, name and role of whoever orders the mission',
          'The employee: name, role, department, usual workplace and town of residence, from which the distance is measured',
          'The mission: purpose, customer or site, contact on site, address, colleagues on the trip, number where the employee can be reached, and boxes for travel abroad (country, A1 form, passport or visa)',
          'Planned dates and times of departure, start and end of the mission on site and return, from the business or from home; duration in days and nights',
          'Distance and time by public transport, with a “no return possible in the evening” box; in the Excel file, a line says whether long-distance travel is presumed',
          'Transport in seven boxes, from train to personal vehicle, registration and fiscal horsepower, insurance certificate seen, nights, hotel and meals',
          'Expenses covered item by item, actual or flat-rate, planned amount and total, advance paid, company card handed over, then both signatures',
        ],
      },
      {
        title: 'Standing order and end-of-mission report',
        format: 'Page 2 of the PDF and Word file',
        items: [
          'Standing order: period of validity, area covered (départements, all of France, countries), trips covered, authorised transport, standing advance',
          'Trips that still need the manager’s approval: a night away, travel abroad, beyond a number of days you set',
          'End-of-mission report: actual departure and return, what was done, follow-up, any accident and whom it was reported to',
          'Expenses incurred, planned, actual and gap, with a pointer to the expense report for the line-by-line detail',
          'A memo of what the order helps to prove: an accident during the mission, travel time, long-distance travel, temporary assignment, a mission elsewhere in Europe',
        ],
      },
      {
        title: 'Register of orders and summary per employee',
        format: '“Registre des ordres” and “Récap par salarié” sheets of the Excel file, with no equivalent in the PDF',
        items: [
          '50 order lines: number, date, employee, destination, purpose, start and end dates, transport, planned cost, actual cost, advance paid, end-of-mission report handed in or not',
          'Mission days, gap in euros and in percent calculated, in red for an overrun, in green for a saving',
          'A follow-up column that fills itself in: upcoming, in progress, report due, actual cost to enter, closed, or duplicate number',
          'At the top of the register, the number of orders, missions in progress and upcoming, reports due, and the total gap',
          'Summary of the year chosen in the yellow cell: orders, days, planned and actual cost, gap and advances per employee, with a check for missing names',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'Fill in a mission order in four steps',
    intro:
      'The PDF is filled in by hand, the Word and Excel files on screen. Fill in the order before departure, with the employee who is leaving: they often know the train times and the driving time better than you.',
    steps: [
      {
        label: 'Step 1',
        title: 'Say who is leaving, where and to do what',
        description:
          'Give the order a number and note what to charge it to: a customer, a worksite, a department. Then the employee, their role, their town of residence, and the purpose of the mission in one concrete sentence. Add the exact address and the contact on site: that is what the employee will look for on arrival.',
      },
      {
        label: 'Step 2',
        title: 'Set the dates, the times and the transport',
        description:
          'Note the departure, the start and end of the mission on site and the return, with the time and place of each. In France, travel time beyond the usual commute gives a right to compensation: the times written here are its basis. Tick the transport and, for a personal vehicle, ask for the insurance certificate.',
      },
      {
        label: 'Step 3',
        title: 'Plan accommodation, meals and the advance',
        description:
          'Say who books the hotel, how meals are covered and which items the business pays, at actual cost with receipts or as a flat-rate allowance. The flat-rate limits change: read the current ones on the Urssaf website before choosing. If you pay an advance, note its amount and date.',
      },
      {
        label: 'Step 4',
        title: 'Sign before departure, review on return',
        description:
          'The employer and the employee sign the order before departure, and the business keeps a copy. On return, the employee fills in the end-of-mission report and the expense report with receipts; in the Excel file, you enter the actual cost in the register and the gap is calculated.',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What the rules require',
    title: 'What French law says about a mission order and a business trip',
    intro:
      'In a private business in France, the mission order is not an official form. Six rules still surround it, from departure to return; they summarise the texts read on the day of the update and replace neither your collective agreement nor a lawyer’s advice.',
    facts: [
      {
        contextLabel: 'Syntec agreement, art. 11.1',
        title: 'Required by some collective agreements, not by the Labour Code',
        text: 'I found no article of the French Labour Code that requires a mission order in a private business. Some collective agreements do. The one for engineering and consulting firms, known as Syntec, asks the employer to inform the employee, before departure, of the conditions of the mission by drawing up a mission order. It allows a standing order when the contract takes the employee to several sites in the same day. Read yours.',
        sourceName: SYNTEC_MISSION_ORDER_SOURCE.name,
        sourceUrl: SYNTEC_MISSION_ORDER_SOURCE.url,
      },
      {
        contextLabel: 'Cour de cassation, 3 February 2010',
        title: 'A temporary assignment, on three conditions',
        text: 'Occasionally assigning an employee outside the area where they usually work, or beyond their mobility clause, may not change their contract, but only on three conditions: the assignment serves the interest of the business, it is justified by exceptional circumstances, and the employee is told in advance, within a reasonable time, that it is temporary and how long it should last. A dated order, handed over before departure with its start and end dates, keeps a record of that information.',
        sourceName: TEMPORARY_ASSIGNMENT_SOURCE.name,
        sourceUrl: TEMPORARY_ASSIGNMENT_SOURCE.url,
      },
      {
        contextLabel: 'Labour Code, L3121-4',
        title: 'Extra travel time is compensated',
        text: 'Travel time to reach the place where the contract is performed is not actual working time. When it exceeds the normal commute between home and the usual workplace, it gives a right to compensation, in rest or in money, and the part that falls within working hours causes no loss of pay. A collective agreement sets this compensation; failing that, the employer sets it after consulting the social and economic committee (articles L3121-7 and L3121-8).',
        sourceName: BUSINESS_TRAVEL_TIME_SOURCE.name,
        sourceUrl: BUSINESS_TRAVEL_TIME_SOURCE.url,
      },
      {
        contextLabel: 'Cour de cassation, 12 October 2017',
        title: 'Covered for the whole mission, everyday life included',
        text: 'As Service-Public points out, an accident during a business mission, even outside the business, may be recognised as a work accident. The Cour de cassation adds that an employee on a mission is covered for the whole time of the mission, during a work act as during an act of everyday life, unless the employer or the health insurance fund proves that the employee had interrupted it for a personal reason. In the case judged, an employee on a mission abroad had been hurt while dancing in a nightclub at 3 a.m.: the employer did not prove a personal reason.',
        sourceName: MISSION_ACCIDENT_SOURCE.name,
        sourceUrl: MISSION_ACCIDENT_SOURCE.url,
      },
      {
        contextLabel: 'Order of 4 September 2025, art. 5',
        title: 'Long-distance travel: 50 km and 1 h 30',
        text: 'For social security contributions, an employee on a mission is on long-distance travel (grand déplacement) when they cannot return to their usual home every day. This is presumed when the mission site is at least 50 km from their home and public transport cannot cover the trip in under 1 h 30, outward or return trip; failing that, the facts of the case can show it. Beyond three months at the same place, the deductible share of the allowances falls: 85% up to the 24th month, 70% up to the 60th, nothing after that. The amounts change: read the current ones on the Urssaf website.',
        sourceName: LONG_DISTANCE_TRAVEL_SOURCE.name,
        sourceUrl: LONG_DISTANCE_TRAVEL_SOURCE.url,
      },
      {
        contextLabel: 'European Union, EEA, Switzerland',
        title: 'A mission in Europe goes through the A1 form',
        text: 'An employee sent to work temporarily in another European Union country, the European Economic Area or Switzerland remains covered by French social security. The employer asks for a posting certificate from its online account on the Urssaf website, or from the MSA for farm workers, then hands the employee the A1 form. According to Service-Public, this posting should not, in principle, exceed 24 months. The page sets no deadline: the safest course is to apply as soon as the mission is decided.',
        sourceName: POSTED_EMPLOYEE_SOURCE.name,
        sourceUrl: POSTED_EMPLOYEE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Mission order: your questions',
    questions: [
      {
        question: 'Is the mission order template really free?',
        answer:
          'Yes. The Word, PDF and Excel files download without sign-up or email address, and you can edit, print and reuse them as often as you like. The only thing in return: a “modèle proposé par Dibodev” line in the footer, which you can remove.',
      },
      {
        question: 'Is a mission order mandatory in France?',
        answer:
          'I found no article of the French Labour Code that requires it in a private business. Your collective agreement may ask for it: the one for engineering and consulting firms, known as Syntec, requires a mission order before departure. This template is made for an employee of a private business, not for a civil servant. Even without an obligation, a written order is the simplest proof of the dates, the times and what the business pays for.',
      },
      {
        question: 'What should a mission order contain?',
        answer:
          'I found no general text that sets its content. In practice: who orders the mission and to whom, its purpose, the place, the dates and times of departure and return, the transport, accommodation, meals, the expenses covered and how they are repaid, any advance, then both signatures. If your collective agreement mentions it, add what it asks for.',
      },
      {
        question: 'Do you have a filled example of a mission order?',
        answer:
          'Yes, in the Excel file: the first sheet is filled in for a technician who leaves for three days to install a machine at a customer’s site, by train, with two hotel nights and an expense advance. The sheet calculates the duration, the nights, the planned total and what is left to repay, and says whether long-distance travel is presumed. The register holds three example orders. Replace them with your own.',
      },
      {
        question: 'How does the Excel version work?',
        answer:
          'Three sheets. “Ordre de mission”: you fill in the white cells, lists offer the choices, and the duration, the planned total and what is left after the advance are calculated. “Registre des ordres”: one line per order, the gap between planned and actual cost and the follow-up are calculated from today’s date. “Récap par salarié”: you type the year and the names, the rest fills in. For a second order, duplicate the first sheet.',
      },
      {
        question: 'What is a standing mission order?',
        answer:
          'A single order that covers an employee’s repeated trips over a period, in a given area and for given purposes, instead of one order per trip. The Syntec agreement provides for it when the contract takes the employee to several sites in the same day. The template puts it on page 2: period of validity, area, purposes, authorised transport, standing advance, and the cases that still need the manager’s approval.',
      },
      {
        question: 'Mission order, end-of-mission report, expense report: what is the difference?',
        answer:
          'The mission order is signed before departure: it says what is planned and what the business pays for. The end-of-mission report is filled in on return: actual times, work done, follow-up, expenses incurred compared with the plan. The expense report then details each expense with its receipt, deducts the advance and is used for repayment. All three are filed together, under the order number.',
      },
      {
        question: 'Is travel time during a mission paid?',
        answer:
          'In France it is not actual working time, but the part that exceeds the normal commute between home and the usual workplace gives a right to compensation, in rest or in money (article L3121-4 of the Labour Code), and the part that falls within working hours causes no loss of pay. The compensation is set by collective agreement or, failing that, by the employer after consulting the social and economic committee. Note the actual times in the end-of-mission report.',
      },
      {
        question: 'And when the trips multiply?',
        answer:
          'For a few missions a month, the Excel file is enough: one order per trip, one line in the register. When your technicians leave every day for different customers, with rounds, intervention slips to get signed and invoices to follow up, paper orders can no longer keep up. The “Which field service software?” test on the tool page tells you which one to choose.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When orders go out by email, tickets, hotels and advances live in three different files, and expense reports arrive a month after the return, a tool that links the order, the bookings, the end-of-mission report and the repayment saves you from cross-checking everything by hand. Describe your business trips to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Compare field service software',
  },
}
