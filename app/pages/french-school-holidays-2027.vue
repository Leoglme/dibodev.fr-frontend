<template>
  <DibodevReferenceDatesPageSections
    :page="page"
    shareImagePage="schoolHolidays2027"
    :updatedAt="SCHOOL_HOLIDAYS_2027_PAGE_UPDATED_AT"
    :firstTableAnchorId="SCHOOL_HOLIDAYS_2027_TABLE_ANCHOR_ID"
    :relatedPages="relatedPages"
    trackingLocation="school_holidays_2027"
  >
    <DibodevDataTableSection
      :anchorId="SCHOOL_HOLIDAYS_2027_TABLE_ANCHOR_ID"
      :eyebrow="page.dates.eyebrow"
      :title="page.dates.title"
      :intro="page.dates.intro"
      :rowHeadingLabel="page.dates.holidayColumnLabel"
      :columnLabels="zoneLabels"
      :rows="holidayRows"
      tone="offWhite"
    >
      <template #footer>
        <DibodevCallout
          icon="Info"
          :emphasizedIntro="page.dates.callout.emphasizedIntro"
          :text="page.dates.callout.text"
          :footnote="page.dates.callout.footnote"
          tone="white"
        />
      </template>
    </DibodevDataTableSection>
    <DibodevDataTableSection
      anchorId="academies"
      :eyebrow="page.zones.eyebrow"
      :title="page.zones.title"
      :intro="page.zones.intro"
      :rowHeadingLabel="page.zones.zoneColumnLabel"
      :columnLabels="[page.zones.academiesColumnLabel]"
      :rows="academyRows"
      tone="white"
    >
      <template #footer>
        <DibodevCallout
          icon="MapPin"
          :emphasizedIntro="page.zones.callout.emphasizedIntro"
          :text="page.zones.callout.text"
          :footnote="page.zones.callout.footnote"
          tone="tint"
        />
      </template>
    </DibodevDataTableSection>
    <DibodevDataTableSection
      anchorId="semaines-chargees"
      :eyebrow="page.weeks.eyebrow"
      :title="page.weeks.title"
      :intro="page.weeks.intro"
      :rowHeadingLabel="page.weeks.weeksColumnLabel"
      :columnLabels="[page.weeks.zonesColumnLabel]"
      :rows="weekRows"
      tone="offWhite"
    />
    <DibodevGuaranteesSection
      anchorId="planning-des-conges"
      :eyebrow="page.leavePlanning.eyebrow"
      :title="page.leavePlanning.title"
      :intro="page.leavePlanning.intro"
      :guarantees="leavePlanningSteps"
      :columns="2"
      tone="tint"
    />
  </DibodevReferenceDatesPageSections>
</template>

<script lang="ts" setup>
import type { ComputedRef, WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevDataTableCell, DibodevDataTableRow } from '~/core/types/DibodevDataTableSection'
import type { DibodevGuarantee } from '~/core/types/DibodevGuaranteesSection'
import type { DibodevResourcePill } from '~/core/types/DibodevResourceCardsSection'
import type {
  DibodevLeavePlanningStepKey,
  DibodevSchoolHoliday,
  DibodevSchoolHolidayPeriod,
  DibodevSchoolHolidays2027PageContent,
  DibodevSchoolHolidayWeeks,
  DibodevSchoolZone,
} from '~/core/types/DibodevSchoolHolidays2027Page'
import { computed } from 'vue'
import DibodevCallout from '~/components/data-displays/DibodevCallout.vue'
import DibodevDataTableSection from '~/components/sections/DibodevDataTableSection.vue'
import DibodevGuaranteesSection from '~/components/sections/DibodevGuaranteesSection.vue'
import DibodevReferenceDatesPageSections from '~/components/sections/DibodevReferenceDatesPageSections.vue'
import { FRENCH_SALES_DATES_2027_ROUTE_NAME } from '~/core/constants/frenchSalesDates2027/pageShared'
import { PUBLIC_HOLIDAYS_2027_ROUTE_NAME } from '~/core/constants/publicHolidays2027/pageShared'
import {
  LEAVE_PLANNING_STEP_KEYS,
  LEAVE_PLANNING_STEP_ROUTE_NAMES,
  SCHOOL_HOLIDAYS_2027,
  SCHOOL_HOLIDAYS_2027_PAGE_UPDATED_AT,
  SCHOOL_HOLIDAYS_2027_TABLE_ANCHOR_ID,
  SCHOOL_HOLIDAYS_2027_WEEKS,
  SCHOOL_ZONES,
} from '~/core/constants/schoolHolidays2027/pageShared'
import { SCHOOL_HOLIDAYS_2027_PAGES } from '~/core/constants/schoolHolidays2027Page'
import { WEEK_NUMBERS_2027_ROUTE_NAME } from '~/core/constants/weekNumbers2027/pageShared'
import { CalendarDateUtils } from '~/core/utils/CalendarDateUtils'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'

definePageMeta({
  i18n: {
    paths: {
      fr: '/vacances-scolaires-2027',
      en: '/french-school-holidays-2027',
      es: '/vacaciones-escolares-francia-2027',
    },
  },
})

const { t, locale }: { t: (key: string) => string; locale: WritableComputedRef<string> } = useI18n()
const localePath: ReturnType<typeof useLocalePath> = useLocalePath()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevSchoolHolidays2027PageContent =
  SCHOOL_HOLIDAYS_2027_PAGES[pageLocale] ?? SCHOOL_HOLIDAYS_2027_PAGES.fr
const relatedPages: DibodevResourcePill[] = [
  {
    label: t('footer.publicHolidays2027'),
    routeName: PUBLIC_HOLIDAYS_2027_ROUTE_NAME,
    toolId: PUBLIC_HOLIDAYS_2027_ROUTE_NAME,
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
const zoneLabels: string[] = SCHOOL_ZONES.map((zone: DibodevSchoolZone): string => formatZone(zone))

const holidayRows: ComputedRef<DibodevDataTableRow[]> = computed((): DibodevDataTableRow[] =>
  SCHOOL_HOLIDAYS_2027.map(
    (holiday: DibodevSchoolHoliday): DibodevDataTableRow => ({
      label: page.dates.items[holiday.holidayKey],
      cells: SCHOOL_ZONES.map(
        (zone: DibodevSchoolZone): DibodevDataTableCell => buildPeriodCell(holiday.periodByZone[zone]),
      ),
    }),
  ),
)

const academyRows: ComputedRef<DibodevDataTableRow[]> = computed((): DibodevDataTableRow[] =>
  SCHOOL_ZONES.map(
    (zone: DibodevSchoolZone): DibodevDataTableRow => ({
      label: formatZone(zone),
      cells: [{ text: page.zones.academies[zone] }],
    }),
  ),
)

const weekRows: ComputedRef<DibodevDataTableRow[]> = computed((): DibodevDataTableRow[] =>
  SCHOOL_HOLIDAYS_2027_WEEKS.map(
    (weeks: DibodevSchoolHolidayWeeks): DibodevDataTableRow => ({
      label: CalendarDateUtils.formatRange(weeks.firstDay, weeks.lastDay, pageLocale),
      cells: [{ text: formatZonesOnHoliday(weeks.zones) }],
    }),
  ),
)

const leavePlanningSteps: ComputedRef<DibodevGuarantee[]> = computed((): DibodevGuarantee[] =>
  LEAVE_PLANNING_STEP_KEYS.map(
    (stepKey: DibodevLeavePlanningStepKey): DibodevGuarantee => ({
      title: page.leavePlanning.steps[stepKey].title,
      description: page.leavePlanning.steps[stepKey].description,
      link: {
        label: page.leavePlanning.steps[stepKey].linkLabel,
        to: localePath({ name: LEAVE_PLANNING_STEP_ROUTE_NAMES[stepKey] }),
      },
    }),
  ),
)

/**
 * Writes the name of a zone in the page language.
 * @param {DibodevSchoolZone} zone - The zone letter.
 * @returns {string} The zone name, e.g. "Zone A".
 */
function formatZone(zone: DibodevSchoolZone): string {
  return QuizTextUtils.fillTemplate(page.zoneLabelTemplate, { zone })
}

/**
 * Builds the cell of one holiday in one zone: first day, then the day classes resume.
 * @param {DibodevSchoolHolidayPeriod} period - The dates of the holiday in that zone.
 * @returns {DibodevDataTableCell} The cell of the dates table.
 */
function buildPeriodCell(period: DibodevSchoolHolidayPeriod): DibodevDataTableCell {
  return {
    text: CalendarDateUtils.capitalize(CalendarDateUtils.formatWeekdayAndDay(period.startsOn, pageLocale)),
    note:
      period.backToSchoolOn === null
        ? page.dates.noClassLabel
        : QuizTextUtils.fillTemplate(page.dates.backToSchoolTemplate, {
            day: CalendarDateUtils.formatWeekdayAndDay(period.backToSchoolOn, pageLocale),
          }),
  }
}

/**
 * Writes the zones on holiday during a week: "Zone C", "Zones A et C", or the label for all three.
 * @param {DibodevSchoolZone[]} zones - The zones on holiday that week.
 * @returns {string} The sentence of the weeks table.
 */
function formatZonesOnHoliday(zones: DibodevSchoolZone[]): string {
  if (zones.length === SCHOOL_ZONES.length) return page.weeks.allZonesLabel
  const template: string = zones.length === 1 ? page.weeks.singleZoneTemplate : page.weeks.severalZonesTemplate
  return QuizTextUtils.fillTemplate(template, {
    zones: QuizTextUtils.joinWithConjunction(zones, page.weeks.zoneListConjunction),
  })
}
</script>
