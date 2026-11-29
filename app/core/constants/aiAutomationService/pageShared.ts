import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const AI_AUTOMATION_SERVICE_UPDATED_ON: string = '2026-11-29'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const AI_AUTOMATION_SERVICE_PAGE_PATH: string = '/automatisation-ia-petite-entreprise'

/** `topic` query value that makes the contact form open with the "automate a repetitive task with AI" message. */
export const AI_AUTOMATION_SERVICE_CONTACT_TOPIC: string = 'ai-automation'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const AI_AUTOMATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: AI_AUTOMATION_SERVICE_CONTACT_TOPIC,
  type: 'automation',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const AI_AUTOMATION_SERVICE_TYPES: string[] = [
  'AI automation',
  'Custom AI assistant development',
  'Custom chatbot development',
  'Document and email processing with AI',
  'Business process automation',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const AI_AUTOMATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const AI_AUTOMATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'aides-creation-site-internet-logiciel-2026',
  'reprendre-application-vibe-coding',
  'etre-cite-par-chatgpt-site-petite-entreprise',
  'apparaitre-mode-ia-google-site-entreprise',
]

/** Official sources quoted by the page, both read on the CNIL website on 29 November 2026. */
export const AI_AUTOMATION_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative',
  'https://www.cnil.fr/fr/profilage-et-decision-entierement-automatisee',
]
