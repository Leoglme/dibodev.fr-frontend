import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const CONTACT_FORM_REPAIR_SERVICE_UPDATED_ON: string = '2026-12-14'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const CONTACT_FORM_REPAIR_SERVICE_PAGE_PATH: string = '/formulaire-de-contact-ne-fonctionne-plus'

/** `topic` query value that makes the contact form open with the "my contact form no longer sends" message. */
export const CONTACT_FORM_REPAIR_SERVICE_CONTACT_TOPIC: string = 'contact-form-repair'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const CONTACT_FORM_REPAIR_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: CONTACT_FORM_REPAIR_SERVICE_CONTACT_TOPIC,
  type: 'other',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const CONTACT_FORM_REPAIR_SERVICE_TYPES: string[] = [
  'Contact form repair',
  'WordPress email delivery fix',
  'SMTP configuration',
  'SPF, DKIM and DMARC configuration',
  'Website maintenance',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const CONTACT_FORM_REPAIR_SERVICE_OFFER_PRICES_EUR: number[] = [0, 190, 90, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const CONTACT_FORM_REPAIR_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'gmail-n-envoie-plus-avec-mon-adresse-professionnelle-que-faire',
  'mail-ovh-sur-gmail-janvier-2027-que-faire',
  'mail-o2switch-sur-gmail-janvier-2027-que-faire',
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  'site-wordpress-pirate-verifications-a-faire-aujourd-hui',
]

/** Official source quoted by the page, read on 14 December 2026: the WordPress source code of `wp_mail()` (PHPMailer set to PHP's `mail()` by default, default sender `wordpress@` + site domain, "a true return value does not automatically mean that the user received the email successfully"). */
export const CONTACT_FORM_REPAIR_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/pluggable.php',
]
