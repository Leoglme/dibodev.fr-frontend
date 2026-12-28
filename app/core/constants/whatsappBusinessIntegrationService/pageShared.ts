import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const WHATSAPP_BUSINESS_INTEGRATION_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGE_PATH: string = '/integration-whatsapp-business-logiciel'

/** `topic` query value that makes the contact form open with the "connect WhatsApp Business to our software" message. */
export const WHATSAPP_BUSINESS_INTEGRATION_SERVICE_CONTACT_TOPIC: string = 'whatsapp-business-integration'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const WHATSAPP_BUSINESS_INTEGRATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: WHATSAPP_BUSINESS_INTEGRATION_SERVICE_CONTACT_TOPIC,
  type: 'automation',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const WHATSAPP_BUSINESS_INTEGRATION_SERVICE_TYPES: string[] = [
  'WhatsApp Business Platform integration',
  'WhatsApp Cloud API development',
  'Automated order and booking confirmations',
  'Automated payment reminders',
  'Software integration',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const WHATSAPP_BUSINESS_INTEGRATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const WHATSAPP_BUSINESS_INTEGRATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'logiciel-reservation-en-ligne-sur-mesure-loisirs',
  'ia-pour-pme-sur-mesure-agents-rag',
  'developpement-logiciel-b2b-sur-mesure-prix',
]

/**
 * Official pages quoted by the page, read on 28 December 2026:
 * WhatsApp Business Platform "Pricing" (one charge per delivered message, by category and by the country calling code of the recipient; messages from users not charged; since 1 October 2026 utility messages sent inside the customer service window are charged, and service messages are charged from the 1,001st per month and per business phone number; messages free for up to 7 days after a user writes from an ad that clicks to WhatsApp, Meta Business Agent excepted).
 * Its EUR rate card effective 1 October 2026 gives for France: marketing €0.0712, utility €0.0248, authentication €0.0248, service €0.0248 per message; the EUR rate card effective 1 January 2027 gives the same figures for France. The files are linked from that page, with addresses that expire. The commercial page whatsappbusiness.com/products/platform-pricing still described the older free utility replies on the same day: the developer documentation and its rate card were followed;
 * WhatsApp Business Platform "Templates" (a template must be approved before it is sent, review can take up to 24 hours, only templates can be sent outside a customer service window, a template can be paused after negative feedback);
 * WhatsApp Business Platform "Template categorization" (utility templates are non-promotional and tied to a user action or request, such as an order confirmation or a delivery notice; utility content mixed with marketing is marketing);
 * WhatsApp Business Platform "Utility templates" (quick-reply buttons);
 * WhatsApp Business Platform "Get opt-in for WhatsApp" and the WhatsApp Business Messaging Policy (opt-in stating the business name, opt-out requests respected, no full payment card or bank account numbers);
 * WhatsApp Business Platform "Business phone numbers" (a number owned by the business, able to receive calls or SMS; a number already used with WhatsApp must be deleted from it first);
 * WhatsApp Business Platform "Onboard WhatsApp Business app users" (the same number in the app and on the API, only through a Solution Partner or a Tech Provider; messages sent from the app stay free);
 * WhatsApp Business Platform "Messaging limits" (250 unique recipients per moving 24 hours outside customer service windows for a new business portfolio; verifying the business is one of the paths to 2,000);
 * WhatsApp Business Platform "Get started" (direct use of the Cloud API, without a provider) and the platform page of whatsappbusiness.com (direct integration or integration through a partner);
 * WhatsApp Business Platform "Status messages webhooks" and "Error codes" (sent, delivered, read, failed; error 131026 when the number is not on WhatsApp or the app is out of date);
 * WhatsApp Business Platform "Data privacy and security" (Meta acts as a data processor for the Cloud API, messages kept for up to 30 days);
 * CNIL "Communications par voie électronique aux prospects et clients" (10 June 2026: transactional messages must not hide promotional content, commercial prospecting to individuals relies in principle on prior consent).
 */
export const WHATSAPP_BUSINESS_INTEGRATION_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing',
  'https://developers.facebook.com/docs/whatsapp/business-management-api/message-templates',
  'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization',
  'https://developers.facebook.com/docs/whatsapp/business-management-api/message-templates/utility-templates',
  'https://developers.facebook.com/docs/whatsapp/overview/getting-opt-in',
  'https://whatsappbusiness.com/fr/policy/',
  'https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers',
  'https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users',
  'https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits',
  'https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started',
  'https://whatsappbusiness.com/fr/products/business-platform/',
  'https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages/status',
  'https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes',
  'https://developers.facebook.com/documentation/business-messaging/whatsapp/data-privacy-and-security',
  'https://www.cnil.fr/fr/communication-electronique-quelles-regles',
]
