import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const MOBILE_APP_SERVICE_UPDATED_ON: string = '2026-12-06'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const MOBILE_APP_SERVICE_PAGE_PATH: string = '/application-mobile-entreprise'

/** `topic` query value that makes the contact form open with the "build a mobile app for my business" message. */
export const MOBILE_APP_SERVICE_CONTACT_TOPIC: string = 'mobile-app'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const MOBILE_APP_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: MOBILE_APP_SERVICE_CONTACT_TOPIC,
  type: 'mobile',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const MOBILE_APP_SERVICE_TYPES: string[] = [
  'Mobile app development',
  'iOS and Android app development',
  'Cross-platform app development',
  'Progressive web app development',
  'Custom business software development',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const MOBILE_APP_SERVICE_OFFER_PRICES_EUR: number[] = [0, 3500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const MOBILE_APP_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'creer-application-mobile-rennes-etapes-prix',
  'logiciel-gestion-interventions-techniciens-hors-ligne',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'logiciel-reservation-en-ligne-sur-mesure-loisirs',
  'freelance-ou-agence-rennes-outil-metier-sur-mesure',
]

/** Official pages read on the update day for the store accounts and the App Store rules quoted on the page. */
export const MOBILE_APP_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://developer.apple.com/programs/enroll/',
  'https://developer.apple.com/app-store/review/guidelines/',
  'https://support.google.com/googleplay/android-developer/answer/6112435',
]
