import type { DibodevFaqQuestion } from '~/core/types/DibodevFaqSection'
import type { DibodevGuarantee } from '~/core/types/DibodevGuaranteesSection'
import type { DibodevMethodStep } from '~/core/types/DibodevMethodSection'
import type { DibodevPriceTableRow } from '~/core/types/DibodevPriceTable'
import type { DibodevSectionHeadingContent } from '~/core/types/DibodevSectionHeading'

/** One published price of the site: the id ties the wording of each language to its source page and its amount. */
export type DibodevPricingLineId =
  | 'phpShowcaseWebsite'
  | 'phpOnlineShop'
  | 'phpBusinessSoftware'
  | 'joomlaSimpleUpgrade'
  | 'joomlaCustomUpgrade'
  | 'speedUpShowcaseWebsite'
  | 'speedUpOnlineShop'
  | 'gmailForwarding'
  | 'gmailWorkspace'
  | 'emailAuthenticationSetup'
  | 'websiteRepair'
  | 'hackedWordpress'
  | 'templateWebsite'
  | 'customWebsite'
  | 'mobileApp'
  | 'businessSoftware'
  | 'softwareAddOn'
  | 'powerAppsApp'
  | 'aiAutomation'
  | 'takeoverFirstOpinion'
  | 'takeoverWebsiteUpdate'
  | 'aiAppSecurity'
  | 'aiAppTakeover'
  | 'customMaintenance'
  | 'monthlyFollowUp'

/**
 * Where a price line comes from, the same in every language.
 * @type {DibodevPricingLineSource}
 * @property {string} routeName - Route name of the page that publishes the price.
 * @property {number | null} priceInEuros - Amount declared in the JSON-LD offer (lowest amount of a range); null when the line is quoted case by case.
 * @property {boolean} isStartingPrice - Whether the amount is a price "from" or the bottom of a range.
 */
export type DibodevPricingLineSource = {
  routeName: string
  priceInEuros: number | null
  isStartingPrice: boolean
}

/**
 * One price line in one language.
 * @type {DibodevPricingLine}
 * @property {DibodevPricingLineId} id - The published price the line words.
 * @property {string} name - What is sold.
 * @property {string} coverage - What the price covers.
 * @property {string} price - The price, 38 characters at most so it stays on one line on a phone.
 * @property {string} priceCondition - What makes the price vary, or when it is announced.
 * @property {string} linkLabel - Label of the link towards the page that publishes the price.
 */
export type DibodevPricingLine = {
  id: DibodevPricingLineId
  name: string
  coverage: string
  price: string
  priceCondition: string
  linkLabel: string
}

/**
 * A family of prices (website work, websites, software…) in one language.
 * @type {DibodevPricingFamily}
 * @property {string} anchorId - Id of the family block, for in-page links.
 * @property {string} title - Name of the family.
 * @property {string} intro - One or two sentences that can be quoted alone.
 * @property {DibodevPricingLine[]} lines - The prices of the family.
 */
export type DibodevPricingFamily = {
  anchorId: string
  title: string
  intro: string
  lines: DibodevPricingLine[]
}

/** A family of prices ready for the price table: its lines are rows that link to their source page. */
export type DibodevPricingTableFamily = Omit<DibodevPricingFamily, 'lines'> & {
  rows: DibodevPriceTableRow[]
}

/** One of the two price barometers of the site, quoted as a market landmark. */
export type DibodevPricingMarketLandmark = {
  title: string
  description: string
  linkLabel: string
}

/** Content of the pricing page in one language, kept out of the i18n files because only that page loads it. */
export type DibodevPricingPageContent = {
  numberLocale: string
  meta: {
    title: string
    description: string
    serviceName: string
  }
  breadcrumbLabel: string
  shareImage: {
    titleLines: string[]
    highlight: string
    subtitle: string
    badge: string
    alt: string
  }
  hero: {
    titlePart1: string
    titleHighlight1: string
    titlePart2: string
    description: string
    ctaText: string
    secondaryCtaText: string
    reassurances: string[]
  }
  prices: DibodevSectionHeadingContent & {
    updatedOnTemplate: string
    nameColumnLabel: string
    coverageColumnLabel: string
    priceColumnLabel: string
    families: DibodevPricingFamily[]
    vatNoteEmphasizedIntro: string
    vatNoteText: string
  }
  included: DibodevSectionHeadingContent & {
    items: DibodevGuarantee[]
  }
  quote: DibodevSectionHeadingContent & {
    steps: DibodevMethodStep[]
  }
  market: DibodevSectionHeadingContent & {
    websiteBarometer: DibodevPricingMarketLandmark
    softwareBarometer: DibodevPricingMarketLandmark
  }
  faq: {
    eyebrow: string
    title: string
    questions: DibodevFaqQuestion[]
  }
  contactCta: {
    title: string
    description: string
    button: string
  }
  mobileContactBar: {
    text: string
    buttonLabel: string
  }
}

/**
 * Type definitions for the DibodevPricingPageSections component props.
 * @type {DibodevPricingPageSectionsProps}
 * @property {DibodevPricingPageContent} page - The texts of the pricing page in the page language.
 */
export type DibodevPricingPageSectionsProps = {
  page: DibodevPricingPageContent
}
