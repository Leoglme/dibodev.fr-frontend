import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const WORKFLOW_AUTOMATION_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const WORKFLOW_AUTOMATION_SERVICE_PAGE_PATH: string = '/automatisation-n8n-make'

/** `topic` query value that makes the contact form open with the "set up or take over our n8n or Make automations" message. */
export const WORKFLOW_AUTOMATION_SERVICE_CONTACT_TOPIC: string = 'workflow-automation'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const WORKFLOW_AUTOMATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: WORKFLOW_AUTOMATION_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const WORKFLOW_AUTOMATION_SERVICE_TYPES: string[] = [
  'Workflow automation',
  'n8n installation and self-hosting',
  'Make and Zapier scenario takeover',
  'Automation monitoring',
  'Software integration',
  'Custom automation in Python',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const WORKFLOW_AUTOMATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const WORKFLOW_AUTOMATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'application-metier-no-code-ia-limites',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'logiciel-metier-b2b-quitter-excel-signes',
  'ia-pour-pme-sur-mesure-agents-rag',
  'application-metier-sur-mesure-guide-tpe-pme',
]

/**
 * Official pages quoted by the page, read on 28 December 2026:
 * n8n pricing page (Starter at €20 per month with 2,500 executions, Pro at €50 with 10,000, both billed annually and hosted by n8n; an execution = one run of the entire workflow, whatever the number of steps; beyond the quota the workflows keep running and overage charges may apply; hosted data stored in Frankfurt, Germany);
 * n8n documentation "Compare editions" (self-hosted Community edition: free, almost the complete feature set; no sharing of workflows and credentials, no version control using Git, no SSO);
 * n8n licence file on GitHub, "Sustainable Use License" (use and modification for internal business purposes, or non-commercial or personal use; distribution to others only free of charge and for non-commercial purposes);
 * n8n documentation "Handle errors gracefully" (an error workflow is set in the settings of each workflow, runs if an execution fails, and can send an email or Slack alert);
 * Make pricing page (Free: 1,000 credits per month, 2 active scenarios; Core shown at $11 per month for 10,000 credits, the page does not say whether that is the monthly or the annual billing; each module action = one credit; scenarios stop when the credits run out, unless extra credits are bought);
 * Make Help Center "Scenario settings" (number of consecutive errors before a scenario is deactivated; with an instant trigger, deactivated at the first error);
 * Make Help Center "Organizations" (data center in the US or the EU, chosen when the organisation is created and not changeable afterwards; one owner per organisation, who can transfer the ownership);
 * Zapier pricing page (Free: 100 tasks per month, one trigger and one action; Professional from $19.99 per month for 750 tasks and $89 for 5,000, billed annually; beyond the limit, extra tasks are billed or the usage stops, depending on the setting);
 * Zapier help "How is task usage measured in Zapier?" (one task per successful action, the triggers do not count);
 * Zapier "Data Privacy Overview" (data hosted on servers in the United States, no storage only within the EU, certified under the EU-US Data Privacy Framework);
 * CNIL, chapter IV of the GDPR (article 28: processing by a processor is governed by a contract or another legal act).
 */
export const WORKFLOW_AUTOMATION_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://n8n.io/pricing/',
  'https://docs.n8n.io/deploy/host-n8n/community-edition-features',
  'https://github.com/n8n-io/n8n/blob/master/LICENSE.md',
  'https://docs.n8n.io/build/flow-logic/handle-errors-gracefully',
  'https://www.make.com/en/pricing',
  'https://help.make.com/scenario-settings',
  'https://help.make.com/organizations',
  'https://zapier.com/pricing',
  'https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier',
  'https://zapier.com/legal/data-privacy',
  'https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre4',
]
