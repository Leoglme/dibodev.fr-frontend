import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const WEB_AGENCY_PARTNER_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const WEB_AGENCY_PARTNER_SERVICE_PAGE_PATH: string = '/webmaster-agence-mises-a-jour-sites-clients'

/** `topic` query value that makes the contact form open with the "technical work on the websites of my clients" message. */
export const WEB_AGENCY_PARTNER_SERVICE_CONTACT_TOPIC: string = 'web-agency-partner'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget matches the prices per site. */
export const WEB_AGENCY_PARTNER_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: WEB_AGENCY_PARTNER_SERVICE_CONTACT_TOPIC,
  type: 'website',
  budget: 'under_2k',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const WEB_AGENCY_PARTNER_SERVICE_TYPES: string[] = [
  'PHP version upgrade',
  'Joomla 6 migration',
  'WordPress maintenance',
  'Hacked website cleanup',
  'Website security updates',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free diagnosis). */
export const WEB_AGENCY_PARTNER_SERVICE_OFFER_PRICES_EUR: number[] = [0, 190, 390, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const WEB_AGENCY_PARTNER_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'mettre-a-jour-site-joomla-vers-joomla-6',
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'site-wordpress-pirate-verifications-a-faire-aujourd-hui',
  'restaurer-site-wordpress-apres-piratage',
  'faille-php-octobre-2026-site-boutique-logiciel-que-faire',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * PHP "Supported Versions" (8.2 gets security fixes until 31 December 2026, 8.3 until 31 December 2027, 8.4 until 31 December 2028; a branch reaches its end of life once its support is over);
 * PHP "Unsupported Branches" (8.1 reached its end of life on 31 December 2025, 7.4 on 28 November 2022);
 * Joomla Developer Network "Joomla! Roadmap" (Joomla 5: bug fixes until 13 October 2026, then security fixes only until 12 October 2027; Joomla 6: released on 14 October 2025, security fixes until 16 October 2029);
 * joomla.org "Joomla 5.3.4 Security & Bugfix Release" (30 September 2025: Joomla 4.4 supported with security patches until 14 October 2025);
 * Joomla Community Magazine "Joomla 3.10 enters the security support phase" (May 2022: security patches until 17 August 2023);
 * joomla.org "Joomla is 18! and Extended Security Support for Joomla 3" (17 August 2023: official support of Joomla 3.10 has ended);
 * Joomla Manual "Technical Requirements" (Joomla 6.x needs PHP 8.3.0 at least, 8.4 recommended);
 * WordPress.org "Requirements" (PHP 8.3 or greater recommended; WordPress also works with PHP 7.4+, versions that have reached their end of life and may expose a site to security vulnerabilities).
 */
export const WEB_AGENCY_PARTNER_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.php.net/supported-versions.php',
  'https://www.php.net/eol.php',
  'https://developer.joomla.org/roadmap',
  'https://www.joomla.org/announcements/release-news/joomla-5-3-4-security-bugfix-release.html',
  'https://magazine.joomla.org/all-issues/may-2022/joomla-3-10-enters-the-security-support-phase',
  'https://www.joomla.org/announcements/release-news/5894',
  'https://manual.joomla.org/docs/get-started/technical-requirements/',
  'https://wordpress.org/about/requirements/',
]
