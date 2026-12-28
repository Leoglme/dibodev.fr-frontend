import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const SAAS_MVP_DEVELOPMENT_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const SAAS_MVP_DEVELOPMENT_SERVICE_PAGE_PATH: string = '/creation-saas-mvp-developpeur-freelance'

/** `topic` query value that makes the contact form open with the "build the first version of my product" message. */
export const SAAS_MVP_DEVELOPMENT_SERVICE_CONTACT_TOPIC: string = 'saas-mvp'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const SAAS_MVP_DEVELOPMENT_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: SAAS_MVP_DEVELOPMENT_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const SAAS_MVP_DEVELOPMENT_SERVICE_TYPES: string[] = [
  'SaaS development',
  'MVP development',
  'Web application development',
  'Subscription and online payment integration',
  'Prototype to production development',
  'Custom software development',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const SAAS_MVP_DEVELOPMENT_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const SAAS_MVP_DEVELOPMENT_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'application-metier-no-code-ia-limites',
  'reprendre-application-vibe-coding',
  'prix-lovable-credits-quand-passer-a-un-developpeur',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
]

/**
 * Pages quoted by the page, read on 28 December 2026:
 * Stripe pricing page for France (1.5% + €0.25 for standard cards of the European Economic Area; Billing at 0.7% of the subscription volume; no setup fee);
 * Bubble pricing page (free plan with a development version only; Starter plan at $32 per month billed annually, the first one with a live website);
 * Bubble FAQ (the customer owns the design and the data; data exported as CSV; "there's no traditional codebase to export");
 * Lovable pricing page (free plan with 5 build credits a day, 30 a month at most; Pro plan at €25 per month with 100 monthly credits);
 * Lovable documentation on GitHub (project code exported and synced to GitHub on all plans, then worked on or deployed outside Lovable).
 */
export const SAAS_MVP_DEVELOPMENT_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://stripe.com/fr/pricing',
  'https://bubble.io/pricing',
  'https://bubble.io/faq',
  'https://lovable.dev/pricing',
  'https://docs.lovable.dev/integrations/github',
]
