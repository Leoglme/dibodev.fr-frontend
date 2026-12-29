import type { DibodevComparisonRow } from '~/core/types/DibodevComparisonTableSection'
import type { DibodevFaqQuestion } from '~/core/types/DibodevFaqSection'
import type { DibodevGuarantee } from '~/core/types/DibodevGuaranteesSection'
import type { DibodevMethodStep } from '~/core/types/DibodevMethodSection'
import type { DibodevPricingOffer } from '~/core/types/DibodevPricingSection'

export type DibodevUpdateServiceSectionHeading = {
  eyebrow: string
  title: string
  intro: string
}

/** Side-by-side comparison of the ways to do it, shown right under the landing; `highlightedColumn` is -1 when no way is recommended for everyone. */
export type DibodevUpdateServiceComparison = DibodevUpdateServiceSectionHeading & {
  criterionLabel: string
  columns: string[]
  highlightedColumn: number
  rows: DibodevComparisonRow[]
}

/** Content of an update service page (PHP, Joomla) in one language, kept out of the i18n files because only that page loads it. */
export type DibodevUpdateServicePageContent = {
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
  comparison?: DibodevUpdateServiceComparison
  offers: DibodevUpdateServiceSectionHeading & {
    anchorId: string
    cards: DibodevPricingOffer[]
    notes: string[]
    ctaLabel: string
    highlightLabel: string
    toolLinkText: string
  }
  included: DibodevUpdateServiceSectionHeading & {
    anchorId: string
    items: DibodevGuarantee[]
  }
  audiences: DibodevUpdateServiceSectionHeading & {
    anchorId: string
    items: DibodevGuarantee[]
  }
  method: DibodevUpdateServiceSectionHeading & {
    steps: DibodevMethodStep[]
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
