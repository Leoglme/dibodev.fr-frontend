<template>
  <li class="border-accent-tint border-t first:border-t-0" :class="{ 'bg-surface-tint': props.isOpen }">
    <div class="spreadsheet-app-row__cells">
      <button
        type="button"
        class="spreadsheet-app-row__opener"
        :aria-expanded="props.isOpen"
        :aria-controls="detailId"
        @click="emit('toggle')"
      >
        <DibodevIcon
          name="ChevronDown"
          mode="stroke"
          :width="18"
          :height="18"
          class="text-muted shrink-0 transition-transform"
          :class="props.isOpen ? '' : '-rotate-90'"
          aria-hidden="true"
        />
        <span class="grid min-w-0">
          <span class="flex min-w-0 items-center gap-2">
            <span class="spreadsheet-app-row__title">{{ titleText }}</span>
            <span v-if="props.isNew" class="spreadsheet-app-row__new">{{ props.wording.newRowLabel }}</span>
          </span>
          <span class="text-muted truncate text-[13px] leading-5">
            {{ textUnderTitle
            }}<span v-if="personText" class="@2xl:hidden">{{ textUnderTitle ? ' · ' : '' }}{{ personText }}</span>
          </span>
        </span>
      </button>

      <p
        v-if="props.table.roles.person !== null"
        class="hidden w-28 shrink-0 truncate text-sm text-gray-100 @2xl:block"
      >
        {{ personText }}
      </p>
      <p v-if="props.table.roles.date !== null" class="spreadsheet-app-row__date">
        <span class="text-gray-100 tabular-nums">{{ dateText }}</span>
        <span v-if="props.daysLate > 0" class="font-medium text-[#b42318]">{{ lateText }}</span>
      </p>
      <label class="spreadsheet-app-row__status">
        <span class="sr-only">{{ props.wording.statusFieldLabel }} : {{ titleText }}</span>
        <DibodevSpreadsheetStatusMark
          class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
          :status="props.followUp.status"
        />
        <select
          class="spreadsheet-app-row__status-field"
          :class="`spreadsheet-app-row__status-field--${props.followUp.status}`"
          @change="onStatusChange"
        >
          <option v-for="status in STATUSES" :key="status" :value="status" :selected="status === props.followUp.status">
            {{ props.wording.statusLabels[status] }}
          </option>
        </select>
      </label>
    </div>

    <div
      v-if="props.isOpen"
      :id="detailId"
      class="grid gap-6 px-4 pt-1 pb-6 sm:px-6 @2xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] @2xl:gap-8 @2xl:pl-[54px]"
    >
      <dl class="grid grid-cols-2 content-start gap-x-6 gap-y-3.5 @3xl:grid-cols-3">
        <div v-for="cell in detailCells" :key="cell.label" class="grid min-w-0 content-start">
          <dt class="text-muted text-[13px] leading-5">{{ cell.label }}</dt>
          <dd class="text-[15px] leading-6 wrap-anywhere text-gray-100">{{ cell.text }}</dd>
        </div>
      </dl>
      <div class="grid content-start gap-5">
        <label class="grid gap-1.5">
          <span class="text-sm leading-6 font-medium text-gray-100">{{ props.wording.commentLabel }}</span>
          <textarea
            rows="2"
            class="spreadsheet-app-row__comment"
            :value="props.followUp.comment"
            :placeholder="props.wording.commentPlaceholder"
            @change="onCommentChange"
          />
        </label>
        <div class="grid gap-1.5">
          <p class="text-sm leading-6 font-medium text-gray-100">{{ props.wording.historyTitle }}</p>
          <ul v-if="props.followUp.history.length > 0" class="grid gap-2">
            <li
              v-for="(entry, entryIndex) in props.followUp.history"
              :key="entryIndex"
              class="flex items-start gap-2 text-sm leading-5"
            >
              <DibodevSpreadsheetStatusMark v-if="entry.status" class="mt-0.5" :status="entry.status" />
              <DibodevIcon
                v-else
                name="MessageCircle"
                mode="stroke"
                :width="16"
                :height="16"
                class="text-muted mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span class="text-gray-200">
                <span class="font-medium text-gray-100">{{ entry.authorName }}</span
                >, {{ entry.status ? props.wording.statusLabels[entry.status] : props.wording.commentChangedLabel }}
              </span>
              <span class="text-muted ml-auto shrink-0 text-[13px]">{{ entry.timeLabel }}</span>
            </li>
          </ul>
          <p v-else class="text-muted text-sm leading-6">{{ props.wording.emptyHistoryText }}</p>
        </div>
      </div>
    </div>
  </li>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType } from 'vue'
import type {
  DibodevSpreadsheetColumn,
  DibodevSpreadsheetRowStatus,
  DibodevSpreadsheetTable,
  DibodevSpreadsheetTableRow,
} from '~/core/types/DibodevSpreadsheet'
import type {
  DibodevSpreadsheetAppRowProps,
  DibodevSpreadsheetAppWording,
  DibodevSpreadsheetDetailCell,
  DibodevSpreadsheetFollowUp,
} from '~/core/types/DibodevSpreadsheetApp'
import { computed, useId } from 'vue'
import DibodevSpreadsheetStatusMark from '~/components/spreadsheet-app/DibodevSpreadsheetStatusMark.vue'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'
import { SpreadsheetCellUtils } from '~/core/utils/SpreadsheetCellUtils'

/** A row of the web tool: what it is about, its date, its status; opened, every column of the file, the comment and the history. */
const props: DibodevSpreadsheetAppRowProps = defineProps({
  table: {
    type: Object as PropType<DibodevSpreadsheetTable>,
    required: true,
  },
  row: {
    type: Object as PropType<DibodevSpreadsheetTableRow>,
    required: true,
  },
  followUp: {
    type: Object as PropType<DibodevSpreadsheetFollowUp>,
    required: true,
  },
  wording: {
    type: Object as PropType<DibodevSpreadsheetAppWording>,
    required: true,
  },
  daysLate: {
    type: Number as PropType<number>,
    default: 0,
  },
  isNew: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
  isOpen: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
})

const emit: {
  (event: 'toggle'): void
  (event: 'update:status', status: DibodevSpreadsheetRowStatus): void
  (event: 'update:comment', comment: string): void
} = defineEmits<{
  (event: 'toggle'): void
  (event: 'update:status', status: DibodevSpreadsheetRowStatus): void
  (event: 'update:comment', comment: string): void
}>()

const { locale } = useI18n()
const detailId: string = useId()

const STATUSES: DibodevSpreadsheetRowStatus[] = ['todo', 'inProgress', 'done']

/* COMPUTED */
const referenceText: ComputedRef<string> = computed((): string =>
  props.table.keyColumnIndexes
    .map((columnIndex: number): string => props.row.cells[columnIndex] ?? '')
    .filter((cell: string): boolean => cell !== '')
    .join(' / '),
)
const titleText: ComputedRef<string> = computed(
  (): string => formatCell(props.table.roles.title) || referenceText.value || (props.row.cells.find(Boolean) ?? ''),
)
const personText: ComputedRef<string> = computed((): string => formatCell(props.table.roles.person))
const dateText: ComputedRef<string> = computed((): string => formatCell(props.table.roles.date))
const lateText: ComputedRef<string> = computed((): string =>
  QuizTextUtils.fillTemplate(props.wording.lateTemplate, { count: String(props.daysLate) }),
)

const textUnderTitle: ComputedRef<string> = computed((): string => {
  const { subtitle, category } = props.table.roles
  const isCategoryCheckbox: boolean =
    category !== null && SpreadsheetCellUtils.isCheckbox(props.row.cells[category] ?? '')

  return [referenceText.value, formatCell(subtitle), isCategoryCheckbox ? '' : formatCell(category)]
    .filter((text: string): boolean => text !== '' && text !== titleText.value)
    .join(' · ')
})

const detailCells: ComputedRef<DibodevSpreadsheetDetailCell[]> = computed((): DibodevSpreadsheetDetailCell[] =>
  props.table.columns
    .map(
      (column: DibodevSpreadsheetColumn, index: number): DibodevSpreadsheetDetailCell => ({
        label: column.label,
        text: formatCell(index),
      }),
    )
    .filter((cell: DibodevSpreadsheetDetailCell): boolean => cell.text !== ''),
)

/* METHODS */
/**
 * Writes the cell of a column in the language of the page.
 * @param {number | null} columnIndex - The column, null when no column plays the part.
 * @returns {string} The text, empty without a column.
 */
function formatCell(columnIndex: number | null): string {
  if (columnIndex === null) {
    return ''
  }
  const column: DibodevSpreadsheetColumn | undefined = props.table.columns[columnIndex]

  return column ? SpreadsheetCellUtils.toShownText(props.row.cells[columnIndex] ?? '', column, locale.value) : ''
}

/**
 * Hands the status chosen to the parent.
 * @param {Event} event - The change event of the select.
 * @returns {void}
 */
function onStatusChange(event: Event): void {
  const status: DibodevSpreadsheetRowStatus | undefined = STATUSES.find(
    (knownStatus: DibodevSpreadsheetRowStatus): boolean => knownStatus === (event.target as HTMLSelectElement).value,
  )

  if (status) {
    emit('update:status', status)
  }
}

/**
 * Hands the comment to the parent once the field is left.
 * @param {Event} event - The change event of the text area.
 * @returns {void}
 */
function onCommentChange(event: Event): void {
  emit('update:comment', (event.target as HTMLTextAreaElement).value.trim())
}
</script>

<style scoped>
.spreadsheet-app-row__cells {
  align-items: center;
  display: grid;
  gap: 8px;
  grid-template-columns: minmax(0, 1fr) 9.25rem;
  padding: 12px 16px;
}

.spreadsheet-app-row__opener {
  align-items: center;
  border-radius: 8px;
  cursor: pointer;
  display: grid;
  gap: 12px;
  grid-column: 1 / -1;
  grid-template-columns: 18px minmax(0, 1fr);
  min-height: 44px;
  min-width: 0;
  text-align: left;
}

.spreadsheet-app-row__opener:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.spreadsheet-app-row__title {
  color: var(--color-gray-100);
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.15s ease;
  white-space: nowrap;
}

.spreadsheet-app-row__opener:hover .spreadsheet-app-row__title {
  color: var(--color-primary);
}

.spreadsheet-app-row__new {
  background-color: #e4f8ec;
  border-radius: 999px;
  color: #047857;
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  padding: 0 8px;
}

.spreadsheet-app-row__date {
  display: grid;
  font-size: 14px;
  line-height: 20px;
  padding-left: 30px;
}

.spreadsheet-app-row__status {
  grid-column: 2;
  position: relative;
}

.spreadsheet-app-row__status-field {
  appearance: none;
  background-color: var(--color-gray-900);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%2366665f' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-position: right 10px center;
  background-repeat: no-repeat;
  border: 1px solid var(--color-gray-300);
  border-radius: 999px;
  color: var(--color-gray-100);
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  height: 40px;
  padding: 0 30px 0 36px;
  text-overflow: ellipsis;
  transition: border-color 0.15s ease;
  width: 100%;
}

.spreadsheet-app-row__status-field:hover {
  border-color: var(--color-primary);
}

.spreadsheet-app-row__status-field:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.spreadsheet-app-row__status-field option {
  background-color: var(--color-gray-900);
  color: var(--color-gray-100);
}

.spreadsheet-app-row__status-field--inProgress {
  background-color: #fdf1dc;
  border-color: transparent;
  color: #8a4b08;
}

.spreadsheet-app-row__status-field--done {
  background-color: #e4f8ec;
  border-color: transparent;
  color: #065f46;
}

.spreadsheet-app-row__comment {
  background-color: var(--color-gray-900);
  border: 1px solid var(--color-gray-400);
  border-radius: 8px;
  color: var(--color-gray-100);
  font-size: 16px;
  line-height: 24px;
  padding: 8px 12px;
  resize: vertical;
  width: 100%;
}

.spreadsheet-app-row__comment:focus {
  border-color: var(--color-primary);
  outline: none;
}

@container (min-width: 42rem) {
  .spreadsheet-app-row__cells {
    display: flex;
    gap: 20px;
    padding: 12px 24px;
  }

  .spreadsheet-app-row__opener {
    flex: 1 1 0;
  }

  .spreadsheet-app-row__date {
    flex-shrink: 0;
    padding-left: 0;
    width: 7.5rem;
  }

  .spreadsheet-app-row__status {
    flex-shrink: 0;
    width: 9.25rem;
  }

  .spreadsheet-app-row__comment {
    font-size: 15px;
  }
}
</style>
