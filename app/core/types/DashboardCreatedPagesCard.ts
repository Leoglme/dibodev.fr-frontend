import type { WeeklyCreatedPagePerformance } from '~~/server/types/dashboard/weeklyPages'

export type DashboardCreatedPagesCardProps = {
  pointId: string
  pages: WeeklyCreatedPagePerformance[]
  isLoading: boolean
  isSearchConsoleConnected: boolean
  errorMessage: string
}

/** One headline figure above the list of created pages. */
export type DashboardCreatedPagesTotal = {
  label: string
  valueLabel: string
}
