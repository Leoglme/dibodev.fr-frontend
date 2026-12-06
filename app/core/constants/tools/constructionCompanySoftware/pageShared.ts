import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

// Prices and features read on the publishers' own pages on 6 December 2026 (never on a comparison site):
// - Tolteck: https://www.tolteck.com/fr-fr/tarifs/ and https://www.tolteck.com/fr-fr/fonctionnalites/
// - Costructor: https://costructor.co/tarifs
// - Batappli: https://www.batappli.fr/tarifs (yearly prices were under a promotion that day: only monthly prices are written)
// - Mediabat: https://www.mediabat.com/tarifs/ (the page does not say whether prices exclude VAT, nor how long the commitment is)
// - Obat: https://www.obat.fr/tarifs/
// - Sage Batigest Connect: https://www.sage.com/fr-fr/produits/sage-batigest-connect/
// - hemea Club Pro: https://www.hemea.com/fr/pro/tarifs
// - EBP Bâtiment ELITE: https://www.ebp.com/logiciel-batiment (no public price: "sur devis")
// - Extrabat (quoted in the FAQ only): https://www.extrabat.com/tarifs/
// Rules read the same day on the official pages of the sources below. Check everything twice a year and move `UPDATED_AT`.

export const CONSTRUCTION_COMPANY_PAGE_UPDATED_AT: string = '2026-12-06'

export const CONSTRUCTION_COMPANY_PAGE_PROJECT_SLUG: string = 'gestion-temps'

/** Gest-Time hours report, with a fictional employee name in place of the real one. */
export const CONSTRUCTION_COMPANY_PAGE_SCREENSHOT_URL: string = '/images/tools/gest-time-time-report.webp'

/** Articles linked at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const CONSTRUCTION_COMPANY_PAGE_RELATED_ARTICLE_SLUGS: string[] = [
  'artisan-btp-gerer-ses-chantiers-sans-excel-avec-un-outil-dedie',
  'alternative-obat-logiciel-devis-batiment',
  'alternative-tolteck-logiciel-devis-artisan',
  'alternative-batappli-logiciel-batiment',
  'alternative-batigest-logiciel-batiment',
  'facture-electronique-artisan-ce-qui-change',
]

export const CONSTRUCTION_COMPANY_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS: number = 2

/** Mandatory quote for building works and its minimum contents (page written on 27 October 2023, read on 6 December 2026). */
export const BUILDING_WORKS_QUOTE_SOURCE: DibodevSourceReference = {
  name: 'economie.gouv.fr',
  url: 'https://www.economie.gouv.fr/entreprises/gerer-sa-comptabilite-et-ses-demarches/devis-obligatoire-comment-ca-marche',
}

/** Environment Code, art. D541-45-1 (in force since 1 July 2021, read on 6 December 2026): waste quantity, sorting, collection points and cost on works quotes. */
export const SITE_WASTE_ON_QUOTES_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042879507',
}

/** E-invoicing calendar: every business receives since 1 September 2026, small businesses issue from 1 September 2027 (read on 6 December 2026). */
export const E_INVOICING_CALENDAR_SOURCE: DibodevSourceReference = {
  name: 'economie.gouv.fr',
  url: 'https://www.economie.gouv.fr/tout-savoir-sur-la-facturation-electronique-pour-les-entreprises',
}
