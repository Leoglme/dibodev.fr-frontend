import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  APPLICANT_INFORMATION_SOURCE,
  IMAGE_RIGHTS_SOURCE,
  INFORMATION_FORM_TEMPLATE_DOCX_PATH,
  INFORMATION_FORM_TEMPLATE_PDF_PATH,
  INFORMATION_FORM_TEMPLATE_UPDATED_AT,
  INFORMATION_FORM_TEMPLATE_XLSX_PATH,
  PEOPLE_INFORMATION_SOURCE,
  PRE_HIRING_DECLARATION_SOURCE,
  RECRUITMENT_DATA_SOURCE,
  STAFF_MANAGEMENT_DATA_SOURCE,
} from '~/core/constants/freeTemplates/informationForm/pageShared'

export const INFORMATION_FORM_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Information form (France): free PDF, Word, Excel template',
    description:
      'Free French information form in PDF, Word and Excel: new employee, client, member or pupil in France. Documents to provide, permissions, GDPR notice.',
    inLanguage: 'en',
    schemaAbout: 'French information form template for a new employee and for a client, member or pupil',
  },
  breadcrumbLabel: 'Information form',
  shareImage: {
    titleLines: ['Information form', 'free French template'],
    highlight: 'Information form',
    subtitle: 'New employee, client, member or pupil, in PDF, Word and Excel, with document tracking',
    badge: 'Free, no sign-up',
    icon: 'fileText',
    alt: 'Free French information form template: new employee form and client, member or pupil form in PDF, Word and Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Information form',
    titleAfter: ': free French template, PDF, Word and Excel (employee, client, member, pupil)',
    reassurances: ['New employee, client, member or pupil', 'Nothing the CNIL calls excessive', 'No sign-up, no email'],
    aboutTitle: 'About the template',
    description:
      'An information form (fiche de renseignements in French) holds on one page what you need to know about a person to work with them: who they are, how to reach them, who to call in an emergency, what they allow. The template, written in French for businesses and organisations in France, contains two. The first is handed to an employee once the hiring is decided, and gathers what the French pre-hiring declaration and payroll require. The second is for a client, a member or a pupil, minor or not. Each has its data information box, and neither asks for anything that serves no purpose.',
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. I read the French Labour Code article on questions asked of a job applicant, the Service-Public page on the pre-hiring declaration and the pages of the CNIL, the French data protection authority, on recruitment and staff management, so that each field has a reason to be there.',
    updatedAt: INFORMATION_FORM_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For tradespeople, shopkeepers and small businesses in France that are hiring, and for associations, clubs, schools and training organisations that enrol people every autumn. Three files in French, no form to fill in: the PDF prints, the Word file is edited field by field, the Excel file tracks the forms received and the documents still missing.',
    files: [
      {
        label: 'Download the PDF template',
        href: INFORMATION_FORM_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: INFORMATION_FORM_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, missing documents counted, in French',
      },
      {
        label: 'Download the Word version',
        href: INFORMATION_FORM_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
    ],
    footnote:
      'Free to use, built from the French texts and official pages read on the day it was updated. It is not legal advice: for a specific case, ask a lawyer or your payroll provider.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'The employee form, the client, member or pupil form, and document tracking',
    intro:
      'The PDF and the Word file hold two A4 pages: one form per page, printed separately as needed. The Excel file does not redo the form: it keeps the list of forms received and says, person by person, which document is still to be asked for.',
    documents: [
      {
        title: 'Employee information form',
        format: 'Page 1 of the PDF and of the Word file',
        items: [
          'Company header, job and start date',
          'Identity: birth name and name in use, first names, sex, date and place of birth, nationality, French social security number in 15 boxes, with a “no number yet” box',
          'For a foreign employee, the type, number and end date of the permit that allows them to work',
          'Address, phone, personal email, and one or two emergency contacts, a section marked optional',
          'For payroll and the job, IBAN, BIC and account holder, driving licence and diploma or certification only if the job requires them',
          'Documents to hand in, with a “received” box and a date: identity document or work permit, social security certificate or Carte Vitale, bank details, diploma, licence',
          '“Vos données” (your data) box already written (what the information is for, who has access, how long, who to contact), employee’s signature and the company’s acknowledgement of receipt',
        ],
      },
      {
        title: 'Information form for a client, a member or a pupil',
        format: 'Page 2 of the PDF and of the Word file',
        items: [
          'Organisation, year or season, and four boxes to say who it is: client, member, pupil or other',
          'Last name, first name, date of birth if the activity requires it, address, phone, email, activity or course, group or time slot',
          'If the person is a minor, two lines for their legal guardians: name, capacity, phone, email',
          'Three emergency contacts, with a box for a child saying whether each may pick them up',
          'Five permissions to tick yes or no: practical information by email or text message, newsletter, photo or video with its purpose, medium and end date, a minor leaving alone, and a free line',
          '“Vos données” box to complete (who keeps the form, why, who reads it, until when), signature of the person or of their legal guardian',
        ],
      },
      {
        title: 'List of people, printable form and missing documents',
        format: 'The three sheets of the Excel file, not in the PDF',
        items: [
          '“Liste des personnes”: one row per form received (60 rows), type of person, contact details, emergency contact, date of the form, and for each document Oui, Non or Sans objet (yes, no, not applicable)',
          'For each row, the number of documents to ask for, which ones, and the state of the file, complete or not',
          'A “keep until” date per form: once it has passed, the row tells you to destroy or archive',
          '“Fiche à imprimer”: you type a number from the list, the form takes what you already have and shows, document by document, “received” or “to hand in”',
          '“Pièces manquantes”: complete and incomplete files per type of person, the count per document, and the list of people to chase with their phone number and what they still owe you',
          'No column for the social security number, the IBAN or health, which stay on the paper form or in the payroll software',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'Use the information form in four steps',
    intro:
      'The form is filled in by the person themselves, by hand on the PDF or on screen in the Word file. Your part of the work comes down to four moves, before and after.',
    steps: [
      {
        label: 'Step 1',
        title: 'Before printing, remove what you do not need',
        description:
          'Open the Word file and delete the fields you have no use for: the driving licence if nobody drives, the date of birth if your activity has no age limit, the legal guardian lines if you only receive adults. A field you will never read is one piece of data too many.',
      },
      {
        label: 'Step 2',
        title: 'Complete the “Vos données” box once and for all',
        description:
          'On the employee form, write the name of your payroll firm and the person to contact. On the other, write who keeps the form, what it is for, who reads it and until what date you keep it, the end of the season or of the school year for instance. That box is what the person reads before signing.',
      },
      {
        label: 'Step 3',
        title: 'Hand over the form at the right time',
        description:
          'To the employee, once the hiring is decided and early enough to send the pre-hiring declaration before their first day; never to an applicant. To a client, a member or a parent, on the day they sign up. Have it dated and signed, tick the documents received, and give a copy if you are asked for one.',
      },
      {
        label: 'Step 4',
        title: 'Copy the form into the list, then file it',
        description:
          'In the Excel file, one row per form: name, phone, emergency contact, and Oui, Non or Sans objet for each document. The “Pièces manquantes” sheet gives you the list of people to chase straight away. The paper form goes in a locked binder, or in a folder that only the people concerned open.',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What the French rules require',
    title: 'What you may ask for in France, and when',
    intro:
      'No French text requires an information form, but several say what may go on it. Six rules, read on Légifrance, Service-Public and the CNIL website on the day of the update; they do not replace a lawyer’s advice.',
    facts: [
      {
        contextLabel: 'French Labour Code, L1221-6',
        title: 'From an applicant, only what helps judge whether they can do the job',
        text: 'Information asked of an applicant, in whatever form, may only serve to assess their ability to hold the job or their professional skills, and must have a direct and necessary link with the job offered. A full information form therefore has no place in an application file: it is handed over afterwards, once the hiring is decided.',
        sourceName: APPLICANT_INFORMATION_SOURCE.name,
        sourceUrl: APPLICANT_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'CNIL, recruitment',
        title: 'What is not asked during recruitment',
        text: 'Among what should not be asked of an applicant except in a special case, the CNIL lists the social security number, the previous address, the family circle, the state of health and banking information. Collecting anything that reveals origin, political or religious opinions, trade union membership, health or sex life is forbidden, and the applicant may refuse to answer.',
        sourceName: RECRUITMENT_DATA_SOURCE.name,
        sourceUrl: RECRUITMENT_DATA_SOURCE.url,
      },
      {
        contextLabel: 'Pre-hiring declaration (DPAE)',
        title: 'The details you need before the first day',
        text: 'Before any hiring, whatever the type and length of the contract, the employer sends a declaration to the Urssaf, or to the MSA for a farm employee, no earlier than 8 days before the hiring. It gives the employee’s last name, first names, sex, date and place of birth, and their social security number if they already have one. Those are the first lines of the form. Service-Public details the penalties, which I do not copy here: their amounts change.',
        sourceName: PRE_HIRING_DECLARATION_SOURCE.name,
        sourceUrl: PRE_HIRING_DECLARATION_SOURCE.url,
      },
      {
        contextLabel: 'CNIL, staff management',
        title: 'After hiring, what is needed, for few readers',
        text: 'Once the employee is hired, the employer collects what its legal obligations require, such as social security declarations, and what administrative management needs, for example the type of driving licence or the emergency contacts. Only the people in charge of staff management consult this information. It is kept for as long as the employee is with the organisation; some of it is then archived, payslips for five years after they leave.',
        sourceName: STAFF_MANAGEMENT_DATA_SOURCE.name,
        sourceUrl: STAFF_MANAGEMENT_DATA_SOURCE.url,
      },
      {
        contextLabel: 'CNIL, informing people',
        title: 'Say what the data is for, at the moment you ask for it',
        text: 'When data is collected directly, through a form for example, the person is informed at that moment: who keeps the file, what it is for, whether an answer is mandatory or optional, who will read the data, how long it is kept, their rights and the possibility of complaining to the CNIL. In plain words, and not in unreadable small print under the form: that is the “Vos données” box on both forms.',
        sourceName: PEOPLE_INFORMATION_SOURCE.name,
        sourceUrl: PEOPLE_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'Image rights',
        title: 'Photo or video: written and specific consent',
        text: 'Publishing the image of a recognisable person requires their written consent, stating the medium, the purpose and the duration; agreeing to be photographed is not enough. For a minor, the written permission of the parents or legal guardian is mandatory, including for a school newsletter. The “photo or video” line of the template has these three blanks to fill in.',
        sourceName: IMAGE_RIGHTS_SOURCE.name,
        sourceUrl: IMAGE_RIGHTS_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Information form: your questions',
    questions: [
      {
        question: 'Is the information form template really free?',
        answer:
          'Yes. The PDF, the Word file and the Excel file download without sign-up or email address, and you can edit, print and reuse them as much as you want. The only trade-off: a “template by Dibodev” line in the footer, which you may remove.',
      },
      {
        question: 'What is an information form for?',
        answer:
          'To have in one place, written by the person themselves, what you need to work with them: their identity, their contact details, who to call if something happens to them, and what they allow you to do. For an employee, it saves you chasing the social security number the day before they start. For an association or a school, it replaces the autumn pile of papers with one signed page.',
      },
      {
        question: 'What may an employer in France ask a new employee?',
        answer:
          'What serves a formality or staff management. The pre-hiring declaration requires the last name, first names, sex, date and place of birth and social security number; payroll requires a bank account; the CNIL also mentions the type of driving licence and the emergency contacts. The template stops there, and marks as optional what is optional.',
      },
      {
        question: 'May I ask for the social security number?',
        answer:
          'From an employee, yes, once the hiring is decided: the pre-hiring declaration requires it if they already have one. From an applicant, no: the CNIL lists it among the information that should not be asked during recruitment. It also recommends limiting access to it, like bank details, to authorised people only: that is why the Excel file has no column for it. On the form of a client, a member or a pupil, it has no place.',
      },
      {
        question: 'May I ask about family situation or health?',
        answer:
          'The template asks for neither. For the CNIL, an employer may not know the health data of its employees: the medical file is kept by the occupational health service. Family situation is not part of the details of the pre-hiring declaration; if a benefit one day depends on dependants, a case the CNIL mentions, it is asked for at that time, for that purpose only. For an activity with children, the form has no medical section either.',
      },
      {
        question: 'Who signs the form of a minor?',
        answer:
          'Their legal guardian, who writes their name and capacity above the signature. For photos and videos, Service-Public points out that the written permission of the parents is mandatory, that for a group of children the parents of each child give theirs, and that the child is asked too if old enough to understand. The form has two lines for the legal guardians and a box for each person allowed to pick the child up.',
      },
      {
        question: 'How long should I keep an information form?',
        answer:
          'Not indefinitely: the CNIL asks you to set a period according to the purpose of the file. For an employee, it says the data is kept for as long as they are with the organisation, then some of it is archived, payslips for five years after they leave. For a member or a pupil, I found no single official period: set it yourself, write it in the box on the form, and copy it into the Excel file, which flags the forms whose date has passed.',
      },
      {
        question: 'Information form and staff register: what is the difference?',
        answer:
          'The form is a collection document, filled in by the employee, that nothing requires. The staff register (registre unique du personnel) is an obligation of the French Labour Code, kept by the employer, with entries set by decree. The form is precisely what lets you fill in the register without mistakes, since it gives the nationality, the date of birth and the work permit. For the register itself, use our staff register template.',
      },
      {
        question: 'How does the Excel version work?',
        answer:
          'Three sheets. “Liste des personnes”: one row per form, and for each document Oui, Non or Sans objet; the number of documents to ask for and the state of the file are calculated. “Fiche à imprimer”: you type a number in the yellow cell, and the form shows what has been received and what is missing, to go through with the person. “Pièces manquantes” counts the incomplete files and lists who to chase. The “exemple” rows show the calculation: delete them, and protect the file with a password.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When forms come back half filled in, the same contact details get copied into three files and chasing missing documents costs you an evening at the start of every year, an online form that files the answers by itself gives you that time back. Describe your organisation to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Compare training centre software',
  },
}
