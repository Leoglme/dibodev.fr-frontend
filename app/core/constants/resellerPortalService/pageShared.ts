import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const RESELLER_PORTAL_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const RESELLER_PORTAL_SERVICE_PAGE_PATH: string = '/portail-revendeurs-sur-mesure'

/** `topic` query value that makes the contact form open with the "a portal where our resellers order and download our images" message. */
export const RESELLER_PORTAL_SERVICE_CONTACT_TOPIC: string = 'reseller-portal'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const RESELLER_PORTAL_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: RESELLER_PORTAL_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const RESELLER_PORTAL_SERVICE_TYPES: string[] = [
  'Reseller portal development',
  'B2B ordering portal',
  'Dealer extranet',
  'Digital asset library for resellers',
  'ERP integration',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const RESELLER_PORTAL_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const RESELLER_PORTAL_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'logiciel-gestion-de-stock-sur-mesure-pme-inventaire',
  'logiciel-metier-b2b-quitter-excel-signes',
]

/**
 * Official sources quoted by the page (the invoices shown in the portal), read on 20 December 2026:
 * DGFiP "Foire aux questions – Je découvre la facturation électronique" (version of 1 September 2026: since 1 September 2026 every business must receive electronic invoices through an accredited platform ("plateforme agréée"), large and mid-sized businesses also issue them, small, medium and micro businesses issue them by 1 September 2027 at the latest; invoices to business customers go through an accredited platform);
 * DGFiP "Facturation électronique : guide pratique de démarrage" (updated December 2026, question 15: when the electronic flow works, no systematic duplicate by email, PDF or customer portal; a duplicate is tied to the original invoice and marked "duplicata", "copie" or "copie de continuité").
 */
export const RESELLER_PORTAL_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.impots.gouv.fr/foire-aux-questions-je-decouvre-la-facturation-electronique',
  'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf',
]
