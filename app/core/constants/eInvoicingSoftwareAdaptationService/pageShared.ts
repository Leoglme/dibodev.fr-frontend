import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGE_PATH: string = '/adapter-logiciel-facture-electronique'

/** `topic` query value that makes the contact form open with the "adapt our in-house invoicing software to e-invoicing" message. */
export const E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_CONTACT_TOPIC: string = 'e-invoicing-adaptation'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_TYPES: string[] = [
  'E-invoicing compliance for in-house invoicing software',
  'Accredited e-invoicing platform API integration',
  'Structured invoice generation (UBL, CII, Factur-X)',
  'Custom business software update',
  'PHP application upgrade',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 690, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'facture-electronique-artisan-ce-qui-change',
  'logiciel-facturation-garage-devis-ordre-de-reparation-facture',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'logiciel-metier-b2b-quitter-excel-signes',
  'developpement-logiciel-b2b-sur-mesure-prix',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * impots.gouv.fr "Je passe à la facturation électronique" (modified 1 September 2026: the reform applies since 1 September 2026, invoices go through accredited platforms, "plateformes agréées");
 * impots.gouv.fr "Je découvre la facturation électronique" (modified 26 May 2026: formats "UBL, CII ou tout format mixte", a scan or a simple PDF is no longer compliant, e-reporting of transaction and payment data on the same calendar);
 * DGFiP "Foire aux questions – Je découvre la facturation électronique" (version of 1 September 2026: role of the accredited platforms, a "solution compatible" must offer the expected features and be connected to at least one accredited platform, free choice and change of platform, a simple PDF is not an electronic invoice, refusal with a reason and lifecycle statuses, four new mandatory mentions from 1 September 2026, reception for all since 1 September 2026 and issuing by 1 September 2027 at the latest for small, medium and micro businesses, the issuer's platform extracts the data for the tax authority, "Encaissée" status for payment data);
 * DGFiP "Foire aux questions – J'approfondis la facturation électronique" (version of 1 September 2026: common minimum set of formats on every accredited platform, fine of €50 per invoice not issued electronically capped at €15,000 per calendar year with the first offence not fined, €500 then €1,000 per three-month period without a reception platform after formal notice);
 * DGFiP "Facturation électronique : guide pratique de démarrage" (updated December 2026: the legal calendar stays, no fine for 2026 breaches, from 1 January 2027 the administration separates businesses that act from those that did nothing, motivated "refusée" status, no systematic duplicates and copies marked as such, Chorus Pro still receives public-sector invoices and, since 1 September 2026, accredited platforms send simple invoices (not public works) there in UBL, CII or Factur-X, only platforms update the directory);
 * DGFiP "Présentation des logos plateforme agréée et solution compatible" (September 2025: an accredited platform, formerly "PDP", is registered by the DGFiP; a compatible solution, such as invoicing software already used by the business, is not registered and must be connected to an accredited platform);
 * impots.gouv.fr "Je consulte la liste des plateformes agréées" (modified 18 December 2026: an accredited platform is a dematerialisation operator registered by the State);
 * impots.gouv.fr "Spécifications externes B2B" (modified 18 December 2026: external specifications version 3.3, AFNOR XP Z12-012 "Formats et profils des messages Factures et Statuts de cycle de vie", December 2026 version);
 * Entreprendre.Service-Public.gouv.fr news A18953 (published 2 September 2026: reception for all since 1 September 2026, issuing for small, medium and micro businesses from 1 September 2027).
 */
export const E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique',
  'https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique',
  'https://www.impots.gouv.fr/foire-aux-questions-je-decouvre-la-facturation-electronique',
  'https://www.impots.gouv.fr/foire-aux-questions-japprofondis-la-facturation-electronique',
  'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf',
  'https://www.impots.gouv.fr/presentation-des-logos-plateforme-agreee-et-solution-compatible',
  'https://www.impots.gouv.fr/je-consulte-la-liste-des-plateformes-agreees',
  'https://www.impots.gouv.fr/portail/specifications-externes-b2b',
  'https://entreprendre.service-public.gouv.fr/actualites/A18953',
]
