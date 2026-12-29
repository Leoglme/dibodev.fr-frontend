import type { DibodevFaqQuestion } from '~/core/types/DibodevFaqSection'
import type { DibodevSectionHeadingContent } from '~/core/types/DibodevSectionHeading'
import type { DibodevSourcedFact } from '~/core/types/DibodevSourcedFactsSection'
import type { DibodevStatItemProps } from '~/core/types/DibodevStat'

/** The tables of the calendar, in display order: already over or ending in 2026, then 2027, 2028, and the software without a published end date. */
export type DibodevSoftwareEndOfLifePeriodKey =
  | 'endedOrEndingIn2026'
  | 'endingIn2027'
  | 'endingIn2028'
  | 'withoutFixedDate'

export type DibodevSoftwareEndOfLifeEntryKey =
  | 'drupal7'
  | 'ubuntu2004'
  | 'prestashop17'
  | 'windows10'
  | 'office2016And2019'
  | 'joomla4'
  | 'php81'
  | 'mysql80'
  | 'node20'
  | 'windows11Version24h2'
  | 'office2021'
  | 'drupal10'
  | 'php82'
  | 'dynamicsNav2017And2018'
  | 'windowsServer2016'
  | 'node22'
  | 'ubuntu2204'
  | 'windows10ConsumerEsu'
  | 'joomla5'
  | 'windows11Version25h2'
  | 'php83'
  | 'sapErp60'
  | 'node24'
  | 'windows11Version26h2'
  | 'drupal11'
  | 'php84'
  | 'wordpress'
  | 'prestashop82'
  | 'vbscript'

/** The official pages the dates were read on, one key per page. */
export type DibodevSoftwareEndOfLifeSourceKey =
  | 'phpSupportedVersions'
  | 'phpEndOfLife'
  | 'joomlaRoadmap'
  | 'joomla4EndOfSupport'
  | 'windows10HomeAndPro'
  | 'windows10ConsumerEsu'
  | 'windows10EsuOrganizations'
  | 'windows11HomeAndPro'
  | 'office2016'
  | 'office2019'
  | 'office2021'
  | 'windowsServer2016'
  | 'wordpressSecurity'
  | 'nodejsReleaseSchedule'
  | 'mysqlEndOfLifeNotices'
  | 'ubuntuReleaseCycle'
  | 'drupalReleaseSchedule'
  | 'prestashop17EndOfMaintenance'
  | 'prestashop9Release'
  | 'prestashop82ExtendedSupport'
  | 'dynamicsNav2017'
  | 'sapBusinessSuite7Maintenance'
  | 'vbscriptDeprecation'

export type DibodevSoftwareEndOfLifeSource = {
  publisherName: string
  url: string
}

/** Language-free facts of a calendar row: its table and its official source. */
export type DibodevSoftwareEndOfLifeEntrySource = {
  entryKey: DibodevSoftwareEndOfLifeEntryKey
  periodKey: DibodevSoftwareEndOfLifePeriodKey
  sourceKey: DibodevSoftwareEndOfLifeSourceKey
}

export type DibodevSoftwareEndOfLifeEntryWording = {
  softwareName: string
  endOfSecurityFixesLabel: string
  endOfSecurityFixesNote: string
  whatChanges: string
}

/** The pages opened from the "what to do" section: the free PHP and macro checkers, then the update, repair, ERP side tool and maintenance services. */
export type DibodevSoftwareEndOfLifeActionKey =
  | 'phpVersionCheck'
  | 'phpUpdate'
  | 'websiteRepair'
  | 'vbscriptMacroCheck'
  | 'erpExportWebTool'
  | 'maintenance'

/** Texts of one step of the "what to do" section; its link target comes from `SOFTWARE_END_OF_LIFE_CALENDAR_ACTION_ROUTE_NAMES`. */
export type DibodevSoftwareEndOfLifeAction = {
  title: string
  description: string
  linkLabel: string
}

/** Content of the software end-of-life calendar page in one language, kept out of the i18n files because only this page loads it. */
export type DibodevSoftwareEndOfLifeCalendarPageContent = {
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
  table: {
    softwareColumnLabel: string
    whatChangesColumnLabel: string
    endDateColumnLabel: string
    sourceLinkTemplate: string
    readingNoteEmphasizedIntro: string
    readingNoteText: string
    readingNoteFootnote: string
  }
  periods: Record<DibodevSoftwareEndOfLifePeriodKey, DibodevSectionHeadingContent>
  entries: Record<DibodevSoftwareEndOfLifeEntryKey, DibodevSoftwareEndOfLifeEntryWording>
  actions: DibodevSectionHeadingContent & {
    items: Record<DibodevSoftwareEndOfLifeActionKey, DibodevSoftwareEndOfLifeAction>
  }
  sources: DibodevSectionHeadingContent & {
    facts: DibodevSourcedFact[]
    authorEmphasizedIntro: string
    authorText: string
    authorFootnote: string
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
}
