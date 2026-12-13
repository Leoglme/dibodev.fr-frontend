import type { LocationQueryRaw } from 'vue-router'
import { EMAIL_DELIVERABILITY_SOURCES } from '~/core/constants/emailDeliverabilityCheck/pageShared'

/** Day the page was last updated. */
export const EMAIL_DELIVERABILITY_SERVICE_UPDATED_ON: string = '2026-12-13'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const EMAIL_DELIVERABILITY_SERVICE_PAGE_PATH: string = '/mails-en-spam-spf-dkim-dmarc'

/** `topic` query value that makes the contact form open with the "my business emails go to spam" message. */
export const EMAIL_DELIVERABILITY_SERVICE_CONTACT_TOPIC: string = 'email-spam-fix'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const EMAIL_DELIVERABILITY_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: EMAIL_DELIVERABILITY_SERVICE_CONTACT_TOPIC,
  type: 'other',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const EMAIL_DELIVERABILITY_SERVICE_TYPES: string[] = [
  'Email deliverability fix',
  'SPF, DKIM and DMARC configuration',
  'Business email setup',
  'Google Workspace migration',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const EMAIL_DELIVERABILITY_SERVICE_OFFER_PRICES_EUR: number[] = [0, 90, 190]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const EMAIL_DELIVERABILITY_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'gmail-n-envoie-plus-avec-mon-adresse-professionnelle-que-faire',
  'passer-gmail-gratuit-google-workspace-adresse-professionnelle',
  'mail-ovh-sur-gmail-janvier-2027-que-faire',
  'mail-o2switch-sur-gmail-janvier-2027-que-faire',
  'gmail-devient-il-payant-en-2027',
]

/** Official sources quoted by the page: the ones of the free checker, read on 27 October 2026, nothing added on 13 December 2026. */
export const EMAIL_DELIVERABILITY_SERVICE_OFFICIAL_SOURCES: string[] = [
  EMAIL_DELIVERABILITY_SOURCES.orangePostmaster,
  EMAIL_DELIVERABILITY_SOURCES.laposteDmarcian,
  EMAIL_DELIVERABILITY_SOURCES.googleSenderGuidelines,
  EMAIL_DELIVERABILITY_SOURCES.googleSenderFaq,
  EMAIL_DELIVERABILITY_SOURCES.microsoftPostmasterPolicies,
  EMAIL_DELIVERABILITY_SOURCES.appleIcloudSenders,
  EMAIL_DELIVERABILITY_SOURCES.rfc7208,
  EMAIL_DELIVERABILITY_SOURCES.rfc7489,
]
