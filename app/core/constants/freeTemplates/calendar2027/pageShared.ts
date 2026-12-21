import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the dates were last checked: move it when the files or the facts change. */
export const CALENDAR_2027_TEMPLATE_UPDATED_AT: string = '2026-12-21'

export const CALENDAR_2027_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-calendar-2027'

/** Free 2027 calendar on two A4 landscape pages (year, school holidays, working days), in French only. */
export const CALENDAR_2027_TEMPLATE_PDF_PATH: string = '/modeles/calendrier-2027-jours-feries-vacances-scolaires.pdf'

/** Excel version: annual calendar, working days per month calculated, school holidays, leave planner with a count per person. */
export const CALENDAR_2027_TEMPLATE_XLSX_PATH: string = '/modeles/calendrier-2027-jours-feries-vacances-scolaires.xlsx'

/** Service-Public, public holidays in 2027: the eleven dates and their weekdays. */
export const PUBLIC_HOLIDAYS_2027_SOURCE: DibodevSourceReference = {
  name: 'Service-Public',
  url: 'https://www.service-public.gouv.fr/particuliers/actualites/A19019',
}

/** Service-Public, public holidays and bridges in the private sector: only 1 May is compulsorily a day off, bridges decided by agreement or by the employer. */
export const PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE: DibodevSourceReference = {
  name: 'Service-Public',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2405',
}

/** Labour Code, art. L3134-13: public holidays of Bas-Rhin, Haut-Rhin and Moselle, all days off, with Good Friday (some communes) and the second day of Christmas. */
export const ALSACE_MOSELLE_HOLIDAYS_SOURCE: DibodevSourceReference = {
  name: 'Code du travail numérique',
  url: 'https://code.travail.gouv.fr/code-du-travail/l3134-13',
}

/** Service-Public, solidarity day: 7 more hours a year, date set by agreement or by the employer, not necessarily Whit Monday. */
export const SOLIDARITY_DAY_SOURCE: DibodevSourceReference = {
  name: 'Service-Public',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F39809',
}

/** Service-Public, school holidays 2026-2027 and 2027-2028 by zone, with the académies of each zone. */
export const SCHOOL_HOLIDAYS_SOURCE: DibodevSourceReference = {
  name: 'Service-Public',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F31952',
}
