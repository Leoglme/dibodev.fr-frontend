import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const WOOCOMMERCE_PHP_UPDATE_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGE_PATH: string = '/mise-a-jour-php-boutique-woocommerce'

/** `topic` query value that makes the contact form open with the "move my WooCommerce store to a newer PHP version" message. */
export const WOOCOMMERCE_PHP_UPDATE_SERVICE_CONTACT_TOPIC: string = 'woocommerce-php-update'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, and the budget is under €2,000 because a WooCommerce store costs €390. */
export const WOOCOMMERCE_PHP_UPDATE_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: WOOCOMMERCE_PHP_UPDATE_SERVICE_CONTACT_TOPIC,
  type: 'website',
  budget: 'under_2k',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const WOOCOMMERCE_PHP_UPDATE_SERVICE_TYPES: string[] = [
  'WooCommerce PHP update',
  'PHP 7.4 to PHP 8.3 upgrade',
  'WordPress and WooCommerce update',
  'WooCommerce plugin compatibility fix',
  'Online shop maintenance',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free diagnosis). */
export const WOOCOMMERCE_PHP_UPDATE_SERVICE_OFFER_PRICES_EUR: number[] = [0, 390, 190, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const WOOCOMMERCE_PHP_UPDATE_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'faille-php-octobre-2026-site-boutique-logiciel-que-faire',
  'php-86-date-de-sortie-nouveautes-faut-il-mettre-a-jour-son-site',
  'site-wordpress-pirate-verifications-a-faire-aujourd-hui',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * php.net "Supported Versions" (PHP 8.2 security support until 31 December 2026, 8.3 until 31 December 2027, 8.4 until 31 December 2028);
 * php.net "Unsupported Branches" (end of life of PHP 7.4 on 28 November 2022, 8.0 on 26 November 2023, 8.1 on 31 December 2025);
 * WooCommerce "Server Recommendations" (PHP 8.3 or greater, tested up to PHP 8.4, WordPress 7.1 or greater; still works with PHP 7.4, but "These minimum versions no longer receive security updates");
 * WordPress.org "Requirements" (PHP 8.3 or greater recommended; PHP 7.4 still works but has reached its official end of life);
 * WooCommerce developer docs "How to fix outdated WooCommerce templates" (the System Status report lists the templates a theme overrides and flags the outdated ones);
 * php.net "Backward Incompatible Changes" of PHP 8.0 (create_function() and each() removed).
 */
export const WOOCOMMERCE_PHP_UPDATE_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.php.net/supported-versions.php',
  'https://www.php.net/eol.php',
  'https://woocommerce.com/document/server-requirements/',
  'https://wordpress.org/about/requirements/',
  'https://developer.woocommerce.com/docs/theming/theme-development/fixing-outdated-woocommerce-templates/',
  'https://www.php.net/manual/en/migration80.incompatible.php',
]
