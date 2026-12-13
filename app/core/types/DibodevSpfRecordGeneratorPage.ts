import type { DibodevFaqQuestion } from '~/core/types/DibodevFaqSection'
import type { DibodevMethodStep } from '~/core/types/DibodevMethodSection'
import type { DibodevSectionHeadingContent } from '~/core/types/DibodevSectionHeading'
import type { DibodevSourcedFact } from '~/core/types/DibodevSourcedFactsSection'
import type {
  DibodevSpfAllQualifier,
  DibodevSpfProviderKey,
  DibodevSpfProviderKind,
} from '~/core/types/DibodevSpfRecord'

/** Texts of the generator in one language; templates use `{count}`, `{limit}` and `{entries}`. */
export type DibodevSpfRecordGeneratorWording = {
  providerGroupTitles: Record<DibodevSpfProviderKind, string>
  providerGroupHints: Record<DibodevSpfProviderKind, string>
  providerNotes: Partial<Record<DibodevSpfProviderKey, string>>
  noSpfEntryLabel: string
  customEntriesLabel: string
  customEntriesPlaceholder: string
  customEntriesHint: string
  invalidCustomEntriesTemplate: string
  allQualifierLabel: string
  allQualifierLabels: Record<DibodevSpfAllQualifier, string>
  allQualifierHints: Record<DibodevSpfAllQualifier, string>
  reportAddressLabel: string
  reportAddressPlaceholder: string
  reportAddressHint: string
  invalidReportAddressText: string
  clearButton: string
  spfResultLabel: string
  dmarcResultLabel: string
  recordTypeLabel: string
  recordHostLabel: string
  spfHostHint: string
  recordValueLabel: string
  emptySpfText: string
  dnsLookupCountTemplate: string
  dnsLookupNestedNote: string
  dnsLookupLimitWarningTemplate: string
  txtStringLengthWarning: string
  onlyNoSpfEntryProvidersText: string
  dmarcWithoutReportsNote: string
  copySpfButton: string
  copyDmarcButton: string
  copiedStatus: string
  copyFailedStatus: string
  checkLinkText: string
  checkLinkLabel: string
  privacyNote: string
}

/** Content of the SPF and DMARC generator page in one language, kept out of the i18n files because only this page loads it. */
export type DibodevSpfRecordGeneratorPageContent = {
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
  generator: DibodevSpfRecordGeneratorWording
  method: DibodevSectionHeadingContent & {
    steps: DibodevMethodStep[]
  }
  rules: DibodevSectionHeadingContent & {
    anchorId: string
    facts: DibodevSourcedFact[]
    calloutEmphasizedIntro: string
    calloutText: string
  }
  providers: DibodevSectionHeadingContent & {
    anchorId: string
    nameColumnLabel: string
    detailColumnLabel: string
    linkColumnLabel: string
    linkLabel: string
    details: Record<DibodevSpfProviderKey, string>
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
    checkToolLabel: string
  }
  mobileBar: {
    text: string
    button: string
  }
}
