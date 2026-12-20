import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGE_PATH: string = '/assistant-ia-documents-internes'

/** `topic` query value that makes the contact form open with the "AI assistant that answers my employees from our internal documents" message. */
export const INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_CONTACT_TOPIC: string = 'internal-documents-ai-assistant'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_CONTACT_TOPIC,
  type: 'automation',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_TYPES: string[] = [
  'Internal knowledge assistant based on company documents',
  'Retrieval-augmented generation (RAG) assistant',
  'Custom AI assistant for employees',
  'Permission-aware AI search across internal documents',
  'AI assistant for procedures, technical sheets and standard contracts',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'ia-pour-pme-sur-mesure-agents-rag',
  'application-metier-no-code-ia-limites',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'aides-creation-site-internet-logiciel-2026',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * CNIL "Les questions-réponses de la CNIL sur l'utilisation d'un système d'IA générative" (published on 18 July 2024: these systems can produce inaccurate results that look plausible; for personal data or sensitive documents, for example in a RAG, an on-premise deployment is generally safer; an external infrastructure must be secured by a data processing contract; the deployer who connects the system to its own knowledge base (RAG) is also responsible for that processing when it contains personal data);
 * OpenAI "Enterprise privacy" (updated on 8 January 2026: business data of ChatGPT Business, Enterprise, Edu and the API Platform is not used for training by default; API inputs and outputs may be kept up to 30 days to identify abuse);
 * Claude Privacy Center "Is my data used for model training?" and "Who owns and manages the data of my team?" (inputs and outputs of the commercial products, such as the Anthropic API and Claude for Work, the Team and Enterprise plans, are not used for training by default);
 * Mistral Help Center "Where do you store my data or my Organization's data?" (data hosted in the European Union by default, in the United States only through the US API endpoint) and "Can I opt out of my input or output data being used for training?" (for the API, a toggle in the Privacy settings of the admin panel);
 * Microsoft Learn "Data, Privacy, and Security for Microsoft Copilot" (updated on 9 December 2026: Copilot only surfaces organizational data to which each user has at least view permission; prompts, responses and data accessed through Microsoft Graph are not used to train foundation models);
 * Google Workspace "Generative AI in Google Workspace Privacy Hub" (Gemini only retrieves content the user has access to; Workspace does not use customer data for training models without the customer's permission).
 */
export const INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative',
  'https://openai.com/enterprise-privacy/',
  'https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training',
  'https://privacy.claude.com/en/articles/9265372-who-owns-and-manages-the-data-of-my-team',
  'https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data',
  'https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training',
  'https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy',
  'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
]
