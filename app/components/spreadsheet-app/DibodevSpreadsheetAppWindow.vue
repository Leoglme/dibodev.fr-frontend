<template>
  <!-- `ph-no-capture`: what the visitor clicks here can be the content of their own file. -->
  <div class="ph-no-capture border-accent-tint @container overflow-hidden rounded-2xl border bg-white text-left">
    <div class="grid grid-cols-[minmax(0,1fr)] gap-4 px-4 pt-5 pb-3 sm:px-6 sm:pt-6">
      <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p class="line-clamp-2 min-w-0 text-lg leading-7 font-medium wrap-anywhere text-gray-100 @xl:text-xl">
          {{ props.appName }}
        </p>
        <label v-if="personNames.length > 0" class="flex w-full items-center gap-3 @xl:w-auto">
          <span class="text-muted shrink-0 text-sm">{{ props.wording.personViewLabel }}</span>
          <DibodevCompactSelect
            class="flex-1"
            :options="personOptions"
            :selectedValue="filters.personName"
            @update:selected-value="selectPerson"
          />
        </label>
      </div>

      <div class="flex flex-col gap-3 @xl:flex-row">
        <label class="relative min-w-0 flex-1">
          <span class="sr-only">{{ props.wording.searchLabel }}</span>
          <span class="text-muted pointer-events-none absolute inset-y-0 left-3 flex items-center">
            <DibodevIcon name="Search" mode="stroke" :width="18" :height="18" aria-hidden="true" />
          </span>
          <input
            v-model="filters.searchText"
            type="search"
            class="spreadsheet-app-window__search"
            :placeholder="props.wording.searchLabel"
            @input="emit('used')"
          />
        </label>
        <DibodevCompactSelect
          v-if="categoryNames.length > 0"
          class="@xl:w-52"
          :options="categoryOptions"
          :selectedValue="filters.categoryName"
          :accessibleLabel="categoryLabel"
          @update:selected-value="selectCategory"
        />
      </div>
    </div>

    <ul class="spreadsheet-app-window__lists">
      <li v-for="listKey in listKeys" :key="listKey" class="min-w-0">
        <button
          type="button"
          class="spreadsheet-app-window__list"
          :class="{ 'spreadsheet-app-window__list--selected': filters.listKey === listKey }"
          :aria-pressed="filters.listKey === listKey"
          @click="selectList(listKey)"
        >
          <span class="spreadsheet-app-window__list-label">{{ props.wording.listLabels[listKey] }}</span>
          <span
            class="spreadsheet-app-window__list-count"
            :class="{ 'spreadsheet-app-window__list-count--late': listKey === 'late' && rowCounts.late > 0 }"
            >{{ rowCounts[listKey] }}</span
          >
        </button>
      </li>
    </ul>

    <p v-if="personViewNote" class="bg-surface-tint px-4 py-3 text-sm leading-6 text-gray-100 sm:px-6">
      {{ personViewNote }}
    </p>

    <div
      v-if="visibleRows.length > 0"
      class="hidden items-center gap-x-5 px-6 pt-4 pb-1 text-[13px] leading-5 font-medium text-gray-100 @2xl:flex"
      aria-hidden="true"
    >
      <span class="min-w-0 flex-1 truncate pl-[30px]">{{ getColumnLabel(props.table.roles.title) }}</span>
      <span v-if="props.table.roles.person !== null" class="w-28 shrink-0 truncate">{{
        getColumnLabel(props.table.roles.person)
      }}</span>
      <span v-if="props.table.roles.date !== null" class="w-30 shrink-0 truncate">{{
        getColumnLabel(props.table.roles.date)
      }}</span>
      <span class="w-37 shrink-0 truncate">{{ props.wording.statusFieldLabel }}</span>
    </div>

    <ul v-if="visibleRows.length > 0">
      <DibodevSpreadsheetAppRow
        v-for="row in visibleRows"
        :key="row.key"
        :table="props.table"
        :row="row"
        :followUp="SpreadsheetAppUtils.getFollowUp(row, followUps)"
        :wording="props.wording"
        :daysLate="SpreadsheetAppUtils.countDaysLate(props.table, row, followUps, props.today)"
        :isNew="props.addedKeys.includes(row.key)"
        :isOpen="openRowKey === row.key"
        @toggle="toggleRow(row.key)"
        @update:status="(status: DibodevSpreadsheetRowStatus): void => updateStatus(row, status)"
        @update:comment="(comment: string): void => updateComment(row, comment)"
      />
    </ul>
    <p v-else class="px-6 py-14 text-center text-[15px] leading-6 text-gray-200">{{ props.wording.noMatchText }}</p>

    <button v-if="hasHiddenRows" type="button" class="spreadsheet-app-window__more" @click="showMoreRows">
      {{ props.wording.showMoreButton }}
      <DibodevIcon name="ChevronDown" mode="stroke" :width="16" :height="16" aria-hidden="true" />
    </button>

    <div
      class="border-accent-tint flex flex-col gap-3 border-t px-4 py-4 sm:px-6 @xl:flex-row @xl:items-center @xl:justify-between @xl:gap-6"
    >
      <p class="text-muted text-[13px] leading-5" aria-live="polite">
        {{ shownCountText }}<br />{{ props.wording.notSavedNote }}
      </p>
      <button type="button" class="spreadsheet-app-window__export" @click="exportFollowUp">
        <DibodevIcon name="Download" mode="stroke" :width="16" :height="16" aria-hidden="true" />
        {{ props.wording.exportButton }}
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType, Ref } from 'vue'
import type { DibodevSelectOption } from '~/core/types/DibodevSelect'
import type {
  DibodevSpreadsheetColumn,
  DibodevSpreadsheetRowStatus,
  DibodevSpreadsheetTable,
  DibodevSpreadsheetTableRow,
} from '~/core/types/DibodevSpreadsheet'
import type {
  DibodevSpreadsheetAppFilters,
  DibodevSpreadsheetAppWindowProps,
  DibodevSpreadsheetAppWording,
  DibodevSpreadsheetFollowUp,
  DibodevSpreadsheetFollowUps,
  DibodevSpreadsheetListKey,
} from '~/core/types/DibodevSpreadsheetApp'
import { computed, ref, watch } from 'vue'
import DibodevCompactSelect from '~/components/core/DibodevCompactSelect.vue'
import DibodevSpreadsheetAppRow from '~/components/spreadsheet-app/DibodevSpreadsheetAppRow.vue'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'
import { CsvTextUtils } from '~/core/utils/CsvTextUtils'
import { FileDownloadUtils } from '~/core/utils/FileDownloadUtils'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'
import { SPREADSHEET_LIST_KEYS, SpreadsheetAppUtils } from '~/core/utils/SpreadsheetAppUtils'
import { SpreadsheetCellUtils } from '~/core/utils/SpreadsheetCellUtils'

/** A spreadsheet shown as the web tool a team would share. The follow-ups stay when the next export replaces the table. */
const props: DibodevSpreadsheetAppWindowProps = defineProps({
  appName: {
    type: String as PropType<string>,
    required: true,
  },
  table: {
    type: Object as PropType<DibodevSpreadsheetTable>,
    required: true,
  },
  wording: {
    type: Object as PropType<DibodevSpreadsheetAppWording>,
    required: true,
  },
  today: {
    type: String as PropType<string>,
    required: true,
  },
  addedKeys: {
    type: Array as PropType<string[]>,
    default: (): string[] => [],
  },
  initialFollowUps: {
    type: Object as PropType<DibodevSpreadsheetFollowUps>,
    default: (): DibodevSpreadsheetFollowUps => ({}),
  },
})

const emit: {
  (event: 'used'): void
  (event: 'exported'): void
  (event: 'update:followUps', followUps: DibodevSpreadsheetFollowUps): void
} = defineEmits<{
  (event: 'used'): void
  (event: 'exported'): void
  (event: 'update:followUps', followUps: DibodevSpreadsheetFollowUps): void
}>()

const { locale } = useI18n()

const ROW_PAGE_SIZE: number = 50

/* REFS */
const followUps: Ref<DibodevSpreadsheetFollowUps> = ref({ ...props.initialFollowUps })
const filters: Ref<DibodevSpreadsheetAppFilters> = ref({
  listKey: 'all',
  personName: '',
  categoryName: '',
  searchText: '',
})
const openRowKey: Ref<string> = ref('')
/** Rows whose status has just changed: they stay in the list, even when they no longer belong to it, until it is opened again. */
const keptRowKeys: Ref<string[]> = ref([])
const shownRowLimit: Ref<number> = ref(ROW_PAGE_SIZE)

/* COMPUTED */
const personNames: ComputedRef<string[]> = computed((): string[] => getFilterValues(props.table.roles.person))
const categoryNames: ComputedRef<string[]> = computed((): string[] => getFilterValues(props.table.roles.category))
const categoryLabel: ComputedRef<string> = computed((): string => getColumnLabel(props.table.roles.category))
const personOptions: ComputedRef<DibodevSelectOption[]> = computed((): DibodevSelectOption[] => [
  { label: props.wording.everyoneLabel, value: '' },
  ...personNames.value.map((personName: string): DibodevSelectOption => ({ label: personName, value: personName })),
])
const categoryOptions: ComputedRef<DibodevSelectOption[]> = computed((): DibodevSelectOption[] => [
  {
    label: QuizTextUtils.fillTemplate(props.wording.allCategoriesTemplate, { column: categoryLabel.value }),
    value: '',
  },
  ...categoryNames.value.map(
    (categoryName: string): DibodevSelectOption => ({ label: formatCategory(categoryName), value: categoryName }),
  ),
])

const listKeys: ComputedRef<DibodevSpreadsheetListKey[]> = computed((): DibodevSpreadsheetListKey[] =>
  SPREADSHEET_LIST_KEYS.filter(
    (listKey: DibodevSpreadsheetListKey): boolean => listKey !== 'late' || props.table.isDateDeadline,
  ),
)

const filteredRows: ComputedRef<DibodevSpreadsheetTableRow[]> = computed((): DibodevSpreadsheetTableRow[] =>
  SpreadsheetAppUtils.filterRows(props.table, filters.value, locale.value),
)
const listedRows: ComputedRef<DibodevSpreadsheetTableRow[]> = computed((): DibodevSpreadsheetTableRow[] =>
  filteredRows.value.filter(
    (row: DibodevSpreadsheetTableRow): boolean =>
      isInList(filters.value.listKey, row) || keptRowKeys.value.includes(row.key),
  ),
)
const visibleRows: ComputedRef<DibodevSpreadsheetTableRow[]> = computed((): DibodevSpreadsheetTableRow[] =>
  listedRows.value.slice(0, shownRowLimit.value),
)
const hasHiddenRows: ComputedRef<boolean> = computed((): boolean => listedRows.value.length > visibleRows.value.length)

const rowCounts: ComputedRef<Record<DibodevSpreadsheetListKey, number>> = computed(
  (): Record<DibodevSpreadsheetListKey, number> => {
    const counts: Record<DibodevSpreadsheetListKey, number> = { all: 0, late: 0, todo: 0, inProgress: 0, done: 0 }

    for (const row of filteredRows.value) {
      for (const listKey of SPREADSHEET_LIST_KEYS) {
        counts[listKey] += isInList(listKey, row) ? 1 : 0
      }
    }
    return counts
  },
)

const personViewNote: ComputedRef<string> = computed((): string => {
  const { personName } = filters.value

  if (personName === '') {
    return ''
  }
  const personRows: DibodevSpreadsheetTableRow[] = SpreadsheetAppUtils.filterRows(
    props.table,
    { listKey: 'all', personName, categoryName: '', searchText: '' },
    locale.value,
  )

  return QuizTextUtils.fillTemplate(props.wording.personViewNoteTemplate, {
    person: personName,
    count: String(personRows.length),
    total: String(props.table.rows.length),
  })
})
const shownCountText: ComputedRef<string> = computed((): string =>
  QuizTextUtils.fillTemplate(props.wording.shownCountTemplate, {
    count: String(visibleRows.value.length),
    total: String(props.table.rows.length),
  }),
)

/* METHODS */
/**
 * Lists the values of the column that plays a part, to offer them as a filter.
 * @param {number | null} columnIndex - The column, null when no column plays the part.
 * @returns {string[]} Its values.
 */
function getFilterValues(columnIndex: number | null): string[] {
  return columnIndex === null ? [] : (props.table.columns[columnIndex]?.filterValues ?? [])
}

/**
 * Gives the title of a column of the file.
 * @param {number | null} columnIndex - The column, null when no column plays the part.
 * @returns {string} Its title, empty without a column.
 */
function getColumnLabel(columnIndex: number | null): string {
  return columnIndex === null ? '' : (props.table.columns[columnIndex]?.label ?? '')
}

/**
 * Writes a value of the category filter as the rows show it.
 * @param {string} categoryName - The value.
 * @returns {string} The text shown.
 */
function formatCategory(categoryName: string): string {
  const { category } = props.table.roles
  const column: DibodevSpreadsheetColumn | undefined = category === null ? undefined : props.table.columns[category]

  return column ? SpreadsheetCellUtils.toShownText(categoryName, column, locale.value) : categoryName
}

/**
 * Whether a row belongs to a list, with the follow-ups of the moment.
 * @param {DibodevSpreadsheetListKey} listKey - The list.
 * @param {DibodevSpreadsheetTableRow} row - The row.
 * @returns {boolean} True when it does.
 */
function isInList(listKey: DibodevSpreadsheetListKey, row: DibodevSpreadsheetTableRow): boolean {
  return SpreadsheetAppUtils.isInList(listKey, props.table, row, followUps.value, props.today)
}

/**
 * Shows one of the lists above the rows.
 * @param {DibodevSpreadsheetListKey} listKey - The list.
 * @returns {void}
 */
function selectList(listKey: DibodevSpreadsheetListKey): void {
  filters.value.listKey = listKey
  showFirstRows()
  emit('used')
}

/**
 * Opens the tool as one person sees it, or as the whole team does.
 * @param {string} personName - The person, empty for everyone.
 * @returns {void}
 */
function selectPerson(personName: string): void {
  filters.value.personName = personName
  emit('used')
}

/**
 * Keeps the rows of one category, or all of them.
 * @param {string} categoryName - The category, empty for all.
 * @returns {void}
 */
function selectCategory(categoryName: string): void {
  filters.value.categoryName = categoryName
  emit('used')
}

/**
 * Opens a row, or closes it when it is the open one.
 * @param {string} rowKey - The key of the row.
 * @returns {void}
 */
function toggleRow(rowKey: string): void {
  openRowKey.value = openRowKey.value === rowKey ? '' : rowKey
  emit('used')
}

/**
 * Records a change on a row, signed by the person whose view is open.
 * @param {DibodevSpreadsheetTableRow} row - The row.
 * @param {Partial<DibodevSpreadsheetFollowUp>} change - The status or the comment.
 * @returns {void}
 */
function recordChange(row: DibodevSpreadsheetTableRow, change: Partial<DibodevSpreadsheetFollowUp>): void {
  const followUp: DibodevSpreadsheetFollowUp = SpreadsheetAppUtils.getFollowUp(row, followUps.value)

  followUps.value = {
    ...followUps.value,
    [row.key]: {
      ...followUp,
      ...change,
      history: [
        {
          authorName: filters.value.personName || props.wording.selfAuthorName,
          timeLabel: new Intl.DateTimeFormat(locale.value, { hour: '2-digit', minute: '2-digit' }).format(new Date()),
          status: change.status ?? null,
        },
        ...followUp.history,
      ],
    },
  }
  emit('update:followUps', followUps.value)
  emit('used')
}

/**
 * Changes the status of a row.
 * @param {DibodevSpreadsheetTableRow} row - The row.
 * @param {DibodevSpreadsheetRowStatus} status - The new status.
 * @returns {void}
 */
function updateStatus(row: DibodevSpreadsheetTableRow, status: DibodevSpreadsheetRowStatus): void {
  keptRowKeys.value.push(row.key)
  recordChange(row, { status })
}

/**
 * Changes the comment of a row.
 * @param {DibodevSpreadsheetTableRow} row - The row.
 * @param {string} comment - The new comment.
 * @returns {void}
 */
function updateComment(row: DibodevSpreadsheetTableRow, comment: string): void {
  recordChange(row, { comment })
}

/**
 * Empties the filters whose value the new table no longer holds, since they would hide every row, and opens the list again.
 * @returns {void}
 */
function resetMissingFilters(): void {
  if (!personNames.value.includes(filters.value.personName)) {
    filters.value.personName = ''
  }
  if (!categoryNames.value.includes(filters.value.categoryName)) {
    filters.value.categoryName = ''
  }
  if (!listKeys.value.includes(filters.value.listKey)) {
    filters.value.listKey = 'all'
  }
  showFirstRows()
}

/**
 * Opens the list again: its first rows, without those that left it.
 * @returns {void}
 */
function showFirstRows(): void {
  shownRowLimit.value = ROW_PAGE_SIZE
  keptRowKeys.value = []
}

/**
 * Shows the next rows of a long list.
 * @returns {void}
 */
function showMoreRows(): void {
  shownRowLimit.value += ROW_PAGE_SIZE
}

/**
 * Downloads the whole table with its statuses and comments, in a CSV file Excel opens.
 * @returns {void}
 */
function exportFollowUp(): void {
  const rows: string[][] = SpreadsheetAppUtils.buildExportRows(
    props.table,
    followUps.value,
    props.wording,
    locale.value,
  )

  FileDownloadUtils.downloadText(
    CsvTextUtils.stringify(rows, locale.value === 'en' ? ',' : ';'),
    `${props.wording.exportFileName}.csv`,
    'text/csv',
  )
  emit('exported')
}

watch((): DibodevSpreadsheetTable => props.table, resetMissingFilters)
watch(filters, showFirstRows, { deep: true })
</script>

<style scoped>
.spreadsheet-app-window__search {
  appearance: none;
  background-color: var(--color-gray-900);
  border: 1px solid var(--color-gray-300);
  border-radius: 8px;
  color: var(--color-gray-100);
  font-size: 16px;
  height: 44px;
  padding: 0 12px 0 38px;
  transition: border-color 0.15s ease;
  width: 100%;
}

.spreadsheet-app-window__search:hover {
  border-color: var(--color-gray-400);
}

.spreadsheet-app-window__search:focus {
  border-color: var(--color-primary);
  outline: none;
}

.spreadsheet-app-window__lists {
  border-bottom: 1px solid var(--color-accent-tint);
  display: grid;
  grid-auto-columns: minmax(0, auto);
  grid-auto-flow: column;
  justify-content: space-between;
  padding: 0 12px;
}

.spreadsheet-app-window__list {
  align-items: center;
  border-bottom: 2px solid transparent;
  color: var(--color-gray-200);
  cursor: pointer;
  display: flex;
  flex-direction: column-reverse;
  gap: 2px;
  margin-bottom: -1px;
  min-height: 56px;
  min-width: 44px;
  padding: 6px 4px 8px;
  transition: color 0.15s ease;
  width: 100%;
}

.spreadsheet-app-window__list:hover {
  color: var(--color-primary);
}

.spreadsheet-app-window__list:focus-visible {
  border-radius: 6px;
  outline: 2px solid var(--color-primary);
  outline-offset: -2px;
}

.spreadsheet-app-window__list--selected {
  border-bottom-color: var(--color-primary);
  color: var(--color-gray-100);
}

.spreadsheet-app-window__list-label {
  font-size: 12px;
  line-height: 16px;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.spreadsheet-app-window__list-count {
  color: var(--color-gray-100);
  font-size: 17px;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  line-height: 24px;
}

.spreadsheet-app-window__list-count--late {
  color: #b42318;
}

.spreadsheet-app-window__more {
  align-items: center;
  border-top: 1px solid var(--color-accent-tint);
  color: var(--color-primary);
  cursor: pointer;
  display: flex;
  font-size: 15px;
  font-weight: 500;
  gap: 8px;
  justify-content: center;
  min-height: 52px;
  transition: background-color 0.15s ease;
  width: 100%;
}

.spreadsheet-app-window__more:hover {
  background-color: var(--color-surface-tint);
}

.spreadsheet-app-window__more:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: -2px;
}

.spreadsheet-app-window__export {
  align-items: center;
  border-radius: 6px;
  color: var(--color-primary);
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  font-size: 15px;
  font-weight: 500;
  gap: 8px;
  min-height: 44px;
  transition: color 0.15s ease;
  width: fit-content;
}

.spreadsheet-app-window__export:hover {
  color: var(--color-primary-dark);
}

.spreadsheet-app-window__export:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

@media (min-width: 640px) {
  .spreadsheet-app-window__search {
    font-size: 15px;
  }
}

@container (min-width: 36rem) {
  .spreadsheet-app-window__lists {
    display: flex;
    gap: 24px;
    justify-content: flex-start;
    padding: 0 24px;
  }

  .spreadsheet-app-window__list {
    flex-direction: row;
    gap: 8px;
    min-height: 48px;
    padding: 4px 0;
  }

  .spreadsheet-app-window__list-label {
    font-size: 15px;
    font-weight: 500;
    line-height: 24px;
  }

  .spreadsheet-app-window__list-count {
    background-color: var(--color-surface-tint);
    border-radius: 999px;
    color: var(--color-gray-200);
    font-size: 13px;
    line-height: 22px;
    min-width: 26px;
    padding: 0 8px;
    text-align: center;
  }

  .spreadsheet-app-window__list-count--late {
    background-color: #fdecea;
    color: #b42318;
  }
}
</style>
