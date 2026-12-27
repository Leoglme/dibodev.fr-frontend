export type DashboardDotMatrixProps = {
  filledCount: number
  totalCount: number
  goalCount: number | null
  color: string
  filledLabel: string
  goalLabel: string
  emptyLabel: string
  description: string
}

/** State of one dot: counted, still missing to reach the goal, or simply not counted. */
export type DashboardDotMatrixDotState = 'filled' | 'goal' | 'empty'
