import type {
  DibodevReferenceDatesCallout,
  DibodevReferenceDatesPageContent,
} from '~/core/types/DibodevReferenceDatesPage'
import type { DibodevResourceCard } from '~/core/types/DibodevResourceCardsSection'
import type { DibodevSectionHeadingContent } from '~/core/types/DibodevSectionHeading'

export type DibodevSalesSeasonKey = 'winter' | 'summer'

/** One sales period, both days included; `isPublished` is false when the dates only come from the official calculation rule. */
export type DibodevSalesPeriod = {
  firstDay: string
  lastDay: string
  isPublished: boolean
}

export type DibodevSalesTerritoryKey =
  | 'lorraine'
  | 'corsica'
  | 'guadeloupe'
  | 'martinique'
  | 'reunion'
  | 'saintPierreAndMiquelon'
  | 'saintBarthelemyAndSaintMartin'

/** A territory with its own dates; `null` means the season follows the national dates. */
export type DibodevSalesTerritory = {
  territoryKey: DibodevSalesTerritoryKey
  periods: Record<DibodevSalesSeasonKey, DibodevSalesPeriod | null>
}

export type DibodevSalesRuleKey =
  | 'openingTime'
  | 'stockAge'
  | 'restocking'
  | 'referencePrice'
  | 'priceDisplay'
  | 'resaleAtLoss'
  | 'guaranteesAndReturns'

export type DibodevSalesRuleWording = {
  name: string
  rule: string
  onlineShop: string
}

export type DibodevShopCheckKey = 'speed' | 'phpVersion' | 'backup' | 'payment' | 'orderEmails' | 'stock'

/** One point to check before the sales, with the service page it opens. */
export type DibodevShopCheck = {
  checkKey: DibodevShopCheckKey
  icon: string
  routeName: string
}

/** Content of the 2027 French sales page in one language; the dates live in `frenchSalesDates2027/pageShared.ts`. */
export type DibodevFrenchSalesDates2027PageContent = DibodevReferenceDatesPageContent & {
  weekCountTemplate: string
  nationalPeriods: DibodevSectionHeadingContent & {
    seasonColumnLabel: string
    startColumnLabel: string
    endColumnLabel: string
    durationColumnLabel: string
    openingTimeNote: string
    items: Record<DibodevSalesSeasonKey, { name: string; durationNote: string }>
    callout: DibodevReferenceDatesCallout
  }
  territories: DibodevSectionHeadingContent & {
    nameColumnLabel: string
    winterColumnLabel: string
    summerColumnLabel: string
    nationalDatesLabel: string
    publishedDatesNoteTemplate: string
    calculatedDatesNoteTemplate: string
    items: Record<DibodevSalesTerritoryKey, string>
    callout: DibodevReferenceDatesCallout
  }
  rules: DibodevSectionHeadingContent & {
    nameColumnLabel: string
    ruleColumnLabel: string
    onlineShopColumnLabel: string
    items: Record<DibodevSalesRuleKey, DibodevSalesRuleWording>
    callout: DibodevReferenceDatesCallout
  }
  shopChecklist: {
    eyebrow: string
    title: string
    items: Record<DibodevShopCheckKey, Omit<DibodevResourceCard, 'icon'>>
  }
}
