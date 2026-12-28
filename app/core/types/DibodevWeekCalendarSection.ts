import type { DibodevSectionTone } from '~/core/types/DibodevSectionTone'

export type DibodevWeekCalendarHoliday = {
  name: string
  day: string
}

/** One numbered week, with its texts ready to print in the page language. */
export type DibodevWeekCalendarRow = {
  weekNumber: number
  dates: string
  holidays: DibodevWeekCalendarHoliday[]
}

export type DibodevWeekCalendarGroup = {
  title: string
  rows: DibodevWeekCalendarRow[]
}

export type DibodevWeekCalendarSectionProps = {
  anchorId: string
  eyebrow: string
  title: string
  intro: string
  weekColumnLabel: string
  datesColumnLabel: string
  holidaysColumnLabel: string
  groups: DibodevWeekCalendarGroup[]
  tone: DibodevSectionTone
}
