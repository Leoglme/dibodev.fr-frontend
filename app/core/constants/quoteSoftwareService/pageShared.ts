import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const QUOTE_SOFTWARE_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const QUOTE_SOFTWARE_SERVICE_PAGE_PATH: string = '/logiciel-de-devis-sur-mesure'

/** `topic` query value that makes the contact form open with the "quoting software with our own pricing rules" message. */
export const QUOTE_SOFTWARE_SERVICE_CONTACT_TOPIC: string = 'quote-software'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const QUOTE_SOFTWARE_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: QUOTE_SOFTWARE_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const QUOTE_SOFTWARE_SERVICE_TYPES: string[] = [
  'Custom quoting software development',
  'Quote generator with custom pricing rules',
  'Configure, price, quote (CPQ) software',
  'AI-assisted quote preparation',
  'Invoicing software integration',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const QUOTE_SOFTWARE_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const QUOTE_SOFTWARE_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'alternative-obat-logiciel-devis-batiment',
  'electricien-outil-sur-mesure-devis-interventions-factures',
  'ia-pour-pme-sur-mesure-agents-rag',
  'facture-electronique-artisan-ce-qui-change',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * Entreprendre.Service-Public "Devis obligatoire : activités concernées" (checked by Service-Public on 9 September 2022: a quote is compulsory in some activities, including building work and home repairs and removals; what a quote for building work must show, from the date and the detailed breakdown in quantity and price to the total excluding and including VAT, how long the offer is valid and whether the quote is free; an accepted quote binds the business);
 * Entreprendre.Service-Public "Documents commerciaux d'une société" (checked on 8 December 2025: a quote is not systematically compulsory, its mentions depend on the sector, a craft business shows its compulsory professional insurance on its quotes and invoices);
 * DGFiP "Foire aux questions – Je découvre la facturation électronique" (version of 1 September 2026: documents other than invoices are outside the scope of the reform and are exchanged as the business chooses; invoices to business customers established in France go through an accredited platform ("plateforme agréée"); small, medium and micro businesses issue electronic invoices by 1 September 2027 at the latest).
 */
export const QUOTE_SOFTWARE_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://entreprendre.service-public.gouv.fr/vosdroits/F31144',
  'https://entreprendre.service-public.gouv.fr/vosdroits/F37371',
  'https://www.impots.gouv.fr/foire-aux-questions-je-decouvre-la-facturation-electronique',
]
