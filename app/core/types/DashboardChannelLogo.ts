import type { DashboardWeeklyChannelKey } from '~/core/types/DashboardWeeklyPoint'

export type DashboardChannelLogoSize = 'sm' | 'md' | 'lg'

export type DashboardChannelLogoProps = {
  channel: DashboardWeeklyChannelKey
  size: DashboardChannelLogoSize
}
