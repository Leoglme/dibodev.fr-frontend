import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const SOFTWARE_INTEGRATION_SERVICE_UPDATED_ON: string = '2026-11-29'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const SOFTWARE_INTEGRATION_SERVICE_PAGE_PATH: string = '/relier-deux-logiciels'

/** `topic` query value that makes the contact form open with the "connect my two software tools" message. */
export const SOFTWARE_INTEGRATION_SERVICE_CONTACT_TOPIC: string = 'software-integration'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const SOFTWARE_INTEGRATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: SOFTWARE_INTEGRATION_SERVICE_CONTACT_TOPIC,
  type: 'automation',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const SOFTWARE_INTEGRATION_SERVICE_TYPES: string[] = [
  'Software integration',
  'Custom connector development',
  'API integration',
  'Data synchronization',
  'Business process automation',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const SOFTWARE_INTEGRATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 2500, 5000]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const SOFTWARE_INTEGRATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-gestion-de-stock-sur-mesure-pme-inventaire',
  'alternative-erplain-logiciel-gestion-de-stock',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'logiciel-metier-b2b-quitter-excel-signes',
  'application-metier-sur-mesure-guide-tpe-pme',
  'facture-electronique-artisan-ce-qui-change',
]

/** Official sources quoted by the page: none, it states no legal, regulatory or publisher fact. */
export const SOFTWARE_INTEGRATION_SERVICE_OFFICIAL_SOURCES: string[] = []
