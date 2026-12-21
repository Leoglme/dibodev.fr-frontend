import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const WEBSITE_SPEED_SERVICE_UPDATED_ON: string = '2026-12-21'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const WEBSITE_SPEED_SERVICE_PAGE_PATH: string = '/site-internet-lent-accelerer'

/** `topic` query value that makes the contact form open with the "my website is very slow on mobile" message. */
export const WEBSITE_SPEED_SERVICE_CONTACT_TOPIC: string = 'website-speed'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, `type` and `budget` select a website under 2 000 €. */
export const WEBSITE_SPEED_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: WEBSITE_SPEED_SERVICE_CONTACT_TOPIC,
  type: 'website',
  budget: 'under_2k',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const WEBSITE_SPEED_SERVICE_TYPES: string[] = [
  'Website speed optimization',
  'Core Web Vitals improvement',
  'WordPress performance optimization',
  'Page cache setup',
  'PHP version update',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free diagnosis). */
export const WEBSITE_SPEED_SERVICE_OFFER_PRICES_EUR: number[] = [0, 190, 1500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const WEBSITE_SPEED_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'php-86-date-de-sortie-nouveautes-faut-il-mettre-a-jour-son-site',
  'mise-a-jour-google-novembre-2026-site-touche-que-faire',
  'optimiser-site-web-restaurant-reservations-directes',
  'site-web-artisans-attirer-clients-locaux',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * web.dev "Web Vitals" (LCP measures loading, good up to 2.5 seconds; INP measures interactivity, good up to 200 milliseconds; CLS measures visual stability, good up to 0.1; measured at the 75th percentile of page loads, segmented across mobile and desktop);
 * Search Console Help "Core Web Vitals report" (field data from real visits; statuses Good, Need improvement and Poor, in French « Bon », « Amélioration nécessaire » and « Médiocre »; poor above 4 seconds for LCP, 500 milliseconds for INP and 0.25 for CLS; mobile and desktop reported separately; a group of URLs takes the status of its slowest metric; a fix is tracked over 28 days);
 * Google Search Central "Understanding page experience in Google Search results" (Core Web Vitals are used by the ranking systems; Google always seeks to show the most relevant content, even if the page experience is sub-par);
 * Google Search Central "Understanding Core Web Vitals and Google search results" (Core Web Vitals measure the real-world experience of the page);
 * PageSpeed Insights "About PageSpeed Insights" (field data from the Chrome UX Report over the previous 28-day collection period; lab data from Lighthouse on a simulated device and network; the performance score varies from one run to the next);
 * WordPress.org "Get a faster, more secure website: update PHP today" (updated 29 July 2026: a website may be faster because PHP becomes more efficient with each version; the recommended PHP version is currently 8.3 or higher).
 */
export const WEBSITE_SPEED_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://web.dev/articles/vitals',
  'https://support.google.com/webmasters/answer/9205520',
  'https://developers.google.com/search/docs/appearance/page-experience',
  'https://developers.google.com/search/docs/appearance/core-web-vitals',
  'https://developers.google.com/speed/docs/insights/v5/about',
  'https://wordpress.org/support/update-php/',
]
