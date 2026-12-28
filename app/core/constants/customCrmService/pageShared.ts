import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const CUSTOM_CRM_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const CUSTOM_CRM_SERVICE_PAGE_PATH: string = '/crm-sur-mesure-petite-entreprise'

/** `topic` query value that makes the contact form open with the "build us a small custom CRM" message. */
export const CUSTOM_CRM_SERVICE_CONTACT_TOPIC: string = 'custom-crm'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const CUSTOM_CRM_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: CUSTOM_CRM_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const CUSTOM_CRM_SERVICE_TYPES: string[] = [
  'Custom CRM development',
  'Small business CRM',
  'Excel customer file to CRM migration',
  'Customer data import and deduplication',
  'CRM integration',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const CUSTOM_CRM_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const CUSTOM_CRM_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-b2b-quitter-excel-signes',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'application-metier-no-code-ia-limites',
]

/**
 * Official pages quoted by the page, read on 28 December 2026:
 * HubSpot pricing page (free tools: up to 2 users and 1,000 contacts, no time limit; Starter at a regular $20 per seat per month, reduced for new customers only to $10 billed monthly or $7 paid annually upfront; taxes excluded);
 * Pipedrive pricing page (Lite €14, Growth €39, Premium €59, Ultimate €79 per seat per month billed annually, VAT excluded);
 * Sellsy pricing page ("Sellsy Vente", the CRM alone: Standard €29, Evolution €49, Elite €79 per user per month excl. VAT paid annually, 12-month commitment; quotes and automatic reminders from Standard, advanced management of rights listed in Elite);
 * Axonaut pricing page (offer for companies under 10 employees: €97 per user per month excl. VAT with no commitment, €77.60 with a 1-year commitment, €58.20 with a 3-year commitment, all features included, unlimited quotes, invoices, CRM and contacts; from 10 employees, price on quote, from 5 users);
 * CNIL questions and answers on commercial activities (customer data used for prospecting: during the relationship, then three years; prospects: three years from collection or from their last contact; this reference framework is not binding, but a different choice must be justified);
 * CNIL page on the record of processing activities (organisations under 250 employees still have to list non-occasional processing, customer and prospect management being the example given);
 * CNIL security sheet on subcontracting (a contract that meets article 28 of the GDPR must be signed before the provider starts).
 */
export const CUSTOM_CRM_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.hubspot.fr/pricing/crm',
  'https://www.pipedrive.com/fr/pricing',
  'https://go.sellsy.com/tarifs',
  'https://axonaut.com/tarifs',
  'https://www.cnil.fr/fr/questions-reponses-sur-les-referentiels-relatifs-la-gestion-des-activites-commerciales-et-des',
  'https://www.cnil.fr/fr/RGPD-le-registre-des-activites-de-traitement',
  'https://www.cnil.fr/fr/securite-gerer-la-sous-traitance',
]
