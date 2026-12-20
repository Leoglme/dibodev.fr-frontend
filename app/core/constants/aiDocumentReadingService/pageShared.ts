import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const AI_DOCUMENT_READING_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const AI_DOCUMENT_READING_SERVICE_PAGE_PATH: string = '/ia-lecture-bons-de-livraison-factures'

/** `topic` query value that makes the contact form open with the "delivery notes and supplier invoices read by AI" message. */
export const AI_DOCUMENT_READING_SERVICE_CONTACT_TOPIC: string = 'ai-document-reading'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const AI_DOCUMENT_READING_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: AI_DOCUMENT_READING_SERVICE_CONTACT_TOPIC,
  type: 'automation',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const AI_DOCUMENT_READING_SERVICE_TYPES: string[] = [
  'AI document data extraction',
  'Delivery note data entry automation',
  'Supplier invoice data entry automation',
  'AI automation',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const AI_DOCUMENT_READING_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const AI_DOCUMENT_READING_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'ia-pour-pme-sur-mesure-agents-rag',
  'facture-electronique-artisan-ce-qui-change',
  'logiciel-gestion-de-stock-sur-mesure-pme-inventaire',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'application-metier-no-code-ia-limites',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * impots.gouv.fr "Je découvre la facturation électronique" (modified 26 May 2026: every business must be able to receive e-invoices from 1 September 2026; accepted formats "UBL, CII ou tout format mixte" joining a structured data file to an image file; a scanned paper invoice or a simple PDF will no longer comply);
 * DGFiP FAQ "Je découvre la facturation électronique" (version of 1 September 2026: 4.1 e-invoicing covers transactions within the scope of VAT between taxable persons established in France, and documents other than invoices stay outside the scheme and keep being exchanged as each business chooses; 5.1 receiving is mandatory for every business since 1 September 2026, small, medium and micro businesses issue by 1 September 2027 at the latest; 5.2 until a business is bound to issue, it may send all or part of its invoices in the format it wishes);
 * DGFiP "Facturation électronique : guide pratique de démarrage" (December 2026: question 3, an invoice received by email, as a PDF or on paper must not be set aside only because it did not come through the expected electronic channel when it matches a real transaction; question 5, the same invoice received through several channels must not lead to a double payment or a double booking, compared on its number, supplier, date and amounts; question 33, before any payment the business checks the invoice against the order and the delivery, and a change of bank details is confirmed with a known contact);
 * CNIL "Les questions-réponses de la CNIL sur l'utilisation d'un système d'IA générative" (generative AI systems can produce inaccurate results that still look plausible; start from concrete needs and avoid entering personal data as much as possible).
 */
export const AI_DOCUMENT_READING_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique',
  'https://www.impots.gouv.fr/foire-aux-questions-je-decouvre-la-facturation-electronique',
  'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf',
  'https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative',
]
