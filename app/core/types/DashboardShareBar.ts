import type { DashboardWeeklyChannelKey } from '~/core/types/DashboardWeeklyPoint'

/** One part of a whole: its share is printed in the bar, its value in the legend. */
export type DashboardShareBarSegment = {
  label: string
  channelKey: DashboardWeeklyChannelKey
  color: string
  valueLabel: string
  percent: number
}

export type DashboardShareBarProps = {
  segments: DashboardShareBarSegment[]
  description: string
}
