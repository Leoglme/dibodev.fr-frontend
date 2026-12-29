<template>
  <div class="grid gap-4">
    <div class="grid gap-1">
      <h3 class="text-base leading-6 font-medium text-gray-100">{{ props.wording.title }}</h3>
      <p class="text-sm leading-6 text-gray-200">{{ props.wording.text }}</p>
    </div>
    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
      <label v-if="props.sheetNames.length > 1" class="grid min-w-0 gap-1">
        <span class="text-sm leading-5 text-gray-200">{{ props.wording.sheetLabel }}</span>
        <DibodevCompactSelect
          :options="sheetOptions"
          :selectedValue="props.selectedSheetName"
          @update:selected-value="emit('update:sheet', $event)"
        />
      </label>
      <label v-for="setting in roleSettings" :key="setting.role" class="grid min-w-0 gap-1">
        <span class="text-sm leading-5 text-gray-200">{{ props.wording.roleLabels[setting.role] }}</span>
        <DibodevCompactSelect
          :options="setting.options"
          :selectedValue="String(props.table.roles[setting.role] ?? '')"
          @update:selected-value="(value: string): void => selectColumn(setting.role, value)"
        />
      </label>
    </div>
    <label v-if="props.table.roles.date !== null" class="flex cursor-pointer items-start gap-2.5">
      <input
        type="checkbox"
        class="accent-primary mt-1 h-4 w-4 shrink-0 cursor-pointer"
        :checked="props.table.isDateDeadline"
        @change="emit('update:deadline', !props.table.isDateDeadline)"
      />
      <span class="text-[15px] leading-6 text-gray-100">{{ props.wording.deadlineLabel }}</span>
    </label>
  </div>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType } from 'vue'
import type { DibodevSelectOption } from '~/core/types/DibodevSelect'
import type {
  DibodevSpreadsheetColumn,
  DibodevSpreadsheetColumnRole,
  DibodevSpreadsheetTable,
} from '~/core/types/DibodevSpreadsheet'
import type {
  DibodevSpreadsheetColumnSettingsProps,
  DibodevSpreadsheetColumnSettingsWording,
  DibodevSpreadsheetRoleSetting,
} from '~/core/types/DibodevSpreadsheetApp'
import { computed } from 'vue'
import DibodevCompactSelect from '~/components/core/DibodevCompactSelect.vue'

/** Choice of the sheet and of the part each column plays, once the tool has guessed them. */
const props: DibodevSpreadsheetColumnSettingsProps = defineProps({
  table: {
    type: Object as PropType<DibodevSpreadsheetTable>,
    required: true,
  },
  sheetNames: {
    type: Array as PropType<string[]>,
    required: true,
  },
  selectedSheetName: {
    type: String as PropType<string>,
    required: true,
  },
  wording: {
    type: Object as PropType<DibodevSpreadsheetColumnSettingsWording>,
    required: true,
  },
})

const emit: {
  (event: 'update:sheet', sheetName: string): void
  (event: 'update:role', role: DibodevSpreadsheetColumnRole, columnIndex: number | null): void
  (event: 'update:deadline', isDeadline: boolean): void
} = defineEmits<{
  (event: 'update:sheet', sheetName: string): void
  (event: 'update:role', role: DibodevSpreadsheetColumnRole, columnIndex: number | null): void
  (event: 'update:deadline', isDeadline: boolean): void
}>()

const COLUMN_RULES_BY_ROLE: Record<DibodevSpreadsheetColumnRole, (column: DibodevSpreadsheetColumn) => boolean> = {
  title: (): boolean => true,
  subtitle: (): boolean => true,
  person: canBeFilter,
  category: canBeFilter,
  date: (column: DibodevSpreadsheetColumn): boolean => column.kind === 'date',
}
const ROLES: DibodevSpreadsheetColumnRole[] = ['title', 'subtitle', 'person', 'category', 'date']

/* COMPUTED */
const sheetOptions: ComputedRef<DibodevSelectOption[]> = computed((): DibodevSelectOption[] =>
  props.sheetNames.map((sheetName: string): DibodevSelectOption => ({ label: sheetName, value: sheetName })),
)

const roleSettings: ComputedRef<DibodevSpreadsheetRoleSetting[]> = computed((): DibodevSpreadsheetRoleSetting[] =>
  ROLES.flatMap((role: DibodevSpreadsheetColumnRole): DibodevSpreadsheetRoleSetting[] => {
    const columnOptions: DibodevSelectOption[] = props.table.columns.flatMap(
      (column: DibodevSpreadsheetColumn, index: number): DibodevSelectOption[] =>
        COLUMN_RULES_BY_ROLE[role](column) ? [{ label: column.label, value: index }] : [],
    )

    if (columnOptions.length === 0) {
      return []
    }
    return [
      {
        role,
        options:
          role === 'title' ? columnOptions : [{ label: props.wording.noColumnLabel, value: '' }, ...columnOptions],
      },
    ]
  }),
)

/* METHODS */
/**
 * Whether the rows can be sorted out by the values of a column: few of them, and no dates.
 * @param {DibodevSpreadsheetColumn} column - The column.
 * @returns {boolean} True for a possible filter.
 */
function canBeFilter(column: DibodevSpreadsheetColumn): boolean {
  return column.kind !== 'date' && column.filterValues.length > 0
}

/**
 * Hands the column chosen for a part to the parent.
 * @param {DibodevSpreadsheetColumnRole} role - The part.
 * @param {string} columnIndex - The index of the column, empty for none.
 * @returns {void}
 */
function selectColumn(role: DibodevSpreadsheetColumnRole, columnIndex: string): void {
  emit('update:role', role, columnIndex === '' ? null : Number(columnIndex))
}
</script>
