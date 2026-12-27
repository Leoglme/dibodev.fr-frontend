import type { DibodevToolTeaserContent } from '~/core/types/DibodevToolTeaser'
import { GMAIL_BUSINESS_EMAIL_SERVICE_TEASER } from '~/core/constants/gmailBusinessEmailService/pageShared'
import { JOOMLA_UPDATE_SERVICE_TEASER } from '~/core/constants/joomlaUpdateService/pageShared'
import { PHP_UPDATE_SERVICE_TEASER } from '~/core/constants/phpUpdateService/pageShared'
import {
  AI_AGENT_SERVICE_TEASER,
  HACKED_WORDPRESS_SERVICE_TEASER,
  MOBILE_APP_SERVICE_TEASER,
} from '~/core/constants/serviceTeasers'

/** Teaser shown at the end of an article instead of the business software one, for articles on another subject. */
export const ARTICLE_END_TEASERS_BY_SLUG: Record<string, DibodevToolTeaserContent> = {
  'faille-php-octobre-2026-site-boutique-logiciel-que-faire': PHP_UPDATE_SERVICE_TEASER,
  'changer-version-php-ovh-faille-octobre-2026': PHP_UPDATE_SERVICE_TEASER,
  'changer-version-php-o2switch-faille-octobre-2026': PHP_UPDATE_SERVICE_TEASER,
  'changer-version-php-ionos-faille-octobre-2026': PHP_UPDATE_SERVICE_TEASER,
  'changer-version-php-hostinger-faille-octobre-2026': PHP_UPDATE_SERVICE_TEASER,
  'changer-version-php-infomaniak-faille-octobre-2026': PHP_UPDATE_SERVICE_TEASER,
  'changer-version-php-planethoster-faille-octobre-2026': PHP_UPDATE_SERVICE_TEASER,
  'php-82-fin-de-vie-31-decembre-2026-que-faire': PHP_UPDATE_SERVICE_TEASER,
  'hebergeur-arrete-anciennes-versions-php-que-faire': PHP_UPDATE_SERVICE_TEASER,
  'php-86-date-de-sortie-nouveautes-faut-il-mettre-a-jour-son-site': PHP_UPDATE_SERVICE_TEASER,
  'gmail-n-envoie-plus-avec-mon-adresse-professionnelle-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'passer-gmail-gratuit-google-workspace-adresse-professionnelle': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-ovh-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-o2switch-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-ionos-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'adresse-fournisseur-internet-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'gmail-fin-pop3-janvier-2026-ou-2027': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'gmail-devient-il-payant-en-2027': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-infomaniak-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-hostinger-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-lws-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-gandi-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'gmail-janvier-2027-ce-qui-change': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'gmail-janvier-2027-entreprise-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-orange-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-sfr-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'laposte-net-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-free-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'fin-de-gmailify-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'adresse-mail-association-gmail-janvier-2027': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'mail-bbox-bouygues-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'boite-mail-partagee-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'adresse-mail-pro-telephone-application-gmail-janvier-2027': GMAIL_BUSINESS_EMAIL_SERVICE_TEASER,
  'site-wordpress-pirate-verifications-a-faire-aujourd-hui': HACKED_WORDPRESS_SERVICE_TEASER,
  'restaurer-site-wordpress-apres-piratage': HACKED_WORDPRESS_SERVICE_TEASER,
  'mettre-a-jour-site-joomla-vers-joomla-6': JOOMLA_UPDATE_SERVICE_TEASER,
  'ia-pour-pme-sur-mesure-agents-rag': AI_AGENT_SERVICE_TEASER,
  'creer-application-mobile-rennes-etapes-prix': MOBILE_APP_SERVICE_TEASER,
}
