import type { DashboardWeeklyLooseTarget, DashboardWeeklyRecapGroup } from '~/core/types/DashboardWeeklyStats'

export type DashboardWeeklyRecapCardProps = {
  pointId: string
  nextPointId: string
  groups: DashboardWeeklyRecapGroup[]
  looseTargets: DashboardWeeklyLooseTarget[]
}
