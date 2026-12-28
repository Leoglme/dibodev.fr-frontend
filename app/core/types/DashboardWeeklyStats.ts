import type { DashboardDelta } from '~/core/types/Dashboard'
import type {
  DashboardSeriesChartForm,
  DashboardSeriesChartPoint,
  DashboardSeriesChartSeries,
  DashboardSeriesChartTarget,
} from '~/core/types/DashboardSeriesChart'
import type { DashboardWeeklyChannelKey, DashboardWeeklyMetricKey } from '~/core/types/DashboardWeeklyPoint'

/** Part of the statistics page shown: the table of the point, the evolution charts or the pages put online. */
export type DashboardWeeklyStatTabKey = 'tableau' | 'graphiques' | 'pages'

/** Points drawn by the evolution charts: every point since the first, or the eight latest. */
export type DashboardWeeklyStatRange = 'all' | 'recent'

export type DashboardWeeklyStatSeriesDefinition = {
  label: string
  /** Null draws the series in the colour of its channel. */
  color: string | null
  metric: DashboardWeeklyMetricKey
  /** Figure taken away from `metric`: "other assistants" is every AI visit minus the ChatGPT ones. */
  subtractedMetric: DashboardWeeklyMetricKey | null
}

export type DashboardWeeklyStatChartDefinition = {
  headlineMetric: DashboardWeeklyMetricKey
  channel: DashboardWeeklyChannelKey
  form: DashboardSeriesChartForm
  series: DashboardWeeklyStatSeriesDefinition[]
  /** Whole drawn dot by dot above the chart ("10 sur 36"); null without such a whole. */
  whole: DashboardWeeklyStatWholeDefinition | null
}

/** A small whole a figure is a share of, and the names of its two kinds of dots. */
export type DashboardWeeklyStatWholeDefinition = {
  totalCount: number
  filledLabel: string
  emptyLabel: string
}

/** Share of a small whole at the selected point, with the goal of the next one. */
export type DashboardWeeklyStatWhole = DashboardWeeklyStatWholeDefinition & {
  filledCount: number
  goalCount: number | null
  description: string
}

/** One origin of the visits of a point: the figure that counts it and the channel that colours it. */
export type DashboardWeeklyStatVisitSource = {
  label: string
  metric: DashboardWeeklyMetricKey
  channel: DashboardWeeklyChannelKey
}

/** Visits one origin brought at a point. */
export type DashboardWeeklyStatVisitCount = {
  label: string
  channelKey: DashboardWeeklyChannelKey
  color: string
  value: number
}

/** One evolution chart, ready to draw: its headline for the selected point, its series and its goal. */
export type DashboardWeeklyStatChart = {
  key: DashboardWeeklyMetricKey
  channelKey: DashboardWeeklyChannelKey
  title: string
  hint: string | null
  color: string
  valueLabel: string
  delta: DashboardDelta | null
  comparisonLabel: string
  targetLabel: string | null
  form: DashboardSeriesChartForm
  series: DashboardSeriesChartSeries[]
  points: DashboardSeriesChartPoint[]
  highlightedPointId: string | null
  target: DashboardSeriesChartTarget | null
  whole: DashboardWeeklyStatWhole | null
  description: string
}

/** Goal the selected point had to reach, set at the point before. */
export type DashboardWeeklyRecapPointTarget = {
  goalLabel: string
  isReached: boolean
}

/** Goal set at the selected point for the next one, with the share already reached. */
export type DashboardWeeklyRecapNextTarget = {
  goalLabel: string
  percent: number | null
}

/** One line of the recap table: a figure, its evolution and its two goals. */
export type DashboardWeeklyRecapRow = {
  metricKey: DashboardWeeklyMetricKey
  label: string
  hint: string | null
  valueLabel: string
  delta: DashboardDelta | null
  pointTarget: DashboardWeeklyRecapPointTarget | null
  nextTarget: DashboardWeeklyRecapNextTarget | null
}

export type DashboardWeeklyRecapGroup = {
  channelKey: DashboardWeeklyChannelKey
  label: string
  rows: DashboardWeeklyRecapRow[]
}

/** Goal of the next point that follows no figure of the table (a test, a batch of pages). */
export type DashboardWeeklyLooseTarget = {
  label: string
  goalLabel: string
}

/** Count of the goals reached and missed by the points, drawn as stacked bars. */
export type DashboardWeeklyTargetHistory = {
  series: DashboardSeriesChartSeries[]
  points: DashboardSeriesChartPoint[]
  description: string
}
