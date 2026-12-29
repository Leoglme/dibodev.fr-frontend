import type { DibodevDataTableRow } from '~/core/types/DibodevDataTableSection'
import type { DibodevFaqQuestion } from '~/core/types/DibodevFaqSection'
import type { DibodevFileToolContactPrompt } from '~/core/types/DibodevFileToolLayout'
import type { DibodevMethodStep } from '~/core/types/DibodevMethodSection'
import type { DibodevSectionHeadingContent } from '~/core/types/DibodevSectionHeading'
import type { DibodevSourcedFact } from '~/core/types/DibodevSourcedFactsSection'
import type {
  DibodevMacroProject,
  DibodevMacroReadErrorKind,
  DibodevVbscriptCheckResult,
  DibodevVbscriptUsageImpact,
  DibodevVbscriptUsageKey,
  DibodevVbscriptVerdict,
} from '~/core/types/DibodevVbscriptMacroCheck'

export type DibodevVbscriptVerdictWording = {
  title: string
  text: string
}

export type DibodevVbscriptVerdictTone = {
  icon: string
  colorClass: string
}

export type DibodevVbscriptUsageWording = {
  title: string
  advice: string
}

/** Texts of the result in one language. Templates take `{module}`, `{line}`, `{count}`, `{objects}`, `{modules}` and `{lines}`. */
export type DibodevVbscriptCheckReportWording = {
  verdicts: Record<DibodevVbscriptVerdict, DibodevVbscriptVerdictWording>
  noMacro: DibodevVbscriptVerdictWording
  impactLabels: Record<DibodevVbscriptUsageImpact, string>
  usages: Record<DibodevVbscriptUsageKey, DibodevVbscriptUsageWording>
  placeTemplate: string
  wholeProjectLabel: string
  hiddenPlacesTemplate: string
  unaffectedObjectsTemplate: string
  readSummaryTemplate: string
  limitNote: string
}

/** Texts of the checker in one language; `ownFileTemplate` takes `{name}`, `pastedCodeModuleName` stands for a module name in the result. */
export type DibodevVbscriptMacroCheckerWording = {
  dropZoneTitle: string
  dropZoneText: string
  dropZoneButton: string
  readingLabel: string
  formatsNote: string
  privacyNote: string
  errors: Record<DibodevMacroReadErrorKind, string>
  pastedCodeLabel: string
  pastedCodePlaceholder: string
  pastedCodeButton: string
  pastedCodeModuleName: string
  ownCodeLabel: string
  exampleLabel: string
  ownFileTemplate: string
  backToExampleButton: string
  report: DibodevVbscriptCheckReportWording
  contactPrompt: DibodevFileToolContactPrompt
}

export type DibodevVbscriptCheckReportProps = {
  result: DibodevVbscriptCheckResult
  wording: DibodevVbscriptCheckReportWording
}

export type DibodevVbscriptMacroCheckerProps = {
  anchorId: string
  wording: DibodevVbscriptMacroCheckerWording
  exampleProject: DibodevMacroProject
  contactRoute: string
  trackingLocation: string
}

/** Content of the « macros and VBScript » page in one language, kept out of the i18n files because only this page loads it. */
export type DibodevVbscriptMacroCheckPageContent = {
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
  checker: DibodevVbscriptMacroCheckerWording
  exampleProject: DibodevMacroProject
  effects: DibodevSectionHeadingContent & {
    anchorId: string
    rowHeadingLabel: string
    columnLabels: string[]
    rows: DibodevDataTableRow[]
  }
  timeline: DibodevSectionHeadingContent & {
    anchorId: string
    facts: DibodevSourcedFact[]
    calloutEmphasizedIntro: string
    calloutText: string
  }
  method: DibodevSectionHeadingContent & {
    steps: DibodevMethodStep[]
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
