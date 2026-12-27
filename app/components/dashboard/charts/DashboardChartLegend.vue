<template>
  <ul class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-200">
    <li v-for="item in props.series" :key="item.label" class="inline-flex items-center gap-1.5">
      <span class="h-2.5 w-2.5 shrink-0 rounded-[3px]" :style="{ background: item.color }" aria-hidden="true" />
      {{ item.label }}
    </li>
  </ul>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type { DashboardChartLegendProps } from '~/core/types/DashboardChartLegend'
import type { DashboardSeriesChartSeries } from '~/core/types/DashboardSeriesChart'

/** Names the series of a chart next to their colour swatch. */
const props: DashboardChartLegendProps = defineProps({
  series: {
    type: Array as PropType<DashboardSeriesChartSeries[]>,
    required: true,
  },
})
</script>
