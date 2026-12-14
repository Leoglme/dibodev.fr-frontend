import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const WORDPRESS_WHITE_SCREEN_SERVICE_UPDATED_ON: string = '2026-12-14'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const WORDPRESS_WHITE_SCREEN_SERVICE_PAGE_PATH: string = '/site-wordpress-page-blanche'

/** `topic` query value that makes the contact form open with the "my WordPress site shows a blank page" message. */
export const WORDPRESS_WHITE_SCREEN_SERVICE_CONTACT_TOPIC: string = 'wordpress-white-screen'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const WORDPRESS_WHITE_SCREEN_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: WORDPRESS_WHITE_SCREEN_SERVICE_CONTACT_TOPIC,
  type: 'other',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const WORDPRESS_WHITE_SCREEN_SERVICE_TYPES: string[] = [
  'WordPress white screen of death fix',
  'WordPress critical error fix',
  'WordPress recovery mode assistance',
  'PHP memory limit fix',
  'WordPress and PHP update',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const WORDPRESS_WHITE_SCREEN_SERVICE_OFFER_PRICES_EUR: number[] = [0, 190, 190, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const WORDPRESS_WHITE_SCREEN_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'site-wordpress-pirate-verifications-a-faire-aujourd-hui',
  'restaurer-site-wordpress-apres-piratage',
  'updraftplus-revoquer-updraftcentral-verifier-sauvegardes',
]

/**
 * Official sources quoted by the page, read on 14 December 2026:
 * - developer.wordpress.org "Common WordPress Errors" (last updated 14 October 2026): white screen caused by a plugin or the theme, plugins folder renamed to deactivate them, WP_DEBUG, `.maintenance` file left by an interrupted update;
 * - developer.wordpress.org "wp-config.php" (last updated 14 October 2026): WP_MEMORY_LIMIT, WordPress tries 40MB by default, "Allowed memory size of … bytes exhausted";
 * - make.wordpress.org "Fatal Error Recovery Mode in 5.2": recovery mode added in WordPress 5.2, email with a link sent to the admin email, faulty extension paused for that browser only;
 * - translate.wordpress.org: French and Spanish wording of the maintenance message;
 * - php.net "Supported Versions": PHP 8.2 security support until 31 December 2026.
 */
export const WORDPRESS_WHITE_SCREEN_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://developer.wordpress.org/advanced-administration/wordpress/common-errors/',
  'https://developer.wordpress.org/advanced-administration/wordpress/wp-config/',
  'https://make.wordpress.org/core/2019/04/16/fatal-error-recovery-mode-in-5-2/',
  'https://translate.wordpress.org/projects/wp/dev/fr/default/',
  'https://translate.wordpress.org/projects/wp/dev/es/default/',
  'https://www.php.net/supported-versions.php',
]
