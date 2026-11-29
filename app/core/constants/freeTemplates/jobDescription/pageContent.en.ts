import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  CANDIDATE_INFORMATION_SOURCE,
  EMPLOYEE_WRITTEN_INFORMATION_SOURCE,
  EMPLOYMENT_CONTRACT_CHANGE_SOURCE,
  JOB_ADAPTATION_SOURCE,
  JOB_DESCRIPTION_TEMPLATE_DOCX_PATH,
  JOB_DESCRIPTION_TEMPLATE_PDF_PATH,
  JOB_DESCRIPTION_TEMPLATE_UPDATED_AT,
  JOB_DESCRIPTION_TEMPLATE_XLSX_PATH,
  JOB_OFFER_CONTENT_SOURCE,
  WORKPLACE_DISCRIMINATION_SOURCE,
} from '~/core/constants/freeTemplates/jobDescription/pageShared'

export const JOB_DESCRIPTION_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Job description: free French template (Word, Excel, PDF)',
    description:
      'Blank job description and job profile for employers in France: free French template in Word, PDF and Excel, with a skills grid and a filled example.',
    inLanguage: 'en',
    schemaAbout: 'French job description and job profile template to fill in, with a skills grid',
  },
  breadcrumbLabel: 'Job description',
  shareImage: {
    titleLines: ['Job description', 'free French template'],
    highlight: 'Job description',
    subtitle: 'Job description and job profile in Word, PDF and Excel, with a skills grid that calculates',
    badge: 'Free, no sign-up',
    icon: 'clipboard',
    alt: 'Free French job description template: job description and job profile in Word, PDF and Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Job description',
    titleAfter: ': free French template, Word, PDF and Excel (+ job profile and filled example)',
    reassurances: ['Job description + job profile', 'Skills grid calculated', 'No sign-up, no email'],
    aboutTitle: 'About the template',
    description:
      'A job description (fiche de poste), written in French for employers in France, says on one page what the person holding a job does: their purpose, their activities, what they decide alone, with what means and under whose responsibility. This template is written for the owner of a small business who is hiring, or who wants to make clear who does what, not for a human resources department. Page 1 describes the job, page 2 the profile it calls for; the Excel file adds a skills grid and the list of all your jobs.',
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. Before drawing the boxes, I read on Légifrance, Service-Public and the Code du travail numérique what French labour law says about the job, the contract and what you may not require of a candidate.',
    updatedAt: JOB_DESCRIPTION_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For tradespeople, shopkeepers, service businesses and associations in France that are hiring, onboarding a newcomer or reorganising a team. Three files in French, no form to fill in: the Word file can be edited freely, the PDF prints blank, the Excel file checks the time shares and calculates the skills gaps.',
    files: [
      {
        label: 'Download the PDF template',
        href: JOB_DESCRIPTION_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: JOB_DESCRIPTION_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, gaps calculated, in French',
      },
      {
        label: 'Download the Word version',
        href: JOB_DESCRIPTION_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your business and your collective agreement. It is not legal advice: for a specific case, ask a lawyer.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'A job description, a job profile and, in the Excel file, a skills grid',
    intro:
      'The PDF and the Word file hold two A4 pages: the job on the front, the profile and signatures on the back. The Excel file holds the job description with a filled example, then adds two sheets paper cannot do: a skills grid that calculates the gaps and the list of the jobs in the business.',
    documents: [
      {
        title: 'Job description',
        format: 'Page 1 of the PDF and Word file, “Fiche de poste” sheet of the Excel file',
        items: [
          'Job title in the feminine and the masculine, department or team, workplace, classification under the collective agreement, number and version of the description',
          'Reporting line: the manager’s role, the people supervised, who steps in during an absence',
          'Main purpose in two or three sentences, the reason the job exists',
          '8 activity lines (10 in the Excel file), each with its frequency and its share of time; the Excel file adds up the shares and says what is missing or over to reach 100%',
          'Responsibilities and autonomy: what the person decides alone, what they have approved, what they answer for (equipment, vehicle, keys, till)',
          'Means provided and protective equipment, usual hours with seven boxes (shifted hours, weekend, night, on-call, travel…), contacts inside and outside the business',
        ],
      },
      {
        title: 'Job profile',
        format: 'Page 2 of the PDF and Word file',
        items: [
          '10 skill lines in three groups, knowledge, know-how and behaviour at work, with an expected level from 1 to 4 and an “essential” or “desirable” box',
          'Useful training and experience, licences and certifications the job requires, what will be learnt on the job and with whom',
          'Special conditions in nine boxes (carrying loads, working at height, lone working, chemicals, driving…) and safety instructions to know',
          'Two boxes: what does not go in a profile, and what the description does or does not change in the employment contract',
          'Table of updates (version, date, what changed), signature of the employer and of the person holding the job, who acknowledges it',
        ],
      },
      {
        title: 'Skills grid and list of jobs',
        format: '“Grille de compétences” and “Liste des postes” sheets of the Excel file, not in the PDF',
        items: [
          '20 skill lines: type, essential or not, level expected for the job, level observed in the person, gap calculated',
          'An “À faire” (to do) column that fills itself: at level, to support, or to train first when the skill is essential',
          'At the top of the grid, the number of skills at level, below level, and the share of the job already covered',
          'List of jobs: one row per job with its holders, its status (filled, vacant) and the date the description was last updated',
          'Review date calculated from the pace you choose in the yellow cell, and a tracking column that flags descriptions to review, undated or duplicated',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'Write a job description in four steps',
    intro:
      'The PDF is filled in by hand, the Word and Excel files on screen. The simplest way is to fill in the description with the person who holds the job, or who held it: they know what really takes time.',
    steps: [
      {
        label: 'Step 1',
        title: 'Start from the real work, not the title',
        description:
          'First write the purpose in two sentences: what this job is for, what would happen if it stayed empty for a month. Then the title, written in the feminine and the masculine, the direct manager and the workplace. Copy the classification of your collective agreement as it appears on the contract.',
      },
      {
        label: 'Step 2',
        title: 'List the activities, with their share of time',
        description:
          'One line per activity, starting with a verb: prepare, deliver, check, invoice. Five to eight lines are enough. Give each one a frequency and a share of time; in the Excel file the total must come to 100%, and that is often where a forgotten task shows up.',
      },
      {
        label: 'Step 3',
        title: 'Say what the person decides alone',
        description:
          'This is the part that prevents the most misunderstandings: what is done without asking, what is approved first, what the person answers for. Add the means provided, the usual hours and the contacts. For each week’s hours, the description is not enough: that is the role of a schedule.',
      },
      {
        label: 'Step 4',
        title: 'Draw the profile from it, then have it read and signed',
        description:
          'For each activity, ask what must be known or done, at what level, and whether it is essential from day one. Write only what the work requires. Have the person concerned read the description, date it, sign it and note the version: you will come back to it at the next change.',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What the French rules require',
    title: 'What French labour law says about a job description',
    intro:
      'A job description is an organisation tool, not an official form. Six French rules surround it all the same, from hiring to training; they sum up the texts read on the day of the update and replace neither your collective agreement nor a lawyer’s advice.',
    facts: [
      {
        contextLabel: 'French Labour Code, R1221-34 and R1221-35',
        title: 'No compulsory description, but the job in writing within seven days',
        text: 'I found no article of the French Labour Code that requires a job description. The employer must however give the employee, in writing, several pieces of information on the working relationship. The job title, the duties, the socio-professional or job category and the workplace are among them, no later than the seventh calendar day from hiring. A job description handed over on the first day, with the contract, covers that part.',
        sourceName: EMPLOYEE_WRITTEN_INFORMATION_SOURCE.name,
        sourceUrl: EMPLOYEE_WRITTEN_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'Job description and contract',
        title: 'Tasks can change, the qualification cannot',
        text: 'Pay, professional qualification and working time are essential elements of the contract: the employer proposes, the employee must agree. Giving new tasks that match the employee’s qualification is a simple change in working conditions. Taking responsibilities away from an employee who supervises others, on the other hand, changes the contract. An updated job description is therefore never enough to change the qualification.',
        sourceName: EMPLOYMENT_CONTRACT_CHANGE_SOURCE.name,
        sourceUrl: EMPLOYMENT_CONTRACT_CHANGE_SOURCE.url,
      },
      {
        contextLabel: 'French Labour Code, L1132-1',
        title: 'No criterion unrelated to the work',
        text: 'Origin, sex, age, family situation, pregnancy, physical appearance, name, place of residence, health, disability, political opinions, trade union activities, religion: Service-Public counts 25 criteria on which no decision may be based. Decisions rest on professional criteria. Making a job offer subject to one of these criteria is punished by up to three years’ imprisonment and a €45,000 fine. The profile in the template describes skills only.',
        sourceName: WORKPLACE_DISCRIMINATION_SOURCE.name,
        sourceUrl: WORKPLACE_DISCRIMINATION_SOURCE.url,
      },
      {
        contextLabel: 'Job offer',
        title: 'No sex or age in the advert drawn from the description',
        text: 'In France a job offer is written in French, dated, with no false or misleading claim about the job. It mentions neither sex, except for an acting role, a fashion model or an artist’s model, nor an age or age range, unless the law sets an age condition. False statements are punished by up to one year’s imprisonment and a €37,500 fine. Hence the title in the feminine and the masculine from the description onwards.',
        sourceName: JOB_OFFER_CONTENT_SOURCE.name,
        sourceUrl: JOB_OFFER_CONTENT_SOURCE.url,
      },
      {
        contextLabel: 'French Labour Code, L1221-6',
        title: 'A direct and necessary link with the job',
        text: 'Information asked of a candidate may only serve to assess their ability to hold the job offered or their professional skills, and must have a direct and necessary link with that job. A profile written before recruiting acts as a safeguard: what is not in it need not be asked in an interview. “Driving licence, rounds by vehicle” has that link; “young and dynamic” does not.',
        sourceName: CANDIDATE_INFORMATION_SOURCE.name,
        sourceUrl: CANDIDATE_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'French Labour Code, L6321-1',
        title: 'Adapting the employee to the job',
        text: 'The employer ensures that employees are adapted to their job and sees to it that they remain able to hold a job, in particular as jobs, technologies and organisations change. The skills grid in the Excel file is there for this: it compares the expected level with the observed level, and a negative gap becomes training or support to plan.',
        sourceName: JOB_ADAPTATION_SOURCE.name,
        sourceUrl: JOB_ADAPTATION_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Job description: your questions',
    questions: [
      {
        question: 'Is the job description template really free?',
        answer:
          'Yes. The Word, PDF and Excel files download without sign-up or email address, and you can edit, print and reuse them as much as you want. The only trade-off: a “template by Dibodev” line in the footer, which you may remove.',
      },
      {
        question: 'Is a job description compulsory in France?',
        answer:
          'I found no article of the French Labour Code that requires one from a private business; your collective agreement may mention it, so read it. What is compulsory is to give the employee in writing, within seven calendar days of hiring, their job title, duties, job category and workplace (articles R1221-34 and R1221-35). A job description is the clearest way to do it.',
      },
      {
        question: 'What should a job description contain?',
        answer:
          'No text sets its content. In practice: the title, the department and the direct manager, the purpose in two or three sentences, the activities, the responsibilities and room for decision, the means, the usual hours and the workplace, the contacts. Then the profile: skills, training, experience, special conditions. The template follows that order, one section per heading.',
      },
      {
        question: 'Do you have an example of a completed job description?',
        answer:
          'Yes, in the Excel file: the first sheet is filled in for a cleaner’s job. The purpose fits in one sentence, then four activities with their share of time: cleaning floors, toilets and surfaces (70%), emptying bins and sorting waste (15%), restoring premises on request (10%), reporting what is missing or broken (5%). The skills grid gives five example lines. Replace them with your own.',
      },
      {
        question: 'Job description, job profile, job offer: what is the difference?',
        answer:
          'The job description (fiche de poste) describes the work: what is done, with whom, with what. The job profile (profil de poste) describes what you need to know to do it. The job offer is the advert you draw from them to recruit, with the type of contract and how to apply. Once hired, the person is entered in the single staff register, which is another document, and a compulsory one.',
      },
      {
        question: 'Does a job description carry the weight of the employment contract?',
        answer:
          'No, it complements it. The contract sets the qualification, the pay and the working time, which the employer cannot change without the employee’s consent. The description sets out the organisation: tasks can change as long as they match the qualification. That is why the template has the person sign to say they have “read” it (pris connaissance), not to accept a new contract.',
      },
      {
        question: 'What should not be written in a job description?',
        answer:
          'Nothing about the person rather than the work: no sex, age, family situation, origin or health. Write the real requirement instead: “carrying heavy loads” describes the job, “strong man” rules out candidates on a prohibited ground. If a diploma or a licence is asked for, check that the job really requires it.',
      },
      {
        question: 'How does the Excel version work?',
        answer:
          'Three sheets. “Fiche de poste”: you fill in the white cells, and the total of the time shares checks itself. “Grille de compétences”: you rate the expected level and the observed level from 1 to 4, and the gap and the “À faire” column are calculated. “Liste des postes”: one row per job, with the review date of each description. For a second job, duplicate the first sheet.',
      },
      {
        question: 'And when the jobs multiply?',
        answer:
          'For five or ten jobs, a folder of Word descriptions and the list in the Excel file are enough. When the same people rotate across several sites, with different instructions at each address, the job description no longer says it all: you also need the schedule and the day’s instructions. If you run a cleaning company, the test on the tool page tells you which software to choose.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When job descriptions, schedules and each site’s instructions live in separate files, and a replacement discovers the job that very morning, a tool that keeps in one place who does what, where and with which instructions saves you from explaining it all again. Describe your organisation to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Compare cleaning business software',
  },
}
