<template>
  <DibodevReferenceDatesPageSections
    :page="page"
    shareImagePage="weekNumbers2027"
    :updatedAt="WEEK_NUMBERS_2027_PAGE_UPDATED_AT"
    :firstTableAnchorId="WEEK_NUMBERS_2027_TABLE_ANCHOR_ID"
    :relatedPages="relatedPages"
    trackingLocation="week_numbers_2027"
  >
    <DibodevWeekCalendarSection
      :anchorId="WEEK_NUMBERS_2027_TABLE_ANCHOR_ID"
      :eyebrow="page.weeks.eyebrow"
      :title="page.weeks.title"
      :intro="page.weeks.intro"
      :weekColumnLabel="page.weeks.weekColumnLabel"
      :datesColumnLabel="page.weeks.datesColumnLabel"
      :holidaysColumnLabel="page.weeks.holidaysColumnLabel"
      :groups="weekGroups"
      tone="offWhite"
    >
      <template #footer>
        <DibodevCallout
          icon="Info"
          :emphasizedIntro="page.weeks.callout.emphasizedIntro"
          :text="page.weeks.callout.text"
          :footnote="page.weeks.callout.footnote"
          tone="white"
        />
      </template>
    </DibodevWeekCalendarSection>
    <DibodevDataTableSection
      anchorId="dates-utiles"
      :eyebrow="page.keyDates.eyebrow"
      :title="page.keyDates.title"
      :intro="page.keyDates.intro"
      :rowHeadingLabel="page.keyDates.nameColumnLabel"
      :columnLabels="[page.keyDates.dateColumnLabel, page.keyDates.weekColumnLabel, page.keyDates.parityColumnLabel]"
      :rows="keyDateRows"
      tone="white"
    >
      <template #footer>
        <DibodevCallout
          icon="Info"
          :emphasizedIntro="page.keyDates.parityCallout.emphasizedIntro"
          :text="page.keyDates.parityCallout.text"
          :footnote="page.keyDates.parityCallout.footnote"
          tone="tint"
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
  DibodevPublicHolidayDate,
  DibodevPublicHolidays2027PageContent,
} from '~/core/types/DibodevPublicHolidays2027Page'
import type { DibodevResourcePill } from '~/core/types/DibodevResourceCardsSection'
import type {
  DibodevWeekCalendarGroup,
  DibodevWeekCalendarHoliday,
  DibodevWeekCalendarRow,
} from '~/core/types/DibodevWeekCalendarSection'
import type {
  DibodevNumberedWeek,
  DibodevWeekKeyDate,
  DibodevWeekNumbers2027PageContent,
  DibodevWeekQuarter,
} from '~/core/types/DibodevWeekNumbers2027Page'
import { computed } from 'vue'
import DibodevCallout from '~/components/data-displays/DibodevCallout.vue'
import DibodevDataTableSection from '~/components/sections/DibodevDataTableSection.vue'
import DibodevReferenceDatesPageSections from '~/components/sections/DibodevReferenceDatesPageSections.vue'
import DibodevWeekCalendarSection from '~/components/sections/DibodevWeekCalendarSection.vue'
import { FRENCH_SALES_DATES_2027_ROUTE_NAME } from '~/core/constants/frenchSalesDates2027/pageShared'
import { PUBLIC_HOLIDAYS_2027_ROUTE_NAME } from '~/core/constants/publicHolidays2027/pageShared'
import { PUBLIC_HOLIDAYS_2027_PAGES } from '~/core/constants/publicHolidays2027Page'
import { SCHOOL_HOLIDAYS_2027_ROUTE_NAME } from '~/core/constants/schoolHolidays2027/pageShared'
import {
  getWeekNumber2027,
  WEEK_NUMBERS_2027_KEY_DATES,
  WEEK_NUMBERS_2027_PAGE_UPDATED_AT,
  WEEK_NUMBERS_2027_TABLE_ANCHOR_ID,
  WEEKS_2027_BY_QUARTER,
} from '~/core/constants/weekNumbers2027/pageShared'
import { WEEK_NUMBERS_2027_PAGES } from '~/core/constants/weekNumbers2027Page'
import { CalendarDateUtils } from '~/core/utils/CalendarDateUtils'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'

definePageMeta({
  i18n: {
    paths: {
      fr: '/numeros-de-semaine-2027',
      en: '/week-numbers-2027',
      es: '/numeros-de-semana-2027',
    },
  },
})

const { t, locale }: { t: (key: string) => string; locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevWeekNumbers2027PageContent = WEEK_NUMBERS_2027_PAGES[pageLocale] ?? WEEK_NUMBERS_2027_PAGES.fr
const holidayWording: DibodevPublicHolidays2027PageContent['holidays']['items'] = (
  PUBLIC_HOLIDAYS_2027_PAGES[pageLocale] ?? PUBLIC_HOLIDAYS_2027_PAGES.fr
).holidays.items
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
    label: t('footer.frenchSalesDates2027'),
    routeName: FRENCH_SALES_DATES_2027_ROUTE_NAME,
    toolId: FRENCH_SALES_DATES_2027_ROUTE_NAME,
  },
]

const weekGroups: ComputedRef<DibodevWeekCalendarGroup[]> = computed((): DibodevWeekCalendarGroup[] =>
  WEEKS_2027_BY_QUARTER.map(
    (quarter: DibodevWeekQuarter): DibodevWeekCalendarGroup => ({
      title: formatQuarterTitle(quarter),
      rows: quarter.weeks.map(
        (week: DibodevNumberedWeek): DibodevWeekCalendarRow => ({
          weekNumber: week.weekNumber,
          dates: QuizTextUtils.fillTemplate(page.weeks.weekDatesTemplate, {
            monday: formatDayWithYearOutside2027(week.monday),
            sunday: formatDayWithYearOutside2027(week.sunday),
          }),
          holidays: week.holidays.map(
            (holiday: DibodevPublicHolidayDate): DibodevWeekCalendarHoliday => ({
              name: holidayWording[holiday.holidayKey].name,
              day: formatDayWithYearOutside2027(holiday.isoDate),
            }),
          ),
        }),
      ),
    }),
  ),
)

const keyDateRows: ComputedRef<DibodevDataTableRow[]> = computed((): DibodevDataTableRow[] =>
  WEEK_NUMBERS_2027_KEY_DATES.map((keyDate: DibodevWeekKeyDate): DibodevDataTableRow => {
    const weekNumber: number = getWeekNumber2027(keyDate.isoDate)
    return {
      label: page.keyDates.items[keyDate.keyDateKey],
      cells: [
        { text: CalendarDateUtils.capitalize(CalendarDateUtils.formatWeekdayAndDay(keyDate.isoDate, pageLocale)) },
        { text: QuizTextUtils.fillTemplate(page.keyDates.weekTemplate, { week: String(weekNumber) }) },
        { text: weekNumber % 2 === 0 ? page.keyDates.evenLabel : page.keyDates.oddLabel },
      ],
    }
  }),
)

/**
 * Writes the title of a quarter with its first and last week numbers.
 * @param {DibodevWeekQuarter} quarter - The quarter and its weeks.
 * @returns {string} The title, e.g. "Semaines 1 à 13 : de janvier à début avril".
 */
function formatQuarterTitle(quarter: DibodevWeekQuarter): string {
  return QuizTextUtils.fillTemplate(page.weeks.quarterTitleTemplate, {
    firstWeek: String(quarter.weeks[0]?.weekNumber),
    lastWeek: String(quarter.weeks[quarter.weeks.length - 1]?.weekNumber),
    months: page.weeks.quarters[quarter.quarterKey],
  })
}

/**
 * Formats a day of the calendar, with its year when it is no longer 2027.
 * @param {string} isoDate - The day, as `YYYY-MM-DD`.
 * @returns {string} The day in the page language, e.g. "4 janvier" or "2 janvier 2028".
 */
function formatDayWithYearOutside2027(isoDate: string): string {
  const day: string = CalendarDateUtils.formatDay(isoDate, pageLocale)
  const year: string = isoDate.slice(0, 4)
  if (year === '2027') return day
  return QuizTextUtils.fillTemplate(page.weeks.dayWithYearTemplate, { day, year })
}
</script>
