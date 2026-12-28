import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const VOLUNTEER_APP_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const VOLUNTEER_APP_SERVICE_PAGE_PATH: string = '/application-benevoles-association'

/** `topic` query value that makes the contact form open with the "build an app for the volunteers of our association" message. */
export const VOLUNTEER_APP_SERVICE_CONTACT_TOPIC: string = 'volunteer-app'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const VOLUNTEER_APP_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: VOLUNTEER_APP_SERVICE_CONTACT_TOPIC,
  type: 'mobile',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const VOLUNTEER_APP_SERVICE_TYPES: string[] = [
  'Volunteer management app development',
  'Volunteer scheduling and sign-up app',
  'Membership management software',
  'Mobile app development for nonprofits',
  'Progressive web app development',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const VOLUNTEER_APP_SERVICE_OFFER_PRICES_EUR: number[] = [0, 3500, 5000, 2500]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const VOLUNTEER_APP_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'adresse-mail-association-gmail-janvier-2027',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'logiciel-reservation-en-ligne-sur-mesure-loisirs',
  'creer-application-mobile-rennes-etapes-prix',
  'application-metier-no-code-ia-limites',
]

/**
 * Pages quoted by the page, read on 28 December 2026:
 * HelloAsso "Modèle économique" (no fee and no commission for associations; payers are offered a voluntary contribution they can change or refuse);
 * HelloAsso "API pour association" (the API is free for associations; it gives access to the data of members and transactions, memberships included);
 * HelloAsso API reference (swagger: an association reads its own orders, payments and items, and items can be filtered on the `Membership` type);
 * HelloAsso developer documentation "Introduction aux notifications" (an association registers a notification URL in its account, and HelloAsso calls it when an event happens);
 * AssoConnect pricing page (free plan; Essentiel plan shown at €26 per month including VAT, billed yearly, with memberships and the member database, price depending on the number of contacts; REST API and Zapier connector in the Expert plan only, on quote);
 * benevol.app home page (free and open source, hosted in France: shifts, sign-up from the phone without an account, waiting list, reminders);
 * BenevolOps pricing page (free up to 10 members, €120 including VAT per year up to 50, €240 up to 300, €480 up to 1,500; schedule, waiting list, required skills per position, memberships, installable on the phone);
 * Quick-Off pricing page for Qoezion (Essentiel plan at €200 excluding VAT per year for 100 volunteers; Pro plan on quote);
 * Apple Developer Program enrollment page (99 US dollars per membership year, price varies by region; nonprofits that meet the requirements can request a fee waiver);
 * Apple "Fee waivers" (legal entity officially recognized as a nonprofit, no Paid Applications Agreement, no digital goods or services sold through its apps);
 * Google Play Console help (one-time registration fee of 25 US dollars).
 */
export const VOLUNTEER_APP_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://info.helloasso.com/modele-economique',
  'https://info.helloasso.com/solutions/api',
  'https://api.helloasso.com/v5/swagger/public/swagger.json',
  'https://dev.helloasso.com/docs/notifications-webhook',
  'https://www.assoconnect.com/tarifs/',
  'https://benevol.app/',
  'https://www.benevolops.com/tarifs',
  'https://www.quick-off.com/fr/qoezion/pricing',
  'https://developer.apple.com/programs/enroll/',
  'https://developer.apple.com/help/account/membership/fee-waivers/',
  'https://support.google.com/googleplay/android-developer/answer/6112435',
]
