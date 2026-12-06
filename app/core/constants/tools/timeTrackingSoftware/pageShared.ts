// Prices and features read on the publishers' own pages on 6 December 2026 (never on a comparison site):
// - Shiftbase: https://www.shiftbase.com/fr/pricing (the page does not say whether prices exclude VAT)
// - Planday: https://www.planday.com/fr/tarifs (euro prices only shown once the page is rendered; excl. or incl. VAT not stated)
// - Combo, formerly Snapshift: https://combohr.com/fr/nos-offres (excl. or incl. VAT and commitment not stated)
// - Skello: https://www.skello.io/pricing (excl. or incl. VAT and what the price covers, sites or employees, not stated)
// - Eurécia: https://www.eurecia.com/tarifs (module prices read in the page's price simulator, for 10 users)
// - Lucca: https://www.lucca.fr/tarifs/ (prices shown only for businesses of more than 100 employees)
// - Kelio: https://www.kelio.com/tarifs.html (indicative "from" prices, for 50 employees and more)
// - Jibble (quoted in the FAQ only): https://www.jibble.io/fr and https://www.jibble.io/upgrade-plans (free plan only, paid prices unreadable)
// Rules read the same day on Légifrance, Service-Public and the CNIL (sources shared with the time clock sheet and weekly schedule templates).
// Check everything twice a year and move `UPDATED_AT`.

export const TIME_TRACKING_PAGE_UPDATED_AT: string = '2026-12-06'

export const TIME_TRACKING_PAGE_PROJECT_SLUG: string = 'gestion-temps'

/** Gest-Time hours report, with a fictional employee name in place of the real one. */
export const TIME_TRACKING_PAGE_SCREENSHOT_URL: string = '/images/tools/gest-time-time-report.webp'

/** Articles linked at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const TIME_TRACKING_PAGE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-gestion-des-temps-feuilles-heures-excel',
  'logiciel-metier-b2b-quitter-excel-signes',
  'application-metier-sur-mesure-guide-tpe-pme',
]

export const TIME_TRACKING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS: number = 2

/** Free time clock sheet offered on the page: weekly sheet and monthly summary, in French only. */
export const TIME_TRACKING_TEMPLATE_PDF_PATH: string = '/modeles/fiche-de-pointage-heures-de-travail.pdf'

/** Excel version of the time clock sheet: daily hours, weekly total and overtime calculated. */
export const TIME_TRACKING_TEMPLATE_XLSX_PATH: string = '/modeles/fiche-de-pointage-heures-de-travail.xlsx'
