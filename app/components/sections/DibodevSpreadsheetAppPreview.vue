<template>
  <DibodevFileToolLayout
    ref="toolLayout"
    :anchorId="props.anchorId"
    :resultLabel="ownTable ? props.wording.ownFileLabel : props.wording.exampleLabel"
    :isExampleShown="!ownTable"
    :returnToExampleLabel="props.wording.backToExampleButton"
    :contactPrompt="props.wording.contactPrompt"
    :contactRoute="props.contactRoute"
    :trackingLocation="props.trackingLocation"
    @return-to-example="returnToExample"
  >
    <template #file>
      <div class="grid content-start gap-6" :class="{ 'lg:sticky lg:top-28': !ownTable }">
        <DibodevFileDropZone
          inputId="spreadsheet-app-preview-file"
          :title="ownTable ? props.wording.nextFileTitle : props.wording.dropZoneTitle"
          :text="ownTable ? props.wording.nextFileText : props.wording.dropZoneText"
          :buttonLabel="ownTable ? props.wording.nextFileButton : props.wording.dropZoneButton"
          :readingLabel="props.wording.readingLabel"
          :formatsNote="props.wording.formatsNote"
          :privacyNote="props.wording.privacyNote"
          :acceptedTypes="SPREADSHEET_APP_PREVIEW_ACCEPTED_TYPES"
          :isReading="isReading"
          :errorMessage="errorMessage"
          @files-selected="onFilesSelected"
        />
        <DibodevSpreadsheetColumnSettings
          v-if="ownTable && workbook"
          :table="ownTable"
          :sheetNames="workbook.sheets.map((sheet: DibodevSpreadsheetSheetReference): string => sheet.name)"
          :selectedSheetName="selectedSheetName"
          :wording="props.wording.columnSettings"
          @update:sheet="onSheetChange"
          @update:role="onRoleChange"
          @update:deadline="onDeadlineChange"
        />
      </div>
    </template>

    <div role="status" :class="{ 'sr-only': !nextFileNotice }">
      <p
        v-if="nextFileNotice"
        class="rounded-lg px-4 py-3 text-[15px] leading-6 text-gray-100"
        :class="changes ? 'bg-[#e4f8ec]' : 'bg-[#fdf1dc]'"
      >
        {{ nextFileNotice }}
      </p>
    </div>
    <DibodevSpreadsheetAppWindow
      :key="shownListNumber"
      :appName="appName"
      :table="shownTable"
      :wording="SPREADSHEET_APP_WORDINGS[pageLocale]"
      :today="today"
      :addedKeys="changes?.addedKeys ?? []"
      :initialFollowUps="initialFollowUps"
      @update:follow-ups="keepFollowUps"
      @used="trackDemoUse"
      @exported="trackExport"
    />
    <p v-if="isTruncated" class="text-muted text-sm leading-6">{{ truncatedNote }}</p>
  </DibodevFileToolLayout>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType, Ref, ShallowRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type {
  DibodevSpreadsheetColumnRole,
  DibodevSpreadsheetOpenResult,
  DibodevSpreadsheetReadErrorKind,
  DibodevSpreadsheetSheetList,
  DibodevSpreadsheetSheetReference,
  DibodevSpreadsheetTable,
  DibodevSpreadsheetTableChanges,
  DibodevSpreadsheetTableOptions,
  DibodevSpreadsheetWorkbook,
} from '~/core/types/DibodevSpreadsheet'
import type { DibodevSpreadsheetFollowUps } from '~/core/types/DibodevSpreadsheetApp'
import type {
  DibodevSpreadsheetAppPreviewProps,
  DibodevSpreadsheetAppPreviewWording,
} from '~/core/types/DibodevSpreadsheetAppPreviewPage'
import { computed, onMounted, ref, shallowRef } from 'vue'
import DibodevFileDropZone from '~/components/core/DibodevFileDropZone.vue'
import DibodevFileToolLayout from '~/components/core/DibodevFileToolLayout.vue'
import DibodevSpreadsheetAppWindow from '~/components/spreadsheet-app/DibodevSpreadsheetAppWindow.vue'
import DibodevSpreadsheetColumnSettings from '~/components/spreadsheet-app/DibodevSpreadsheetColumnSettings.vue'
import { useTracking } from '~/composables/useTracking'
import { SPREADSHEET_DEMO_DEFINITIONS } from '~/core/constants/spreadsheetApp/demoDefinitions'
import {
  SPREADSHEET_APP_WORDINGS,
  SPREADSHEET_DEMO_REFERENCE_DATE,
  SPREADSHEET_DEMO_TIME_LABELS,
} from '~/core/constants/spreadsheetApp/wording'
import { SPREADSHEET_APP_PREVIEW_ACCEPTED_TYPES } from '~/core/constants/spreadsheetAppPreview/pageShared'
import { TRACKING_EVENTS } from '~/core/constants/trackingEvents'
import { CalendarDateUtils } from '~/core/utils/CalendarDateUtils'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'
import { SpreadsheetCellUtils } from '~/core/utils/SpreadsheetCellUtils'
import { SpreadsheetDemoUtils } from '~/core/utils/SpreadsheetDemoUtils'
import { MAXIMUM_SPREADSHEET_ROW_COUNT, SpreadsheetFileUtils } from '~/core/utils/SpreadsheetFileUtils'
import { SpreadsheetSheetUtils } from '~/core/utils/SpreadsheetSheetUtils'
import { SpreadsheetTableUtils } from '~/core/utils/SpreadsheetTableUtils'

/** The visitor's spreadsheet opened as a web tool, entirely in the browser; an invented example fills the tool until then. */
const props: DibodevSpreadsheetAppPreviewProps = defineProps({
  anchorId: {
    type: String as PropType<string>,
    required: true,
  },
  wording: {
    type: Object as PropType<DibodevSpreadsheetAppPreviewWording>,
    required: true,
  },
  contactRoute: {
    type: String as PropType<string>,
    required: true,
  },
  trackingLocation: {
    type: String as PropType<string>,
    required: true,
  },
})

const { locale } = useI18n()
const { track } = useTracking()

const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const demoFollowUps: DibodevSpreadsheetFollowUps = SpreadsheetDemoUtils.buildFollowUps(
  SPREADSHEET_DEMO_DEFINITIONS.supplierOrders,
  pageLocale,
  SPREADSHEET_DEMO_TIME_LABELS[pageLocale],
)

/* REFS */
const today: Ref<string> = ref(SPREADSHEET_DEMO_REFERENCE_DATE)
const workbook: ShallowRef<DibodevSpreadsheetWorkbook | null> = shallowRef(null)
const ownTable: ShallowRef<DibodevSpreadsheetTable | null> = shallowRef(null)
const ownFileName: Ref<string> = ref('')
const selectedSheetName: Ref<string> = ref('')
const changes: ShallowRef<DibodevSpreadsheetTableChanges | null> = shallowRef(null)
const hasOpenedAnotherList: Ref<boolean> = ref(false)
const isTruncated: Ref<boolean> = ref(false)
const isReading: Ref<boolean> = ref(false)
const errorMessage: Ref<string> = ref('')
const hasTrackedDemoUse: Ref<boolean> = ref(false)
const shownListNumber: Ref<number> = ref(0)
const followUpsBySheetName: Ref<Record<string, DibodevSpreadsheetFollowUps>> = ref({})
const toolLayout: Ref<InstanceType<typeof DibodevFileToolLayout> | null> = ref(null)

/* COMPUTED */
const shownTable: ComputedRef<DibodevSpreadsheetTable> = computed(
  (): DibodevSpreadsheetTable =>
    ownTable.value ??
    SpreadsheetDemoUtils.buildExport(SPREADSHEET_DEMO_DEFINITIONS.supplierOrders, pageLocale, today.value, false).table,
)
const appName: ComputedRef<string> = computed((): string =>
  ownTable.value ? ownFileName.value : SPREADSHEET_DEMO_DEFINITIONS.supplierOrders.appNames[pageLocale],
)
const initialFollowUps: ComputedRef<DibodevSpreadsheetFollowUps> = computed(
  (): DibodevSpreadsheetFollowUps =>
    ownTable.value ? (followUpsBySheetName.value[selectedSheetName.value] ?? {}) : demoFollowUps,
)
const nextFileNotice: ComputedRef<string> = computed((): string => {
  if (!changes.value) {
    return hasOpenedAnotherList.value ? props.wording.otherListNotice : ''
  }
  return QuizTextUtils.fillTemplate(props.wording.nextFileNoticeTemplate, {
    kept: String(changes.value.keptCount),
    added: String(changes.value.addedKeys.length),
    removed: String(changes.value.removedCount),
  })
})
const truncatedNote: ComputedRef<string> = computed((): string =>
  QuizTextUtils.fillTemplate(props.wording.truncatedNoteTemplate, {
    count: new Intl.NumberFormat(pageLocale).format(MAXIMUM_SPREADSHEET_ROW_COUNT),
  }),
)

/* METHODS */
/**
 * Tells why a file cannot be shown, and keeps what was shown before it.
 * @param {DibodevSpreadsheetReadErrorKind} errorKind - The reason.
 * @returns {void}
 */
function showError(errorKind: DibodevSpreadsheetReadErrorKind): void {
  errorMessage.value = props.wording.errors[errorKind]
  track(TRACKING_EVENTS.spreadsheetPreviewUnreadable, { location: props.trackingLocation, errorKind })
}

/**
 * Tells how the rows of a file are read, from its kind, the language of the page and the one of the browser.
 * @param {DibodevSpreadsheetWorkbook} openedWorkbook - The file.
 * @returns {DibodevSpreadsheetTableOptions} The options.
 */
function buildTableOptions(openedWorkbook: DibodevSpreadsheetWorkbook): DibodevSpreadsheetTableOptions {
  return {
    unnamedColumnTemplate: SPREADSHEET_APP_WORDINGS[pageLocale].unnamedColumnTemplate,
    hasDotDecimals: openedWorkbook.fileKind === 'excel',
    isMonthFirstByDefault: pageLocale === 'en' && SpreadsheetCellUtils.isMonthWrittenFirst(navigator.language),
  }
}

/**
 * Keeps what the visitor notes on their own file, sheet by sheet, for when they come back to it.
 * @param {DibodevSpreadsheetFollowUps} followUps - The follow-ups of the sheet shown.
 * @returns {void}
 */
function keepFollowUps(followUps: DibodevSpreadsheetFollowUps): void {
  if (ownTable.value) {
    followUpsBySheetName.value[selectedSheetName.value] = followUps
  }
}

/**
 * Shows a list in the tool: a new one, or the next version of the list already there, which keeps its follow-ups, even under another sheet name.
 * @param {DibodevSpreadsheetSheetList} list - The list.
 * @param {DibodevSpreadsheetTable | null} previousTable - The table of the file it replaces, null without one.
 * @returns {void}
 */
function showList(list: DibodevSpreadsheetSheetList, previousTable: DibodevSpreadsheetTable | null): void {
  changes.value = list.isNextVersion && previousTable ? SpreadsheetTableUtils.compare(previousTable, list.table) : null
  hasOpenedAnotherList.value = previousTable !== null && !list.isNextVersion
  if (hasOpenedAnotherList.value) {
    followUpsBySheetName.value = {}
  }
  if (list.isNextVersion) {
    followUpsBySheetName.value[list.sheetName] = initialFollowUps.value
  }
  shownListNumber.value += list.isNextVersion ? 0 : 1
  ownTable.value = list.table
  selectedSheetName.value = list.sheetName
  isTruncated.value = list.isTruncated
}

/**
 * Opens the file dropped or chosen, on the sheet that holds its list.
 * @param {File[]} files - The files, only the first one is read.
 * @returns {Promise<void>} Resolves once the file is shown, or refused with its reason.
 */
async function onFilesSelected(files: File[]): Promise<void> {
  const [file] = files

  if (!file) {
    return
  }
  isReading.value = true
  errorMessage.value = ''
  try {
    const openResult: DibodevSpreadsheetOpenResult = await SpreadsheetFileUtils.open(file)

    if (!openResult.isOpened) {
      showError(openResult.errorKind)
      return
    }
    const { workbook: openedWorkbook } = openResult
    const list: DibodevSpreadsheetSheetList | null = await SpreadsheetSheetUtils.findList(
      openedWorkbook,
      buildTableOptions(openedWorkbook),
      selectedSheetName.value,
      ownTable.value,
    )

    if (!list) {
      showError('empty')
      return
    }
    showList(list, ownTable.value)
    workbook.value = openedWorkbook
    ownFileName.value = file.name.replace(/\.[^.]+$/, '')
    track(TRACKING_EVENTS.spreadsheetPreviewOpened, {
      location: props.trackingLocation,
      fileKind: openedWorkbook.fileKind,
      sheetCount: openedWorkbook.sheets.length,
      rowCount: list.table.rows.length,
      columnCount: list.table.columns.length,
      hasPersonColumn: list.table.roles.person !== null,
      hasDeadline: list.table.isDateDeadline,
      isNextFile: list.isNextVersion,
    })
    await toolLayout.value?.revealResult()
  } catch {
    showError('unsupportedFile')
  } finally {
    isReading.value = false
  }
}

/**
 * Opens another sheet of the workbook, as a new list; a sheet without a table gives its place back to the last one.
 * @param {string} sheetName - The name of the sheet.
 * @returns {Promise<void>} Resolves once the sheet is shown.
 */
async function onSheetChange(sheetName: string): Promise<void> {
  const sheet: DibodevSpreadsheetSheetReference | undefined = workbook.value?.sheets.find(
    (candidate: DibodevSpreadsheetSheetReference): boolean => candidate.name === sheetName,
  )

  if (!workbook.value || !sheet) {
    return
  }
  const lastSheetName: string = selectedSheetName.value

  errorMessage.value = ''
  selectedSheetName.value = sheetName
  try {
    const list: DibodevSpreadsheetSheetList | null = await SpreadsheetSheetUtils.readList(
      workbook.value,
      buildTableOptions(workbook.value),
      sheet,
      null,
    )

    if (list) {
      showList(list, null)
      return
    }
    showError('empty')
  } catch {
    showError('unsupportedFile')
  }
  selectedSheetName.value = lastSheetName
}

/**
 * Gives a part to another column; a date just chosen counts as a deadline.
 * @param {DibodevSpreadsheetColumnRole} role - The part.
 * @param {number | null} columnIndex - The column, null for none.
 * @returns {void}
 */
function onRoleChange(role: DibodevSpreadsheetColumnRole, columnIndex: number | null): void {
  if (!ownTable.value) {
    return
  }
  ownTable.value = {
    ...ownTable.value,
    roles: { ...ownTable.value.roles, [role]: columnIndex },
    isDateDeadline: role === 'date' ? columnIndex !== null : ownTable.value.isDateDeadline,
  }
}

/**
 * Flags the late rows, or stops doing so.
 * @param {boolean} isDeadline - Whether the date is a deadline.
 * @returns {void}
 */
function onDeadlineChange(isDeadline: boolean): void {
  if (ownTable.value) {
    ownTable.value = { ...ownTable.value, isDateDeadline: isDeadline }
  }
}

/**
 * Forgets the visitor's file and shows the example again.
 * @returns {void}
 */
function returnToExample(): void {
  workbook.value = null
  ownTable.value = null
  ownFileName.value = ''
  selectedSheetName.value = ''
  changes.value = null
  hasOpenedAnotherList.value = false
  isTruncated.value = false
  errorMessage.value = ''
  followUpsBySheetName.value = {}
  shownListNumber.value++
}

/**
 * Tracks the first use of the example, once per page view.
 * @returns {void}
 */
function trackDemoUse(): void {
  if (ownTable.value || hasTrackedDemoUse.value) {
    return
  }
  hasTrackedDemoUse.value = true
  track(TRACKING_EVENTS.spreadsheetDemoUsed, {
    location: props.trackingLocation,
    demo: 'supplierOrders',
    use: 'tool',
  })
}

/**
 * Tracks the download of the follow-up of the visitor's own file.
 * @returns {void}
 */
function trackExport(): void {
  if (ownTable.value) {
    track(TRACKING_EVENTS.spreadsheetPreviewExported, { location: props.trackingLocation })
  }
}

onMounted((): void => {
  today.value = CalendarDateUtils.getToday()
})
</script>
