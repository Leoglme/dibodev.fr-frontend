<template>
  <DibodevReferenceDatesPageSections
    :page="page"
    shareImagePage="digitalDeadlines2027"
    :updatedAt="DIGITAL_DEADLINES_2027_PAGE_UPDATED_AT"
    :firstTableAnchorId="DIGITAL_DEADLINES_2027_TABLE_ANCHOR_ID"
    :relatedPages="relatedPages"
    trackingLocation="digital_deadlines_2027"
    :secondaryCtaAnchorId="DIGITAL_DEADLINES_2027_SERVICES_ANCHOR_ID"
    :resources="freeToolResources"
  >
    <DibodevDataTableSection
      :anchorId="DIGITAL_DEADLINES_2027_TABLE_ANCHOR_ID"
      :eyebrow="page.calendar.eyebrow"
      :title="page.calendar.title"
      :intro="page.calendar.intro"
      :rowHeadingLabel="page.calendar.nameColumnLabel"
      :columnLabels="[
        page.calendar.dateColumnLabel,
        page.calendar.changeColumnLabel,
        page.calendar.audienceColumnLabel,
      ]"
      :rows="calendarRows"
      tone="offWhite"
    >
      <template #footer>
        <DibodevCallout
          icon="Info"
          :emphasizedIntro="page.calendar.startCallout.emphasizedIntro"
          :text="page.calendar.startCallout.text"
          :footnote="page.calendar.startCallout.footnote"
          tone="white"
        />
      </template>
    </DibodevDataTableSection>
    <DibodevDataTableSection
      anchorId="que-faire"
      :eyebrow="page.actions.eyebrow"
      :title="page.actions.title"
      :intro="page.actions.intro"
      :rowHeadingLabel="page.actions.nameColumnLabel"
      :columnLabels="[page.actions.actionColumnLabel, page.actions.providerColumnLabel]"
      :rows="actionRows"
      tone="white"
    >
      <template #footer>
        <DibodevCallout
          icon="Info"
          :emphasizedIntro="page.actions.undatedCallout.emphasizedIntro"
          :text="page.actions.undatedCallout.text"
          :footnote="page.actions.undatedCallout.footnote"
          tone="tint"
        />
      </template>
    </DibodevDataTableSection>
    <DibodevGuaranteesSection
      :anchorId="DIGITAL_DEADLINES_2027_SERVICES_ANCHOR_ID"
      :eyebrow="page.services.eyebrow"
      :title="page.services.title"
      :intro="page.services.intro"
      :guarantees="serviceLinks"
      :columns="3"
      tone="tint"
    />
  </DibodevReferenceDatesPageSections>
</template>

<script lang="ts" setup>
import type { ComputedRef, WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevDataTableRow } from '~/core/types/DibodevDataTableSection'
import type {
  DibodevDigitalDeadline,
  DibodevDigitalDeadlines2027PageContent,
  DibodevDigitalDeadlineServiceKey,
  DibodevDigitalDeadlineServiceWording,
  DibodevDigitalDeadlineWording,
} from '~/core/types/DibodevDigitalDeadlines2027Page'
import type { DibodevGuarantee } from '~/core/types/DibodevGuaranteesSection'
import type { DibodevReferenceDatesResources } from '~/core/types/DibodevReferenceDatesPage'
import type { DibodevResourceCardLink, DibodevResourcePill } from '~/core/types/DibodevResourceCardsSection'
import type { DibodevToolTeaserContent, DibodevToolTeaserWording } from '~/core/types/DibodevToolTeaser'
import { computed } from 'vue'
import DibodevCallout from '~/components/data-displays/DibodevCallout.vue'
import DibodevDataTableSection from '~/components/sections/DibodevDataTableSection.vue'
import DibodevGuaranteesSection from '~/components/sections/DibodevGuaranteesSection.vue'
import DibodevReferenceDatesPageSections from '~/components/sections/DibodevReferenceDatesPageSections.vue'
import {
  DIGITAL_DEADLINES_2027,
  DIGITAL_DEADLINES_2027_FREE_TOOL_TEASERS,
  DIGITAL_DEADLINES_2027_PAGE_UPDATED_AT,
  DIGITAL_DEADLINES_2027_SERVICE_KEYS,
  DIGITAL_DEADLINES_2027_SERVICE_ROUTE_NAMES,
  DIGITAL_DEADLINES_2027_SERVICES_ANCHOR_ID,
  DIGITAL_DEADLINES_2027_TABLE_ANCHOR_ID,
} from '~/core/constants/digitalDeadlines2027/pageShared'
import { DIGITAL_DEADLINES_2027_PAGES } from '~/core/constants/digitalDeadlines2027Page'
import { E_INVOICING_CHECK_ROUTE_NAME } from '~/core/constants/eInvoicingCheck/pageShared'
import { SOFTWARE_END_OF_LIFE_CALENDAR_ROUTE_NAME } from '~/core/constants/softwareEndOfLifeCalendar/pageShared'
import { WEBSITE_HEALTH_CHECK_ROUTE_NAME } from '~/core/constants/websiteHealthCheck/pageShared'
import { CalendarDateUtils } from '~/core/utils/CalendarDateUtils'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'

definePageMeta({
  i18n: {
    paths: {
      fr: '/echeances-numeriques-2027',
      en: '/digital-deadlines-2027',
      es: '/fechas-clave-digitales-2027',
    },
  },
})

const { t, locale }: { t: (key: string) => string; locale: WritableComputedRef<string> } = useI18n()
const localePath: ReturnType<typeof useLocalePath> = useLocalePath()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevDigitalDeadlines2027PageContent =
  DIGITAL_DEADLINES_2027_PAGES[pageLocale] ?? DIGITAL_DEADLINES_2027_PAGES.fr
const relatedPages: DibodevResourcePill[] = [
  {
    label: t('footer.endOfLifeCalendar'),
    routeName: SOFTWARE_END_OF_LIFE_CALENDAR_ROUTE_NAME,
    toolId: SOFTWARE_END_OF_LIFE_CALENDAR_ROUTE_NAME,
  },
  {
    label: t('footer.eInvoicingCheck'),
    routeName: E_INVOICING_CHECK_ROUTE_NAME,
    toolId: E_INVOICING_CHECK_ROUTE_NAME,
  },
  {
    label: t('footer.tools.websiteHealthCheck'),
    routeName: WEBSITE_HEALTH_CHECK_ROUTE_NAME,
    toolId: WEBSITE_HEALTH_CHECK_ROUTE_NAME,
  },
]
const freeToolResources: DibodevReferenceDatesResources = {
  eyebrow: page.freeTools.eyebrow,
  title: page.freeTools.title,
  pillsTitle: page.freeTools.pillsTitle,
  cards: DIGITAL_DEADLINES_2027_FREE_TOOL_TEASERS.map((teaser: DibodevToolTeaserContent): DibodevResourceCardLink => {
    const wording: DibodevToolTeaserWording | undefined = teaser.wording[pageLocale]
    return {
      icon: teaser.icon,
      label: wording?.hubMeta ?? '',
      title: wording?.listLabel ?? '',
      description: wording?.hubDescription ?? '',
      routeName: teaser.routeName,
      toolId: teaser.toolId,
    }
  }),
}

const calendarRows: ComputedRef<DibodevDataTableRow[]> = computed((): DibodevDataTableRow[] =>
  DIGITAL_DEADLINES_2027.map((deadline: DibodevDigitalDeadline): DibodevDataTableRow => {
    const wording: DibodevDigitalDeadlineWording = page.deadlines[deadline.deadlineKey]
    return {
      label: wording.name,
      cells: [
        { text: formatDeadlineDate(deadline), note: wording.dateNote },
        { text: wording.change },
        { text: wording.audience, note: wording.selfCheck },
      ],
    }
  }),
)

const actionRows: ComputedRef<DibodevDataTableRow[]> = computed((): DibodevDataTableRow[] =>
  DIGITAL_DEADLINES_2027.map((deadline: DibodevDigitalDeadline): DibodevDataTableRow => {
    const wording: DibodevDigitalDeadlineWording = page.deadlines[deadline.deadlineKey]
    return {
      label: wording.name,
      cells: [{ text: wording.action }, { text: wording.provider, note: wording.price }],
    }
  }),
)

const serviceLinks: ComputedRef<DibodevGuarantee[]> = computed((): DibodevGuarantee[] =>
  DIGITAL_DEADLINES_2027_SERVICE_KEYS.map((serviceKey: DibodevDigitalDeadlineServiceKey): DibodevGuarantee => {
    const wording: DibodevDigitalDeadlineServiceWording = page.services.items[serviceKey]
    return {
      title: wording.title,
      description: wording.description,
      link: {
        label: wording.linkLabel,
        to: localePath({ name: DIGITAL_DEADLINES_2027_SERVICE_ROUTE_NAMES[serviceKey] }),
      },
    }
  }),
)

/**
 * Writes the date of a deadline with its year, or only its month when no day is announced.
 * @param {DibodevDigitalDeadline} deadline - The deadline to date.
 * @returns {string} The date in the page language, e.g. "Mercredi 1er septembre 2027" or "Mai 2027".
 */
function formatDeadlineDate(deadline: DibodevDigitalDeadline): string {
  const dayOrMonth: string = deadline.isDayAnnounced
    ? CalendarDateUtils.capitalize(CalendarDateUtils.formatWeekdayAndDay(deadline.isoDate, pageLocale))
    : CalendarDateUtils.formatMonthName(deadline.isoDate, pageLocale)
  return QuizTextUtils.fillTemplate(page.calendar.dateTemplate, {
    date: dayOrMonth,
    year: deadline.isoDate.slice(0, 4),
  })
}
</script>
