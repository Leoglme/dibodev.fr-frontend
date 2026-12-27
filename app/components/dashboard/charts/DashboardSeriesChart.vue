<template>
  <div ref="container" class="relative w-full select-none" @mouseleave="activeIndex = null">
    <svg
      v-if="width > 0 && props.points.length > 0"
      class="dash-chart block"
      :width="width"
      :height="chartHeight"
      :viewBox="`0 0 ${width} ${chartHeight}`"
      role="img"
      :aria-label="props.description"
    >
      <g v-for="tick in axisTicks" :key="tick.value">
        <line
          :x1="MARGIN_LEFT"
          :x2="width - MARGIN_RIGHT"
          :y1="tick.y"
          :y2="tick.y"
          :stroke="tick.value === 0 ? BASELINE_COLOR : GRID_COLOR"
        />
        <text v-if="props.form !== 'dots'" :x="MARGIN_LEFT - 8" :y="tick.y + 4" text-anchor="end">
          {{ tick.label }}
        </text>
      </g>

      <template v-if="props.form === 'area'">
        <g v-for="run in lineRuns" :key="run.key">
          <path :d="run.areaPath" :fill="firstSeriesColor" fill-opacity="0.1" />
          <path
            :d="run.linePath"
            fill="none"
            :stroke="firstSeriesColor"
            stroke-width="2"
            stroke-linejoin="round"
            stroke-linecap="round"
          />
        </g>
      </template>
      <template v-else-if="props.form !== 'dots'">
        <path v-for="bar in bars" :key="bar.key" :d="bar.path" :fill="bar.color" :fill-opacity="bar.opacity" />
      </template>
      <circle
        v-for="marker in markers"
        :key="marker.key"
        :cx="marker.x"
        :cy="marker.y"
        :r="marker.radius"
        :fill="marker.color"
        :fill-opacity="marker.opacity"
        :stroke="marker.isRinged ? SURFACE_COLOR : 'none'"
        stroke-width="2"
      />

      <g v-if="props.target && targetY !== null">
        <line
          :x1="MARGIN_LEFT"
          :x2="width - MARGIN_RIGHT"
          :y1="targetY"
          :y2="targetY"
          :stroke="TARGET_COLOR"
          stroke-width="1.5"
          stroke-dasharray="6 4"
        />
        <text
          :x="MARGIN_LEFT + 6"
          :y="targetY - 6"
          class="!fill-gray-200 font-medium"
          paint-order="stroke"
          :stroke="SURFACE_COLOR"
          stroke-width="4"
          stroke-linejoin="round"
        >
          {{ props.target.label }}
        </text>
      </g>

      <text
        v-for="label in axisLabels"
        :key="label.id"
        :x="label.x"
        :y="chartHeight - 6"
        text-anchor="middle"
        :class="label.isHighlighted ? '!fill-gray-100 font-medium' : ''"
      >
        {{ label.id }}
      </text>

      <line v-if="active" :x1="active.x" :x2="active.x" :y1="MARGIN_TOP" :y2="plotBottom" :stroke="CROSSHAIR_COLOR" />
      <rect
        :x="MARGIN_LEFT"
        :y="0"
        :width="plotWidth"
        :height="chartHeight"
        fill="transparent"
        @mousemove="onPointerMove($event.clientX)"
        @touchstart.passive="onTouch"
        @touchmove.passive="onTouch"
      />
    </svg>

    <div
      v-if="active"
      class="pointer-events-none absolute top-0 z-10 rounded-lg bg-white px-3 py-2.5 text-[13px] shadow-(--dash-shadow-pop)"
      :style="{ left: `${tooltipLeft}px`, width: `${TOOLTIP_WIDTH}px` }"
      role="status"
    >
      <p class="mb-1.5 text-xs text-gray-200">
        <b class="font-medium text-gray-100">{{ active.pointId }}</b>
        · {{ active.caption }}
      </p>
      <p v-for="row in active.rows" :key="row.label" class="flex items-center justify-between gap-3 py-px">
        <span class="inline-flex min-w-0 items-center gap-2 text-gray-200">
          <span
            v-if="row.color"
            class="h-2.5 w-2.5 shrink-0 rounded-[3px]"
            :style="{ background: row.color }"
            aria-hidden="true"
          />
          <span class="truncate">{{ row.label }}</span>
        </span>
        <b class="font-medium text-gray-100 tabular-nums">{{ row.valueLabel }}</b>
      </p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType, Ref } from 'vue'
import type {
  DashboardSeriesChartActivePoint,
  DashboardSeriesChartAxisLabel,
  DashboardSeriesChartAxisTick,
  DashboardSeriesChartBar,
  DashboardSeriesChartForm,
  DashboardSeriesChartLineRun,
  DashboardSeriesChartMarker,
  DashboardSeriesChartPoint,
  DashboardSeriesChartProps,
  DashboardSeriesChartSeries,
  DashboardSeriesChartTarget,
  DashboardSeriesChartTooltipRow,
} from '~/core/types/DashboardSeriesChart'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { DashboardChartUtils } from '~/core/utils/DashboardChartUtils'
import { DashboardFormatUtils } from '~/core/utils/DashboardFormatUtils'
import { WeeklyPointUtils } from '~/core/utils/WeeklyPointUtils'

/** One chart for a figure followed from point to point: filled line, bars, stacked bars or unit dots, with its goal as a dashed line. */
const props: DashboardSeriesChartProps = defineProps({
  form: {
    type: String as PropType<DashboardSeriesChartForm>,
    required: true,
  },
  series: {
    type: Array as PropType<DashboardSeriesChartSeries[]>,
    required: true,
  },
  points: {
    type: Array as PropType<DashboardSeriesChartPoint[]>,
    required: true,
  },
  highlightedPointId: {
    type: String as PropType<string | null>,
    default: null,
  },
  target: {
    type: Object as PropType<DashboardSeriesChartTarget | null>,
    default: null,
  },
  description: {
    type: String,
    required: true,
  },
})

const DEFAULT_CHART_HEIGHT: number = 184
const MINIMUM_DOT_ROW_COUNT: number = 4
const MARGIN_LEFT: number = 38
const MARGIN_RIGHT: number = 8
const MARGIN_TOP: number = 20
const MARGIN_BOTTOM: number = 24
const AXIS_HEADROOM: number = 1.14
const MAXIMUM_BAR_WIDTH: number = 24
const BAR_CORNER_RADIUS: number = 4
const STACK_GAP: number = 2
const DOT_RADIUS: number = 5
const DOT_GAP: number = 3
const AXIS_LABEL_WIDTH: number = 30
const TOOLTIP_WIDTH: number = 176
const DIMMED_OPACITY: number = 0.42
const SURFACE_COLOR: string = '#ffffff'
const GRID_COLOR: string = 'rgba(20,20,20,0.07)'
const BASELINE_COLOR: string = 'rgba(20,20,20,0.16)'
const CROSSHAIR_COLOR: string = 'rgba(20,20,20,0.22)'
const TARGET_COLOR: string = 'rgba(20,20,20,0.55)'

const container: Ref<HTMLDivElement | null> = ref<HTMLDivElement | null>(null)
const width: Ref<number> = ref<number>(0)
const activeIndex: Ref<number | null> = ref<number | null>(null)
let resizeObserver: ResizeObserver | null = null

const plotWidth: ComputedRef<number> = computed((): number => Math.max(1, width.value - MARGIN_LEFT - MARGIN_RIGHT))
const bandWidth: ComputedRef<number> = computed((): number => plotWidth.value / Math.max(1, props.points.length))
const firstSeriesColor: ComputedRef<string> = computed((): string => props.series[0]?.color ?? BASELINE_COLOR)
const dotStep: number = DOT_RADIUS * 2 + DOT_GAP

const largestTotal: ComputedRef<number> = computed((): number =>
  Math.max(
    0,
    props.target?.value ?? 0,
    ...props.points.map((point: DashboardSeriesChartPoint): number => totalOf(point)),
  ),
)

const dotRowCount: ComputedRef<number> = computed((): number =>
  Math.max(MINIMUM_DOT_ROW_COUNT, Math.ceil(largestTotal.value) + 1),
)

const chartHeight: ComputedRef<number> = computed((): number =>
  props.form === 'dots' ? MARGIN_TOP + MARGIN_BOTTOM + dotRowCount.value * dotStep : DEFAULT_CHART_HEIGHT,
)
const plotBottom: ComputedRef<number> = computed((): number => chartHeight.value - MARGIN_BOTTOM)
const plotHeight: ComputedRef<number> = computed((): number => plotBottom.value - MARGIN_TOP)

const axisMaximum: ComputedRef<number> = computed(
  (): number => 2 * DashboardChartUtils.roundAxisMiddle(largestTotal.value * AXIS_HEADROOM),
)

const axisTicks: ComputedRef<DashboardSeriesChartAxisTick[]> = computed((): DashboardSeriesChartAxisTick[] =>
  (props.form === 'dots' ? [0] : [0, 0.5, 1]).map(
    (ratio: number): DashboardSeriesChartAxisTick => ({
      value: ratio * axisMaximum.value,
      y: yFor(ratio * axisMaximum.value),
      label: DashboardFormatUtils.formatCompactNumber(ratio * axisMaximum.value),
    }),
  ),
)

const axisLabels: ComputedRef<DashboardSeriesChartAxisLabel[]> = computed((): DashboardSeriesChartAxisLabel[] => {
  const lastIndex: number = props.points.length - 1
  const labelEvery: number = Math.max(1, Math.ceil(AXIS_LABEL_WIDTH / bandWidth.value))
  const highlightedIndex: number = props.points.findIndex(
    (point: DashboardSeriesChartPoint): boolean => point.id === props.highlightedPointId,
  )

  return props.points.flatMap((point: DashboardSeriesChartPoint, index: number): DashboardSeriesChartAxisLabel[] => {
    const isHighlighted: boolean = index === highlightedIndex
    const wouldOverlapHighlightedLabel: boolean =
      highlightedIndex >= 0 && Math.abs(index - highlightedIndex) < labelEvery

    return isHighlighted || ((lastIndex - index) % labelEvery === 0 && !wouldOverlapHighlightedLabel)
      ? [{ id: point.id, x: xFor(index), isHighlighted }]
      : []
  })
})

const lineRuns: ComputedRef<DashboardSeriesChartLineRun[]> = computed((): DashboardSeriesChartLineRun[] => {
  const runs: Array<Array<[number, number]>> = []
  let currentRun: Array<[number, number]> = []

  props.points.forEach((point: DashboardSeriesChartPoint, index: number): void => {
    const value: number | null = point.values[0] ?? null

    if (value === null) {
      if (currentRun.length > 0) runs.push(currentRun)
      currentRun = []
      return
    }
    currentRun.push([xFor(index), yFor(value)])
  })
  if (currentRun.length > 0) runs.push(currentRun)

  return runs
    .filter((run: Array<[number, number]>): boolean => run.length > 1)
    .map((run: Array<[number, number]>): DashboardSeriesChartLineRun => {
      const linePath: string = DashboardChartUtils.smoothPath(run)

      return {
        key: `${run[0]![0]}`,
        linePath,
        areaPath: `${linePath} L ${run[run.length - 1]![0].toFixed(1)} ${plotBottom.value} L ${run[0]![0].toFixed(1)} ${plotBottom.value} Z`,
      }
    })
})

const bars: ComputedRef<DashboardSeriesChartBar[]> = computed((): DashboardSeriesChartBar[] => {
  const barWidth: number = Math.max(3, Math.min(MAXIMUM_BAR_WIDTH, bandWidth.value * 0.64))

  return props.points.flatMap((point: DashboardSeriesChartPoint, index: number): DashboardSeriesChartBar[] => {
    const left: number = xFor(index) - barWidth / 2
    const opacity: number = opacityOf(point)
    const lastFilledSeries: number = point.values.reduce(
      (last: number, value: number | null, seriesIndex: number): number => ((value ?? 0) > 0 ? seriesIndex : last),
      -1,
    )
    let stackedValue: number = 0

    return point.values.flatMap((value: number | null, seriesIndex: number): DashboardSeriesChartBar[] => {
      if (value === null || value <= 0) return []
      const bottom: number = yFor(stackedValue) - (stackedValue > 0 ? STACK_GAP : 0)
      stackedValue += value
      const top: number = Math.min(bottom - 1, yFor(stackedValue))

      return [
        {
          key: `${point.id}-${seriesIndex}`,
          path: barPath(left, top, barWidth, bottom - top, seriesIndex === lastFilledSeries),
          color: props.series[seriesIndex]?.color ?? BASELINE_COLOR,
          opacity,
        },
      ]
    })
  })
})

const markers: ComputedRef<DashboardSeriesChartMarker[]> = computed((): DashboardSeriesChartMarker[] => {
  if (props.form === 'dots') {
    return props.points.flatMap((point: DashboardSeriesChartPoint, index: number): DashboardSeriesChartMarker[] => {
      const count: number = Math.round(point.values[0] ?? 0)

      return Array.from(
        { length: count },
        (_: unknown, dotIndex: number): DashboardSeriesChartMarker => ({
          key: `${point.id}-${dotIndex}`,
          x: xFor(index),
          y: yFor(dotIndex) - DOT_RADIUS - 2,
          radius: Math.min(DOT_RADIUS, bandWidth.value * 0.36),
          color: firstSeriesColor.value,
          opacity: opacityOf(point),
          isRinged: false,
        }),
      )
    })
  }
  if (props.form !== 'area') {
    return []
  }
  return props.points.flatMap((point: DashboardSeriesChartPoint, index: number): DashboardSeriesChartMarker[] => {
    const value: number | null = point.values[0] ?? null
    const isAlone: boolean =
      (props.points[index - 1]?.values[0] ?? null) === null && (props.points[index + 1]?.values[0] ?? null) === null
    const isHighlighted: boolean = point.id === props.highlightedPointId

    if (value === null || (!isAlone && !isHighlighted)) return []
    return [
      {
        key: point.id,
        x: xFor(index),
        y: yFor(value),
        radius: isHighlighted ? 5 : 3,
        color: firstSeriesColor.value,
        opacity: 1,
        isRinged: isHighlighted,
      },
    ]
  })
})

const targetY: ComputedRef<number | null> = computed((): number | null => {
  if (!props.target) return null
  return props.form === 'dots' ? yFor(props.target.value) - 0.5 : yFor(props.target.value)
})

const active: ComputedRef<DashboardSeriesChartActivePoint | null> = computed(
  (): DashboardSeriesChartActivePoint | null => {
    const point: DashboardSeriesChartPoint | undefined =
      activeIndex.value === null ? undefined : props.points[activeIndex.value]

    if (!point || activeIndex.value === null) return null
    const rows: DashboardSeriesChartTooltipRow[] = props.series.map(
      (series: DashboardSeriesChartSeries, seriesIndex: number): DashboardSeriesChartTooltipRow => ({
        label: series.label,
        color: series.color,
        valueLabel: WeeklyPointUtils.formatOptionalNumber(point.values[seriesIndex] ?? null),
      }),
    )

    if (props.form === 'stackedBars') {
      rows.push({ label: 'Total', color: null, valueLabel: DashboardFormatUtils.formatNumber(totalOf(point)) })
    }
    return { x: xFor(activeIndex.value), pointId: point.id, caption: point.caption, rows }
  },
)

const tooltipLeft: ComputedRef<number> = computed((): number => {
  if (!active.value) return 0
  const rightSide: number = active.value.x + 12

  return rightSide + TOOLTIP_WIDTH > width.value ? Math.max(0, active.value.x - TOOLTIP_WIDTH - 12) : rightSide
})

/**
 * Adds up the series of one point.
 *
 * @param {DashboardSeriesChartPoint} point - The point.
 * @returns {number} The total, missing values counted as zero.
 */
function totalOf(point: DashboardSeriesChartPoint): number {
  return point.values.reduce((total: number, value: number | null): number => total + (value ?? 0), 0)
}

/**
 * Dims every point but the highlighted one; nothing is dimmed when no point is highlighted.
 *
 * @param {DashboardSeriesChartPoint} point - The point.
 * @returns {number} The opacity of its marks.
 */
function opacityOf(point: DashboardSeriesChartPoint): number {
  return props.highlightedPointId === null || point.id === props.highlightedPointId ? 1 : DIMMED_OPACITY
}

/**
 * X position of the middle of a point.
 *
 * @param {number} index - Point index.
 * @returns {number} The x coordinate.
 */
function xFor(index: number): number {
  return MARGIN_LEFT + (index + 0.5) * bandWidth.value
}

/**
 * Y position of a value; with dots, of the base of the dot at that rank.
 *
 * @param {number} value - The value.
 * @returns {number} The y coordinate.
 */
function yFor(value: number): number {
  return props.form === 'dots'
    ? plotBottom.value - value * dotStep
    : plotBottom.value - (value / axisMaximum.value) * plotHeight.value
}

/**
 * Draws a bar: square at its base, rounded at its top when it ends the stack.
 *
 * @param {number} left - Left edge.
 * @param {number} top - Top edge.
 * @param {number} barWidth - Width.
 * @param {number} barHeight - Height.
 * @param {boolean} isRounded - Whether the top corners are rounded.
 * @returns {string} The SVG path data.
 */
function barPath(left: number, top: number, barWidth: number, barHeight: number, isRounded: boolean): string {
  const radius: number = isRounded ? Math.min(BAR_CORNER_RADIUS, barWidth / 2, barHeight) : 0
  const right: number = left + barWidth
  const bottom: number = top + barHeight

  return `M ${left.toFixed(1)} ${bottom.toFixed(1)} V ${(top + radius).toFixed(1)} Q ${left.toFixed(1)} ${top.toFixed(1)} ${(left + radius).toFixed(1)} ${top.toFixed(1)} H ${(right - radius).toFixed(1)} Q ${right.toFixed(1)} ${top.toFixed(1)} ${right.toFixed(1)} ${(top + radius).toFixed(1)} V ${bottom.toFixed(1)} Z`
}

/**
 * Selects the point under the pointer.
 *
 * @param {number} clientX - Pointer x in the viewport.
 * @returns {void}
 */
function onPointerMove(clientX: number): void {
  const bounds: DOMRect | undefined = container.value?.getBoundingClientRect()

  if (!bounds || props.points.length === 0) return
  const index: number = Math.floor((clientX - bounds.left - MARGIN_LEFT) / bandWidth.value)

  activeIndex.value = Math.max(0, Math.min(props.points.length - 1, index))
}

/**
 * Touch support (iPhone): the finger selects the point.
 *
 * @param {TouchEvent} event - The touch event.
 * @returns {void}
 */
function onTouch(event: TouchEvent): void {
  const touch: Touch | undefined = event.touches[0]

  if (touch) onPointerMove(touch.clientX)
}

watch(
  (): DashboardSeriesChartPoint[] => props.points,
  (): void => {
    activeIndex.value = null
  },
)

onMounted((): void => {
  if (!container.value) return
  width.value = container.value.clientWidth
  resizeObserver = new ResizeObserver((): void => {
    width.value = container.value?.clientWidth ?? 0
  })
  resizeObserver.observe(container.value)
})

onBeforeUnmount((): void => {
  resizeObserver?.disconnect()
})
</script>
