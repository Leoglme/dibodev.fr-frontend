<template>
  <DibodevReferenceDatesPageSections
    :page="page"
    shareImagePage="frenchSalesDates2027"
    :updatedAt="FRENCH_SALES_DATES_2027_PAGE_UPDATED_AT"
    :firstTableAnchorId="FRENCH_SALES_DATES_2027_TABLE_ANCHOR_ID"
    :relatedPages="relatedPages"
    :trackingLocation="TRACKING_LOCATION"
  >
    <DibodevDataTableSection
      :anchorId="FRENCH_SALES_DATES_2027_TABLE_ANCHOR_ID"
      :eyebrow="page.nationalPeriods.eyebrow"
      :title="page.nationalPeriods.title"
      :intro="page.nationalPeriods.intro"
      :rowHeadingLabel="page.nationalPeriods.seasonColumnLabel"
      :columnLabels="[
        page.nationalPeriods.startColumnLabel,
        page.nationalPeriods.endColumnLabel,
        page.nationalPeriods.durationColumnLabel,
      ]"
      :rows="nationalPeriodRows"
      tone="offWhite"
    >
      <template #footer>
        <DibodevCallout
          icon="Info"
          :emphasizedIntro="page.nationalPeriods.callout.emphasizedIntro"
          :text="page.nationalPeriods.callout.text"
          :footnote="page.nationalPeriods.callout.footnote"
          tone="white"
        />
      </template>
    </DibodevDataTableSection>
    <DibodevDataTableSection
      anchorId="dates-par-departement"
      :eyebrow="page.territories.eyebrow"
      :title="page.territories.title"
      :intro="page.territories.intro"
      :rowHeadingLabel="page.territories.nameColumnLabel"
      :columnLabels="[page.territories.winterColumnLabel, page.territories.summerColumnLabel]"
      :rows="territoryRows"
      tone="white"
    >
      <template #footer>
        <DibodevCallout
          icon="Info"
          :emphasizedIntro="page.territories.callout.emphasizedIntro"
          :text="page.territories.callout.text"
          :footnote="page.territories.callout.footnote"
          tone="tint"
        />
      </template>
    </DibodevDataTableSection>
    <DibodevDataTableSection
      anchorId="regles"
      :eyebrow="page.rules.eyebrow"
      :title="page.rules.title"
      :intro="page.rules.intro"
      :rowHeadingLabel="page.rules.nameColumnLabel"
      :columnLabels="[page.rules.ruleColumnLabel, page.rules.onlineShopColumnLabel]"
      :rows="ruleRows"
      tone="tint"
    >
      <template #footer>
        <DibodevCallout
          icon="Info"
          :emphasizedIntro="page.rules.callout.emphasizedIntro"
          :text="page.rules.callout.text"
          :footnote="page.rules.callout.footnote"
          tone="white"
        />
      </template>
    </DibodevDataTableSection>
    <DibodevResourceCardsSection
      anchorId="boutique-prete"
      :eyebrow="page.shopChecklist.eyebrow"
      :title="page.shopChecklist.title"
      :cards="shopCheckCards"
      tone="white"
      :trackingLocation="TRACKING_LOCATION"
    />
  </DibodevReferenceDatesPageSections>
</template>

<script lang="ts" setup>
import type { ComputedRef, WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevDataTableCell, DibodevDataTableRow } from '~/core/types/DibodevDataTableSection'
import type {
  DibodevFrenchSalesDates2027PageContent,
  DibodevSalesPeriod,
  DibodevSalesRuleKey,
  DibodevSalesSeasonKey,
  DibodevSalesTerritory,
  DibodevShopCheck,
} from '~/core/types/DibodevFrenchSalesDates2027Page'
import type { DibodevResourceCardLink, DibodevResourcePill } from '~/core/types/DibodevResourceCardsSection'
import { computed } from 'vue'
import DibodevCallout from '~/components/data-displays/DibodevCallout.vue'
import DibodevDataTableSection from '~/components/sections/DibodevDataTableSection.vue'
import DibodevReferenceDatesPageSections from '~/components/sections/DibodevReferenceDatesPageSections.vue'
import DibodevResourceCardsSection from '~/components/sections/DibodevResourceCardsSection.vue'
import {
  FRENCH_SALES_DATES_2027_PAGE_UPDATED_AT,
  FRENCH_SALES_DATES_2027_TABLE_ANCHOR_ID,
  NATIONAL_SALES_2027_PERIODS,
  SALES_2027_TERRITORIES,
  SALES_RULE_KEYS,
  SALES_SEASON_KEYS,
  SALES_SHOP_CHECKS,
} from '~/core/constants/frenchSalesDates2027/pageShared'
import { FRENCH_SALES_DATES_2027_PAGES } from '~/core/constants/frenchSalesDates2027Page'
import { PUBLIC_HOLIDAYS_2027_ROUTE_NAME } from '~/core/constants/publicHolidays2027/pageShared'
import { SCHOOL_HOLIDAYS_2027_ROUTE_NAME } from '~/core/constants/schoolHolidays2027/pageShared'
import { WEEK_NUMBERS_2027_ROUTE_NAME } from '~/core/constants/weekNumbers2027/pageShared'
import { CalendarDateUtils } from '~/core/utils/CalendarDateUtils'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'

const TRACKING_LOCATION: string = 'french_sales_dates_2027'
const DAYS_PER_WEEK: number = 7

definePageMeta({
  i18n: {
    paths: {
      fr: '/soldes-2027',
      en: '/french-sales-dates-2027',
      es: '/rebajas-francia-2027',
    },
  },
})

const { t, locale }: { t: (key: string) => string; locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevFrenchSalesDates2027PageContent =
  FRENCH_SALES_DATES_2027_PAGES[pageLocale] ?? FRENCH_SALES_DATES_2027_PAGES.fr
const relatedPages: DibodevResourcePill[] = [
  {
    label: t('footer.publicHolidays2027'),
    routeName: PUBLIC_HOLIDAYS_2027_ROUTE_NAME,
    toolId: PUBLIC_HOLIDAYS_2027_ROUTE_NAME,
  },
  {
    label: t('footer.schoolHolidays2027'),
    routeName: SCHOOL_HOLIDAYS_2027_ROUTE_NAME,
    toolId: SCHOOL_HOLIDAYS_2027_ROUTE_NAME,
  },
  {
    label: t('footer.weekNumbers2027'),
    routeName: WEEK_NUMBERS_2027_ROUTE_NAME,
    toolId: WEEK_NUMBERS_2027_ROUTE_NAME,
  },
]

const nationalPeriodRows: ComputedRef<DibodevDataTableRow[]> = computed((): DibodevDataTableRow[] =>
  SALES_SEASON_KEYS.map((seasonKey: DibodevSalesSeasonKey): DibodevDataTableRow => {
    const period: DibodevSalesPeriod = NATIONAL_SALES_2027_PERIODS[seasonKey]
    return {
      label: page.nationalPeriods.items[seasonKey].name,
      cells: [
        { text: formatCapitalizedDay(period.firstDay), note: page.nationalPeriods.openingTimeNote },
        { text: formatCapitalizedDay(period.lastDay) },
        {
          text: formatWeekCount(page.weekCountTemplate, period),
          note: page.nationalPeriods.items[seasonKey].durationNote,
        },
      ],
    }
  }),
)

const territoryRows: ComputedRef<DibodevDataTableRow[]> = computed((): DibodevDataTableRow[] =>
  SALES_2027_TERRITORIES.map(
    (territory: DibodevSalesTerritory): DibodevDataTableRow => ({
      label: page.territories.items[territory.territoryKey],
      cells: SALES_SEASON_KEYS.map(
        (seasonKey: DibodevSalesSeasonKey): DibodevDataTableCell => buildTerritoryCell(territory.periods[seasonKey]),
      ),
    }),
  ),
)

const ruleRows: ComputedRef<DibodevDataTableRow[]> = computed((): DibodevDataTableRow[] =>
  SALES_RULE_KEYS.map(
    (ruleKey: DibodevSalesRuleKey): DibodevDataTableRow => ({
      label: page.rules.items[ruleKey].name,
      cells: [{ text: page.rules.items[ruleKey].rule }, { text: page.rules.items[ruleKey].onlineShop }],
    }),
  ),
)

const shopCheckCards: ComputedRef<DibodevResourceCardLink[]> = computed((): DibodevResourceCardLink[] =>
  SALES_SHOP_CHECKS.map(
    (shopCheck: DibodevShopCheck): DibodevResourceCardLink => ({
      ...page.shopChecklist.items[shopCheck.checkKey],
      icon: shopCheck.icon,
      routeName: shopCheck.routeName,
      toolId: shopCheck.routeName,
    }),
  ),
)

/**
 * Formats a day with its weekday, ready to open a table cell.
 * @param {string} isoDate - The day, as `YYYY-MM-DD`.
 * @returns {string} The day in the page language, e.g. "Mercredi 6 janvier".
 */
function formatCapitalizedDay(isoDate: string): string {
  return CalendarDateUtils.capitalize(CalendarDateUtils.formatWeekdayAndDay(isoDate, pageLocale))
}

/**
 * Writes the length of a sales period in weeks.
 * @param {string} template - A text with a `{count}` placeholder.
 * @param {DibodevSalesPeriod} period - The sales period.
 * @returns {string} The filled text, e.g. "5 semaines".
 */
function formatWeekCount(template: string, period: DibodevSalesPeriod): string {
  const weekCount: number = CalendarDateUtils.countDays(period.firstDay, period.lastDay) / DAYS_PER_WEEK
  return QuizTextUtils.fillTemplate(template, { count: String(weekCount) })
}

/**
 * Builds the cell of one season in one territory.
 * @param {DibodevSalesPeriod | null} period - The local dates, or `null` when the national dates apply.
 * @returns {DibodevDataTableCell} The range with its length, or the mention of the national dates.
 */
function buildTerritoryCell(period: DibodevSalesPeriod | null): DibodevDataTableCell {
  if (!period) return { text: page.territories.nationalDatesLabel }
  const noteTemplate: string = period.isPublished
    ? page.territories.publishedDatesNoteTemplate
    : page.territories.calculatedDatesNoteTemplate
  return {
    text: CalendarDateUtils.formatRange(period.firstDay, period.lastDay, pageLocale),
    note: formatWeekCount(noteTemplate, period),
  }
}
</script>
