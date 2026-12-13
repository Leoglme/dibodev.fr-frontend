import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  ATTENDANCE_CERTIFICATE_TEMPLATE_DOCX_PATH,
  ATTENDANCE_CERTIFICATE_TEMPLATE_PDF_PATH,
  ATTENDANCE_CERTIFICATE_TEMPLATE_UPDATED_AT,
  ATTENDANCE_CERTIFICATE_TEMPLATE_XLSX_PATH,
  FALSE_CERTIFICATE_PENALTY_SOURCE,
  FUNDED_TRAINING_EVIDENCE_SOURCE,
  INTERNSHIP_CERTIFICATE_MODEL_SOURCE,
  INTERNSHIP_HOST_DUTIES_SOURCE,
  MANDATORY_TRAINING_WORKING_TIME_SOURCE,
} from '~/core/constants/freeTemplates/attendanceCertificate/pageShared'
import { NBSP } from '~/core/constants/typography'

export const ATTENDANCE_CERTIFICATE_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Certificate of attendance: free French template (Word, PDF)',
    description:
      'Certificate of attendance for a training course, meeting, event or internship in France: free French template in Word, PDF and Excel, hours calculated.',
    inLanguage: 'en',
    schemaAbout:
      'French certificate of attendance template for a training course, meeting or event, with an end-of-internship certificate and a register of certificates',
  },
  breadcrumbLabel: 'Certificate of attendance',
  shareImage: {
    titleLines: ['Certificate of attendance', 'free French template'],
    highlight: 'Certificate of attendance',
    subtitle: 'Attendance and internship certificates in Word, PDF and Excel, with the hours calculated',
    badge: 'Free, no sign-up',
    icon: 'clipboard',
    alt: 'Free French certificate of attendance template: training, meeting or internship certificate in Word, PDF and Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Certificate of attendance',
    titleAfter: `: free French template, Word, PDF and Excel (+${NBSP}internship certificate)`,
    reassurances: ['Attendance + internship', 'Hours and duration calculated', 'No sign-up, no email'],
    aboutTitle: 'About the template',
    description: `A participant asks you for proof that they attended your training course, meeting or day: for their employer, their file or their hours. This template (attestation de présence), in French and based on French law, is written for the organiser who signs it and wants to certify only what they can prove: dates, hours, full or partial attendance. Page 1 is the certificate of attendance, page${NBSP}2 the end-of-internship certificate that the host organisation must hand over; the Excel file calculates the hours and keeps the register of certificates issued.`,
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. Before writing this template, I read what Service-Public says about internship certificates and internship length, and what the French Labour Code says about funded and mandatory training.',
    updatedAt: ATTENDANCE_CERTIFICATE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For trainers, training organisations, businesses running a meeting, a day or a seminar, and those hosting an intern in France. Three files in French, no form to fill in: the Word file can be edited freely, the PDF prints, the Excel file counts the hours.',
    files: [
      {
        label: 'Download the PDF template',
        href: ATTENDANCE_CERTIFICATE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: ATTENDANCE_CERTIFICATE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 2 sheets, hours calculated, in French',
      },
      {
        label: 'Download the Word version',
        href: ATTENDANCE_CERTIFICATE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your business. If a funding body pays for your training, it may ask for its own document: check beforehand. It follows French law and is not legal advice: for a specific case, ask a lawyer.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'A certificate of attendance, an internship certificate and, in the Excel file, the hours calculated',
    intro:
      'The PDF and the Word file hold two A4 pages: the certificate of attendance on the front, the internship certificate and a memo on the back. The Excel file does the sums paper cannot: the length of each day, the total, the attendance rate and the register of all certificates issued.',
    documents: [
      {
        title: 'Certificate of attendance',
        format: 'Page 1 of the PDF and the Word file, “Attestation” sheet of the Excel file',
        items: [
          'Header: organiser, certificate number and date, reference of the agreement, quote or file',
          'The event: training, meeting, event, workshop or other, its title, who leads it, on site or remote, the place and a box for the programme',
          'The participant, their job title, company and status',
          'A ten-day table: morning and afternoon, from what time to what time, length, and a column for late arrivals, early departures and absences',
          'Total hours against planned hours, then the certificate wording with two boxes, full or partial attendance, and the record the organiser keeps',
          'Signature and stamp, and a reminder of what an inaccurate certificate risks',
        ],
      },
      {
        title: 'Internship certificate and memo',
        format: 'Page 2 of the PDF and the Word file',
        items: [
          'The headings of the Service-Public model: host organisation, intern, course followed and school, start and end dates',
          'Total effective duration, with the conversion: hours of presence, days (7 hours = 1 day), months (22 days = 1 month)',
          'The total gratification paid, or “sans objet” (not applicable)',
          'An optional box for the tasks given to the intern',
          'A four-point memo: what a certificate proves, funded training, mandatory training and internships',
        ],
      },
      {
        title: 'Hours calculated and register of certificates',
        format: '“Attestation” and “Registre des attestations” sheets of the Excel file',
        items: [
          'You type start and end times; the length of each day and the total are calculated, with the attendance rate and a warning for partial attendance',
          'At the bottom, an intern’s hours of presence convert into days and months',
          'The register keeps one line per certificate issued (participant, event, dates, planned and attended hours, date issued, record kept)',
          'At the top of the register: number of certificates, total hours, partial attendances and certificates without a record kept',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'Issuing a certificate of attendance in four steps',
    intro:
      'The PDF is filled in by hand, the Word and Excel files on screen. One simple rule guides the rest: certify only what a record kept during the event can prove.',
    steps: [
      {
        label: 'Step 1',
        title: 'Have a sheet signed during the event',
        description:
          'The certificate rests on a record kept at the time: an attendance sheet signed by participants at each session, or the connection log of a remote session. Without it, you certify from memory. The attendance list and the training sign-in sheet are two other free templates on the site.',
      },
      {
        label: 'Step 2',
        title: 'Copy the real hours',
        description:
          'Write down, day by day, the real arrival and departure times, not those of the programme. In the Excel file, the total is calculated and compared with the planned hours; a late arrival or early departure goes in the “Observation” column.',
      },
      {
        label: 'Step 3',
        title: 'Tick full or partial, then sign',
        description:
          'Tick “sur toute la durée prévue” (full attendance) only if the total says so. State the record you keep, sign with your name and job title, and add the stamp. One certificate per participant.',
      },
      {
        label: 'Step 4',
        title: 'Hand it over and keep a record',
        description: `Give the certificate to the participant and log it in the Excel register, with the date issued and the record kept. For an intern, fill in page${NBSP}2 at the end of the internship: the host organisation must hand it over.`,
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What the French rules require',
    title: 'What French law says about attendance and internship certificates',
    intro:
      'Signing a certificate commits the signatory, and internships have their own rules. Six points matter in France; they sum up the official pages read on the day of the update and do not replace a lawyer’s advice.',
    facts: [
      {
        contextLabel: 'French Criminal Code, 441-7',
        title: 'An inaccurate certificate is an offence',
        text: 'The French Criminal Code punishes with one year in prison and a €15,000 fine drawing up a certificate stating materially inaccurate facts. Service-Public quotes it on its witness statement form. For a certificate of attendance, this means: no hours nobody attended, no full day for a half day.',
        sourceName: FALSE_CERTIFICATE_PENALTY_SOURCE.name,
        sourceUrl: FALSE_CERTIFICATE_PENALTY_SOURCE.url,
      },
      {
        contextLabel: 'End of internship',
        title: 'The internship certificate is compulsory',
        text: 'At the end of the internship, the host organisation gives the intern an internship certificate. It states the total length of the internship and, where relevant, the total gratification paid. The employer also keeps the list of internship agreements up to date and enters interns in a separate part of the single staff register.',
        sourceName: INTERNSHIP_HOST_DUTIES_SOURCE.name,
        sourceUrl: INTERNSHIP_HOST_DUTIES_SOURCE.url,
      },
      {
        contextLabel: 'Internship length',
        title: '7 hours make a day, 22 days make a month',
        text: 'An internship’s length is counted in the intern’s effective presence at the host organisation: 7 hours of presence, consecutive or not, make one day, and 22 days of presence make one month. The 6-month maximum is reached at 924 hours of effective presence in the academic year. The Excel file does the conversion.',
        sourceName: INTERNSHIP_HOST_DUTIES_SOURCE.name,
        sourceUrl: INTERNSHIP_HOST_DUTIES_SOURCE.url,
      },
      {
        contextLabel: 'Service-Public model',
        title: 'What the internship certificate contains',
        text: 'The Service-Public internship certificate model asks for the host organisation and its signatory, the intern, the course followed and the school, then the start and end dates of the internship, its total length in months or weeks and the total gratification. Page 2 of the template follows these headings and adds the detail of the calculation.',
        sourceName: INTERNSHIP_CERTIFICATE_MODEL_SOURCE.name,
        sourceUrl: INTERNSHIP_CERTIFICATE_MODEL_SOURCE.url,
      },
      {
        contextLabel: 'French Labour Code, R6332-26',
        title: 'Funded training has its own supporting documents',
        text: 'A skills operator (OPCO) checks that a course it funds took place on the basis of supporting documents set by ministerial order, and may ask for more. If they are missing, it does not pay. A certificate of attendance in your own format therefore does not replace the document your funding body asks for: ask which one before the course.',
        sourceName: FUNDED_TRAINING_EVIDENCE_SOURCE.name,
        sourceUrl: FUNDED_TRAINING_EVIDENCE_SOURCE.url,
      },
      {
        contextLabel: 'French Labour Code, L6321-2',
        title: 'Mandatory training is working time',
        text: 'Training required to carry out an activity or a role, under an international convention or a law or regulation, is effective working time, and the company keeps paying the employee while it takes place. The certificate of attendance then keeps a record of the hours the employee attended.',
        sourceName: MANDATORY_TRAINING_WORKING_TIME_SOURCE.name,
        sourceUrl: MANDATORY_TRAINING_WORKING_TIME_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Certificate of attendance: your questions',
    questions: [
      {
        question: 'Is the certificate of attendance template really free?',
        answer:
          'Yes. The Word, PDF and Excel files download without sign-up or email address, and you can edit, print and reuse them as often as you like. The only trade-off: a “modèle proposé par Dibodev” line in the footer, which you can remove.',
      },
      {
        question: 'What should a certificate of attendance include?',
        answer:
          'Who certifies (the organiser, the signatory and their role), who attended, which event, on which dates and for how many hours, whether attendance was full or partial, then the date, signature and stamp. Add a reference (agreement, quote, file) so the document ties to the event. Page 1 of the template follows this order.',
      },
      {
        question: 'Who signs the certificate of attendance?',
        answer:
          'The organiser of the event, or the person representing them: the head of the training organisation, the trainer, the chair of the meeting. The signatory certifies a fact they can prove: the French Criminal Code punishes a certificate stating materially inaccurate facts. The participant signs the attendance sheet during the event, not the certificate.',
      },
      {
        question: 'Certificate of attendance or sign-in sheet: what is the difference?',
        answer:
          'The sign-in sheet is signed by participants during the event: it is the record. The certificate is written afterwards by the organiser, for one person, from that record: it is the proof you hand over. Keep both together. The training sign-in sheet is another free template on the site.',
      },
      {
        question: 'Is the certificate enough for training funded by an OPCO or the CPF?',
        answer:
          'Not necessarily. The French Labour Code provides that the skills operator checks the courses it funds on the basis of supporting documents set by ministerial order, and may ask for more. Each funding body says which ones it expects: ask for the list and any template before the course, then use this certificate as well, for the participant.',
      },
      {
        question: 'Must a certificate be given at the end of an internship?',
        answer:
          'Yes, the host organisation hands it to the intern at the end of the internship. It states the total length of the internship and, where relevant, the total gratification paid. Page 2 of the template follows the headings of the Service-Public model and adds the conversion of hours of presence into days and months.',
      },
      {
        question: 'How is an internship’s length counted in days and months?',
        answer:
          'Start from the hours of effective presence. 7 hours of presence, consecutive or not, make a day, and 22 days of presence make a month: 308 hours, for example, make 44 days, or 2 months. The 6-month limit is reached at 924 hours in the academic year. The Excel file does the sum at the bottom of the first sheet.',
      },
      {
        question: 'How does the Excel version work?',
        answer:
          'Two sheets. “Attestation”: you type the morning and afternoon hours of each day, and the length, total and attendance rate are calculated, with the conversion into days and months for an internship. “Registre des attestations”: one line per certificate issued, and the top of the sheet counts certificates, hours, partial attendances and those without a record kept.',
      },
      {
        question: 'And when certificates run into dozens?',
        answer:
          'For an occasional course, the register is enough. When you run sessions every week, sign-in sheets are copied by hand and each funding body wants its own documents, software that collects signatures online and produces the certificates saves time. The test “Which software for my training centre?” tells you in six questions which one to choose.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When each session is signed in on paper, the hours are copied into Excel then into each certificate, and a funding body asks for its own documents, a tool that collects signatures online and produces certificates in one click saves you retyping. Describe your business to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Compare training centre software',
  },
}
