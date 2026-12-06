import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  ANNUAL_CLOSURE_SOURCE,
  INTERNAL_MEMO_TEMPLATE_DOCX_PATH,
  INTERNAL_MEMO_TEMPLATE_PDF_PATH,
  INTERNAL_MEMO_TEMPLATE_UPDATED_AT,
  INTERNAL_MEMO_TEMPLATE_XLSX_PATH,
  SAFETY_INSTRUCTIONS_SOURCE,
  WORK_RULES_FILING_REMOVED_SOURCE,
  WORK_RULES_MEMO_SOURCE,
  WORK_RULES_PROCEDURE_SOURCE,
} from '~/core/constants/freeTemplates/internalMemo/pageShared'
import { EMPLOYMENT_CONTRACT_CHANGE_SOURCE } from '~/core/constants/freeTemplates/jobDescription/pageShared'

export const INTERNAL_MEMO_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Internal memo: free French template (Word, Excel, PDF)',
    description:
      'Internal memo (note de service) for employers in France: free French template in Word, PDF and Excel, with 3 written examples and a register of memos.',
    inLanguage: 'en',
    schemaAbout:
      'French internal memo and information note template to fill in, with three written examples and a register of memos',
  },
  breadcrumbLabel: 'Internal memo',
  shareImage: {
    titleLines: ['Internal memo', 'free French template'],
    highlight: 'Internal memo',
    subtitle: 'Internal memo in Word, PDF and Excel, with three written examples and the register of memos',
    badge: 'Free, no sign-up',
    icon: 'fileText',
    alt: 'Free French internal memo template: memo to fill in and three examples in Word, PDF and Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Internal memo',
    titleAfter: ': free French template, Word, PDF and Excel (+ 3 written examples)',
    reassurances: ['Memo to fill in + 3 examples', 'Register and signatures calculated', 'No sign-up, no email'],
    aboutTitle: 'About the template',
    description:
      'An internal memo (note de service), written in French for employers in France, tells staff what changes or what applies: a closure, new working hours, a safety instruction. This template is written for the owner of a small business who wants a clear, dated memo that reaches everyone, and wants to know when it becomes a rule with formalities to follow. Page 1 is the memo to fill in, page 2 gives three written examples and the memo on those formalities; the Excel file adds the register of memos and an acknowledgement sheet.',
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. Before writing the examples, I read on the Code du travail numérique and Service-Public what French labour law says about internal memos, work rules and their filing with the labour court registry, removed in May 2026.',
    updatedAt: INTERNAL_MEMO_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For tradespeople, shopkeepers, service businesses and associations in France that employ staff. Three files in French, no form to fill in: the Word file can be edited freely, the PDF prints, the Excel file keeps the register of memos and counts the signatures.',
    files: [
      {
        label: 'Download the PDF template',
        href: INTERNAL_MEMO_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: INTERNAL_MEMO_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, status calculated, in French',
      },
      {
        label: 'Download the Word version',
        href: INTERNAL_MEMO_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your business and your collective agreement. The examples are written for a fictitious company and set no rule. It is not legal advice: for a specific case, ask a lawyer.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'A memo to fill in, three written examples and, in the Excel file, the register of memos',
    intro:
      'The PDF and the Word file hold two A4 pages: the blank memo on the front, the examples and the memo on formalities on the back. The Excel file holds the memo on screen and adds two sheets paper cannot do: the register of all your memos with their status, and an acknowledgement sheet that counts the signatures.',
    documents: [
      {
        title: 'Internal memo to fill in',
        format: 'Page 1 of the PDF and Word file, “Note de service” sheet of the Excel file',
        items: [
          'Header: company, site or department, memo number and date, and two boxes, “note de service” (memo) or “note d’information” (information note)',
          'Issuer and position, recipients (all staff, a department, a site or named people), copy, temporary workers and outside contractors concerned or not',
          'Subject in one line, then three boxes for the nature of the memo: it informs, it gives a one-off or organisational instruction, or it sets a general and permanent rule',
          'The text, the attached documents and the person to ask questions',
          'Application (from when, until when, which memo it replaces) and distribution: posting, hand delivery against signature, email, intranet or reading at a meeting, with the date',
          'A frame for the formalities of a general and permanent rule, with an “emergency” box; in the Excel file, the earliest possible date of entry into force is calculated and a message says what is missing',
        ],
      },
      {
        title: 'Three written examples and the memo on formalities',
        format: 'Page 2 of the PDF and Word file',
        items: [
          'Annual closure and leave dates: three weeks in August, the return date, what happens when accrued leave is not enough, the deadline for other requests and the on-call service',
          'Change of working hours: a half-hour shift with the same working time, the corrected collective timetable posted, the case of part-time staff',
          'Reminder of safety instructions: five instructions already in force, handed out against signature and read at a meeting, temporary workers included',
          'Under each example, a “Ce que dit la règle” line (what the rule says) with its source; the examples are written for a fictitious company, “Entreprise Exemple”',
          'The memo: when a memo counts as work rules, the formalities in order, the emergency case and what a memo cannot impose',
        ],
      },
      {
        title: 'Register of memos and acknowledgement',
        format:
          '“Registre des notes” and “Prise de connaissance” sheets of the Excel file, with no equivalent in the PDF',
        items: [
          'Register: one row per memo with its number, date, subject, recipients, nature, means and date of distribution, date of entry into force and the memo it replaces',
          'A calculated status: upcoming, in force, ended, replaced as soon as a newer memo cites it, or what is missing (duplicate number, sending to the labour inspectorate, one-month wait not respected)',
          'At the top of the register, the number of memos in force, upcoming, replaced or ended, and to complete',
          'Acknowledgement: you type a memo number, its subject and date come from the register; 40 rows for the name, department, date handed over, date signed and signature',
          'The number of people listed, of signatures collected and of signatures missing is calculated, with the share already signed',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'Write an internal memo in four steps',
    intro:
      'The PDF is filled in by hand, the Word and Excel files on screen. Before writing, ask yourself one question: does this memo inform, or does it impose a lasting rule? The answer decides the formalities.',
    steps: [
      {
        label: 'Step 1',
        title: 'One memo, one topic, a clear subject',
        description:
          'Number the memo (2027-03: the year, then the order), date it and write the subject like a headline: “Closure of the company from 2 to 20 August”. Tick “note d’information” when it asks for nothing, “note de service” when it gives an instruction. Two topics make two memos.',
      },
      {
        label: 'Step 2',
        title: 'Say what changes, for whom, from when',
        description:
          'The text answers four questions: what changes or what applies, who is concerned (temporary workers and outside contractors included or not), from when, and what each person must do. Short sentences, one idea per paragraph, in French: in France, a document with obligations for the employee is written in French, and translations may go with it.',
      },
      {
        label: 'Step 3',
        title: 'Check whether the memo sets a lasting rule',
        description:
          'A one-off instruction (closure, working hours, procedure) is distributed and applies. A general and permanent health, safety or discipline obligation follows the formalities of the work rules (règlement intérieur): opinion of the CSE (works council) if there is one, distribution, sending to the labour inspectorate, entry into force at least one month later. The frame at the bottom of page 1 is there to note these dates.',
      },
      {
        label: 'Step 4',
        title: 'Distribute, have it signed, keep a record',
        description:
          'Post the memo where staff see it, send it by email or hand it over against signature, and note the date. Enter it in the Excel register: it tells you which memos are in force and which have been replaced. For a safety instruction, the acknowledgement sheet keeps a record of who received it.',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What the French rules require',
    title: 'What French labour law says about an internal memo',
    intro:
      'An internal memo is first a communication tool; it becomes a rule when it imposes a lasting obligation. Six French rules frame it; they summarise the texts read on the day of the update and replace neither your collective agreement nor a lawyer’s advice.',
    facts: [
      {
        contextLabel: 'French Labour Code, L1321-5',
        title: 'A lasting rule counts as work rules',
        text: 'A memo with general and permanent obligations on health and safety or discipline is not mere information: if the company has work rules (règlement intérieur), it becomes an addition to them, and in every case it follows the same rules. The one exception is an emergency: a health or safety obligation may then apply at once, provided it is sent immediately and at the same time to the secretary of the CSE (works council) and to the labour inspectorate.',
        sourceName: WORK_RULES_MEMO_SOURCE.name,
        sourceUrl: WORK_RULES_MEMO_SOURCE.url,
      },
      {
        contextLabel: 'Work rules formalities',
        title: 'CSE opinion, distribution, inspectorate, then one month',
        text: 'These formalities apply in every company, whatever its headcount. The memo is submitted to the opinion of the CSE if there is one, brought to the attention of staff by any means (posting, intranet) and sent in 2 copies to the labour inspectorate. It comes into force at least one month after distribution. Without these formalities, it may not be enforceable against employees, and in a dispute it is up to the employer to prove they were carried out.',
        sourceName: WORK_RULES_PROCEDURE_SOURCE.name,
        sourceUrl: WORK_RULES_PROCEDURE_SOURCE.url,
      },
      {
        contextLabel: 'Law of 26 May 2026',
        title: 'No more filing with the labour court',
        text: 'The work rules, and therefore their additions, also had to be filed with the registry of the conseil de prud’hommes (labour court). Law no. 2026-403 of 26 May 2026 on simplifying economic life (article 5) removed this step. What remains is the CSE opinion, distribution to staff and sending to the labour inspectorate: a template that still mentions the court registry predates it.',
        sourceName: WORK_RULES_FILING_REMOVED_SOURCE.name,
        sourceUrl: WORK_RULES_FILING_REMOVED_SOURCE.url,
      },
      {
        contextLabel: 'French Labour Code, L4122-1',
        title: 'Safety instructions come from the employer',
        text: 'Each employee takes care of their own health and safety, and that of the people affected by their actions, according to their training and following the employer’s instructions. These instructions set, where the nature of the risks justifies it, how to use work equipment, protective gear and hazardous substances, and are adapted to the tasks. A reminder memo makes them visible; a new, general and permanent instruction goes through the work rules formalities.',
        sourceName: SAFETY_INSTRUCTIONS_SOURCE.name,
        sourceUrl: SAFETY_INSTRUCTIONS_SOURCE.url,
      },
      {
        contextLabel: 'Closure for leave',
        title: 'At least one month’s notice before a closure',
        text: 'The employer may close the business during the holidays without the employees’ consent, after the opinion of the CSE if there is one. Employees are told at least one month in advance, by any means; without this notice, the closure does not count as paid leave and lost wages must be compensated. The annual closure does not exceed 24 working days (jours ouvrables). The example on page 2 announces it five months ahead.',
        sourceName: ANNUAL_CLOSURE_SOURCE.name,
        sourceUrl: ANNUAL_CLOSURE_SOURCE.url,
      },
      {
        contextLabel: 'Change of working hours',
        title: 'Rearranging hours, yes; changing their nature, no',
        text: 'Rearranging working hours is a mere change in working conditions: the employee cannot refuse it. Switching from fixed to variable hours, from continuous to split hours, or from day to night work, on the other hand, touches an essential element of the contract and needs the employee’s consent, like any change to the working time set in the contract. The example on page 2 therefore moves the workshop by half an hour, with the same working time.',
        sourceName: EMPLOYMENT_CONTRACT_CHANGE_SOURCE.name,
        sourceUrl: EMPLOYMENT_CONTRACT_CHANGE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Internal memo: your questions',
    questions: [
      {
        question: 'Is the internal memo template really free?',
        answer:
          'Yes. The Word, PDF and Excel files download without sign-up or email address, and you can edit, print and reuse them as much as you want. The only trade-off: a “template by Dibodev” line in the footer, which you may remove.',
      },
      {
        question: 'Note de service, note d’information, note interne: what is the difference?',
        answer:
          'Usage tells them apart: the note de service (internal memo) gives an instruction or an arrangement to apply, the note d’information (information note) carries news without asking anything, and note interne (internal note) means either. The French Labour Code does not stop at the title: its article L1321-5 covers “memos or any other document” with general and permanent obligations. An information note that imposes a lasting safety rule therefore follows the same formalities as a memo.',
      },
      {
        question: 'Do you have an example of an internal memo?',
        answer:
          'Three, on page 2 of the PDF and Word file, written for a fictitious company: the annual closure of the business in August, a change of workshop hours and a reminder of safety instructions. Each shows the header, subject, text, date of application and signature, and a line says what the rule requires for that topic. Replace the dates, hours and places with yours.',
      },
      {
        question: 'Does an internal memo carry the weight of the work rules?',
        answer:
          'Yes, when it contains general and permanent obligations on health and safety or discipline: if the company has work rules, it becomes an addition to them. It then follows their formalities in every company, whatever its headcount: opinion of the CSE if there is one, distribution, 2 copies sent to the labour inspectorate, entry into force at least one month later. The work rules themselves are compulsory only from 50 employees, a headcount reached for 12 consecutive months.',
      },
      {
        question: 'Must an internal memo be signed by staff?',
        answer:
          'Employees’ signatures are not among the work rules formalities, which require the CSE opinion, distribution and sending to the labour inspectorate. In a dispute, however, the employer must prove these formalities were carried out, distribution included: handing the memo over against signature keeps a record. The “Prise de connaissance” sheet of the Excel file counts the signatures; signing there means “I have received and read this memo”, not “I agree”.',
      },
      {
        question: 'How do I write a memo about leave?',
        answer:
          'Give the exact dates of the closure and of the return, say which leave these days are taken from and what happens for those who do not have enough, then the deadline for other requests. In France, a closure for leave is announced at least one month ahead, by any means, after the opinion of the CSE if there is one. The leave period is made known to employees at least two months before it opens, and each employee is told their order of departure one month before leaving. For individual requests, use the leave request, another free template on the site.',
      },
      {
        question: 'How do I announce a change of working hours by memo?',
        answer:
          'Say what changes, from when and for whom, and whether working time stays the same. Rearranging hours is a change in working conditions the employee cannot refuse; switching from fixed to variable, continuous to split or day to night hours needs the consent of each employee concerned. When the team follows a collective timetable, the corrected timetable is posted before it applies and a copy sent to the labour inspectorate: the weekly schedule, another free template on the site, has a frame for this.',
      },
      {
        question: 'How does the Excel version work?',
        answer:
          'Three sheets. “Note de service”: you fill in the memo, and for a general and permanent rule the earliest date of entry into force is calculated, with a message saying what is missing. “Registre des notes”: one row per memo, and the status says whether it is upcoming, in force, ended or replaced. “Prise de connaissance”: you type a memo number, list the people, and the number of signatures counts itself.',
      },
      {
        question: 'And when the memos multiply?',
        answer:
          'A few memos a year fit in the register. When they mostly announce hours, closures and leave, and each change is copied into the schedule and then into the timesheets, paper no longer keeps up. The test “Which scheduling and time tracking software?” tells you in six questions which one to choose, with the prices of the software on the French market.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When every change of hours or leave goes out as a memo, is then copied by hand into the schedule and the timesheets, and nobody knows any more which version is right, a tool that publishes the timetable, has it signed and links it to time tracking saves you from retyping everything. Describe your organisation to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Compare scheduling and time tracking software',
  },
}
