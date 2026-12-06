import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const INTERNAL_MEMO_TEMPLATE_UPDATED_AT: string = '2026-12-06'

export const INTERNAL_MEMO_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-internal-memo'

/** Free internal memo to fill in, three written examples and the memo on the work rules formalities, in French only. */
export const INTERNAL_MEMO_TEMPLATE_PDF_PATH: string = '/modeles/note-de-service-note-d-information.pdf'

/** Excel version: memo with its formalities checked, register of memos with their status, acknowledgement sheet with the signatures counted. */
export const INTERNAL_MEMO_TEMPLATE_XLSX_PATH: string = '/modeles/note-de-service-note-d-information.xlsx'

/** Word version: the same two pages as the PDF, editable. */
export const INTERNAL_MEMO_TEMPLATE_DOCX_PATH: string = '/modeles/note-de-service-note-d-information.docx'

/** Labour Code, art. L1321-5: memos with general and permanent health, safety or discipline obligations are additions to the work rules and follow their procedure; urgent safety rules apply at once. */
export const WORK_RULES_MEMO_SOURCE: DibodevSourceReference = {
  name: 'Code du travail numérique',
  url: 'https://code.travail.gouv.fr/code-du-travail/l1321-5',
}

/** Entreprendre.Service-Public, work rules: same rules for such memos whatever the headcount, CSE opinion, two copies to the labour inspectorate, entry into force one month after publicity (checked 28 May 2026). */
export const WORK_RULES_PROCEDURE_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F1905',
}

/** Entreprendre.Service-Public news of 27 May 2026: law no. 2026-403 of 26 May 2026, art. 5, removes the filing of the work rules with the labour court registry. */
export const WORK_RULES_FILING_REMOVED_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/actualites/A18892',
}

/** Labour Code, art. L4122-1: employees follow the employer's instructions, which set how to use work equipment, protective gear and hazardous substances. */
export const SAFETY_INSTRUCTIONS_SOURCE: DibodevSourceReference = {
  name: 'Code du travail numérique',
  url: 'https://code.travail.gouv.fr/code-du-travail/l4122-1',
}

/** Service-Public, closing the business for paid leave: no consent needed, CSE opinion if any, at least one month's notice, at most 24 working days. */
export const ANNUAL_CLOSURE_SOURCE: DibodevSourceReference = {
  name: 'Service-Public.fr',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1016',
}
