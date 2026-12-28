<template>
  <DashboardCard class="flex flex-col">
    <div class="flex-1 px-4 pt-4 sm:px-5 sm:pt-[18px]">
      <div class="flex items-start justify-between gap-3">
        <h3 class="flex min-w-0 items-center gap-2 text-sm font-medium text-gray-200">
          <DashboardChannelLogo :channel="props.chart.channelKey" size="sm" aria-hidden="true" />
          <span class="min-w-0">{{ props.chart.title }}</span>
        </h3>
        <DashboardDeltaBadge
          class="shrink-0"
          :delta="props.chart.delta"
          :empty-label="WeeklyPointUtils.NO_COMPARISON_LABEL"
        />
      </div>
      <p class="mt-2 text-[28px] leading-none font-medium tracking-[-0.02em] text-gray-100 tabular-nums">
        {{ props.chart.valueLabel }}
      </p>
      <p class="text-muted mt-1.5 text-[13px]">{{ props.chart.comparisonLabel }}</p>
      <p v-if="props.chart.targetLabel" class="mt-2.5 inline-flex items-center gap-1.5 text-[13px] text-gray-200">
        <DashboardIcon name="target" :size="14" class="text-muted" />
        {{ props.chart.targetLabel }}
      </p>
      <p v-if="props.chart.hint" class="text-muted mt-1.5 text-xs">{{ props.chart.hint }}</p>
    </div>

    <div v-if="props.chart.whole" class="px-4 pt-4 sm:px-5">
      <DashboardDotMatrix
        :filled-count="props.chart.whole.filledCount"
        :total-count="props.chart.whole.totalCount"
        :goal-count="props.chart.whole.goalCount"
        :color="props.chart.color"
        :filled-label="props.chart.whole.filledLabel"
        goal-label="À gagner pour l’objectif"
        :empty-label="props.chart.whole.emptyLabel"
        :description="props.chart.whole.description"
      />
    </div>

    <div class="px-2 pt-4 pb-1 sm:px-3">
      <DashboardChartLegend v-if="props.chart.series.length > 1" class="px-2 pb-2" :series="props.chart.series" />
      <DashboardSeriesChart
        :form="props.chart.form"
        :series="props.chart.series"
        :points="props.chart.points"
        :highlighted-point-id="props.chart.highlightedPointId"
        :target="props.chart.target"
        :description="props.chart.description"
      />
    </div>

    <DashboardSeriesChartFigures :series="props.chart.series" :points="props.chart.points" />
  </DashboardCard>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type { DashboardMetricEvolutionCardProps } from '~/core/types/DashboardMetricEvolutionCard'
import type { DashboardWeeklyStatChart } from '~/core/types/DashboardWeeklyStats'
import DashboardChartLegend from '~/components/dashboard/charts/DashboardChartLegend.vue'
import DashboardDotMatrix from '~/components/dashboard/charts/DashboardDotMatrix.vue'
import DashboardSeriesChart from '~/components/dashboard/charts/DashboardSeriesChart.vue'
import DashboardSeriesChartFigures from '~/components/dashboard/charts/DashboardSeriesChartFigures.vue'
import DashboardChannelLogo from '~/components/dashboard/logos/DashboardChannelLogo.vue'
import DashboardCard from '~/components/dashboard/ui/DashboardCard.vue'
import DashboardDeltaBadge from '~/components/dashboard/ui/DashboardDeltaBadge.vue'
import DashboardIcon from '~/components/dashboard/ui/DashboardIcon.vue'
import { WeeklyPointUtils } from '~/core/utils/WeeklyPointUtils'

/** One figure followed from point to point: its value at the selected point, its evolution, its goal, its chart and its numbers. */
const props: DashboardMetricEvolutionCardProps = defineProps({
  chart: {
    type: Object as PropType<DashboardWeeklyStatChart>,
    required: true,
  },
})
</script>
