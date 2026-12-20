import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const MCP_CONNECTOR_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const MCP_CONNECTOR_SERVICE_PAGE_PATH: string = '/connecteur-mcp-sur-mesure'

/** `topic` query value that makes the contact form open with the "MCP connector so that Claude or ChatGPT read my software" message. */
export const MCP_CONNECTOR_SERVICE_CONTACT_TOPIC: string = 'mcp-connector'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const MCP_CONNECTOR_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: MCP_CONNECTOR_SERVICE_CONTACT_TOPIC,
  type: 'automation',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const MCP_CONNECTOR_SERVICE_TYPES: string[] = [
  'Custom MCP server development',
  'Model Context Protocol connector for Claude and ChatGPT',
  'AI integration with existing business software',
  'Read-only AI access to business data with per-user OAuth sign-in',
  'Custom API development',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const MCP_CONNECTOR_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const MCP_CONNECTOR_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'ia-pour-pme-sur-mesure-agents-rag',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'application-metier-sur-mesure-guide-tpe-pme',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * modelcontextprotocol.io "What is the Model Context Protocol (MCP)?" (open-source standard for connecting AI applications to external systems; Claude, ChatGPT, Visual Studio Code and Cursor support it; latest specification version 2026-07-28);
 * Anthropic "Introducing the Model Context Protocol" (MCP open-sourced by Anthropic on 25 November 2024);
 * MCP blog "MCP joins the Agentic AI Foundation" (9 December 2025: MCP donated to the Agentic AI Foundation, a directed fund under the Linux Foundation co-founded by Anthropic, Block and OpenAI);
 * Claude Help Center "Get started with custom connectors using remote MCP" (custom connectors on Claude, Cowork and Claude Desktop for the Free, Pro, Max, Ultra, Team and Enterprise plans, Free limited to one custom connector; on Team and Enterprise the owners add the connector, then each user connects individually; Claude connects from Anthropic's cloud, so the server must be reachable over the public internet; OAuth sign-in without Claude seeing the password; each tool can be disabled; tools that write should be disabled when Claude can call them without approval);
 * Claude docs "Building connectors" (a remote server runs on infrastructure you host; a custom connector added by URL is not reviewed by Anthropic; OAuth per-user sign-in);
 * Claude connectors directory (ready-made connectors, among them HubSpot, Notion, Slack, Google Drive, Microsoft 365 and Shopify);
 * OpenAI Help Center "Connecting custom MCP servers in ChatGPT" (ChatGPT Business, Enterprise and Edu; web only; only admins and owners publish them for the workspace; prompt injection warning);
 * OpenAI developer docs "Add custom MCP server" and "MCP" (write actions require confirmation by default);
 * Mistral docs "MCP connectors" and Mistral Help Center "Le Chat is now Vibe" (custom MCP connectors in Vibe, formerly Le Chat, added by the account administrator);
 * MCP specification "Authorization" (based on OAuth 2.1, tokens bound to the server, least-privilege scopes) and "Tools" (a human in the loop able to deny tool calls, confirmation prompts, tool usage logged for audit);
 * Claude Privacy Center "Is my data used for model training?", "Who owns and manages the data of my team?" and "How do I change my model improvement privacy settings?" (inputs and outputs of the commercial products, Claude for Work being the Team and Enterprise plans, are not used for training by default; on Claude Free, Pro and Max it is a privacy setting);
 * OpenAI "Enterprise privacy" (business data of ChatGPT Business, Enterprise, Edu and the API Platform is not used for training by default).
 */
export const MCP_CONNECTOR_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://modelcontextprotocol.io/docs/getting-started/intro',
  'https://www.anthropic.com/news/model-context-protocol',
  'https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/',
  'https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp',
  'https://claude.com/docs/connectors/building',
  'https://claude.com/connectors',
  'https://help.openai.com/en/articles/12584461',
  'https://developers.openai.com/api/docs/guides/developer-mode',
  'https://developers.openai.com/api/docs/mcp/',
  'https://docs.mistral.ai/le-chat/knowledge-integrations/connectors/mcp-connectors',
  'https://help.mistral.ai/en/articles/682992-le-chat-is-now-vibe',
  'https://modelcontextprotocol.io/specification/latest/basic/authorization',
  'https://modelcontextprotocol.io/specification/latest/server/tools',
  'https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training',
  'https://privacy.claude.com/en/articles/9265372-who-owns-and-manages-the-data-of-my-team',
  'https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings',
  'https://openai.com/enterprise-privacy/',
]
