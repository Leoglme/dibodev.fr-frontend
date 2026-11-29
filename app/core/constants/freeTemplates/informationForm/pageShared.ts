import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const INFORMATION_FORM_TEMPLATE_UPDATED_AT: string = '2026-11-29'

export const INFORMATION_FORM_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-information-form'

/** Free information form for a new employee and for a client, member or pupil, in French only. */
export const INFORMATION_FORM_TEMPLATE_PDF_PATH: string = '/modeles/fiche-de-renseignements.pdf'

/** Excel version: list of people with documents received, printable form, summary of missing documents. */
export const INFORMATION_FORM_TEMPLATE_XLSX_PATH: string = '/modeles/fiche-de-renseignements.xlsx'

/** Word version: the same two pages as the PDF, editable. */
export const INFORMATION_FORM_TEMPLATE_DOCX_PATH: string = '/modeles/fiche-de-renseignements.docx'

/** Labour Code, art. L1221-6: information asked of a job applicant must have a direct and necessary link with the job. */
export const APPLICANT_INFORMATION_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006900845',
}

/** CNIL: what a recruiter may not ask (social security number, bank details, family, health) and the sensitive data that are forbidden. */
export const RECRUITMENT_DATA_SOURCE: DibodevSourceReference = {
  name: 'CNIL',
  url: 'https://www.cnil.fr/fr/cnil-direct/question/recrutement-quelles-informations-peut-me-demander',
}

/** Service-Public Entreprendre, pre-hiring declaration (DPAE): when to send it and what it states about the employee. */
export const PRE_HIRING_DECLARATION_SOURCE: DibodevSourceReference = {
  name: 'Service-Public Entreprendre',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F23107',
}

/** CNIL, staff management: data collected after hiring, emergency contacts, restricted access, kept during employment. */
export const STAFF_MANAGEMENT_DATA_SOURCE: DibodevSourceReference = {
  name: 'CNIL',
  url: 'https://www.cnil.fr/fr/les-regles-pour-la-gestion-du-personnel',
}

/** CNIL, GDPR in practice for staff data: access to the social security number and bank details limited to authorised people. */
export const STAFF_DATA_SECURITY_SOURCE: DibodevSourceReference = {
  name: 'CNIL',
  url: 'https://www.cnil.fr/fr/rgpd-en-pratique-proteger-les-donnees',
}

/** CNIL: the employer may not hold medical information on staff, except a work accident or occupational disease. */
export const EMPLOYER_HEALTH_DATA_SOURCE: DibodevSourceReference = {
  name: 'CNIL',
  url: 'https://www.cnil.fr/fr/cnil-direct/question/donnees-sur-la-sante-un-employeur-peut-il-les-connaitre',
}

/** CNIL: purpose, strictly necessary data, limited retention, security of the file. */
export const FORM_DATA_PRINCIPLES_SOURCE: DibodevSourceReference = {
  name: 'CNIL',
  url: 'https://www.cnil.fr/fr/cnil-direct/question/quels-sont-les-grands-principes-des-regles-de-protection-des-donnees',
}

/** CNIL, information of people: what to tell them, when the data is collected, in plain words. */
export const PEOPLE_INFORMATION_SOURCE: DibodevSourceReference = {
  name: 'CNIL',
  url: 'https://www.cnil.fr/fr/conformite-rgpd-information-des-personnes-et-transparence',
}

/** Service-Public, image rights: written consent stating medium, purpose and duration; for a minor, written consent of the parents. */
export const IMAGE_RIGHTS_SOURCE: DibodevSourceReference = {
  name: 'Service-Public',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F32103',
}
