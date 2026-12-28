import type { DibodevFaqQuestion } from '~/core/types/DibodevFaqSection'
import type { DibodevResourceCardsSectionProps, DibodevResourcePill } from '~/core/types/DibodevResourceCardsSection'
import type { DibodevSectionHeadingContent } from '~/core/types/DibodevSectionHeading'
import type { DibodevSourcedFact } from '~/core/types/DibodevSourcedFactsSection'
import type { DibodevStatItemProps } from '~/core/types/DibodevStat'
import type { ShareImagePage } from '~/core/types/ShareImagePage'

export type DibodevReferenceDatesCallout = {
  emphasizedIntro: string
  text: string
  footnote: string
}

/** Texts shared by every page of official dates, in one language; the tables of each page come on top. */
export type DibodevReferenceDatesPageContent = {
  meta: {
    title: string
    description: string
    inLanguage: string
    schemaAbout: string
  }
  breadcrumbLabel: string
  hero: {
    titlePart1: string
    titleHighlight: string
    titlePart2: string
    description: string
    cta: string
    ctaSecondary: string
    reassurances: string[]
    stats: DibodevStatItemProps[]
  }
  sources: DibodevSectionHeadingContent & {
    facts: DibodevSourcedFact[]
    author: DibodevReferenceDatesCallout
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
}

/** Headings and cards of the resources section at the bottom of a page of dates, in one language. */
export type DibodevReferenceDatesResources = Pick<
  DibodevResourceCardsSectionProps,
  'eyebrow' | 'title' | 'cards' | 'pillsTitle'
>

/**
 * `updatedAt` is the day the official pages were last read; `relatedPages` are the sister pages shown as pills.
 * The second button of the hero leads to the 2027 calendar template, or scrolls to `secondaryCtaAnchorId` when it is given.
 * `resources` replaces the team planning cards on a page about another subject.
 */
export type DibodevReferenceDatesPageSectionsProps = {
  page: DibodevReferenceDatesPageContent
  shareImagePage: ShareImagePage
  updatedAt: string
  firstTableAnchorId: string
  relatedPages: DibodevResourcePill[]
  trackingLocation: string
  secondaryCtaAnchorId: string | null
  resources: DibodevReferenceDatesResources | null
}
