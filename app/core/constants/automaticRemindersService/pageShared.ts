import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const AUTOMATIC_REMINDERS_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const AUTOMATIC_REMINDERS_SERVICE_PAGE_PATH: string = '/rappels-rendez-vous-sms-whatsapp'

/** `topic` query value that makes the contact form open with the "send automatic appointment reminders by SMS or WhatsApp" message. */
export const AUTOMATIC_REMINDERS_SERVICE_CONTACT_TOPIC: string = 'automatic-reminders'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const AUTOMATIC_REMINDERS_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: AUTOMATIC_REMINDERS_SERVICE_CONTACT_TOPIC,
  type: 'automation',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const AUTOMATIC_REMINDERS_SERVICE_TYPES: string[] = [
  'Automated appointment reminders',
  'SMS reminder automation',
  'WhatsApp Business API integration',
  'Google Calendar and Outlook integration',
  'Payment and invoice reminder automation',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const AUTOMATIC_REMINDERS_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const AUTOMATIC_REMINDERS_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'coach-sportif-limiter-les-annulations-avec-un-outil-de-reservation-en-ligne',
  'chauffagiste-contrats-entretien-outil-sur-mesure',
  'garagiste-outil-sur-mesure-rendez-vous-devis-suivi-vehicules',
  'logiciel-reservation-en-ligne-sur-mesure-loisirs',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'ia-pour-pme-sur-mesure-agents-rag',
]

/**
 * Official sources quoted by the page, all read on 20 December 2026:
 * WhatsApp Business Platform "Pricing" (per-message pricing since 1 July 2025, a message is charged when it is delivered, rates by message category and by the country calling code of the recipient, messages from users to a business are not charged, a 24-hour customer service window opens when a user messages or calls the business);
 * WhatsApp Business Platform "Templates" (a template must be approved before it is sent, review can take up to 24 hours, templates are the only messages that can be sent outside a customer service window);
 * WhatsApp Business Platform "Template categorization guidelines" (utility templates must be non-promotional and clearly related to the user's order, account, services or transactions; mixed utility and marketing content is marketing);
 * WhatsApp Business Platform "Utility templates" (quick-reply buttons supported; a utility template with marketing material is re-categorized as marketing);
 * WhatsApp Business Platform "Get opt-in for WhatsApp" (opt-in required before messaging people, stating the business name);
 * CNIL "Communications par voie électronique aux prospects et clients : quelles règles respecter ?" (published on 10 June 2026: transactional communications, necessary to manage or execute a contract or a service requested by the person, generally do not rely on prior consent; a message with commercial content can be requalified as commercial prospection, which to individuals relies in principle on prior consent);
 * OVHcloud "Tarifs SMS" (€0.06 excl. VAT per SMS in a pack of 100, 1 credit = 1 SMS of up to 160 characters sent in mainland France);
 * Twilio "Alphanumeric Sender IDs" (one-way messaging only, recipients cannot reply);
 * Google Calendar API overview (the API exposes most of the features of the Google Calendar web interface);
 * Microsoft Graph "Outlook calendar API overview" (apps create and update events and subscribe to change notifications).
 */
export const AUTOMATIC_REMINDERS_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://developers.facebook.com/docs/whatsapp/pricing',
  'https://developers.facebook.com/docs/whatsapp/business-management-api/message-templates',
  'https://developers.facebook.com/docs/whatsapp/updates-to-pricing/new-template-guidelines',
  'https://developers.facebook.com/docs/whatsapp/business-management-api/message-templates/utility-templates',
  'https://developers.facebook.com/docs/whatsapp/overview/getting-opt-in',
  'https://www.cnil.fr/fr/communication-electronique-quelles-regles',
  'https://www.ovhcloud.com/fr/sms/prices/',
  'https://www.twilio.com/docs/numbers-and-senders/alphanumeric-senders',
  'https://developers.google.com/workspace/calendar/api/guides/overview',
  'https://learn.microsoft.com/en-us/graph/outlook-calendar-concept-overview',
]
