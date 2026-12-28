<template>
  <section :id="props.anchorId" class="px-6 py-20 sm:px-8 lg:py-28" :class="toneClass" data-aos="fade-up">
    <div class="max-w-site mx-auto grid w-full gap-10 lg:gap-12">
      <DibodevSectionHeading :eyebrow="props.eyebrow" :title="props.title" :intro="props.intro" align="center" />

      <div class="grid items-start gap-10 lg:grid-cols-2 lg:gap-x-8">
        <div v-for="(group, groupIndex) in props.groups" :key="group.title" class="grid min-w-0 gap-4">
          <h3 :id="buildGroupTitleId(groupIndex)" class="text-lg leading-7 font-medium text-gray-100">
            {{ group.title }}
          </h3>
          <div class="overflow-hidden rounded-2xl border border-gray-300 bg-white">
            <table class="w-full border-collapse text-left" :aria-labelledby="buildGroupTitleId(groupIndex)">
              <thead>
                <tr class="text-muted border-b border-gray-300 text-xs">
                  <th scope="col" class="py-3 pr-2 pl-4 font-medium sm:pl-6">{{ props.weekColumnLabel }}</th>
                  <th scope="col" class="px-2 py-3 font-medium">{{ props.datesColumnLabel }}</th>
                  <th scope="col" class="w-[34%] py-3 pr-4 pl-2 font-medium sm:pr-6">
                    {{ props.holidaysColumnLabel }}
                  </th>
                </tr>
              </thead>
              <tbody class="text-sm leading-6 tabular-nums">
                <tr
                  v-for="row in group.rows"
                  :key="row.weekNumber"
                  class="border-b border-gray-300 align-top last:border-b-0"
                >
                  <th scope="row" class="py-2.5 pr-2 pl-4 font-medium text-gray-100 sm:pl-6">{{ row.weekNumber }}</th>
                  <td class="px-2 py-2.5 text-gray-200">{{ row.dates }}</td>
                  <td class="py-2.5 pr-4 pl-2 text-gray-200 sm:pr-6">
                    <span v-for="holiday in row.holidays" :key="holiday.day" class="block">
                      {{ holiday.name }} <span class="text-muted block text-[13px] leading-5">{{ holiday.day }}</span>
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <slot name="footer" />
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType } from 'vue'
import type { DibodevSectionTone } from '~/core/types/DibodevSectionTone'
import type { DibodevWeekCalendarGroup, DibodevWeekCalendarSectionProps } from '~/core/types/DibodevWeekCalendarSection'
import { computed } from 'vue'
import DibodevSectionHeading from '~/components/sections/DibodevSectionHeading.vue'
import { SECTION_TONE_CLASSES } from '~/core/constants/sectionTone'

/** Numbered weeks in several short tables; it stays a table on phones, where 52 cards would be too long. */
const props: DibodevWeekCalendarSectionProps = defineProps({
  anchorId: {
    type: String as PropType<string>,
    required: true,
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
  weekColumnLabel: {
    type: String as PropType<string>,
    required: true,
  },
  datesColumnLabel: {
    type: String as PropType<string>,
    required: true,
  },
  holidaysColumnLabel: {
    type: String as PropType<string>,
    required: true,
  },
  groups: {
    type: Array as PropType<DibodevWeekCalendarGroup[]>,
    required: true,
  },
  tone: {
    type: String as PropType<DibodevSectionTone>,
    default: 'white',
  },
})

const toneClass: ComputedRef<string> = computed((): string => SECTION_TONE_CLASSES[props.tone])

/**
 * Builds the id that links a table to its title.
 * @param {number} groupIndex - Position of the group in the section.
 * @returns {string} The id of the group title.
 */
function buildGroupTitleId(groupIndex: number): string {
  return `${props.anchorId}-group-${groupIndex + 1}`
}
</script>
