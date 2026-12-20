import type { LocationQueryRaw } from 'vue-router'
import type { DibodevToolTeaserContent } from '~/core/types/DibodevToolTeaser'
import { PAYMENT_REMINDER_LETTER_TEMPLATE_ROUTE_NAME } from '~/core/constants/freeTemplates/paymentReminderLetter/pageShared'

/** Day the page was last updated. */
export const INVOICE_FOLLOW_UP_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const INVOICE_FOLLOW_UP_SERVICE_PAGE_PATH: string = '/suivi-factures-retard-relances'

/** `topic` query value that makes the contact form open with the "a tool that lists our overdue invoices every morning" message. */
export const INVOICE_FOLLOW_UP_SERVICE_CONTACT_TOPIC: string = 'invoice-follow-up'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const INVOICE_FOLLOW_UP_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: INVOICE_FOLLOW_UP_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const INVOICE_FOLLOW_UP_SERVICE_TYPES: string[] = [
  'Overdue invoice tracking',
  'Accounts receivable follow-up',
  'Payment reminder automation',
  'Bank reconciliation',
  'Software integration',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const INVOICE_FOLLOW_UP_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const INVOICE_FOLLOW_UP_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'facture-electronique-artisan-ce-qui-change',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'logiciel-metier-b2b-quitter-excel-signes',
  'application-metier-sur-mesure-guide-tpe-pme',
  'logiciel-facturation-garage-devis-ordre-de-reparation-facture',
  'electricien-outil-sur-mesure-devis-interventions-factures',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * Entreprendre.Service-Public page on payment terms between businesses (checked by Service-Public on 7 August 2026: 30 days after delivery or service by default, at most 60 days from the invoice date or 45 days end of month when agreed, late penalties due without a reminder and at least three times the legal interest rate, 40 € fixed recovery fee per invoice paid late);
 * Entreprendre.Service-Public news of 2 September 2026 "La facturation électronique est effective depuis le 1er septembre 2026" (every business must be able to receive electronic invoices since 1 September 2026; issuing them is compulsory since that date for large companies and mid-caps, and from 1 September 2027 for SMEs and micro-businesses).
 */
export const INVOICE_FOLLOW_UP_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://entreprendre.service-public.gouv.fr/vosdroits/F23211',
  'https://entreprendre.service-public.gouv.fr/actualites/A18953',
]

/** Free reminder letters and payment follow-up spreadsheet, linked under the prices of the page. */
export const INVOICE_FOLLOW_UP_SERVICE_FREE_TEMPLATE_TEASER: DibodevToolTeaserContent = {
  toolId: PAYMENT_REMINDER_LETTER_TEMPLATE_ROUTE_NAME,
  routeName: PAYMENT_REMINDER_LETTER_TEMPLATE_ROUTE_NAME,
  icon: 'Clock',
  wording: {},
}
