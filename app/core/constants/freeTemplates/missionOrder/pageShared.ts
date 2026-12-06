import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const MISSION_ORDER_TEMPLATE_UPDATED_AT: string = '2026-12-06'

export const MISSION_ORDER_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-mission-order'

/** Free mission order for an employee's business trip, standing order and end-of-mission report, in French only. */
export const MISSION_ORDER_TEMPLATE_PDF_PATH: string = '/modeles/ordre-de-mission-deplacement-professionnel.pdf'

/** Excel version: mission order that calculates, register of orders with cost gaps, summary per employee. */
export const MISSION_ORDER_TEMPLATE_XLSX_PATH: string = '/modeles/ordre-de-mission-deplacement-professionnel.xlsx'

/** Word version: the same two pages as the PDF, editable. */
export const MISSION_ORDER_TEMPLATE_DOCX_PATH: string = '/modeles/ordre-de-mission-deplacement-professionnel.docx'

/** Syntec collective agreement, art. 11.1: a mission order before any business trip, which may be standing for several sites in one day. */
export const SYNTEC_MISSION_ORDER_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000047513894',
}

/** Cour de cassation, social chamber, 3 February 2010, no. 08-41.412: three conditions for a temporary assignment outside the usual area. */
export const TEMPORARY_ASSIGNMENT_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000021788236',
}

/** Labour Code, art. L3121-4: business travel time is not working time, but beyond the normal commute it gives rest or pay. */
export const BUSINESS_TRAVEL_TIME_SOURCE: DibodevSourceReference = {
  name: 'Code du travail numérique',
  url: 'https://code.travail.gouv.fr/code-du-travail/l3121-4',
}

/** Cour de cassation, 2nd civil chamber, 12 October 2017, no. 16-22.481: work accident cover lasts for the whole mission, everyday acts included. */
export const MISSION_ACCIDENT_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000035808199',
}

/** Order of 4 September 2025 on deductible business expenses, art. 5: long-distance travel presumed from 50 km and 1 h 30 by public transport. */
export const LONG_DISTANCE_TRAVEL_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000052206411',
}

/** Service-Public, employee posted abroad: still covered in France, certificate asked on urssaf.fr, A1 form handed over (checked 22 May 2024). */
export const POSTED_EMPLOYEE_SOURCE: DibodevSourceReference = {
  name: 'Service-Public.fr',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F3155',
}
