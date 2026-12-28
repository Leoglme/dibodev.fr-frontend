import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const FREELANCE_AI_DEVELOPER_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const FREELANCE_AI_DEVELOPER_SERVICE_PAGE_PATH: string = '/developpeur-ia-freelance'

/** `topic` query value that makes the contact form open with the "I am looking for a freelance AI developer" message. */
export const FREELANCE_AI_DEVELOPER_SERVICE_CONTACT_TOPIC: string = 'freelance-ai-developer'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const FREELANCE_AI_DEVELOPER_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: FREELANCE_AI_DEVELOPER_SERVICE_CONTACT_TOPIC,
  type: 'automation',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const FREELANCE_AI_DEVELOPER_SERVICE_TYPES: string[] = [
  'Freelance AI development',
  'AI agent development',
  'Custom AI assistant development',
  'AI automation',
  'MCP server development',
  'Document processing with AI',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const FREELANCE_AI_DEVELOPER_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const FREELANCE_AI_DEVELOPER_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'ia-pour-pme-sur-mesure-agents-rag',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-no-code-ia-limites',
  'reprendre-application-vibe-coding',
  'application-metier-sur-mesure-guide-tpe-pme',
]

/**
 * Official sources quoted by the page, read on 28 December 2026:
 * CNIL "Les questions-réponses de la CNIL sur l'utilisation d'un système d'IA générative" (published on 18 July 2024: these systems can produce inaccurate results that look plausible; start from concrete needs; avoid entering personal data as much as possible; an on-premise deployment is generally safer for personal data or sensitive documents);
 * European Commission "AI Act" page (updated on 27 November 2026: people using AI systems such as chatbots should be made aware that they are interacting with a machine; transparency rules in effect from August 2026);
 * OpenAI "Enterprise privacy" (API data is not used for training unless the customer opts in; API inputs and outputs may be kept up to 30 days to provide the services and identify abuse);
 * Claude Privacy Center "Is my data used for model training?" (inputs and outputs of the commercial products, the Anthropic API included, are not used for training by default).
 */
export const FREELANCE_AI_DEVELOPER_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative',
  'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
  'https://openai.com/enterprise-privacy/',
  'https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training',
]
