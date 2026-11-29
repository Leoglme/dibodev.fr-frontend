import type { LocationQueryRaw } from 'vue-router'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const PROJECT_TAKEOVER_SERVICE_PAGE_PATH: string = '/reprise-site-internet-application'

/** `topic` query value that makes the contact form open with the "take over my website or application" message. */
export const PROJECT_TAKEOVER_CONTACT_TOPIC: string = 'project-takeover'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const PROJECT_TAKEOVER_CONTACT_QUERY: LocationQueryRaw = {
  topic: PROJECT_TAKEOVER_CONTACT_TOPIC,
  type: 'other',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const PROJECT_TAKEOVER_SERVICE_TYPES: string[] = [
  'Website takeover',
  'Web application takeover',
  'Website maintenance',
  'Code audit',
  'Website redesign',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const PROJECT_TAKEOVER_SERVICE_OFFER_PRICES_EUR: number[] = [0, 190, 1500, 900]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const PROJECT_TAKEOVER_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'reprendre-application-vibe-coding',
  'site-wordpress-pirate-verifications-a-faire-aujourd-hui',
  'restaurer-site-wordpress-apres-piratage',
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'mettre-a-jour-site-joomla-vers-joomla-6',
  'freelance-ou-agence-rennes-outil-metier-sur-mesure',
]
