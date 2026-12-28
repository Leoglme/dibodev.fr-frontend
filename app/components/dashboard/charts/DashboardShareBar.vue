<template>
  <div class="flex flex-col gap-3.5">
    <div class="flex h-7 w-full gap-0.5" role="img" :aria-label="props.description">
      <span
        v-for="segment in props.segments"
        :key="segment.label"
        class="flex min-w-1.5 items-center justify-center overflow-hidden text-xs font-medium text-white tabular-nums first:rounded-l-md last:rounded-r-md"
        :style="{ flex: `${segment.percent} 1 0%`, background: segment.color }"
      >
        <span v-if="segment.percent >= MINIMUM_LABELLED_PERCENT">{{ segment.percent }}&nbsp;%</span>
      </span>
    </div>
    <ul class="flex flex-col gap-2">
      <li v-for="segment in props.segments" :key="segment.label" class="flex items-center gap-2.5 text-[13.5px]">
        <span class="h-2.5 w-2.5 shrink-0 rounded-[3px]" :style="{ background: segment.color }" aria-hidden="true" />
        <DashboardChannelLogo :channel="segment.channelKey" size="sm" aria-hidden="true" />
        <span class="min-w-0 flex-1 truncate text-gray-200">{{ segment.label }}</span>
        <span class="font-medium text-gray-100 tabular-nums">{{ segment.valueLabel }}</span>
        <span class="text-muted w-11 text-right tabular-nums">{{ segment.percent }}&nbsp;%</span>
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type { DashboardShareBarProps, DashboardShareBarSegment } from '~/core/types/DashboardShareBar'
import DashboardChannelLogo from '~/components/dashboard/logos/DashboardChannelLogo.vue'

/** The parts of a whole as one segmented bar, each share printed in its block and each value in the legend below. */
const props: DashboardShareBarProps = defineProps({
  segments: {
    type: Array as PropType<DashboardShareBarSegment[]>,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
})

const MINIMUM_LABELLED_PERCENT: number = 9
</script>
