import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const VENUE_BOOKING_TOOL_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const VENUE_BOOKING_TOOL_SERVICE_PAGE_PATH: string = '/outil-reservation-privatisation-salles'

/** `topic` query value that makes the contact form open with the "booking tool for the private hire of our rooms" message. */
export const VENUE_BOOKING_TOOL_SERVICE_CONTACT_TOPIC: string = 'venue-booking-tool'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const VENUE_BOOKING_TOOL_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: VENUE_BOOKING_TOOL_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const VENUE_BOOKING_TOOL_SERVICE_TYPES: string[] = [
  'Custom venue booking tool development',
  'Private hire request and quote management',
  'Room availability calendar',
  'Online deposit payment integration',
  'Booking software integration',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const VENUE_BOOKING_TOOL_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const VENUE_BOOKING_TOOL_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-reservation-en-ligne-sur-mesure-loisirs',
  'optimiser-site-web-restaurant-reservations-directes',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
]

/**
 * Official sources quoted by the page, read on 28 December 2026:
 * SuperSaaS "Tarifs" (free plan limited in number of bookings, paid plans from €7 excluding VAT per month, priced by number of upcoming bookings);
 * Lab Event "Tarifs" ("À partir de 99 €/mois", excluding or including VAT not stated; START has the event and room calendar and the website forms, quotes and invoices come with PRO, which shows no price of its own);
 * Booking Shake home page (group and event software for hotels, bars, restaurants and event venues: requests, schedules, quotes and invoices, function sheets; can send a booking to Zenchef and create payment links with Stripe; no price shown, demo on request);
 * Perfect Venue "Pricing" (Professional plan at $199 per month and per location billed yearly, $239 billed monthly);
 * Stripe France "Tarifs" (1.5% + €0.25 for standard cards of the European Economic Area).
 */
export const VENUE_BOOKING_TOOL_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.supersaas.fr/info/tarifs',
  'https://www.lab-event.com/tarifs',
  'https://www.bookingshake.com/',
  'https://www.perfectvenue.com/pricing',
  'https://stripe.com/fr/pricing',
]
