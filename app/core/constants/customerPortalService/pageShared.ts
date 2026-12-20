import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const CUSTOMER_PORTAL_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const CUSTOMER_PORTAL_SERVICE_PAGE_PATH: string = '/espace-client-en-ligne-sur-mesure'

/** `topic` query value that makes the contact form open with the "a customer portal where our customers track their orders and download their invoices" message. */
export const CUSTOMER_PORTAL_SERVICE_CONTACT_TOPIC: string = 'customer-portal'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const CUSTOMER_PORTAL_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: CUSTOMER_PORTAL_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const CUSTOMER_PORTAL_SERVICE_TYPES: string[] = [
  'Customer portal development',
  'Online order tracking for customers',
  'Customer invoice and document download area',
  'Client extranet',
  'ERP and invoicing software integration',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const CUSTOMER_PORTAL_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const CUSTOMER_PORTAL_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'logiciel-reservation-en-ligne-sur-mesure-loisirs',
  'facture-electronique-artisan-ce-qui-change',
  'lovable-supabase-base-de-donnees-ouverte-verifier-rls',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * CNIL "Mots de passe : recommandations pour maîtriser sa sécurité" (published 14 October 2022, on deliberation no. 2022-100 of 21 July 2022: passwords never stored in plain text but transformed by a secure non-reversible function with a salt or a key, account restriction such as a delay after several failures or blocking after 10 failures, periodic change kept only for administrator accounts, multi-factor authentication protects better than a password);
 * CNIL "Sécurité : Authentifier les utilisateurs" (14 March 2024: one identifier per user and no shared account, only a hash of the passwords stored, multi-factor authentication favoured when the connection is reachable from outside the organisation's network);
 * CNIL "Sécurité : Gérer les habilitations" (13 March 2024: permissions removed as soon as a user is no longer authorised, a review of the permissions at least once a year);
 * CNIL "Sécurité : Tracer les opérations" (14 March 2024: creation, consultation, sharing, modification and deletion logged, logs kept between six months and one year, users informed);
 * DGFiP "Foire aux questions – Je découvre la facturation électronique" (version of 1 September 2026: invoices to business customers established in France go through an accredited platform ("plateforme agréée"), a simple PDF sent electronically is not an electronic invoice, an invoice to a non-taxable or international customer can still be sent through the channel of your choice);
 * DGFiP "Facturation électronique : guide pratique de démarrage" (updated December 2026, question 15: when the electronic flow works, no systematic duplicate by email, PDF or customer portal; a duplicate is tied to the original invoice and marked "duplicata", "copie" or "copie de continuité").
 */
export const CUSTOMER_PORTAL_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.cnil.fr/fr/mots-de-passe-recommandations-pour-maitriser-sa-securite',
  'https://www.cnil.fr/fr/securite-authentifier-les-utilisateurs',
  'https://www.cnil.fr/fr/securite-gerer-les-habilitations',
  'https://www.cnil.fr/fr/securite-tracer-les-operations',
  'https://www.impots.gouv.fr/foire-aux-questions-je-decouvre-la-facturation-electronique',
  'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf',
]
