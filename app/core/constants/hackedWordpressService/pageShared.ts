import type { LocationQueryRaw } from 'vue-router'
import type { DibodevToolTeaserContent } from '~/core/types/DibodevToolTeaser'
import { BUSINESS_SOFTWARE_TOOL_TEASERS } from '~/core/constants/tools/toolTeasers'
import { WEBSITE_HEALTH_CHECK_TEASER } from '~/core/constants/websiteHealthCheck/pageShared'

/** Day the content and its official sources were last read. */
export const HACKED_WORDPRESS_SERVICE_PAGE_UPDATED_AT: string = '2026-11-29'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const HACKED_WORDPRESS_SERVICE_PAGE_PATH: string = '/site-wordpress-pirate-nettoyage'

/** `topic` query value that makes the contact form open with the "my WordPress site was hacked" message. */
export const HACKED_WORDPRESS_SERVICE_CONTACT_TOPIC: string = 'hacked-wordpress'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const HACKED_WORDPRESS_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: HACKED_WORDPRESS_SERVICE_CONTACT_TOPIC,
  type: 'other',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const HACKED_WORDPRESS_SERVICE_TYPES: string[] = [
  'Hacked WordPress site cleanup',
  'Malware removal',
  'WordPress security hardening',
  'WordPress and PHP update',
  'Website maintenance',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const HACKED_WORDPRESS_SERVICE_OFFER_PRICES_EUR: number[] = [0, 190, 1500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const HACKED_WORDPRESS_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'site-wordpress-pirate-verifications-a-faire-aujourd-hui',
  'restaurer-site-wordpress-apres-piratage',
  'updraftplus-revoquer-updraftcentral-verifier-sauvegardes',
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'faille-php-octobre-2026-site-boutique-logiciel-que-faire',
]

/** Official pages the legal and procedural facts of the page were read on, on 29 November 2026. */
export const HACKED_WORDPRESS_SERVICE_SOURCES: Record<'cybermalveillance' | 'cnil' | 'wordpress', string> = {
  cybermalveillance:
    'https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/defiguration-de-site-internet',
  cnil: 'https://www.cnil.fr/fr/notifier-une-violation-de-donnees-personnelles',
  wordpress: 'https://wordpress.org/documentation/article/faq-my-site-was-hacked/',
}

/** Teaser of the free "is my WordPress site hacked?" checker, read from the shared list because it is not exported on its own. */
export const HACKED_WORDPRESS_SERVICE_CHECKER_TEASER: DibodevToolTeaserContent =
  BUSINESS_SOFTWARE_TOOL_TEASERS.find(
    (teaser: DibodevToolTeaserContent): boolean => teaser.toolId === 'wordpress-hack-check',
  ) ?? WEBSITE_HEALTH_CHECK_TEASER
