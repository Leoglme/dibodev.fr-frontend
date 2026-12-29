<template>
  <section id="demo" class="bg-gray-800 px-4 py-20 sm:px-8 lg:py-28">
    <div class="max-w-site mx-auto grid w-full gap-10 lg:gap-14">
      <DibodevSectionHeading
        class="px-2 sm:px-0"
        :eyebrow="wording.eyebrow"
        :title="wording.title"
        :intro="wording.intro"
      />

      <div class="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-8">
        <div class="grid min-w-0 content-start gap-5">
          <div class="grid gap-1 px-2 sm:px-0">
            <h3 class="text-lg leading-7 font-medium text-gray-100">{{ wording.exportTitle }}</h3>
            <p class="text-[15px] leading-6 text-gray-200">{{ wording.exportText }}</p>
          </div>
          <DibodevSpreadsheetRawGrid
            :sheetName="definition.sheetName"
            :label="wording.exportTitle"
            :headers="shownExport.rawHeaders"
            :rows="shownExport.rawRows"
            :highlightedRowIndexes="addedRowIndexes"
          />
          <DibodevButton
            class="w-full sm:w-fit"
            :outlined="isNextExportShown"
            :icon="isNextExportShown ? 'RotateCcw' : 'FileSpreadsheet'"
            @click="switchExport"
          >
            {{ isNextExportShown ? wording.firstExportButton : wording.nextExportButton }}
          </DibodevButton>
          <p
            v-if="isNextExportShown"
            class="rounded-lg bg-[#e4f8ec] px-4 py-3 text-[15px] leading-6 text-gray-100"
            role="status"
          >
            {{ nextExportNotice }}
          </p>
        </div>

        <div class="grid min-w-0 content-start gap-5">
          <div class="grid gap-1 px-2 sm:px-0">
            <h3 class="text-lg leading-7 font-medium text-gray-100">{{ wording.toolTitle }}</h3>
            <p class="text-[15px] leading-6 text-gray-200">{{ wording.toolText }}</p>
          </div>
          <DibodevSpreadsheetAppWindow
            :appName="definition.appNames[pageLocale]"
            :table="shownExport.table"
            :wording="SPREADSHEET_APP_WORDINGS[pageLocale]"
            :today="today"
            :addedKeys="changes?.addedKeys ?? []"
            :initialFollowUps="initialFollowUps"
            @used="trackFirstUse('tool')"
          />
          <NuxtLink
            :to="localePath({ name: SPREADSHEET_APP_PREVIEW_ROUTE_NAME })"
            class="text-primary hover:text-primary-dark w-fit px-2 text-[15px] leading-6 font-medium transition-colors sm:px-0"
            @click="trackOwnFileClick"
          >
            {{ wording.ownFileLinkText }}&nbsp;<DibodevIcon
              name="ArrowRight"
              mode="stroke"
              :width="16"
              :height="16"
              class="align-[-3px]"
              aria-hidden="true"
            />
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType, Ref } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevSpreadsheetTableChanges, DibodevSpreadsheetTableRow } from '~/core/types/DibodevSpreadsheet'
import type {
  DibodevSpreadsheetDemoDefinition,
  DibodevSpreadsheetDemoExport,
  DibodevSpreadsheetDemoKey,
  DibodevSpreadsheetDemoSectionProps,
  DibodevSpreadsheetDemoSectionWording,
  DibodevSpreadsheetDemoUse,
  DibodevSpreadsheetFollowUps,
} from '~/core/types/DibodevSpreadsheetApp'
import { computed, onMounted, ref } from 'vue'
import DibodevButton from '~/components/core/DibodevButton.vue'
import DibodevSectionHeading from '~/components/sections/DibodevSectionHeading.vue'
import DibodevSpreadsheetAppWindow from '~/components/spreadsheet-app/DibodevSpreadsheetAppWindow.vue'
import DibodevSpreadsheetRawGrid from '~/components/spreadsheet-app/DibodevSpreadsheetRawGrid.vue'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'
import { useTracking } from '~/composables/useTracking'
import { SPREADSHEET_DEMO_DEFINITIONS } from '~/core/constants/spreadsheetApp/demoDefinitions'
import {
  SPREADSHEET_APP_WORDINGS,
  SPREADSHEET_DEMO_REFERENCE_DATE,
  SPREADSHEET_DEMO_SECTION_WORDINGS,
  SPREADSHEET_DEMO_TIME_LABELS,
} from '~/core/constants/spreadsheetApp/wording'
import {
  SPREADSHEET_APP_PREVIEW_ROUTE_NAME,
  SPREADSHEET_APP_PREVIEW_TEASER,
} from '~/core/constants/spreadsheetAppPreview/pageShared'
import { TRACKING_EVENTS } from '~/core/constants/trackingEvents'
import { CalendarDateUtils } from '~/core/utils/CalendarDateUtils'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'
import { SpreadsheetDemoUtils } from '~/core/utils/SpreadsheetDemoUtils'
import { SpreadsheetTableUtils } from '~/core/utils/SpreadsheetTableUtils'

/** The raw export of a management software beside the web tool made from it; the export of the next day can be dropped in, and the follow-ups stay. */
const props: DibodevSpreadsheetDemoSectionProps = defineProps({
  demoKey: {
    type: String as PropType<DibodevSpreadsheetDemoKey>,
    required: true,
  },
  trackingLocation: {
    type: String as PropType<string>,
    required: true,
  },
})

const { locale } = useI18n()
const localePath: ReturnType<typeof useLocalePath> = useLocalePath()
const { track } = useTracking()

const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const wording: DibodevSpreadsheetDemoSectionWording = SPREADSHEET_DEMO_SECTION_WORDINGS[pageLocale]
const definition: DibodevSpreadsheetDemoDefinition = SPREADSHEET_DEMO_DEFINITIONS[props.demoKey]
const initialFollowUps: DibodevSpreadsheetFollowUps = SpreadsheetDemoUtils.buildFollowUps(
  definition,
  pageLocale,
  SPREADSHEET_DEMO_TIME_LABELS[pageLocale],
)

/* REFS */
const today: Ref<string> = ref(SPREADSHEET_DEMO_REFERENCE_DATE)
const isNextExportShown: Ref<boolean> = ref(false)
const hasTrackedUse: Ref<boolean> = ref(false)

/* COMPUTED */
const firstExport: ComputedRef<DibodevSpreadsheetDemoExport> = computed(
  (): DibodevSpreadsheetDemoExport => SpreadsheetDemoUtils.buildExport(definition, pageLocale, today.value, false),
)
const nextExport: ComputedRef<DibodevSpreadsheetDemoExport> = computed(
  (): DibodevSpreadsheetDemoExport => SpreadsheetDemoUtils.buildExport(definition, pageLocale, today.value, true),
)
const shownExport: ComputedRef<DibodevSpreadsheetDemoExport> = computed(
  (): DibodevSpreadsheetDemoExport => (isNextExportShown.value ? nextExport.value : firstExport.value),
)
const changes: ComputedRef<DibodevSpreadsheetTableChanges | null> = computed(
  (): DibodevSpreadsheetTableChanges | null =>
    isNextExportShown.value ? SpreadsheetTableUtils.compare(firstExport.value.table, nextExport.value.table) : null,
)
const addedRowIndexes: ComputedRef<number[]> = computed((): number[] =>
  shownExport.value.table.rows.flatMap((row: DibodevSpreadsheetTableRow, index: number): number[] =>
    changes.value?.addedKeys.includes(row.key) ? [index] : [],
  ),
)
const nextExportNotice: ComputedRef<string> = computed((): string =>
  QuizTextUtils.fillTemplate(wording.nextExportNoticeTemplate, {
    added: String(changes.value?.addedKeys.length ?? 0),
    removed: String(changes.value?.removedCount ?? 0),
  }),
)

/* METHODS */
/**
 * Tracks the first use of the example, once per page view.
 * @param {DibodevSpreadsheetDemoUse} use - What was used first: the tool, or the export of the next day.
 * @returns {void}
 */
function trackFirstUse(use: DibodevSpreadsheetDemoUse): void {
  if (hasTrackedUse.value) {
    return
  }
  hasTrackedUse.value = true
  track(TRACKING_EVENTS.spreadsheetDemoUsed, { location: props.trackingLocation, demo: props.demoKey, use })
}

/**
 * Drops in the export of the next day, or goes back to the first one.
 * @returns {void}
 */
function switchExport(): void {
  isNextExportShown.value = !isNextExportShown.value
  trackFirstUse('nextExport')
}

/**
 * Tracks the click towards the tool that reads the visitor's own file.
 * @returns {void}
 */
function trackOwnFileClick(): void {
  track(TRACKING_EVENTS.toolTeaserClicked, {
    tool: SPREADSHEET_APP_PREVIEW_TEASER.toolId,
    location: `${props.trackingLocation}_demo`,
  })
}

onMounted((): void => {
  today.value = CalendarDateUtils.getToday()
})
</script>
