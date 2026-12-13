import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

// Rules read on 13 December 2026 on the official pages below (Légifrance and travail-emploi.gouv.fr refused automated reading that day):
// - https://entreprendre.service-public.gouv.fr/vosdroits/F20559 (checked by Service-Public on 1 January 2026)
// - https://www.service-public.gouv.fr/simulateur/calcul/Attestation_De_Stage (checked by Service-Public on 24 February 2026)
// - https://www.formulaires.service-public.gouv.fr/gf/cerfa_11527.do (cerfa 11527*03, quotes the Criminal Code, art. 441-7)
// - https://code.travail.gouv.fr/code-du-travail/r6332-26 (updated on 1 March 2026)
// - https://code.travail.gouv.fr/code-du-travail/l6321-2 (updated on 1 January 2019)

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const ATTENDANCE_CERTIFICATE_TEMPLATE_UPDATED_AT: string = '2026-12-13'

export const ATTENDANCE_CERTIFICATE_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-attendance-certificate'

/** Free attendance certificate for a training course, meeting or event, and internship certificate, in French only. */
export const ATTENDANCE_CERTIFICATE_TEMPLATE_PDF_PATH: string = '/modeles/attestation-de-presence-formation-stage.pdf'

/** Excel version: certificate with the hours of each day calculated, internship duration in days and months, register of certificates. */
export const ATTENDANCE_CERTIFICATE_TEMPLATE_XLSX_PATH: string = '/modeles/attestation-de-presence-formation-stage.xlsx'

/** Word version: the same two pages as the PDF, editable. */
export const ATTENDANCE_CERTIFICATE_TEMPLATE_DOCX_PATH: string = '/modeles/attestation-de-presence-formation-stage.docx'

/** Criminal Code, art. 441-7, quoted on the witness statement form: one year in prison and a €15,000 fine for a certificate stating materially false facts. */
export const FALSE_CERTIFICATE_PENALTY_SOURCE: DibodevSourceReference = {
  name: 'Service-Public.fr (cerfa 11527*03)',
  url: 'https://www.formulaires.service-public.gouv.fr/gf/cerfa_11527.do',
}

/** Entreprendre.Service-Public, internships: certificate at the end with total duration and gratification, 7 hours = 1 day, 22 days = 1 month, 924 hours = 6 months, interns in the staff register. */
export const INTERNSHIP_HOST_DUTIES_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F20559',
}

/** Service-Public model of internship certificate: host organisation, intern, course followed, start and end dates, total duration, total gratification. */
export const INTERNSHIP_CERTIFICATE_MODEL_SOURCE: DibodevSourceReference = {
  name: 'Service-Public.fr',
  url: 'https://www.service-public.gouv.fr/simulateur/calcul/Attestation_De_Stage',
}

/** Labour Code, art. R6332-26: skills operators check funded training on supporting documents set by order, may ask for more, and do not pay without them. */
export const FUNDED_TRAINING_EVIDENCE_SOURCE: DibodevSourceReference = {
  name: 'Code du travail numérique',
  url: 'https://code.travail.gouv.fr/code-du-travail/r6332-26',
}

/** Labour Code, art. L6321-2: training required by law or regulation to hold a job is effective working time, paid as such. */
export const MANDATORY_TRAINING_WORKING_TIME_SOURCE: DibodevSourceReference = {
  name: 'Code du travail numérique',
  url: 'https://code.travail.gouv.fr/code-du-travail/l6321-2',
}
