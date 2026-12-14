import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const DATABASE_CONNECTION_ERROR_SERVICE_UPDATED_ON: string = '2026-12-14'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const DATABASE_CONNECTION_ERROR_SERVICE_PAGE_PATH: string = '/erreur-connexion-base-de-donnees'

/** `topic` query value that makes the contact form open with the "error establishing a database connection" message. */
export const DATABASE_CONNECTION_ERROR_SERVICE_CONTACT_TOPIC: string = 'database-connection-error'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const DATABASE_CONNECTION_ERROR_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: DATABASE_CONNECTION_ERROR_SERVICE_CONTACT_TOPIC,
  type: 'other',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const DATABASE_CONNECTION_ERROR_SERVICE_TYPES: string[] = [
  'Error establishing a database connection fix',
  'WordPress database repair',
  'MySQL database connection troubleshooting',
  'Website migration fix',
  'Website maintenance',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const DATABASE_CONNECTION_ERROR_SERVICE_OFFER_PRICES_EUR: number[] = [0, 190, 690, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const DATABASE_CONNECTION_ERROR_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'site-wordpress-pirate-verifications-a-faire-aujourd-hui',
  'restaurer-site-wordpress-apres-piratage',
  'updraftplus-revoquer-updraftcentral-verifier-sauvegardes',
]

/**
 * Official sources quoted by the page, read on 14 December 2026:
 * - developer.wordpress.org "Common WordPress Errors" (last updated 14 October 2026): the error usually comes from wp-config.php (database name, user, password, host), a database server that is down, or a database that met its quota and was shut down;
 * - developer.wordpress.org "wp-config.php" (last updated 14 October 2026): WP_ALLOW_REPAIR, `wp-admin/maint/repair.php`, usable without being logged in, to disable once the issue is fixed;
 * - translate.wordpress.org: French ("Erreur lors de la connexion à la base de données") and Spanish ("Error al establecer una conexión con la base de datos") wording of the message.
 */
export const DATABASE_CONNECTION_ERROR_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://developer.wordpress.org/advanced-administration/wordpress/common-errors/',
  'https://developer.wordpress.org/advanced-administration/wordpress/wp-config/',
  'https://translate.wordpress.org/projects/wp/dev/fr/default/',
  'https://translate.wordpress.org/projects/wp/dev/es/default/',
]
