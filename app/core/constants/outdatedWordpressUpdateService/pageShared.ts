import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const OUTDATED_WORDPRESS_UPDATE_SERVICE_UPDATED_ON: string = '2026-12-14'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGE_PATH: string = '/mise-a-jour-site-wordpress-ancien'

/** `topic` query value that makes the contact form open with the "my WordPress site has not been updated for years" message. */
export const OUTDATED_WORDPRESS_UPDATE_SERVICE_CONTACT_TOPIC: string = 'outdated-wordpress-update'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const OUTDATED_WORDPRESS_UPDATE_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: OUTDATED_WORDPRESS_UPDATE_SERVICE_CONTACT_TOPIC,
  type: 'other',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const OUTDATED_WORDPRESS_UPDATE_SERVICE_TYPES: string[] = [
  'Outdated WordPress site update',
  'WordPress core, theme and plugin update',
  'PHP version upgrade',
  'Abandoned plugin replacement',
  'Website maintenance',
]

/** Prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion); all are fixed prices. */
export const OUTDATED_WORDPRESS_UPDATE_SERVICE_OFFER_PRICES_EUR: number[] = [0, 190, 390, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const OUTDATED_WORDPRESS_UPDATE_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'faille-php-octobre-2026-site-boutique-logiciel-que-faire',
  'site-wordpress-pirate-verifications-a-faire-aujourd-hui',
  'restaurer-site-wordpress-apres-piratage',
  'updraftplus-revoquer-updraftcentral-verifier-sauvegardes',
]

/**
 * Official sources quoted by the page, read on 14 December 2026:
 * php.net "Supported Versions" (PHP 8.2 security support until 31 December 2026, PHP 8.3 until 31 December 2027, PHP 8.4 until 31 December 2028);
 * wordpress.org "Download" (WordPress 7.2, PHP 8.3 or greater recommended);
 * wordpress.org "Requirements" (PHP 8.3 or greater recommended; PHP 7.4+ still works but has reached its end of life);
 * wordpress.org "Security" (only the latest version of WordPress is officially supported, fixes backported to older versions as a courtesy).
 */
export const OUTDATED_WORDPRESS_UPDATE_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.php.net/supported-versions.php',
  'https://wordpress.org/download/',
  'https://wordpress.org/about/requirements/',
  'https://wordpress.org/about/security/',
]
