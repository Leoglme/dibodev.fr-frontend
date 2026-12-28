import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const RESELLER_SOCIAL_MONITORING_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const RESELLER_SOCIAL_MONITORING_SERVICE_PAGE_PATH: string = '/suivi-publications-revendeurs-instagram-facebook'

/** `topic` query value that makes the contact form open with the "check what our resellers post about our brands" message. */
export const RESELLER_SOCIAL_MONITORING_SERVICE_CONTACT_TOPIC: string = 'reseller-social-monitoring'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const RESELLER_SOCIAL_MONITORING_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: RESELLER_SOCIAL_MONITORING_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const RESELLER_SOCIAL_MONITORING_SERVICE_TYPES: string[] = [
  'Reseller social media monitoring',
  'Brand mention tracking on Instagram and Facebook',
  'Custom reporting dashboard',
  'Meta API integration',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const RESELLER_SOCIAL_MONITORING_SERVICE_OFFER_PRICES_EUR: number[] = [0, 2500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const RESELLER_SOCIAL_MONITORING_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'logiciel-metier-b2b-quitter-excel-signes',
  'application-metier-no-code-ia-limites',
]

/**
 * Official sources quoted by the page, read on 28 December 2026, in the order of the list:
 * Meta "Business Discovery" guide (basic data and published posts of other Instagram professional accounts, found by username; age-gated accounts are not returned);
 * Meta "Instagram API with Facebook Login" (the API cannot access Instagram consumer accounts);
 * Meta "Instagram Media" reference (public fields include caption, permalink, timestamp; the at sign is removed from the captions of accounts the app user does not manage);
 * Meta "IG User media" reference (this endpoint does not return stories);
 * Meta "IG User tags" reference (posts in which the brand's own professional account was tagged by another user; private posts are not returned);
 * Meta "Instagram Platform overview" (Advanced Access, for accounts the app owner does not own or manage, requires App Review and Business Verification);
 * Meta "Page Public Content Access" (public posts of Pages the app does not manage, only after App Review and business verification);
 * Meta "Page feed" reference (reading a Page you do not manage requires that feature; text, date and permanent link of each post);
 * Meta "Page tagged" reference (public posts in which the brand's own Page was tagged; the feature above may also be required);
 * Meta "Terms of Service", section 3.2 (no automated access to or collection of data without prior permission);
 * robots.txt of Facebook and of Instagram (automated collection prohibited without express written permission);
 * Metricool pricing (free plan with 5 competitor profiles, Starter from €16 per month billed yearly or €20 billed monthly with up to 100, excluding VAT);
 * Hootsuite plans (Standard, the first plan with social listening, $99 per user per month billed yearly, before taxes);
 * Brandwatch plans (no public price, demo on request).
 */
export const RESELLER_SOCIAL_MONITORING_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/business-discovery',
  'https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/',
  'https://developers.facebook.com/docs/instagram-platform/reference/instagram-media',
  'https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media',
  'https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/tags',
  'https://developers.facebook.com/docs/instagram-platform/overview',
  'https://developers.facebook.com/docs/features-reference/page-public-content-access',
  'https://developers.facebook.com/docs/graph-api/reference/page/feed/',
  'https://developers.facebook.com/docs/graph-api/reference/page/tagged/',
  'https://www.facebook.com/legal/terms',
  'https://www.facebook.com/robots.txt',
  'https://www.instagram.com/robots.txt',
  'https://metricool.com/pricing/',
  'https://www.hootsuite.com/plans',
  'https://www.brandwatch.com/plans/',
]
