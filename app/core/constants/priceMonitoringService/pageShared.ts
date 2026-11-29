import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const PRICE_MONITORING_SERVICE_UPDATED_AT: string = '2026-11-29'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const PRICE_MONITORING_SERVICE_PAGE_PATH: string = '/suivi-prix-concurrents'

/** `topic` query value that makes the contact form open with the "track my competitors' prices" message. */
export const PRICE_MONITORING_SERVICE_CONTACT_TOPIC: string = 'price-monitoring'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const PRICE_MONITORING_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: PRICE_MONITORING_SERVICE_CONTACT_TOPIC,
  type: 'other',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const PRICE_MONITORING_SERVICE_TYPES: string[] = [
  'Competitor price tracking tool',
  'Custom price monitoring software',
  'Reseller price monitoring',
  'Price dashboard development',
  'Custom business software development',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const PRICE_MONITORING_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const PRICE_MONITORING_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'logiciel-metier-b2b-quitter-excel-signes',
  'logiciel-gestion-de-stock-sur-mesure-pme-inventaire',
  'freelance-ou-agence-rennes-outil-metier-sur-mesure',
]

/** Official pages read on the update day for the legal answer and the subscription software named on the page. */
export const PRICE_MONITORING_SERVICE_OFFICIAL_SOURCE_URLS: string[] = [
  'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006279245',
  'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006279247',
  'https://www.cnil.fr/fr/focus-interet-legitime-collecte-par-moissonnage',
  'https://prisync.com/',
  'https://www.price2spy.com/',
  'https://www.lengow.com/fr/solutions/netrivals/veille-tarifaire-concurrentielle/',
]
