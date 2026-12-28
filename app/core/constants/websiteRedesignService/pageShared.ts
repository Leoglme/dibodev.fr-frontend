/** Day the page was last updated and its outside facts were read. */
export const WEBSITE_REDESIGN_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const WEBSITE_REDESIGN_SERVICE_PAGE_PATH: string = '/refonte-site-internet'

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const WEBSITE_REDESIGN_SERVICE_TYPES: string[] = [
  'Website redesign',
  'Small business website redesign',
  'SEO-safe website redesign with 301 redirects',
  'Mobile-friendly website redesign',
  'Custom brochure website',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const WEBSITE_REDESIGN_SERVICE_OFFER_PRICES_EUR: number[] = [0, 1500, 290, 190]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const WEBSITE_REDESIGN_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'site-web-artisans-attirer-clients-locaux',
  'site-web-commerce-proximite-2026',
  'site-vitrine-ou-outil-metier-sur-mesure-que-choisir',
  'aides-creation-site-internet-logiciel-2026',
  'mise-a-jour-google-novembre-2026-site-touche-que-faire',
  'etre-cite-par-chatgpt-site-petite-entreprise',
]

/**
 * Official sources quoted by the page, read on 28 December 2026:
 * Google Search Central "Site moves with URL changes" (updated 20 August 2026: list the old URLs and map each one to its new destination; look first at the URLs that get the most traffic; include images and downloads such as PDF documents; permanent server-side redirects, which do not cause a loss in PageRank; do not redirect many old URLs to one irrelevant URL such as the home page; keep the redirects as long as possible, generally at least one year; change only one thing at a time, for example the domain name first and the layout afterwards; with any significant change to a site, ranking fluctuations are possible while Google recrawls it, and a medium-sized site can take a few weeks or more; submit the new sitemap in Search Console);
 * Google Search Central "Redirects and Google Search" (updated 16 November 2026: 301 and 308 mean that a page has permanently moved; a permanent server-side redirect is recommended whenever possible);
 * Google Search Central "Mobile-first indexing best practices" (updated 10 December 2025: Google uses the mobile version of the content of a site for indexing and ranking; the mobile site should contain the same content as the desktop site).
 * The market prices come from the website price barometer of the site (20 French sources recorded on 1 November 2026).
 */
export const WEBSITE_REDESIGN_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes',
  'https://developers.google.com/search/docs/crawling-indexing/301-redirects',
  'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing',
]
