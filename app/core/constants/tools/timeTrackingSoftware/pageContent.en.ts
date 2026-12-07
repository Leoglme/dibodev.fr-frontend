import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  TIME_TRACKING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  TIME_TRACKING_PAGE_PROJECT_SLUG,
  TIME_TRACKING_PAGE_RELATED_ARTICLE_SLUGS,
  TIME_TRACKING_PAGE_SCREENSHOT_URL,
  TIME_TRACKING_PAGE_UPDATED_AT,
  TIME_TRACKING_TEMPLATE_PDF_PATH,
  TIME_TRACKING_TEMPLATE_XLSX_PATH,
} from '~/core/constants/tools/timeTrackingSoftware/pageShared'
import {
  OVERTIME_RATE_SOURCE,
  TIME_CLOCK_PRIVACY_SOURCE,
  TIME_CLOCK_SHEET_TEMPLATE_ROUTE_NAME,
  WORKING_TIME_DAILY_RECORD_SOURCE,
  WORKING_TIME_RECORDS_RETENTION_SOURCE,
} from '~/core/constants/freeTemplates/timeClockSheet/pageShared'
import {
  MAXIMUM_WORKING_HOURS_SOURCE,
  PART_TIME_CHANGE_NOTICE_SOURCE,
} from '~/core/constants/freeTemplates/weeklySchedule/pageShared'

export const TIME_TRACKING_PAGE_CONTENT_EN: DibodevSoftwareToolPageContent = {
  meta: {
    title: 'Time tracking and scheduling software in France: 2026 prices',
    description:
      'Skello, Combo, Planday, Shiftbase: 2026 prices of time tracking and scheduling software in France, a free 6-question test and a free timesheet template.',
    inLanguage: 'en',
    schemaAbout:
      'Time tracking, staff scheduling and working time software for small and mid-sized companies in France',
  },
  breadcrumbLabel: 'Time tracking and scheduling software',
  shareImage: {
    titleLines: ['Which time tracking software', 'for your team?'],
    highlight: 'time tracking',
    subtitle:
      'Six questions, 2026 prices of the time tracking and scheduling software sold in France and a free timesheet',
    badge: 'Free test, in 2 minutes',
    icon: 'clipboard',
    alt: 'Which time tracking and scheduling software for your team? Free 6-question test, 2026 prices of scheduling, time tracking and time clock software in France, and a free timesheet template, on dibodev.fr',
  },
  hero: {
    titleBefore: 'Which ',
    titleHighlight: 'time tracking and scheduling',
    titleAfter: ' software for your team?',
    description:
      'Answer six questions about your team, your working hours and what takes up your time. Office, shop, restaurant or job site, based on the French market the test tells you which kind of software to choose for your rotas, clocked hours, leave and payroll, and how much to budget.',
    reassurances: ['2 minutes', 'No sign-up, no email', 'Instant result'],
    authorIntro: 'Test designed by',
    authorBio:
      'a business software developer near Rennes, France. At Kodeva I built from scratch time-tracking software per job site, still used by small and mid-sized companies.',
    updatedAt: TIME_TRACKING_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'software',
    eyebrow: '2026 public prices',
    title: 'Time tracking and scheduling software sold in France and its prices',
    intro:
      'The prices the publishers show on their own websites. All of them handle rotas or hours tracking, often both. What changes from one plan to the next: clocking in on a phone or a tablet, leave, the export to payroll and the way the price is counted, per month, per location or per employee.',
    productColumnLabel: 'Software',
    coverageColumnLabel: 'What it handles',
    priceColumnLabel: 'Public price',
    products: [
      {
        name: 'Shiftbase',
        coverage:
          'Rotas and hours entered by employees then approved, mobile app, up to 15 employees (Free); clocking in on a phone, computer or tablet, leave and absences, shift swaps, export of hours to payroll in Excel or CSV (Basic); automatic scheduling and clocking in limited to a GPS zone (Premium)',
        price: 'Free to €75 per month',
        priceCondition:
          'Excl. or incl. VAT not stated; Free up to 15 employees, Basic €30 with 6 employees included then €4 per extra employee, Premium €75 with 12 included then €5.25; 10% less paid yearly; Enterprise on request; cancel at any time; 14-day trial',
      },
      {
        name: 'Planday',
        coverage:
          'Rotas, simple time tracking, working time rules and alerts, basic payroll report (Starter); advanced scheduling, leave and absences, payroll reports and integrations, API (Plus)',
        price: '€2.99 or €4.99 per user per month',
        priceCondition:
          'Excl. or incl. VAT not stated; Starter from 5 users, cancel at any time; Plus from 10 users, with a €25 subscription fee per month on top; Pro plan on quote; 30-day trial, no credit card',
      },
      {
        name: 'Combo',
        coverage:
          'Shared rotas, hours tracking, planned and worked overtime, compensatory rest, alerts on the collective agreement, rotas sent by text message, export to payroll, link with the till (Time); attendance sheets signed online, advanced leave and absences, working time modulation (People); time clock as an option',
        price: '€68 or €89 per location per month',
        priceCondition:
          '“From” prices, excl. or incl. VAT and commitment not stated; time clock option, €2 per employee per month; free trial, length not stated',
      },
      {
        name: 'Skello',
        coverage:
          'Rotas shared with the teams, time and absence tracking, payroll variables calculated (Planning); time clock on a tablet and a phone, with geolocation when clocking in (Badgeuse); both in the Duo plan; employee app for leave, replacements and shift swaps; link with the till',
        price: '€59 to €129 per month',
        priceCondition:
          '“From” prices, excl. or incl. VAT and number of employees covered not stated: Badgeuse €59 or €89, Planning €79 or €109, Duo €99 or €129; 10% off with a yearly commitment; custom plan from 200 to 10,000 employees; 14-day trial',
      },
      {
        name: 'Eurécia',
        coverage:
          'Modular HR software: HR portal (records, documents, e-signature), leave and absences, time and activities (daily, weekly or monthly timesheets, to prepare payroll), rotas shared with the teams',
        price: '€4.20 to €11.20 per user per month',
        priceCondition:
          'Excl. VAT, Business plan, 11 to 500 employees: HR portal €4.20, then €3.50 per added module (time and activities, scheduling, leave and absences), i.e. €11.20 with time and scheduling, according to the page’s price simulator; sold in packs of 10 users, sliding scale; Starter plan (1 to 10 employees) through your accountant, no price shown; 30-day trial',
      },
      {
        name: 'Lucca',
        coverage:
          'Timesheets (working time declarations), absences (leave and sick leave), Silae and Yeap payroll connectors; neither rotas nor time clock in the price list',
        price: '€3.00 excl. VAT per employee per month',
        priceCondition:
          'Prices given for a company of more than 100 employees: timesheets €3.00, absences €3.11, payroll connectors €0.61 excl. VAT per employee per month; set-up fees (audit, configuration, training) on top; no minimum commitment',
      },
      {
        name: 'Kelio',
        coverage:
          'Time and leave management, clocking in on a computer, tablet or phone, employee portal (simple time and attendance); shared work schedules (advanced time and attendance and scheduling); scheduling by position, 3-shift work and modulation, reviews and skills (modular HR software); physical time clocks as an option',
        price: '€3.05 to €11.60 per employee per month',
        priceCondition:
          '“From” prices excl. VAT for 50 employees, given as indicative by the publisher; €1.75 to €4.99 for 200 employees; deployment, project management and time clocks not included; 3-year commitment, then renewed from year to year; free demo',
      },
    ],
    calloutEmphasizedIntro: 'Before signing:',
    calloutText:
      'run a real week through the software. The rota of a team with a part-timer and a replacement found the day before, an employee clocking in from the field, a 41-hour week with its overtime at 25%, a sick leave, then the month’s export to payroll, with nothing retyped.',
    calloutFootnote: 'Prices checked on 6 December 2026 on the publishers’ pricing pages. Non-exhaustive list.',
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'France in 2026',
    title: 'Hours, breaks, time clocks, part-time work: what your time tracking software must track in France in 2026',
    intro:
      'In France, counting each employee’s hours, maximum working hours, keeping the records, time clocks, the notice for changing a rota, overtime: working time rules go through your rotas and your hours records. Good software checks them for you.',
    facts: [
      {
        contextLabel: 'Every day, every week',
        title: 'Each employee’s hours, counted',
        text: 'When your employees do not all work the same posted collective schedule, each one’s working time is counted every day, by recording by any means their start and end times or the number of hours worked, and every week, with a summary of their hours.',
        sourceName: WORKING_TIME_DAILY_RECORD_SOURCE.name,
        sourceUrl: WORKING_TIME_DAILY_RECORD_SOURCE.url,
      },
      {
        contextLabel: '10 h a day, 48 h a week',
        title: 'Maximum working hours and the break',
        text: 'A full-time employee works no more than 10 hours a day, save for a waiver (12 hours at most), nor more than 48 hours in a single week or 44 hours on average over 12 consecutive weeks. Once the day’s work reaches 6 hours, they are entitled to a break of at least 20 consecutive minutes.',
        sourceName: MAXIMUM_WORKING_HOURS_SOURCE.name,
        sourceUrl: MAXIMUM_WORKING_HOURS_SOURCE.url,
      },
      {
        contextLabel: 'For one year',
        title: 'Hours records, kept for the labour inspectorate',
        text: 'The documents used to count each employee’s hours remain available to the labour inspectorate for one year, or for the whole reference period when working time is organised over more than a year. For employees on a yearly number of working days (forfait jours), the records are kept for three years.',
        sourceName: WORKING_TIME_RECORDS_RETENTION_SOURCE.name,
        sourceUrl: WORKING_TIME_RECORDS_RETENTION_SOURCE.url,
      },
      {
        contextLabel: 'According to the CNIL',
        title: 'Time clocks: no biometrics, no photo at each clock-in',
        text: 'A working-hours control system is allowed if it remains proportionate. The CNIL, the French data protection authority, considers a biometric system (fingerprint, facial recognition) or a photo taken at each clock-in excessive for tracking working hours. Staff representatives should be informed or consulted before it is set up, and each employee is told its purpose, how long the data is kept and their rights.',
        sourceName: TIME_CLOCK_PRIVACY_SOURCE.name,
        sourceUrl: TIME_CLOCK_PRIVACY_SOURCE.url,
      },
      {
        contextLabel: 'Part-time work',
        title: 'A rota change announced 7 working days ahead',
        text: 'For a part-time employee, any change in how their hours are spread across the days of the week or the weeks of the month is notified to them at least 7 working days in advance, failing a collective agreement. A company or industry agreement can shorten this notice, never below 3 working days.',
        sourceName: PART_TIME_CHANGE_NOTICE_SOURCE.name,
        sourceUrl: PART_TIME_CHANGE_NOTICE_SOURCE.url,
      },
      {
        contextLabel: '+25% then +50%',
        title: 'Overtime, counted week by week',
        text: 'Hours worked beyond 35 hours in the week are overtime, counted week by week. Without a company or industry agreement setting other rates, the first 8 are paid 25% more, the following ones 50% more.',
        sourceName: OVERTIME_RATE_SOURCE.name,
        sourceUrl: OVERTIME_RATE_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'What a custom tool does not replace:',
    calloutText:
      'your payroll software, nor the work of your accountant or your payroll provider. The tool prepares the month’s hours, absences and overtime and sends them over (export or connection); payslips are still made where they are made today.',
  },
  freeTemplate: {
    anchorId: 'template',
    eyebrow: 'Free template',
    title: 'A timesheet ready to fill in, as PDF or Excel',
    description:
      'Before software, or in the meantime: one sheet per employee and per week, with each day’s arrival, break and departure, and a monthly summary for payroll. In French: the PDF is printed and filled in by hand; the Excel file calculates the hours of the day, the week’s total and overtime at 25% and 50%.',
    items: [
      'Weekly timesheet: arrival, break start and end, departure, hours of the day, absences (paid leave, sickness, RTT day, public holiday) and signatures of the employee and the manager',
      'Monthly summary: normal hours, overtime per rate, absences with their code and, in the Excel file, a payroll summary',
      'Excel checks: missing time, a day over 10 h, a break under 20 minutes once work reaches 6 h, a warning above 48 h in the week',
    ],
    downloads: [
      {
        label: 'Download the PDF template',
        href: TIME_TRACKING_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: TIME_TRACKING_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, calculated hours, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your business and your collective agreement. It does not replace the advice of a lawyer or of your payroll provider.',
    pageLinkLabel: 'See the template page',
    pageLinkRouteName: TIME_CLOCK_SHEET_TEMPLATE_ROUTE_NAME,
  },
  comparison: {
    eyebrow: 'The three options',
    title: 'Off-the-shelf software, an extension or a custom tool?',
    intro:
      'Each one has its place. The test points you in a direction; this table shows what you gain and what you accept with each one.',
    criterionLabel: 'Criterion',
    columns: ['Off-the-shelf software', 'Off-the-shelf software + extension', 'Custom tool'],
    rows: [
      {
        label: 'Price',
        cells: [
          {
            state: 'yes',
            text: 'Free to €129 per month, or €2.99 to €11.60 per employee per month, depending on the publisher and the plan',
          },
          { state: 'partial', text: 'Your subscription, plus €2,500 to €7,000 paid once' },
          { state: 'partial', text: '€5,000 to €15,000 paid once, plus €100 to €300 per month for maintenance' },
        ],
      },
      {
        label: 'Rotas, clocked hours, leave',
        cells: [
          { state: 'yes', text: 'Included, sometimes in two separate plans' },
          { state: 'yes', text: 'Stay in your current software' },
          { state: 'yes', text: 'Designed around your working hours, your teams and your sites' },
        ],
      },
      {
        label: 'From clocked hours to payroll, with nothing retyped',
        cells: [
          { state: 'partial', text: 'Export to payroll depending on the plan, sometimes as an option' },
          { state: 'yes', text: 'The extension prepares the payroll items that are missing' },
          { state: 'yes', text: 'One tool, from the rota to the payroll items' },
        ],
      },
      {
        label: 'Your rules: collective agreement, cycles, part-time work, bonuses',
        cells: [
          { state: 'partial', text: 'Within the settings the publisher provides' },
          { state: 'yes', text: 'For the points the extension adds' },
          { state: 'yes', text: 'Designed around the way you work' },
        ],
      },
      {
        label: 'Getting started',
        cells: [
          { state: 'yes', text: 'A few days' },
          { state: 'partial', text: '2 to 6 weeks' },
          { state: 'partial', text: '5 to 20 weeks, in stages' },
        ],
      },
      {
        label: 'Your data',
        cells: [
          { state: 'partial', text: 'With the publisher, export depending on the software' },
          { state: 'partial', text: 'Split between the two tools' },
          { state: 'yes', text: 'Yours, code included' },
        ],
      },
    ],
    rowsShownOnSmallScreens: TIME_TRACKING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: TIME_TRACKING_PAGE_PROJECT_SLUG,
    screenshotUrl: TIME_TRACKING_PAGE_SCREENSHOT_URL,
    showBrowserFrame: true,
    eyebrow: 'Already built',
    title: 'Time-tracking software, already in production',
    description:
      'Gest-Time is the working-time software I built from scratch at Kodeva, during my work-study years. Teams enter their hours by project or job site on a tablet, and managers approve them every week; the report shows each employee’s hours, absences and travel time, week by week. It is a working-time tracking tool, the very subject of this page.',
    highlights: [
      'Hours entered by project or job site, designed for tablets',
      'Weekly approval, alerts on missing hours',
      'Reporting by project, Excel and PDF exports',
    ],
    linkLabel: 'See the Gest-Time project',
    imageAlt: 'Gest-Time report: hours, absences and travel time by employee and by week, with Excel export',
    browserBarCaption: 'Gest-Time · hours report by employee',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Time tracking and scheduling software: your questions',
    questions: [
      {
        question: 'How much does time tracking and scheduling software cost in France?',
        answer:
          'It depends on how the publisher counts. Per month: Shiftbase has a free plan up to 15 employees, then €30 or €75 per month with 6 or 12 employees included, and Skello shows €59 to €129 per month. Per location: Combo, €68 or €89 per month. Per employee per month: Planday €2.99 or €4.99, Eurécia €4.20 excl. VAT for the HR portal and €11.20 excl. VAT with time and scheduling, Kelio €3.05 to €11.60 excl. VAT for 50 employees, Lucca €3.00 excl. VAT for timesheets above 100 employees (prices checked on 6 December 2026). A custom extension costs €2,500 to €7,000 paid once, a complete tool €5,000 to €15,000, then €100 to €300 per month for maintenance.',
      },
      {
        question: 'Do you need scheduling software, time tracking software, or both?',
        answer:
          'The rota says who should work and when; time tracking says who actually worked, and for how many hours. With both, the software compares planned and actual hours and works out overtime. Some publishers sell them separately: at Skello, Planning from €79 per month, Badgeuse (time clock) from €59, both from €99; at Kelio, the first level manages time without scheduling. Shiftbase brings both together from the Basic plan, and Combo offers the time clock as an option.',
      },
      {
        question: 'Is a time clock compulsory in France?',
        answer:
          'Not as such: the French Labour Code requires counting hours, not a device. When your employees do not all work the same posted collective schedule, each one’s working time is counted every day, by recording by any means their start and end times or the number of hours worked, and every week, with a summary (article D3171-8). A signed timesheet, a spreadsheet, a time clock or software will do. If hours are counted by an automatic recording system, it must be reliable and tamper-proof (article L3171-4).',
      },
      {
        question: 'Can employees clock in with their phone?',
        answer:
          'Yes, several of the tools compared here offer it: Shiftbase (clocking in on a phone, computer or tablet from the Basic plan, limited to a GPS zone in Premium), Skello (time clock on a tablet and a phone, with geolocation when clocking in), Kelio (clocking in on a computer, tablet or smartphone, included in the subscription). The CNIL’s rules apply to any working-hours control system: it remains proportionate, its data is used for that purpose only and not to track movements on the premises, staff representatives should be informed or consulted before it is set up, and each employee is told its purpose, how long the data is kept and their rights.',
      },
      {
        question: 'Is a fingerprint time clock allowed?',
        answer:
          'Not to check working hours. The CNIL considers a biometric system (fingerprint, facial recognition), like a photo taken at each clock-in, excessive for tracking working hours: it goes against the data minimisation principle (page updated on 17 June 2026). Biometrics remain possible for access to premises, as a last resort: the employer shows that a badge or a code is not enough, prefers a template stored on an individual medium and carries out an impact assessment. A badge reader installed for the security of the premises cannot be used to check working hours. To clock in, a badge, a code or an app without biometrics will do.',
      },
      {
        question: 'How long should hours records be kept?',
        answer:
          'One year for the labour inspectorate: the documents that count each employee’s hours remain available to it for one year, or for the whole reference period if working time is organised over more than a year, and three years for employees on a yearly number of working days (article D3171-16). The CNIL states that clock-in data used to track working time can be archived for up to 5 years, and that access logs to the premises should be deleted after 3 months. In a dispute over hours, the employer must give the judge the evidence of the hours actually worked (article L3171-4): keep complete records.',
      },
      {
        question: 'Is there free time tracking software?',
        answer:
          'Yes. Jibble calls its plan free for life, for an unlimited number of users, with clocking in on a phone and on the web and basic timesheets. Shiftbase is free up to 15 employees for rotas and hours entered by hand; clocking in and out starts with the Basic plan (€30 per month). Others can be tried without paying: 30 days at Planday and Eurécia, 14 days at Skello and Shiftbase. To start without software, the free timesheet on this page (PDF to print and Excel file that calculates hours and overtime, in French) gets a small team by.',
      },
      {
        question: 'How is overtime counted in France?',
        answer:
          'Week by week: overtime is counted per week (article L3121-29), beyond the legal working week of 35 hours. Without a company or industry agreement setting other rates, the first 8 hours are paid 25% more and the following ones 50% more (article L3121-36). A 45-hour week therefore gives 8 hours at 25% and 2 hours at 50%. Good software calculates them from clocked hours and exports them for payroll; the Excel timesheet on this page does it too.',
      },
      {
        question: 'What notice is needed to change a part-time employee’s rota?',
        answer:
          'Failing a collective agreement, any change in how their hours are spread across the days of the week or the weeks of the month is notified to them at least 7 working days in advance (article L3123-31). A company or industry agreement can shorten this notice, never below 3 working days, and provides compensation for the employee below 7 working days (article L3123-24). If their contract did not provide for these changes, refusing them is not misconduct (Code du travail numérique, the French labour ministry’s website). Good scheduling software keeps the date of each change and notifies the employee.',
      },
      {
        question: 'Which rules must a rota follow in France?',
        answer:
          'For a full-time employee: no more than 10 hours of work a day, save for a waiver, nor more than 48 hours in a single week or 44 hours on average over 12 weeks; a break of at least 20 consecutive minutes once the day’s work reaches 6 hours; at least 11 consecutive hours of rest between two working days (Service-Public.fr, pages checked on 25 September 2025 and 20 September 2023). Your collective agreement can add its own rules. Several publishers announce checks: Planday alerts on working time rules from the Starter plan, Combo alerts on the collective agreement, Skello a rota check (overtime, daily span and working time).',
      },
      {
        question: 'Can our Excel rotas be moved over?',
        answer:
          'If your rotas, employees and hours records are in Excel, I import them into the new tool; it is planned in the quote. For off-the-shelf software, ask before signing whether it imports your employees and rotas from an Excel or CSV file, and whether it exports your hours the day you change software.',
      },
    ],
  },
  relatedArticles: {
    title: 'Read next',
    slugs: TIME_TRACKING_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: 'Not sure which tool suits your team?',
    description:
      'Tell me about your team, your working hours and your current tools in a few lines. I reply within 24 hours, and if off-the-shelf software is enough for you, I will tell you.',
    button: 'Discuss my project',
  },
}
