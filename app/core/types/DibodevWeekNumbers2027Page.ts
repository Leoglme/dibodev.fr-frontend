import type { DibodevPublicHolidayDate } from '~/core/types/DibodevPublicHolidays2027Page'
import type {
  DibodevReferenceDatesCallout,
  DibodevReferenceDatesPageContent,
} from '~/core/types/DibodevReferenceDatesPage'
import type { DibodevSectionHeadingContent } from '~/core/types/DibodevSectionHeading'

/** One ISO 8601 week: Monday to Sunday, with the French public holidays that fall in it. */
export type DibodevNumberedWeek = {
  weekNumber: number
  monday: string
  sunday: string
  holidays: DibodevPublicHolidayDate[]
}

export type DibodevWeekQuarterKey = 'first' | 'second' | 'third' | 'fourth'

export type DibodevWeekQuarter = {
  quarterKey: DibodevWeekQuarterKey
  weeks: DibodevNumberedWeek[]
}

export type DibodevWeekKeyDateKey =
  | 'summerTime'
  | 'summerHolidays'
  | 'backToSchool'
  | 'winterTime'
  | 'christmas'
  | 'newYearsEve'

export type DibodevWeekKeyDate = {
  keyDateKey: DibodevWeekKeyDateKey
  isoDate: string
}

/** Content of the 2027 week numbers page in one language; the weeks are calculated in `weekNumbers2027/pageShared.ts`. */
export type DibodevWeekNumbers2027PageContent = DibodevReferenceDatesPageContent & {
  weeks: DibodevSectionHeadingContent & {
    weekColumnLabel: string
    datesColumnLabel: string
    holidaysColumnLabel: string
    weekDatesTemplate: string
    dayWithYearTemplate: string
    quarterTitleTemplate: string
    quarters: Record<DibodevWeekQuarterKey, string>
    callout: DibodevReferenceDatesCallout
  }
  keyDates: DibodevSectionHeadingContent & {
    nameColumnLabel: string
    dateColumnLabel: string
    weekColumnLabel: string
    parityColumnLabel: string
    weekTemplate: string
    evenLabel: string
    oddLabel: string
    items: Record<DibodevWeekKeyDateKey, string>
    parityCallout: DibodevReferenceDatesCallout
  }
}
