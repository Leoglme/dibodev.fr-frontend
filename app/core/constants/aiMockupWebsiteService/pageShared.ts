import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const AI_MOCKUP_WEBSITE_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const AI_MOCKUP_WEBSITE_SERVICE_PAGE_PATH: string = '/maquette-ia-en-vrai-site-internet'

/** `topic` query value that makes the contact form open with the "turn my AI mockup into a real website" message. */
export const AI_MOCKUP_WEBSITE_SERVICE_CONTACT_TOPIC: string = 'ai-mockup-website'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, `type` and `budget` select a website under 2 000 €. */
export const AI_MOCKUP_WEBSITE_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: AI_MOCKUP_WEBSITE_SERVICE_CONTACT_TOPIC,
  type: 'website',
  budget: 'under_2k',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const AI_MOCKUP_WEBSITE_SERVICE_TYPES: string[] = [
  'AI mockup to website development',
  'Custom brochure website',
  'Template website',
  'Website launch with domain name and hosting',
  'Website maintenance',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const AI_MOCKUP_WEBSITE_SERVICE_OFFER_PRICES_EUR: number[] = [0, 1500, 290, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const AI_MOCKUP_WEBSITE_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'site-web-artisans-attirer-clients-locaux',
  'site-vitrine-ou-outil-metier-sur-mesure-que-choisir',
  'aides-creation-site-internet-logiciel-2026',
  'etre-cite-par-chatgpt-site-petite-entreprise',
  'exporter-projet-lovable-github-faire-reprendre-developpeur',
  'prix-lovable-credits-quand-passer-a-un-developpeur',
]

/**
 * Official sources quoted by the page, read on 28 December 2026:
 * OpenAI Help Center "Creating and managing ChatGPT Sites" (Sites is available to Plus and Pro accounts and to Business and Enterprise workspaces, not on Free or Go; new Sites are private by default; Sites does not register a domain: you must already own it and be able to change its DNS records; test the forms and links before publishing);
 * Claude Help Center "Share artifacts" (anyone with the link of a published artifact can view and use it without a Claude account; the page does not mention connecting one's own domain name to it);
 * v0 docs "Custom domains" (every deployment gets a unique vercel.app URL; a custom domain can be added once there is a deployment);
 * Lovable docs "Publish" (an app is published by default on a lovable.app address, on all plans; adding a custom domain is available on paid plans);
 * Google Search Central "Mobile-first indexing" (Google uses the mobile version of a site for indexing and ranking, and recommends responsive web design);
 * Google Search Central "Ask Google to recrawl your URLs" (a sitemap is an important way for Google to discover URLs; crawling takes from a few days to a few weeks; a request does not guarantee inclusion in the results);
 * Entreprendre.Service-Public "Mentions obligatoires sur le site internet d'une entreprise" (checked on 13 October 2026: a company or a sole trader must show its identity, its contact details and its host on its website; a missing legal notice is punished);
 * Entreprendre.Service-Public on cookies (checked on 13 October 2026: not all trackers need consent, advertising trackers do in principle; refusing must be as simple as accepting).
 */
export const AI_MOCKUP_WEBSITE_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://help.openai.com/en/articles/20001339-creating-and-managing-chatgpt-sites',
  'https://support.claude.com/en/articles/9547008-share-artifacts',
  'https://v0.app/docs/custom-domains',
  'https://docs.lovable.dev/features/publish',
  'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing',
  'https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl',
  'https://entreprendre.service-public.gouv.fr/vosdroits/F37351',
  'https://entreprendre.service-public.gouv.fr/vosdroits/F31228',
]
