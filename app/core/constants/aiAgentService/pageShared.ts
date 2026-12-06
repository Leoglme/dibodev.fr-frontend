import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const AI_AGENT_SERVICE_UPDATED_ON: string = '2026-12-06'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const AI_AGENT_SERVICE_PAGE_PATH: string = '/agent-ia-chatbot-entreprise'

/** `topic` query value that makes the contact form open with the "AI agent or chatbot that answers my customers" message. */
export const AI_AGENT_SERVICE_CONTACT_TOPIC: string = 'ai-agent'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const AI_AGENT_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: AI_AGENT_SERVICE_CONTACT_TOPIC,
  type: 'automation',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const AI_AGENT_SERVICE_TYPES: string[] = [
  'Custom AI chatbot development',
  'AI agent development',
  'AI customer service assistant',
  'WhatsApp Business chatbot integration',
  'Internal knowledge assistant based on company documents',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const AI_AGENT_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const AI_AGENT_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'ia-pour-pme-sur-mesure-agents-rag',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-no-code-ia-limites',
  'application-metier-sur-mesure-guide-tpe-pme',
  'aides-creation-site-internet-logiciel-2026',
]

/** Official sources quoted by the page, all read on 6 December 2026. */
export const AI_AGENT_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.cnil.fr/fr/chatbots-les-conseils-de-la-cnil-pour-respecter-les-droits-des-personnes',
  'https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative',
  'https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=OJ:L_202401689',
  'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
  'https://developers.facebook.com/docs/whatsapp/pricing',
]
