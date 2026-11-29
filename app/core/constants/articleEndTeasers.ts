import type { DibodevToolTeaserContent } from '~/core/types/DibodevToolTeaser'
import { GMAIL_BUSINESS_EMAIL_SERVICE_TEASER } from '~/core/constants/gmailBusinessEmailService/pageShared'
import { PHP_UPDATE_SERVICE_TEASER } from '~/core/constants/phpUpdateService/pageShared'

/** Teaser shown at the end of an article instead of the business software one, for articles on another subject. */
export const ARTICLE_END_TEASERS_BY_SLUG: Record<string, DibodevToolTeaserContent> = {
  'faille-php-octobre-2026-site-boutique-logiciel-que-faire': PHP_UPDATE_SERVICE_TEASER,
  'changer-version-php-ovh-faille-octobre-2026': PHP_UPDATE_SERVICE_TEASER,
  'changer-version-php-o2switch-faille-octobre-2026': PHP_UPDATE_SERVICE_TEASER,
  'changer-version-php-ionos-faille-octobre-2026': PHP_UPDATE_SERVICE_TEASER,
  'changer-version-php-hostinger-faille-octobre-2026': PHP_UPDATE_SERVICE_TEASER,
  'changer-version-php-infomaniak-faille-octobre-2026': PHP_UPDATE_SERVICE_TEASER,
  'changer-version-php-planethoster-faille-octobre-2026': PHP_UPDATE_SERVICE_TEASER,
  'gmail-n-envoie-plus-avec-mon-adresse-professionnelle-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'passer-gmail-gratuit-google-workspace-adresse-professionnelle': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-ovh-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-o2switch-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-ionos-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-orange-free-sfr-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'gmail-fin-pop3-janvier-2026-ou-2027': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'gmail-devient-il-payant-en-2027': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-infomaniak-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-hostinger-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-lws-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-gandi-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
}
