import type { DibodevResourceCardLink } from '~/core/types/DibodevResourceCardsSection'

/** Free templates and test about team planning and leave, in one language; `pillsTitle` introduces the sister pages. */
export type DibodevTeamPlanningResources = {
  eyebrow: string
  title: string
  cards: DibodevResourceCardLink[]
  pillsTitle: string
}
