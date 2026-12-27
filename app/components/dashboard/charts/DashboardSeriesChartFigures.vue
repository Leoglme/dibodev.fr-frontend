<template>
  <details class="group border-t border-(--dash-line-soft)">
    <summary
      class="text-muted flex h-11 cursor-pointer list-none items-center gap-1.5 px-4 text-[13px] font-medium hover:text-gray-100 sm:px-5 [&::-webkit-details-marker]:hidden"
    >
      <DashboardIcon name="chevron-down" :size="15" class="transition-transform group-open:rotate-180" />
      Voir les chiffres
    </summary>
    <div class="dash-scroll-x max-h-72 overflow-y-auto border-t border-(--dash-line-soft)">
      <table class="dash-table">
        <thead>
          <tr>
            <th scope="col">Point</th>
            <th v-for="item in props.series" :key="item.label" scope="col" class="is-right">{{ item.label }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.pointId">
            <td>
              <span class="font-medium text-gray-100">{{ row.pointId }}</span>
              <span class="text-muted ml-2 text-[13px]">{{ row.caption }}</span>
            </td>
            <td
              v-for="(valueLabel, seriesIndex) in row.valueLabels"
              :key="seriesIndex"
              class="is-right text-gray-100 tabular-nums"
            >
              {{ valueLabel }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </details>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType } from 'vue'
import type { DashboardSeriesChartPoint, DashboardSeriesChartSeries } from '~/core/types/DashboardSeriesChart'
import type {
  DashboardSeriesChartFiguresProps,
  DashboardSeriesChartFiguresRow,
} from '~/core/types/DashboardSeriesChartFigures'
import { computed } from 'vue'
import DashboardIcon from '~/components/dashboard/ui/DashboardIcon.vue'
import { WeeklyPointUtils } from '~/core/utils/WeeklyPointUtils'

/** The numbers behind a series chart, in a table folded under it, the latest point first. */
const props: DashboardSeriesChartFiguresProps = defineProps({
  series: {
    type: Array as PropType<DashboardSeriesChartSeries[]>,
    required: true,
  },
  points: {
    type: Array as PropType<DashboardSeriesChartPoint[]>,
    required: true,
  },
})

const rows: ComputedRef<DashboardSeriesChartFiguresRow[]> = computed((): DashboardSeriesChartFiguresRow[] =>
  [...props.points].reverse().map(
    (point: DashboardSeriesChartPoint): DashboardSeriesChartFiguresRow => ({
      pointId: point.id,
      caption: point.caption,
      valueLabels: point.values.map((value: number | null): string => WeeklyPointUtils.formatOptionalNumber(value)),
    }),
  ),
)
</script>
