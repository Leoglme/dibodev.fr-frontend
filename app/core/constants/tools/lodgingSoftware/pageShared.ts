import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

// Prices and features read on the publishers' own pages on 13 December 2026 (never on a comparison site):
// - Elloha: https://www.elloha.com/ (pricing section, `#tarifs`; the page does not say whether prices exclude VAT)
// - Smoobu: https://www.smoobu.com/fr/prix/ (VAT is added at checkout)
// - Lodgify: https://www.lodgify.com/fr/tarifs/ (only the euro price of the page's FAQ is used: the plan cards showed dollars)
// - Beds24: https://beds24.com/pricing.html
// - Eviivo: https://eviivo.com/fr/tarifs/ (prices excluding VAT)
// - Thaïs PMS: https://thais-pms.com/tarifs (subscription examples excluding VAT; modules and setup fees not said)
// - No public price: Amenitiz (https://www.amenitiz.com/fr/nos-tarifs and https://www.amenitiz.com/fr/product/compliance),
//   Mews (https://www.mews.com/fr/pricing), Misterbooking (https://www.misterbooking.com/) ("sur devis")
// Rules read the same day on the official pages of the sources below. Check everything twice a year and move `UPDATED_AT`.

/** Day the prices and rules of the page were last read on the publishers' and official pages. */
export const LODGING_PAGE_UPDATED_AT: string = '2026-12-13'

/** Project shown as proof: the Izidoor booking platform. */
export const LODGING_PAGE_PROJECT_SLUG: string = 'izidoor'

/** Transparent laptop and phone mockup of the Izidoor planning: shown without the browser frame. */
export const LODGING_PAGE_SCREENSHOT_URL: string = '/images/tools/izidoor-booking-mockup.webp'

/** Articles linked at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const LODGING_PAGE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-reservation-en-ligne-sur-mesure-loisirs',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'facture-electronique-artisan-ce-qui-change',
]

/** Rows of the three-option comparison shown on phones before the "see more" button. */
export const LODGING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS: number = 2

/** Furnished tourist rental: declaration at the town hall, registration number in every listing, who collects the tourist tax (page checked on 21 May 2026). */
export const FURNISHED_TOURIST_RENTAL_DECLARATION_SOURCE: DibodevSourceReference = {
  name: 'service-public.gouv.fr',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2043',
}

/** Guest rooms: 5 rooms and 15 guests at most, declaration at the town hall, prices displayed in three places (page checked on 21 May 2026). */
export const GUEST_ROOMS_RULES_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F31521',
}

/** Tourist tax: set by the municipality, per person and per night, 2026 scale and 1 to 5 % for unclassified lodgings (page checked on 1 January 2026). */
export const TOURIST_TAX_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F31635',
}

/** Individual police form filled in by every foreign guest, kept 6 months (page checked on 22 January 2025). */
export const FOREIGN_GUEST_POLICE_FORM_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F33458',
}

/** Hotels: prices displayed at the reception and outside, and bill handed over on payment (DGCCRF page written on 22 April 2026). */
export const HOTEL_PRICE_DISPLAY_SOURCE: DibodevSourceReference = {
  name: 'DGCCRF',
  url: 'https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/hotels-droits-et-obligations-des-professionnels',
}
