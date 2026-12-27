import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

// Prices and features read on the publishers' own pages on 27 December 2026, in a browser located in France (never on a comparison site):
// - ChatGPT (OpenAI): https://chatgpt.com/fr-FR/pricing/ and https://chatgpt.com/fr-FR/pricing/?type=team (euros; the page does not say whether VAT is included)
// - Microsoft 365 Copilot: https://www.microsoft.com/fr-fr/copilot/pricing/business (euros excluding VAT; Copilot Business is discounted to 15.60 € until 31 December 2026, first year only)
// - Google Workspace with Gemini: https://workspace.google.com/intl/fr/pricing (euros excluding taxes; the launch discounts for new customers are not used)
// - Claude (Anthropic): https://claude.com/fr/pricing (Pro, euros including VAT) and https://support.claude.com/en/articles/9266767-what-is-the-team-plan (Team, US dollars excluding taxes: the euro price was not read)
// - Mistral Vibe, formerly Le Chat: https://mistral.ai/fr/pricing (euros including taxes, country set to France)
// AI literacy obligation quoted in the FAQ: https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers
// Where the data goes was read the same day on the official pages of the sources below. Plans change often: check everything every three months and move `UPDATED_AT`.

/** Day the prices and rules of the page were last read on the publishers' and official pages. */
export const BUSINESS_AI_ASSISTANT_PAGE_UPDATED_AT: string = '2026-12-27'

/** Project shown as proof: NightForge, which runs AI agents with safeguards. */
export const BUSINESS_AI_ASSISTANT_PAGE_PROJECT_SLUG: string = 'nightforge'

/** Dashboard screenshot of NightForge, the one of its project page. */
export const BUSINESS_AI_ASSISTANT_PAGE_SCREENSHOT_URL: string =
  'https://a.storyblok.com/f/290162729601023/1024x659/be71c680d5/nightforge-tableau-de-bord.jpg'

/** Articles linked at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const BUSINESS_AI_ASSISTANT_PAGE_RELATED_ARTICLE_SLUGS: string[] = [
  'ia-pour-pme-sur-mesure-agents-rag',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-no-code-ia-limites',
  'application-metier-sur-mesure-guide-tpe-pme',
]

/** Rows of the three-option comparison shown on phones before the "see more" button. */
export const BUSINESS_AI_ASSISTANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS: number = 2

/** ChatGPT Business: storage region chosen when the workspace is created, copy of every prompt and response kept in the United States for a limited time. */
export const CHATGPT_BUSINESS_DATA_SOURCE: DibodevSourceReference = {
  name: 'OpenAI',
  url: 'https://help.openai.com/en/articles/20001418-where-your-chatgpt-business-content-is-stored',
}

/** Microsoft Copilot: EU traffic stays within the EU Data Boundary, prompts and responses do not train the foundation models. */
export const MICROSOFT_COPILOT_DATA_SOURCE: DibodevSourceReference = {
  name: 'Microsoft Learn',
  url: 'https://learn.microsoft.com/fr-fr/copilot/plan/microsoft-365-copilot-privacy',
}

/** Google Workspace data regions: editions that can choose the European Union, Gemini prompts and responses covered (page updated on 21 July 2026). */
export const GOOGLE_WORKSPACE_DATA_REGIONS_SOURCE: DibodevSourceReference = {
  name: 'Google Workspace',
  url: 'https://knowledge.workspace.google.com/admin/compliance/data-covered-by-data-regions',
}

/** Claude commercial products: data stored in the United States, processing in several regions (page dated 16 June 2026). */
export const CLAUDE_DATA_LOCATION_SOURCE: DibodevSourceReference = {
  name: 'Anthropic',
  url: 'https://privacy.claude.com/en/articles/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers',
}

/** Mistral: data hosted in the European Union by default, temporary transfers outside it for some features. */
export const MISTRAL_DATA_LOCATION_SOURCE: DibodevSourceReference = {
  name: 'Mistral AI',
  url: 'https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data',
}

/** CNIL advice before using generative AI in an organisation (published on 18 July 2024). */
export const CNIL_GENERATIVE_AI_SOURCE: DibodevSourceReference = {
  name: 'CNIL',
  url: 'https://www.cnil.fr/fr/comment-deployer-une-ia-generative-la-cnil-apporte-de-premieres-precisions',
}
