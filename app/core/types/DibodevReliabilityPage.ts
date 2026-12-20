import type { DibodevFaqQuestion } from '~/core/types/DibodevFaqSection'
import type { DibodevSectionHeadingContent } from '~/core/types/DibodevSectionHeading'
import type { SchemaEntityReference } from '~/config/schema'

/** Proofs of the "what you can check yourself" table, one per line (display order in `DIBODEV_RELIABILITY_PAGE_PROOF_KEYS`). */
export type DibodevReliabilityProofKey =
  | 'companyRegistration'
  | 'legalNotice'
  | 'franceNumListing'
  | 'joomlaDirectoryListing'
  | 'pressArticle'
  | 'storyblokCaseStudy'
  | 'maltReview'
  | 'wikidataEntry'
  | 'githubProfile'

/** Commitments of the "what belongs to you" section, each already written on another page of the site. */
export type DibodevReliabilityOwnershipKey =
  | 'codeAndAccess'
  | 'sourceCodeAndData'
  | 'repositoryAndStoreAccounts'
  | 'optionalMaintenance'

/** Limits of working with a one-person company, each told with what makes up for it. */
export type DibodevReliabilityLimitKey = 'singlePerson' | 'youngCompany' | 'fewPublicReviews'

/**
 * Where a proof can be read: a page of another site, opened as is, or a page of this site, by route name.
 * @type {DibodevReliabilityProofLink}
 */
export type DibodevReliabilityProofLink = { kind: 'otherSite'; url: string } | { kind: 'thisSite'; routeName: string }

/**
 * Page of this site that already states a commitment or tells more about a limit.
 * @type {DibodevReliabilitySitePageLink}
 * @property {string} routeName - Route name of the page (localized by the page that builds the link).
 * @property {string} hash - Anchor of the section to open, with its `#`, or an empty string for the top of the page.
 */
export type DibodevReliabilitySitePageLink = {
  routeName: string
  hash: string
}

/**
 * Texts of one line of the proofs table.
 * @type {DibodevReliabilityProofTexts}
 * @property {string} name - What the visitor checks ("Company registration").
 * @property {string} detail - What the visitor reads on the linked page, in one or two sentences.
 * @property {string} linkLabel - Text of the link.
 */
export type DibodevReliabilityProofTexts = {
  name: string
  detail: string
  linkLabel: string
}

/**
 * Texts of one tile of the ownership section.
 * @type {DibodevReliabilityOwnershipTexts}
 * @property {string} title - The commitment, in a few words.
 * @property {string} description - The commitment as written on the linked page.
 * @property {string} linkLabel - Text of the link towards that page.
 */
export type DibodevReliabilityOwnershipTexts = {
  title: string
  description: string
  linkLabel: string
}

/**
 * Texts of one tile of the limits section.
 * @type {DibodevReliabilityLimitTexts}
 * @property {string} title - The limit, in a few words.
 * @property {string} descriptionTemplate - The limit and what makes up for it; `{years}` and `{professionalYears}` are filled with the years counted by `CareerUtils`.
 * @property {string} linkLabel - Text of the link towards the page that tells more.
 */
export type DibodevReliabilityLimitTexts = {
  title: string
  descriptionTemplate: string
  linkLabel: string
}

/**
 * Texts of the page "Is Dibodev reliable? Who does the work, and what you can check", in one language.
 * @type {DibodevReliabilityPageContent}
 */
export type DibodevReliabilityPageContent = {
  meta: {
    title: string
    description: string
    inLanguage: string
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
  proofs: DibodevSectionHeadingContent & {
    nameColumnLabel: string
    detailColumnLabel: string
    linkColumnLabel: string
    items: Record<DibodevReliabilityProofKey, DibodevReliabilityProofTexts>
  }
  ownership: DibodevSectionHeadingContent & {
    items: Record<DibodevReliabilityOwnershipKey, DibodevReliabilityOwnershipTexts>
  }
  limits: DibodevSectionHeadingContent & {
    items: Record<DibodevReliabilityLimitKey, DibodevReliabilityLimitTexts>
  }
  faq: {
    eyebrow: string
    title: string
    questions: DibodevFaqQuestion[]
  }
  relatedArticles: {
    title: string
    intro: string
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
 * AboutPage JSON-LD of the page, pointing to the site-wide Person and Organization (FAQPage comes from the FAQ section).
 * @type {SchemaReliabilityAboutPage}
 * @property {string[]} significantLink - The outside pages where the visitor can check the facts of the page.
 */
export type SchemaReliabilityAboutPage = {
  '@context': 'https://schema.org'
  '@type': 'AboutPage'
  '@id': string
  url: string
  name: string
  headline: string
  description: string
  inLanguage: string
  dateModified: string
  about: SchemaEntityReference
  mainEntity: SchemaEntityReference
  author: SchemaEntityReference
  publisher: SchemaEntityReference
  significantLink: string[]
}
