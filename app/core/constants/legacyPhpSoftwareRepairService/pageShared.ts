import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGE_PATH: string = '/vieux-logiciel-php-ne-fonctionne-plus'

/** `topic` query value that makes the contact form open with the "my old PHP software no longer works" message. */
export const LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_CONTACT_TOPIC: string = 'legacy-php-software'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open because a repair starts at €690 and a rewrite costs €5,000 to €15,000. */
export const LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_TYPES: string[] = [
  'Legacy PHP software repair',
  'PHP version upgrade of business software',
  'Fix after a hosting migration',
  'Legacy software modernization',
  'Custom business software development',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free diagnosis). */
export const LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_OFFER_PRICES_EUR: number[] = [0, 690, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'faille-php-octobre-2026-site-boutique-logiciel-que-faire',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'application-metier-sur-mesure-guide-tpe-pme',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * php.net "Supported Versions" (PHP 8.2 security support until 31 December 2026, 8.3 until 31 December 2027, 8.4 until 31 December 2028);
 * php.net "Unsupported Branches" (end of life of PHP 5.6 on 31 December 2018, 7.4 on 28 November 2022, 8.1 on 31 December 2025);
 * php.net "Removed extensions and SAPIs" of PHP 7.0 (ereg, mssql, mysql and sybase_ct removed);
 * php.net manual of mysql_connect() and mysql_query() (extension deprecated in PHP 5.5.0, removed in PHP 7.0.0, MySQLi or PDO_MySQL to use instead);
 * php.net "Other changes" of PHP 7.2 (MCrypt moved out of the core to PECL, OpenSSL or Sodium to use instead);
 * php.net "Backward Incompatible Changes" of PHP 8.0 (each(), create_function() and get_magic_quotes_gpc() removed);
 * php.net "Removed Extensions" of PHP 8.4 (IMAP, OCI8, PDO_OCI and PSpell moved to PECL);
 * Service-Public entreprendre "Contrat de cession de droits d'auteur" (economic rights of software created by an employee in the course of their duties or on the employer's instructions pass to the employer automatically).
 */
export const LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.php.net/supported-versions.php',
  'https://www.php.net/eol.php',
  'https://www.php.net/manual/en/migration70.removed-exts-sapis.php',
  'https://www.php.net/manual/en/function.mysql-connect.php',
  'https://www.php.net/manual/en/function.mysql-query.php',
  'https://www.php.net/manual/en/migration72.other-changes.php',
  'https://www.php.net/manual/en/migration80.incompatible.php',
  'https://www.php.net/manual/en/migration84.removed-extensions.php',
  'https://entreprendre.service-public.gouv.fr/vosdroits/F22667',
]
