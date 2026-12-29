import type { DibodevComparisonRow } from '~/core/types/DibodevComparisonTableSection'
import type { DibodevFaqQuestion } from '~/core/types/DibodevFaqSection'
import type { DibodevFileToolContactPrompt } from '~/core/types/DibodevFileToolLayout'
import type { DibodevMethodStep } from '~/core/types/DibodevMethodSection'
import type { DibodevSectionHeadingContent } from '~/core/types/DibodevSectionHeading'
import type { DibodevSourcedFact } from '~/core/types/DibodevSourcedFactsSection'
import type { DibodevSpreadsheetReadErrorKind } from '~/core/types/DibodevSpreadsheet'
import type { DibodevSpreadsheetColumnSettingsWording } from '~/core/types/DibodevSpreadsheetApp'

/** Texts of the tool in one language; templates take `{kept}`, `{added}`, `{removed}` and `{count}`. */
export type DibodevSpreadsheetAppPreviewWording = {
  dropZoneTitle: string
  dropZoneText: string
  dropZoneButton: string
  nextFileTitle: string
  nextFileText: string
  nextFileButton: string
  readingLabel: string
  formatsNote: string
  privacyNote: string
  errors: Record<DibodevSpreadsheetReadErrorKind, string>
  exampleLabel: string
  ownFileLabel: string
  backToExampleButton: string
  nextFileNoticeTemplate: string
  otherListNotice: string
  truncatedNoteTemplate: string
  columnSettings: DibodevSpreadsheetColumnSettingsWording
  contactPrompt: DibodevFileToolContactPrompt
}

export type DibodevSpreadsheetAppPreviewProps = {
  anchorId: string
  wording: DibodevSpreadsheetAppPreviewWording
  contactRoute: string
  trackingLocation: string
}

/** Content of the « spreadsheet as a web app » page in one language, kept out of the i18n files because only this page loads it. */
export type DibodevSpreadsheetAppPreviewPageContent = {
  meta: {
    title: string
    description: string
    inLanguage: string
    schemaAbout: string
  }
  breadcrumbLabel: string
  applicationName: string
  shareImage: {
    titleLines: string[]
    highlight: string
    subtitle: string
    badge: string
    alt: string
  }
  hero: {
    titleBefore: string
    titleHighlight: string
    titleAfter: string
    intro: string
    reassurances: string[]
    aboutTitle: string
    description: string
    authorIntro: string
    authorBio: string
  }
  preview: DibodevSpreadsheetAppPreviewWording
  method: DibodevSectionHeadingContent & {
    steps: DibodevMethodStep[]
  }
  comparison: DibodevSectionHeadingContent & {
    criterionLabel: string
    columns: string[]
    rows: DibodevComparisonRow[]
  }
  alternatives: DibodevSectionHeadingContent & {
    anchorId: string
    facts: DibodevSourcedFact[]
    calloutEmphasizedIntro: string
    calloutText: string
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
    serviceLinkLabel: string
  }
  mobileBar: {
    text: string
    button: string
  }
}
