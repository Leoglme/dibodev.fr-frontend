import type {
  DibodevReferenceDatesCallout,
  DibodevReferenceDatesPageContent,
} from '~/core/types/DibodevReferenceDatesPage'
import type { DibodevSectionHeadingContent } from '~/core/types/DibodevSectionHeading'

export type DibodevPublicHolidayKey =
  | 'newYear'
  | 'easterMonday'
  | 'labourDay'
  | 'ascension'
  | 'victoryDay'
  | 'whitMonday'
  | 'nationalDay'
  | 'assumption'
  | 'allSaints'
  | 'armistice'
  | 'christmas'

export type DibodevPublicHolidayDate = {
  holidayKey: DibodevPublicHolidayKey
  isoDate: string
}

export type DibodevBridgeKey =
  | 'ascension'
  | 'armistice'
  | 'beforeNationalDay'
  | 'afterNationalDay'
  | 'easterWeek'
  | 'earlyMay'
  | 'ascensionToWhitMonday'
  | 'allSaintsWeek'

/** Days of leave to take, and the first and last day off in a row for someone who works Monday to Friday. */
export type DibodevBridgePeriod = {
  bridgeKey: DibodevBridgeKey
  leaveDayCount: number
  firstDayOff: string
  lastDayOff: string
}

/** One month: public holidays falling Monday to Friday, `jours ouvrés` (Monday to Friday) and `jours ouvrables` (Monday to Saturday). */
export type DibodevMonthWorkingDays = {
  firstDayOfMonth: string
  weekdayHolidayCount: number
  weekdayWorkingDayCount: number
  mondayToSaturdayWorkingDayCount: number
}

export type DibodevPublicHolidayWording = {
  name: string
  effect: string
}

export type DibodevBridgeWording = {
  name: string
  leaveDays: string
}

/** Content of the 2027 public holidays page in one language; the dates and counts live in `publicHolidays2027/pageShared.ts`. */
export type DibodevPublicHolidays2027PageContent = DibodevReferenceDatesPageContent & {
  holidays: DibodevSectionHeadingContent & {
    nameColumnLabel: string
    dateColumnLabel: string
    effectColumnLabel: string
    items: Record<DibodevPublicHolidayKey, DibodevPublicHolidayWording>
    weekendCallout: DibodevReferenceDatesCallout
  }
  bridges: DibodevSectionHeadingContent & {
    nameColumnLabel: string
    leaveColumnLabel: string
    restColumnLabel: string
    leaveCountSingular: string
    leaveCountTemplate: string
    restCountTemplate: string
    items: Record<DibodevBridgeKey, DibodevBridgeWording>
    callout: DibodevReferenceDatesCallout
  }
  workingDays: DibodevSectionHeadingContent & {
    monthColumnLabel: string
    holidayColumnLabel: string
    weekdayColumnLabel: string
    mondayToSaturdayColumnLabel: string
    totalLabel: string
    callout: DibodevReferenceDatesCallout
  }
}
