import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const DRUPAL_MIGRATION_SERVICE_UPDATED_ON: string = '2026-12-14'

/** Route name of the service page (`app/pages/drupal-migration-service.vue`). */
export const DRUPAL_MIGRATION_SERVICE_ROUTE_NAME: string = 'drupal-migration-service'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const DRUPAL_MIGRATION_SERVICE_PAGE_PATH: string = '/drupal-7-fin-de-support-migration'

/** `topic` query value that makes the contact form open with the "my Drupal 7 site gets no more security updates" message. */
export const DRUPAL_MIGRATION_SERVICE_CONTACT_TOPIC: string = 'drupal-migration'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open because the path is chosen after the diagnosis. */
export const DRUPAL_MIGRATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: DRUPAL_MIGRATION_SERVICE_CONTACT_TOPIC,
  type: 'website',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const DRUPAL_MIGRATION_SERVICE_TYPES: string[] = [
  'Drupal 7 end-of-life migration',
  'Website rebuild with content migration',
  'SEO-preserving 301 redirects',
  'Custom business application',
  'Website maintenance',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion); the move to a current Drupal is quoted after the diagnosis and has no card. */
export const DRUPAL_MIGRATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 1500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const DRUPAL_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'faille-php-octobre-2026-site-boutique-logiciel-que-faire',
]

/**
 * Official sources quoted by the page, read on 14 December 2026:
 * Drupal.org "Drupal 7 End of Life" ("Drupal 7 security support has ended as of 5 January 2025", no more security or compatibility updates, paid extended security support from certified vendors of the Drupal Association's Extended Security Support Provider Program);
 * Drupal.org "Drupal core release schedule" (Drupal 7 end of life 5 January 2025, Drupal 10 on 11 December 2026, Drupal 11 early December 2028, Drupal 12 early December 2030);
 * Drupal.org release page of Drupal 12.0.0 (released 11 December 2026; sites must update to Drupal 11.5 or higher before upgrading to Drupal 12).
 */
export const DRUPAL_MIGRATION_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.drupal.org/about/drupal-7/d7eol',
  'https://www.drupal.org/about/core/policies/core-release-cycles/schedule',
  'https://www.drupal.org/project/drupal/releases/12.0.0',
]
