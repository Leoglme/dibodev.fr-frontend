/** Shape of the chart: a filled line for a volume, bars for a weekly count, stacked bars for a split, dots for a handful of units. */
export type DashboardSeriesChartForm = 'area' | 'bars' | 'stackedBars' | 'dots'

export type DashboardSeriesChartSeries = {
  label: string
  color: string
}

/** One step of the horizontal axis, with one value per series (null when the figure was not measured). */
export type DashboardSeriesChartPoint = {
  id: string
  caption: string
  values: Array<number | null>
}

/** Goal drawn as a dashed reference line, with its name and its number. */
export type DashboardSeriesChartTarget = {
  value: number
  label: string
}

export type DashboardSeriesChartProps = {
  form: DashboardSeriesChartForm
  series: DashboardSeriesChartSeries[]
  points: DashboardSeriesChartPoint[]
  highlightedPointId: string | null
  target: DashboardSeriesChartTarget | null
  description: string
}

export type DashboardSeriesChartAxisTick = {
  value: number
  y: number
  label: string
}

export type DashboardSeriesChartAxisLabel = {
  id: string
  x: number
  isHighlighted: boolean
}

/** Unbroken stretch of a line: a point without a value cuts the line in two. */
export type DashboardSeriesChartLineRun = {
  key: string
  linePath: string
  areaPath: string
}

export type DashboardSeriesChartMarker = {
  key: string
  x: number
  y: number
  radius: number
  color: string
  opacity: number
  isRinged: boolean
}

export type DashboardSeriesChartBar = {
  key: string
  path: string
  color: string
  opacity: number
}

export type DashboardSeriesChartTooltipRow = {
  label: string
  color: string | null
  valueLabel: string
}

export type DashboardSeriesChartActivePoint = {
  x: number
  pointId: string
  caption: string
  rows: DashboardSeriesChartTooltipRow[]
}
