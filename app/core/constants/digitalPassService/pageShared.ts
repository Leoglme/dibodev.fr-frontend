import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const DIGITAL_PASS_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const DIGITAL_PASS_SERVICE_PAGE_PATH: string = '/pass-numerique-qr-code-sur-mesure'

/** `topic` query value that makes the contact form open with the "create our digital pass" message. */
export const DIGITAL_PASS_SERVICE_CONTACT_TOPIC: string = 'digital-pass'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const DIGITAL_PASS_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: DIGITAL_PASS_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const DIGITAL_PASS_SERVICE_TYPES: string[] = [
  'Digital pass development',
  'City pass development',
  'QR code validation tool',
  'Loyalty and member pass development',
  'Online payment integration',
  'Custom web application',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const DIGITAL_PASS_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const DIGITAL_PASS_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-reservation-en-ligne-sur-mesure-loisirs',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'site-web-commerce-proximite-2026',
  'creer-application-mobile-rennes-etapes-prix',
]

/**
 * Official pages quoted by the page, read on 28 December 2026:
 * Apple "Wallet Passes" documentation (boarding passes, event tickets, store cards, coupons and generic passes; the content of a pass can be updated);
 * Apple "Building a Pass" (a pass type identifier and a signing certificate, both created in the Apple Developer account);
 * Apple "Supported capabilities (iOS)" (Wallet is ticked for the paid programs, not for the free Apple Developer account);
 * Apple Developer Program "What's included" ($99 per membership year, or local currency where available);
 * Apple "Fee waivers" (nonprofit organisations, accredited educational institutions and government entities can request a waiver under conditions; not individuals nor single-person businesses);
 * Apple Support "Add, use and share tickets and passes" in French and in Spanish (names of the app: « Cartes d'Apple » and « Cartera »);
 * Google Wallet "Issuer onboarding" (an issuer account is required);
 * Google Wallet "Requesting publishing access" (demo mode at first, passes limited to test accounts; business profile to complete, then a review by the Google Wallet team; no timeframe given);
 * Google Wallet API FAQ (boarding passes, event tickets, loyalty cards, offers, transit passes, plus a generic pass);
 * Google Wallet "Rotating Barcodes" (codes that typically change every 30 to 60 seconds to reduce the risks of screenshots, even offline; a static code added as a fallback weakens that protection);
 * Stripe France payments pricing (1.5% + €0.25 for standard cards of the European Economic Area, 2.5% + €0.25 for UK cards, 3.15% + €0.25 for international cards, + 2% when a currency conversion is needed);
 * CNIL definition of data minimisation (only the data needed for the purpose).
 * None of the Google pages read states a price for issuing passes: the page says so instead of calling it free.
 */
export const DIGITAL_PASS_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://developer.apple.com/documentation/walletpasses',
  'https://developer.apple.com/documentation/walletpasses/building-a-pass',
  'https://developer.apple.com/help/account/reference/supported-capabilities-ios/',
  'https://developer.apple.com/programs/whats-included/',
  'https://developer.apple.com/help/account/membership/fee-waivers/',
  'https://support.apple.com/fr-fr/111112',
  'https://support.apple.com/es-es/111112',
  'https://developers.google.com/wallet/generic/getting-started/issuer-onboarding',
  'https://developers.google.com/wallet/generic/test-and-go-live/request-publishing-access',
  'https://developers.google.com/wallet/docs/faq',
  'https://developers.google.com/wallet/generic/resources/rotating-barcodes',
  'https://stripe.com/fr/payments/pricing',
  'https://www.cnil.fr/fr/definition/minimisation',
]
