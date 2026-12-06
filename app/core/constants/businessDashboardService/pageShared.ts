import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const BUSINESS_DASHBOARD_SERVICE_UPDATED_ON: string = '2026-12-06'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const BUSINESS_DASHBOARD_SERVICE_PAGE_PATH: string = '/tableau-de-bord-sur-mesure'

/** `topic` query value that makes the contact form open with the "gather the figures of my software in one dashboard" message. */
export const BUSINESS_DASHBOARD_SERVICE_CONTACT_TOPIC: string = 'business-dashboard'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const BUSINESS_DASHBOARD_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: BUSINESS_DASHBOARD_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const BUSINESS_DASHBOARD_SERVICE_TYPES: string[] = [
  'Custom business dashboard',
  'Management reporting',
  'Data integration',
  'API integration',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const BUSINESS_DASHBOARD_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 5000]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const BUSINESS_DASHBOARD_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-b2b-quitter-excel-signes',
  'logiciel-gestion-des-temps-feuilles-heures-excel',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'application-metier-no-code-ia-limites',
]
