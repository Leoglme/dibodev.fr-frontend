import type { DashboardSeriesChartPoint, DashboardSeriesChartSeries } from '~/core/types/DashboardSeriesChart'

export type DashboardSeriesChartFiguresProps = {
  series: DashboardSeriesChartSeries[]
  points: DashboardSeriesChartPoint[]
}

/** One line of the figures table: a point and the readable value of each series. */
export type DashboardSeriesChartFiguresRow = {
  pointId: string
  caption: string
  valueLabels: string[]
}
