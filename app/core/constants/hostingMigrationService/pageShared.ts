import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const HOSTING_MIGRATION_SERVICE_UPDATED_ON: string = '2026-12-14'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const HOSTING_MIGRATION_SERVICE_PAGE_PATH: string = '/changer-hebergeur-site-internet'

/** `topic` query value that makes the contact form open with the "move my website to another host" message. */
export const HOSTING_MIGRATION_SERVICE_CONTACT_TOPIC: string = 'hosting-migration'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const HOSTING_MIGRATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: HOSTING_MIGRATION_SERVICE_CONTACT_TOPIC,
  type: 'other',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const HOSTING_MIGRATION_SERVICE_TYPES: string[] = [
  'Website hosting migration',
  'WordPress site migration',
  'DNS migration',
  'Business email migration',
  'Website maintenance',
]

/**
 * Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion).
 * The migration itself has no public price (quote after the first opinion), so it has no card: only the cards with a public price are declared.
 */
export const HOSTING_MIGRATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 190, 90, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const HOSTING_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'php-82-fin-de-vie-31-decembre-2026-que-faire',
  'mail-ovh-sur-gmail-janvier-2027-que-faire',
  'mail-o2switch-sur-gmail-janvier-2027-que-faire',
  'passer-gmail-gratuit-google-workspace-adresse-professionnelle',
  'updraftplus-revoquer-updraftcentral-verifier-sauvegardes',
]

/** Official sources quoted by the page, read on 14 December 2026: RFC 1035 (the TTL is the time, in seconds, a DNS record may be cached) and RFC 5321 (mail is routed to the Mail eXchanger hosts of the domain). */
export const HOSTING_MIGRATION_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.rfc-editor.org/rfc/rfc1035',
  'https://www.rfc-editor.org/rfc/rfc5321',
]
