import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const WEBSITE_REPAIR_SERVICE_UPDATED_ON: string = '2026-12-13'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const WEBSITE_REPAIR_SERVICE_PAGE_PATH: string = '/depannage-site-internet'

/** `topic` query value that makes the contact form open with the "my website no longer shows" message. */
export const WEBSITE_REPAIR_SERVICE_CONTACT_TOPIC: string = 'website-repair'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const WEBSITE_REPAIR_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: WEBSITE_REPAIR_SERVICE_CONTACT_TOPIC,
  type: 'other',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const WEBSITE_REPAIR_SERVICE_TYPES: string[] = [
  'Website repair',
  'WordPress critical error fix',
  'HTTP 500 error fix',
  'PHP version compatibility fix',
  'WordPress and PHP update',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const WEBSITE_REPAIR_SERVICE_OFFER_PRICES_EUR: number[] = [0, 190, 690, 1500]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const WEBSITE_REPAIR_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'faille-php-octobre-2026-site-boutique-logiciel-que-faire',
  'site-wordpress-pirate-verifications-a-faire-aujourd-hui',
  'restaurer-site-wordpress-apres-piratage',
  'updraftplus-revoquer-updraftcentral-verifier-sauvegardes',
]

/** Official source quoted by the page, read on 13 December 2026: php.net "Supported Versions" (PHP 8.2 security support until 31 December 2026, PHP 8.3 until 31 December 2027). */
export const WEBSITE_REPAIR_SERVICE_OFFICIAL_SOURCES: string[] = ['https://www.php.net/supported-versions.php']
