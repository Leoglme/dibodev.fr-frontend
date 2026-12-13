import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

// Prices and features read on the publishers' own pages on 13 December 2026 (never on a comparison site):
// - Lightspeed Restaurant: https://www.lightspeedhq.com/fr/caisse/restaurant/pricing/ (the page does not say whether prices exclude VAT)
// - SumUp: https://www.sumup.com/fr-fr/tarifs/ and https://www.sumup.com/fr-fr/logiciel-de-caisse-sumup/
// - Combo: https://combohr.com/fr/nos-offres
// - Skello: https://www.skello.io/pricing
// - Koust: https://koust.net/tarifs/ (monthly prices read in the page's FAQ)
// - Yokitup: https://www.yokitup.com/tarifs
// - Zenchef: https://www.zenchef.com/fr/formules
// - Innovorder and Melba (quoted in the FAQ only): https://www.innovorder.com/prix and https://melba.io/fr/tarifs
// - No public price: Zelty, L'Addition, Popina, Inpulse, TheFork Manager ("sur devis")
// Rules read the same day on the official pages of the sources below. Check everything twice a year and move `UPDATED_AT`.

export const RESTAURANT_PAGE_UPDATED_AT: string = '2026-12-13'

export const RESTAURANT_PAGE_PROJECT_SLUG: string = 'gestion-temps'

/** Gest-Time hours report, with a fictional employee name in place of the real one. */
export const RESTAURANT_PAGE_SCREENSHOT_URL: string = '/images/tools/gest-time-time-report.webp'

/** Articles linked at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const RESTAURANT_PAGE_RELATED_ARTICLE_SLUGS: string[] = [
  'optimiser-site-web-restaurant-reservations-directes',
  'logiciel-gestion-des-temps-feuilles-heures-excel',
  'facture-electronique-artisan-ce-qui-change',
]

export const RESTAURANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS: number = 2

/** Free cold room temperature log and cleaning plan, in French only (French hygiene rules). */
export const RESTAURANT_TEMPLATE_PDF_PATH: string = '/modeles/releve-temperatures-plan-nettoyage-restaurant.pdf'

/** Excel version of the free template: temperature deviations flagged by formula, cleaning plan and delivery checks. */
export const RESTAURANT_TEMPLATE_XLSX_PATH: string = '/modeles/releve-temperatures-plan-nettoyage-restaurant.xlsx'

/** Secure cash register software (CGI, art. 286, I-3° bis): certificate or publisher's statement, restored by the 2026 finance law (page modified on 14 October 2026). */
export const CASH_REGISTER_SOFTWARE_SOURCE: DibodevSourceReference = {
  name: 'impots.gouv.fr',
  url: 'https://www.impots.gouv.fr/professionnel/questions/quel-est-le-champ-dapplication-de-lobligation-de-detenir-un-logiciel-de',
}

/** Food hygiene: 14-hour training for at least one person per commercial restaurant (CRPM, art. L233-4) and HACCP principles. */
export const FOOD_HYGIENE_TRAINING_SOURCE: DibodevSourceReference = {
  name: 'agriculture.gouv.fr',
  url: 'https://agriculture.gouv.fr/restauration-quelles-obligations-en-matiere-de-formation-a-lhygiene-des-aliments',
}

/** Food safety plan in commercial catering (DGAL technical instruction 2018-924, December 2022 annex): daily temperature checks, cleaning plan, delivery checks. */
export const HYGIENE_CONTROL_PLAN_SOURCE: DibodevSourceReference = {
  name: 'agriculture.gouv.fr',
  url: 'https://agriculture.gouv.fr/telecharger/93165',
}

/** Maximum storage temperatures of chilled and frozen food (order of 21 December 2009, regulation 853/2004). */
export const STORAGE_TEMPERATURES_SOURCE: DibodevSourceReference = {
  name: 'agriculture.gouv.fr',
  url: 'https://agriculture.gouv.fr/telecharger/119391',
}

/** Allergens in dishes served at the restaurant: written information on the 14 allergens, freely and directly accessible (page checked on 23 October 2025). */
export const ALLERGEN_INFORMATION_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F32192',
}
