import type { LocationQueryRaw } from 'vue-router'
import type { DibodevPricingLineId, DibodevPricingLineSource } from '~/core/types/DibodevPricingPage'

/** Day the prices of the page were last checked against the pages that publish them. */
export const PRICING_PAGE_UPDATED_ON: string = '2026-12-29'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const PRICING_PAGE_PATH: string = '/tarifs'

/** `topic` query value that makes the contact form open with the "I would like a quote" message. */
export const PRICING_PAGE_CONTACT_TOPIC: string = 'pricing'

/** Query of the contact page opened by the buttons of the pricing page: the topic writes the message, the budget stays open. */
export const PRICING_PAGE_CONTACT_QUERY: LocationQueryRaw = {
  topic: PRICING_PAGE_CONTACT_TOPIC,
  type: 'other',
  budget: 'unknown',
}

/** Id of the price list, the target of the second button of the header. */
export const PRICING_PAGE_PRICES_ANCHOR_ID: string = 'prices'

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const PRICING_PAGE_SERVICE_TYPES: string[] = [
  'Website development',
  'Custom business software development',
  'Mobile app development',
  'AI automation',
  'Website maintenance',
  'PHP, WordPress and Joomla update',
  'Website speed optimization',
  'Website and application takeover',
]

/** Route names of the two price barometers quoted as market landmarks. */
export const PRICING_PAGE_WEBSITE_BAROMETER_ROUTE_NAME: string = 'website-price-barometer'
export const PRICING_PAGE_SOFTWARE_BAROMETER_ROUTE_NAME: string = 'custom-software-price-barometer'

/**
 * The page that publishes each price and the amount declared in the JSON-LD. The page creates no price: every amount
 * below was read again on 29 December 2026 in the content file named next to it, and must be changed there first.
 */
export const PRICING_PAGE_LINE_SOURCES: Record<DibodevPricingLineId, DibodevPricingLineSource> = {
  // app/core/constants/phpUpdateService/pageContent.fr.ts (offers.cards)
  phpShowcaseWebsite: { routeName: 'php-update-service', priceInEuros: 190, isStartingPrice: false },
  phpOnlineShop: { routeName: 'php-update-service', priceInEuros: 390, isStartingPrice: false },
  phpBusinessSoftware: { routeName: 'php-update-service', priceInEuros: 690, isStartingPrice: true },
  // app/core/constants/joomlaUpdateService/pageContent.fr.ts (offers.cards)
  joomlaSimpleUpgrade: { routeName: 'joomla-update-service', priceInEuros: 190, isStartingPrice: false },
  joomlaCustomUpgrade: { routeName: 'joomla-update-service', priceInEuros: 390, isStartingPrice: false },
  // app/core/constants/websiteSpeedService/pageContent.fr.ts (offers.cards), fixed prices set on 21 December 2026
  speedUpShowcaseWebsite: { routeName: 'website-speed-service', priceInEuros: 190, isStartingPrice: false },
  speedUpOnlineShop: { routeName: 'website-speed-service', priceInEuros: 390, isStartingPrice: false },
  // app/core/constants/gmailBusinessEmailService/pageContent.fr.ts (offers.cards)
  gmailForwarding: { routeName: 'gmail-business-email-service', priceInEuros: 90, isStartingPrice: true },
  gmailWorkspace: { routeName: 'gmail-business-email-service', priceInEuros: 190, isStartingPrice: true },
  // app/core/constants/emailDeliverabilityService/pageContent.fr.ts (offers.notes), fixed price set on 13 December 2026
  emailAuthenticationSetup: { routeName: 'email-deliverability-service', priceInEuros: 90, isStartingPrice: false },
  // app/core/constants/websiteRepairService/pageContent.fr.ts (offers.notes), starting price set on 13 December 2026
  websiteRepair: { routeName: 'website-repair-service', priceInEuros: 190, isStartingPrice: true },
  // app/core/constants/hackedWordpressService/pageContent.fr.ts: quoted after the free diagnosis
  hackedWordpress: { routeName: 'hacked-wordpress-service', priceInEuros: null, isStartingPrice: false },
  // app/core/constants/websitePriceBarometer/pageContent.fr.ts (Dibodev source and FAQ)
  templateWebsite: { routeName: 'trade-websites', priceInEuros: 290, isStartingPrice: false },
  // i18n/locales/fr.json (home.pricing.offers.website)
  customWebsite: { routeName: 'freelance-web-developer-rennes', priceInEuros: 1500, isStartingPrice: true },
  // i18n/locales/fr.json (home.services.items.mobile.price)
  mobileApp: { routeName: 'mobile-app-service', priceInEuros: 3500, isStartingPrice: true },
  // i18n/locales/fr.json (home.pricing.offers.software)
  businessSoftware: { routeName: 'custom-business-software', priceInEuros: 5000, isStartingPrice: true },
  // app/core/constants/softwareIntegrationService/pageContent.fr.ts (same range as the trade tests)
  softwareAddOn: { routeName: 'software-integration-service', priceInEuros: 2500, isStartingPrice: true },
  // app/core/constants/freelancePowerAppsDeveloperService/pageContent.fr.ts (offers.cards), range set on 29 December 2026
  powerAppsApp: { routeName: 'freelance-power-apps-developer-service', priceInEuros: 1500, isStartingPrice: true },
  // i18n/locales/fr.json (home.pricing.offers.automation)
  aiAutomation: { routeName: 'ai-automation-service', priceInEuros: 2500, isStartingPrice: true },
  // app/core/constants/projectTakeoverService/pageContent.fr.ts (offers.cards)
  takeoverFirstOpinion: { routeName: 'project-takeover-service', priceInEuros: 0, isStartingPrice: false },
  takeoverWebsiteUpdate: { routeName: 'project-takeover-service', priceInEuros: 190, isStartingPrice: true },
  // app/core/constants/aiAppTakeover/pageContent.fr.ts (pricing.offers)
  aiAppSecurity: { routeName: 'ai-app-takeover', priceInEuros: 900, isStartingPrice: true },
  aiAppTakeover: { routeName: 'ai-app-takeover', priceInEuros: 2500, isStartingPrice: true },
  // i18n/locales/fr.json (home.pricing.offers.maintenance)
  customMaintenance: { routeName: 'maintenance-service', priceInEuros: 100, isStartingPrice: true },
  // app/core/constants/phpUpdateService/pageContent.fr.ts (offers.notes)
  monthlyFollowUp: { routeName: 'php-update-service', priceInEuros: 100, isStartingPrice: false },
}
