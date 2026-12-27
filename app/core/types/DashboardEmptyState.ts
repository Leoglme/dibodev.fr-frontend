import type { DashboardIconName } from '~/core/constants/dashboardIcons'

export type DashboardEmptyStateProps = {
  icon: DashboardIconName
  title: string
  text: string
  isError: boolean
}
