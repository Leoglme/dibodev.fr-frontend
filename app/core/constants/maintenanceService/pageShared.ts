import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const MAINTENANCE_SERVICE_UPDATED_ON: string = '2026-12-06'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const MAINTENANCE_SERVICE_PAGE_PATH: string = '/maintenance-site-internet-application'

/** `topic` query value that makes the contact form open with the "maintain my website or application" message. */
export const MAINTENANCE_SERVICE_CONTACT_TOPIC: string = 'maintenance'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const MAINTENANCE_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: MAINTENANCE_SERVICE_CONTACT_TOPIC,
  type: 'other',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const MAINTENANCE_SERVICE_TYPES: string[] = [
  'Website maintenance',
  'Web application maintenance',
  'Website security updates',
  'Website backup',
  'Website monitoring',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const MAINTENANCE_SERVICE_OFFER_PRICES_EUR: number[] = [0, 100, 100, 190]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const MAINTENANCE_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'updraftplus-revoquer-updraftcentral-verifier-sauvegardes',
  'site-wordpress-pirate-verifications-a-faire-aujourd-hui',
  'restaurer-site-wordpress-apres-piratage',
  'freelance-ou-agence-rennes-outil-metier-sur-mesure',
]

/** Official sources quoted by the page, all read on 6 December 2026. */
export const MAINTENANCE_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.php.net/supported-versions.php',
  'https://www.cybermalveillance.gouv.fr/tous-nos-contenus/bonnes-pratiques/mises-a-jour',
  'https://www.cybermalveillance.gouv.fr/tous-nos-contenus/bonnes-pratiques/sauvegardes',
]
