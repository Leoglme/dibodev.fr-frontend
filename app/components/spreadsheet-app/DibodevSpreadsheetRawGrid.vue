<template>
  <figure class="overflow-hidden rounded-xl border border-gray-400 bg-white">
    <div class="spreadsheet-raw-grid__scroller" tabindex="0" role="region" :aria-label="props.label">
      <table class="spreadsheet-raw-grid">
        <thead aria-hidden="true">
          <tr>
            <td class="spreadsheet-raw-grid__corner" />
            <td v-for="(_, columnIndex) in props.headers" :key="columnIndex" class="spreadsheet-raw-grid__letter">
              {{ SpreadsheetTableUtils.buildColumnLetters(columnIndex) }}
            </td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="spreadsheet-raw-grid__row-number" aria-hidden="true">1</td>
            <th v-for="header in props.headers" :key="header" scope="col">{{ header }}</th>
          </tr>
          <tr
            v-for="(row, rowIndex) in props.rows"
            :key="rowIndex"
            :class="{ 'spreadsheet-raw-grid__row--highlighted': props.highlightedRowIndexes.includes(rowIndex) }"
          >
            <td class="spreadsheet-raw-grid__row-number" aria-hidden="true">{{ rowIndex + 2 }}</td>
            <td v-for="(cell, columnIndex) in row" :key="columnIndex">{{ cell }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="flex h-8 items-stretch border-t border-gray-300 bg-gray-700 pl-10 text-xs" aria-hidden="true">
      <span class="spreadsheet-raw-grid__tab">{{ props.sheetName }}</span>
    </div>
  </figure>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type { DibodevSpreadsheetRawGridProps } from '~/core/types/DibodevSpreadsheetApp'
import { SpreadsheetTableUtils } from '~/core/utils/SpreadsheetTableUtils'

/** A file as a spreadsheet shows it: column letters, row numbers, codes; scrolls sideways inside its frame. */
const props: DibodevSpreadsheetRawGridProps = defineProps({
  sheetName: {
    type: String as PropType<string>,
    required: true,
  },
  label: {
    type: String as PropType<string>,
    required: true,
  },
  headers: {
    type: Array as PropType<string[]>,
    required: true,
  },
  rows: {
    type: Array as PropType<string[][]>,
    required: true,
  },
  highlightedRowIndexes: {
    type: Array as PropType<number[]>,
    default: (): number[] => [],
  },
})
</script>

<style scoped>
.spreadsheet-raw-grid__scroller {
  overflow-x: auto;
  overscroll-behavior-x: contain;
}

.spreadsheet-raw-grid__scroller:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: -2px;
}

.spreadsheet-raw-grid {
  border-collapse: collapse;
  color: var(--color-gray-100);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  line-height: 16px;
  white-space: nowrap;
}

.spreadsheet-raw-grid td,
.spreadsheet-raw-grid th {
  border-right: 1px solid var(--color-gray-300);
  border-bottom: 1px solid var(--color-gray-300);
  font-weight: 400;
  padding: 5px 8px;
  text-align: left;
}

.spreadsheet-raw-grid .spreadsheet-raw-grid__corner,
.spreadsheet-raw-grid .spreadsheet-raw-grid__letter,
.spreadsheet-raw-grid .spreadsheet-raw-grid__row-number {
  background-color: var(--color-gray-700);
  color: var(--color-muted);
  text-align: center;
}

.spreadsheet-raw-grid .spreadsheet-raw-grid__corner,
.spreadsheet-raw-grid .spreadsheet-raw-grid__row-number {
  left: 0;
  min-width: 34px;
  position: sticky;
}

.spreadsheet-raw-grid__row--highlighted td {
  background-color: #e4f8ec;
}

.spreadsheet-raw-grid__tab {
  align-items: center;
  background-color: var(--color-gray-900);
  border-bottom: 2px solid #047857;
  display: inline-flex;
  font-weight: 500;
  padding: 0 14px;
}
</style>
