<template>
  <section :id="props.anchorId" class="px-6 py-20 sm:px-8 lg:py-28" :class="toneClass" data-aos="fade-up">
    <div class="max-w-site mx-auto grid w-full gap-10 lg:gap-12">
      <DibodevSectionHeading :eyebrow="props.eyebrow" :title="props.title" :intro="props.intro" align="center" />

      <div class="hidden overflow-hidden rounded-2xl border border-gray-300 bg-white md:block">
        <table class="w-full border-collapse text-left">
          <thead>
            <tr class="border-b border-gray-300">
              <th scope="col" class="text-muted w-[26%] px-6 py-4 text-xs font-medium tracking-[0.08em] uppercase">
                {{ props.rowHeadingLabel }}
              </th>
              <th
                v-for="columnLabel in props.columnLabels"
                :key="columnLabel"
                scope="col"
                class="text-muted px-6 py-4 text-xs font-medium tracking-[0.08em] uppercase"
              >
                {{ columnLabel }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in props.rows"
              :key="row.label"
              class="border-b border-gray-300 last:border-b-0"
              :class="{ 'bg-surface-tint': row.isTotal }"
            >
              <th scope="row" class="px-6 py-4 align-top text-[15px] leading-6 font-medium text-gray-100">
                {{ row.label }}
              </th>
              <td
                v-for="(cell, cellIndex) in row.cells"
                :key="`${row.label}-${cellIndex}`"
                class="px-6 py-4 align-top text-[15px] leading-6 tabular-nums"
                :class="row.isTotal ? 'font-medium text-gray-100' : 'text-gray-200'"
              >
                <span class="block">{{ cell.text }}</span>
                <span v-if="cell.note" class="text-muted block text-sm leading-6 font-normal">{{ cell.note }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul class="grid gap-3 md:hidden">
        <li
          v-for="row in props.rows"
          :key="`card-${row.label}`"
          class="grid gap-3 rounded-2xl border border-gray-300 p-5"
          :class="row.isTotal ? 'bg-surface-tint' : 'bg-white'"
        >
          <p class="text-base font-medium text-gray-100">{{ row.label }}</p>
          <dl class="grid gap-2">
            <div
              v-for="(cell, cellIndex) in row.cells"
              :key="`card-${row.label}-${cellIndex}`"
              class="grid grid-cols-[2fr_3fr] gap-x-4"
            >
              <dt class="text-muted text-sm leading-6">{{ props.columnLabels[cellIndex] }}</dt>
              <dd class="text-sm leading-6 text-gray-200 tabular-nums">
                <span class="block">{{ cell.text }}</span>
                <span v-if="cell.note" class="text-muted block">{{ cell.note }}</span>
              </dd>
            </div>
          </dl>
        </li>
      </ul>

      <slot name="footer" />
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType } from 'vue'
import type { DibodevDataTableRow, DibodevDataTableSectionProps } from '~/core/types/DibodevDataTableSection'
import type { DibodevSectionTone } from '~/core/types/DibodevSectionTone'
import { computed } from 'vue'
import DibodevSectionHeading from '~/components/sections/DibodevSectionHeading.vue'
import { SECTION_TONE_CLASSES } from '~/core/constants/sectionTone'

/** A table with any number of text columns (dates by zone, days by month): a real table on wide screens, one card per row on a phone. */
const props: DibodevDataTableSectionProps = defineProps({
  anchorId: {
    type: String as PropType<string>,
    default: 'data-table',
  },
  eyebrow: {
    type: String as PropType<string>,
    default: '',
  },
  title: {
    type: String as PropType<string>,
    required: true,
  },
  intro: {
    type: String as PropType<string>,
    default: '',
  },
  rowHeadingLabel: {
    type: String as PropType<string>,
    required: true,
  },
  columnLabels: {
    type: Array as PropType<string[]>,
    required: true,
  },
  rows: {
    type: Array as PropType<DibodevDataTableRow[]>,
    required: true,
  },
  tone: {
    type: String as PropType<DibodevSectionTone>,
    default: 'white',
  },
})

const toneClass: ComputedRef<string> = computed((): string => SECTION_TONE_CLASSES[props.tone])
</script>
