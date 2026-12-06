import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const LEAVE_REQUEST_TEMPLATE_UPDATED_AT: string = '2026-12-06'

export const LEAVE_REQUEST_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-leave-request'

/** Free leave or absence request form and unpaid leave letters, in French only. */
export const LEAVE_REQUEST_TEMPLATE_PDF_PATH: string = '/modeles/demande-de-conge-planning-des-conges.pdf'

/** Excel version: team leave planner, leave balance per employee and request log, days counted by formulas. */
export const LEAVE_REQUEST_TEMPLATE_XLSX_PATH: string = '/modeles/demande-de-conge-planning-des-conges.xlsx'

/** Word version: the same two pages as the PDF, editable. */
export const LEAVE_REQUEST_TEMPLATE_DOCX_PATH: string = '/modeles/demande-de-conge-planning-des-conges.docx'

/** Labour Code, art. L3141-13: paid leave is taken in a period that always includes 1 May to 31 October. */
export const LEAVE_PERIOD_SOURCE: DibodevSourceReference = {
  name: 'Code du travail numérique',
  url: 'https://code.travail.gouv.fr/code-du-travail/l3141-13',
}

/** Labour Code, art. L3141-16: without an agreement, the employer sets the order of departures and cannot change dates less than a month ahead. */
export const DEPARTURE_ORDER_SOURCE: DibodevSourceReference = {
  name: 'Code du travail numérique',
  url: 'https://code.travail.gouv.fr/code-du-travail/l3141-16',
}

/** Code du travail numérique: a refusal must not be abusive, silence is not a refusal, family event leave cannot be refused. */
export const LEAVE_REFUSAL_SOURCE: DibodevSourceReference = {
  name: 'Code du travail numérique',
  url: 'https://code.travail.gouv.fr/fiche-service-public/un-employeur-peut-il-refuser-des-conges-demandes-par-le-salarie',
}

/** Service-Public, unpaid leave: not provided by law, employer's agreement, contract suspended, same or similar job on return. */
export const UNPAID_LEAVE_SOURCE: DibodevSourceReference = {
  name: 'Service-Public',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F10431',
}

/** Service-Public: a public holiday usually not worked is not deducted from paid leave, a worked one is. */
export const PUBLIC_HOLIDAY_DURING_LEAVE_SOURCE: DibodevSourceReference = {
  name: 'Service-Public',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F682',
}

/** Labour Code, art. L3142-4: minimum family event leave, in working days (jours ouvrables). */
export const FAMILY_EVENT_LEAVE_SOURCE: DibodevSourceReference = {
  name: 'Code du travail numérique',
  url: 'https://code.travail.gouv.fr/code-du-travail/l3142-4',
}
