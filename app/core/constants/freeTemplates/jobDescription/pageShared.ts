import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const JOB_DESCRIPTION_TEMPLATE_UPDATED_AT: string = '2026-11-29'

export const JOB_DESCRIPTION_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-job-description'

/** Free job description (mission, activities, means) and job profile (skills, training, conditions), in French only. */
export const JOB_DESCRIPTION_TEMPLATE_PDF_PATH: string = '/modeles/fiche-de-poste-profil-de-poste.pdf'

/** Excel version: job description with time shares checked, skills grid with expected and observed levels, list of jobs. */
export const JOB_DESCRIPTION_TEMPLATE_XLSX_PATH: string = '/modeles/fiche-de-poste-profil-de-poste.xlsx'

/** Word version: the same two pages as the PDF, editable. */
export const JOB_DESCRIPTION_TEMPLATE_DOCX_PATH: string = '/modeles/fiche-de-poste-profil-de-poste.docx'

/** Labour Code, art. R1221-34 (and R1221-35): job title, duties, job category and workplace given to the employee in writing within seven calendar days of hiring. */
export const EMPLOYEE_WRITTEN_INFORMATION_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048288642',
}

/** Service-Public, changing an employment contract: qualification, pay and working time need the employee's consent, new tasks within the qualification do not (checked 13 June 2024). */
export const EMPLOYMENT_CONTRACT_CHANGE_SOURCE: DibodevSourceReference = {
  name: 'Service-Public.fr',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2339',
}

/** Service-Public, discrimination at work: the prohibited criteria of art. L1132-1, the exceptions and the penalties (checked 20 October 2025). */
export const WORKPLACE_DISCRIMINATION_SOURCE: DibodevSourceReference = {
  name: 'Service-Public.fr',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1642',
}

/** Entreprendre.Service-Public, preparing a job offer: written in French, dated, no false claims, no mention of sex or age save legal exceptions (checked 2 October 2025). */
export const JOB_OFFER_CONTENT_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F39133',
}

/** Labour Code, art. L1221-6: information asked of a candidate must have a direct and necessary link with the job or with the assessment of professional skills. */
export const CANDIDATE_INFORMATION_SOURCE: DibodevSourceReference = {
  name: 'Code du travail numérique',
  url: 'https://code.travail.gouv.fr/code-du-travail/l1221-6',
}

/** Labour Code, art. L6321-1: the employer ensures that employees are adapted to their job and keeps them able to hold a job. */
export const JOB_ADAPTATION_SOURCE: DibodevSourceReference = {
  name: 'Code du travail numérique',
  url: 'https://code.travail.gouv.fr/code-du-travail/l6321-1',
}
