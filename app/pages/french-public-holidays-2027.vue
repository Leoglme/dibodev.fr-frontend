<template>
  <DibodevReferenceDatesPageSections
    :page="page"
    shareImagePage="publicHolidays2027"
    :updatedAt="PUBLIC_HOLIDAYS_2027_PAGE_UPDATED_AT"
    :firstTableAnchorId="PUBLIC_HOLIDAYS_2027_TABLE_ANCHOR_ID"
    :relatedPages="relatedPages"
    trackingLocation="public_holidays_2027"
  >
    <DibodevDataTableSection
      :anchorId="PUBLIC_HOLIDAYS_2027_TABLE_ANCHOR_ID"
      :eyebrow="page.holidays.eyebrow"
      :title="page.holidays.title"
      :intro="page.holidays.intro"
      :rowHeadingLabel="page.holidays.nameColumnLabel"
      :columnLabels="[page.holidays.dateColumnLabel, page.holidays.effectColumnLabel]"
      :rows="holidayRows"
      tone="offWhite"
    >
      <template #footer>
        <DibodevCallout
          icon="Info"
          :emphasizedIntro="page.holidays.weekendCallout.emphasizedIntro"
          :text="page.holidays.weekendCallout.text"
          :footnote="page.holidays.weekendCallout.footnote"
          tone="white"
        />
      </template>
    </DibodevDataTableSection>
    <DibodevDataTableSection
      anchorId="ponts"
      :eyebrow="page.bridges.eyebrow"
      :title="page.bridges.title"
      :intro="page.bridges.intro"
      :rowHeadingLabel="page.bridges.nameColumnLabel"
      :columnLabels="[page.bridges.leaveColumnLabel, page.bridges.restColumnLabel]"
      :rows="bridgeRows"
      tone="white"
    >
      <template #footer>
        <DibodevCallout
          icon="Info"
          :emphasizedIntro="page.bridges.callout.emphasizedIntro"
          :text="page.bridges.callout.text"
          :footnote="page.bridges.callout.footnote"
          tone="tint"
        />
      </template>
    </DibodevDataTableSection>
    <DibodevDataTableSection
      anchorId="jours-ouvres"
      :eyebrow="page.workingDays.eyebrow"
      :title="page.workingDays.title"
      :intro="page.workingDays.intro"
      :rowHeadingLabel="page.workingDays.monthColumnLabel"
      :columnLabels="[
        page.workingDays.weekdayColumnLabel,
        page.workingDays.mondayToSaturdayColumnLabel,
        page.workingDays.holidayColumnLabel,
      ]"
      :rows="workingDayRows"
      tone="tint"
    >
      <template #footer>
        <DibodevCallout
          icon="Info"
          :emphasizedIntro="page.workingDays.callout.emphasizedIntro"
          :text="page.workingDays.callout.text"
          :footnote="page.workingDays.callout.footnote"
          tone="white"
        />
      </template>
    </DibodevDataTableSection>
  </DibodevReferenceDatesPageSections>
</template>

<script lang="ts" setup>
import type { ComputedRef, WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevDataTableRow } from '~/core/types/DibodevDataTableSection'
import type {
  DibodevBridgePeriod,
  DibodevMonthWorkingDays,
  DibodevPublicHolidayDate,
  DibodevPublicHolidays2027PageContent,
} from '~/core/types/DibodevPublicHolidays2027Page'
import type { DibodevResourcePill } from '~/core/types/DibodevResourceCardsSection'
import { computed } from 'vue'
import DibodevCallout from '~/components/data-displays/DibodevCallout.vue'
import DibodevDataTableSection from '~/components/sections/DibodevDataTableSection.vue'
import DibodevReferenceDatesPageSections from '~/components/sections/DibodevReferenceDatesPageSections.vue'
import { FRENCH_SALES_DATES_2027_ROUTE_NAME } from '~/core/constants/frenchSalesDates2027/pageShared'
import {
  PUBLIC_HOLIDAYS_2027_BRIDGES,
  PUBLIC_HOLIDAYS_2027_DATES,
  PUBLIC_HOLIDAYS_2027_PAGE_UPDATED_AT,
  PUBLIC_HOLIDAYS_2027_TABLE_ANCHOR_ID,
  PUBLIC_HOLIDAYS_2027_WORKING_DAYS_BY_MONTH,
} from '~/core/constants/publicHolidays2027/pageShared'
import { PUBLIC_HOLIDAYS_2027_PAGES } from '~/core/constants/publicHolidays2027Page'
import { SCHOOL_HOLIDAYS_2027_ROUTE_NAME } from '~/core/constants/schoolHolidays2027/pageShared'
import { WEEK_NUMBERS_2027_ROUTE_NAME } from '~/core/constants/weekNumbers2027/pageShared'
import { CalendarDateUtils } from '~/core/utils/CalendarDateUtils'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'

definePageMeta({
  i18n: {
    paths: {
      fr: '/jours-feries-2027-ponts',
      en: '/french-public-holidays-2027',
      es: '/dias-festivos-francia-2027',
    },
  },
})

const { t, locale }: { t: (key: string) => string; locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevPublicHolidays2027PageContent =
  PUBLIC_HOLIDAYS_2027_PAGES[pageLocale] ?? PUBLIC_HOLIDAYS_2027_PAGES.fr
const relatedPages: DibodevResourcePill[] = [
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
  {
    label: t('footer.frenchSalesDates2027'),
    routeName: FRENCH_SALES_DATES_2027_ROUTE_NAME,
    toolId: FRENCH_SALES_DATES_2027_ROUTE_NAME,
  },
]

const holidayRows: ComputedRef<DibodevDataTableRow[]> = computed((): DibodevDataTableRow[] =>
  PUBLIC_HOLIDAYS_2027_DATES.map(
    (holiday: DibodevPublicHolidayDate): DibodevDataTableRow => ({
      label: page.holidays.items[holiday.holidayKey].name,
      cells: [
        { text: CalendarDateUtils.capitalize(CalendarDateUtils.formatWeekdayAndDay(holiday.isoDate, pageLocale)) },
        { text: page.holidays.items[holiday.holidayKey].effect },
      ],
    }),
  ),
)

const bridgeRows: ComputedRef<DibodevDataTableRow[]> = computed((): DibodevDataTableRow[] =>
  PUBLIC_HOLIDAYS_2027_BRIDGES.map(
    (bridge: DibodevBridgePeriod): DibodevDataTableRow => ({
      label: page.bridges.items[bridge.bridgeKey].name,
      cells: [
        { text: formatLeaveDayCount(bridge.leaveDayCount), note: page.bridges.items[bridge.bridgeKey].leaveDays },
        {
          text: QuizTextUtils.fillTemplate(page.bridges.restCountTemplate, {
            count: String(CalendarDateUtils.countDays(bridge.firstDayOff, bridge.lastDayOff)),
          }),
          note: CalendarDateUtils.formatRange(bridge.firstDayOff, bridge.lastDayOff, pageLocale),
        },
      ],
    }),
  ),
)

const workingDayRows: ComputedRef<DibodevDataTableRow[]> = computed((): DibodevDataTableRow[] => [
  ...PUBLIC_HOLIDAYS_2027_WORKING_DAYS_BY_MONTH.map(
    (month: DibodevMonthWorkingDays): DibodevDataTableRow => ({
      label: CalendarDateUtils.formatMonthName(month.firstDayOfMonth, pageLocale),
      cells: [
        { text: String(month.weekdayWorkingDayCount) },
        { text: String(month.mondayToSaturdayWorkingDayCount) },
        { text: String(month.weekdayHolidayCount) },
      ],
    }),
  ),
  {
    label: page.workingDays.totalLabel,
    cells: [
      { text: sumMonths((month: DibodevMonthWorkingDays): number => month.weekdayWorkingDayCount) },
      { text: sumMonths((month: DibodevMonthWorkingDays): number => month.mondayToSaturdayWorkingDayCount) },
      { text: sumMonths((month: DibodevMonthWorkingDays): number => month.weekdayHolidayCount) },
    ],
    isTotal: true,
  },
])

/**
 * Writes the number of days of leave to take, singular or plural.
 * @param {number} leaveDayCount - Days of leave the bridge costs.
 * @returns {string} The count with its unit, in the page language.
 */
function formatLeaveDayCount(leaveDayCount: number): string {
  if (leaveDayCount === 1) return page.bridges.leaveCountSingular
  return QuizTextUtils.fillTemplate(page.bridges.leaveCountTemplate, { count: String(leaveDayCount) })
}

/**
 * Adds up one count over the twelve months.
 * @param {(month: DibodevMonthWorkingDays) => number} getCount - Reads the count of one month.
 * @returns {string} The total of the year, ready for a table cell.
 */
function sumMonths(getCount: (month: DibodevMonthWorkingDays) => number): string {
  const total: number = PUBLIC_HOLIDAYS_2027_WORKING_DAYS_BY_MONTH.reduce(
    (sum: number, month: DibodevMonthWorkingDays): number => sum + getCount(month),
    0,
  )
  return String(total)
}
</script>
