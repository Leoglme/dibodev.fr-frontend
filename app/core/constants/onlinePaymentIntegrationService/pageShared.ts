import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const ONLINE_PAYMENT_INTEGRATION_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGE_PATH: string = '/paiement-en-ligne-site-application'

/** `topic` query value that makes the contact form open with the "add online payment to my website" message. */
export const ONLINE_PAYMENT_INTEGRATION_SERVICE_CONTACT_TOPIC: string = 'online-payment'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const ONLINE_PAYMENT_INTEGRATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: ONLINE_PAYMENT_INTEGRATION_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const ONLINE_PAYMENT_INTEGRATION_SERVICE_TYPES: string[] = [
  'Online payment integration',
  'Stripe integration',
  'Deposit payment on booking',
  'Subscription and recurring payment setup',
  'Refund management',
  'Payment reconciliation with business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const ONLINE_PAYMENT_INTEGRATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const ONLINE_PAYMENT_INTEGRATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-reservation-en-ligne-sur-mesure-loisirs',
  'coach-sportif-limiter-les-annulations-avec-un-outil-de-reservation-en-ligne',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
]

/**
 * Pages quoted by the page, read on 28 December 2026:
 * Stripe France pricing (1.5% + €0.25 for standard cards of the European Economic Area, €0.35 for SEPA Direct Debit, 0.7% of the subscription volume for Billing, no setup fee, no fee to issue a card refund but the fees of the original payment are not returned; the page does not say whether its fees include VAT);
 * Mollie France pricing (no monthly fee on "Pay as you go"; Cartes Bancaires consumer cards 1.20% + €0.25; Mastercard and Visa consumer cards of the European Economic Area 1.80% + €0.25; SEPA Direct Debit €0.35; no mention of VAT);
 * PayPlug pricing (Starter plan, yearly turnover of €100,000 or less: €10 per month, then 1.5% + €0.25 online for a consumer card of the euro zone; "L’ensemble des tarifs indiqués sur cette page sont hors taxes");
 * GoCardless France pricing (Standard plan, direct debit: 1% + €0.20 per transaction, capped at €2 in the euro zone; "Prix hors TVA");
 * Stripe documentation "Payment Links" (payment page created without code, shared by link, QR code or buy button; product, subscription or donation; refunds without code; automatic receipts);
 * Stripe documentation "Rembourser et annuler des paiements" (full or partial refund from the dashboard or by API, to the original payment method only, 5 to 10 working days depending on the bank);
 * Stripe documentation "Configurez votre compte" (test environment before activation; the business has to be verified; team members can be invited with limited access);
 * Banque de France, note of the Observatoire de la sécurité des moyens de paiement on strong authentication use cases (file of April 2021: internet card payments made by the customer require strong authentication, with exemptions; a subscription is authenticated when it is taken out, the next payments started by the merchant are not subject to it but must carry the trace of the first one);
 * Service Public "Acompte, avance, arrhes et avoir" (checked on 5 August 2025: without any precision in the contract, the sums paid are presumed to be "arrhes"; with arrhes, the buyer who gives up loses them and the professional who does not deliver pays back double; with an "acompte", both sides are committed).
 */
export const ONLINE_PAYMENT_INTEGRATION_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://stripe.com/fr/pricing',
  'https://www.mollie.com/fr/pricing',
  'https://www.payplug.com/fr/tarifs',
  'https://gocardless.com/fr-fr/tarifs/',
  'https://docs.stripe.com/payment-links?locale=fr-FR',
  'https://docs.stripe.com/refunds?locale=fr-FR',
  'https://docs.stripe.com/get-started/account/activate?locale=fr-FR',
  'https://www.banque-france.fr/system/files/2023-10/Banque%20de%20Frnace%20-%20Osmp_-_dsp2-sca_-_note_sur_les_cas_dusage.pdf',
  'https://www.service-public.gouv.fr/particuliers/vosdroits/F10978',
]
