import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

// Prices and features read on the publishers' own pages on 13 December 2026 (never on a comparison site):
// - Booksy: https://biz.booksy.com/fr-fr/tarifs (prices excluding VAT)
// - Fresha: https://www.fresha.com/fr/pricing (prices excluding VAT)
// - Treatwell Expert (formerly Wavy): https://www.treatwell.fr/partenaires/treatwell-expert-wavy/ (the page does not say whether prices exclude VAT)
// - Merlin (Ikosoft): https://www2.ikosoft.com/tarifs/packs-logiciel/ (prices excluding VAT)
// - MyHAIR (Fiducial): https://www.fiducial.fr/MyHAIR (prices excluding VAT)
// - Shortcuts: https://shortcuts.fr/nos-tarifs/ (the page does not say whether prices exclude VAT)
// - Treatwell marketplace (Starter and Advanced): https://www.treatwell.fr/partenaires/tarifs/ (commission shown, monthly fee not shown)
// - Planity: https://info.planity.com/tarifs and https://info.planity.com/votre-metier/coiffeur (no subscription price: "sur devis")
// - kiute.com and flexybeauty.com redirect to Booksy; wavy.co redirects to the Treatwell Expert page
// Hairdressing and beauty rules read the same day on the DGCCRF page below. Check everything twice a year and move `UPDATED_AT`.

/** Day the publishers' prices and the rules were read. */
export const HAIR_SALON_PAGE_UPDATED_AT: string = '2026-12-13'

/** Project shown as proof: the Izidoor booking platform. */
export const HAIR_SALON_PAGE_PROJECT_SLUG: string = 'izidoor'

/** Transparent laptop and phone mockup of the Izidoor planning: shown without the browser frame. */
export const HAIR_SALON_PAGE_SCREENSHOT_URL: string = '/images/tools/izidoor-booking-mockup.webp'

/** Articles linked at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const HAIR_SALON_PAGE_RELATED_ARTICLE_SLUGS: string[] = [
  'coach-sportif-limiter-les-annulations-avec-un-outil-de-reservation-en-ligne',
  'logiciel-reservation-en-ligne-sur-mesure-loisirs',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'facture-electronique-artisan-ce-qui-change',
]

/** Number of rows of the three-option table shown before the "see more" button on small screens. */
export const HAIR_SALON_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS: number = 2

/** DGCCRF questions and answers on hairdressing and beauty care: price display, qualification of hairdressers, barbers and beauticians (written on 20 November 2026). */
export const HAIR_AND_BEAUTY_RULES_SOURCE: DibodevSourceReference = {
  name: 'DGCCRF',
  url: 'https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/faq-encadrement-des-soins-esthetiques-et-de-la-coiffure',
}
