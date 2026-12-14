import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const PRESTASHOP_UPDATE_SERVICE_UPDATED_ON: string = '2026-12-14'

/** Route name of the service page (`app/pages/prestashop-update-service.vue`). */
export const PRESTASHOP_UPDATE_SERVICE_ROUTE_NAME: string = 'prestashop-update-service'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const PRESTASHOP_UPDATE_SERVICE_PAGE_PATH: string = '/mise-a-jour-prestashop-1-7'

/** `topic` query value that makes the contact form open with the "upgrade my PrestaShop 1.7 shop" message. */
export const PRESTASHOP_UPDATE_SERVICE_CONTACT_TOPIC: string = 'prestashop-update'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open because a major upgrade is quoted after the diagnosis. */
export const PRESTASHOP_UPDATE_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: PRESTASHOP_UPDATE_SERVICE_CONTACT_TOPIC,
  type: 'website',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const PRESTASHOP_UPDATE_SERVICE_TYPES: string[] = [
  'PrestaShop upgrade',
  'PrestaShop 1.7 to PrestaShop 8 or 9 migration',
  'PHP version upgrade',
  'Online shop maintenance',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion); the major upgrade itself is quoted after the diagnosis and has no card. */
export const PRESTASHOP_UPDATE_SERVICE_OFFER_PRICES_EUR: number[] = [0, 390, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const PRESTASHOP_UPDATE_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'faille-php-octobre-2026-site-boutique-logiciel-que-faire',
]

/**
 * Official sources quoted by the page, read on 14 December 2026:
 * PrestaShop "1.7.8 is now in the extended support phase" (5 January 2023: critical and security fixes only, "This maintenance period will end when PrestaShop 9.0.0 is released");
 * PrestaShop "PrestaShop 9 is available" (10 June 2025: PHP 8.1 to 8.4, upgrade module "Update Assistant", formerly "1-Click Upgrade", some modules and themes may need updates);
 * PrestaShop "8.2.x extended support phase" (4 July 2025: critical and security fixes only, ends when PrestaShop 10.0.0 is released);
 * PrestaShop devdocs system requirements for 1.7 (1.7.8: PHP 7.1 to 7.4, 7.4 recommended, not 8.0 and later), 8 (8.0 to 8.2: PHP 7.2 to 8.1, not 8.2 and later) and 9 (9.0: PHP 8.1 to 8.4);
 * GitHub releases of PrestaShop (last 1.7 release: 1.7.8.11);
 * php.net "Supported Versions" (PHP 8.2 security support until 31 December 2026, 8.3 until 31 December 2027, 8.4 until 31 December 2028) and "Unsupported Branches" (PHP 7.4 end of life 28 November 2022, 8.1 on 31 December 2025).
 */
export const PRESTASHOP_UPDATE_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://build.prestashop-project.org/news/2023/178-in-extended-support-phase/',
  'https://build.prestashop-project.org/news/2025/prestashop-9-0-available/',
  'https://build.prestashop-project.org/news/2025/82x-extended-support-phase/',
  'https://devdocs.prestashop-project.org/1.7/basics/installation/system-requirements/',
  'https://devdocs.prestashop-project.org/8/basics/installation/system-requirements/',
  'https://devdocs.prestashop-project.org/9/basics/installation/system-requirements/',
  'https://github.com/PrestaShop/PrestaShop/releases',
  'https://www.php.net/supported-versions.php',
  'https://www.php.net/eol.php',
]
