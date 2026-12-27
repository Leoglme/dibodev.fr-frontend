import type {
  DibodevReferenceDatesCallout,
  DibodevReferenceDatesPageContent,
} from '~/core/types/DibodevReferenceDatesPage'
import type { DibodevSectionHeadingContent } from '~/core/types/DibodevSectionHeading'

export type DibodevSchoolZone = 'A' | 'B' | 'C'

export type DibodevSchoolHolidayKey =
  | 'christmas2026'
  | 'winter'
  | 'spring'
  | 'ascension'
  | 'summer'
  | 'allSaints'
  | 'christmas2027'

/** `startsOn` is the published start (after class), `backToSchoolOn` the morning classes resume; null for the Ascension day without class. */
export type DibodevSchoolHolidayPeriod = {
  startsOn: string
  backToSchoolOn: string | null
}

export type DibodevSchoolHoliday = {
  holidayKey: DibodevSchoolHolidayKey
  periodByZone: Record<DibodevSchoolZone, DibodevSchoolHolidayPeriod>
}

/** One stretch of working weeks, with the zones on holiday during all of it. */
export type DibodevSchoolHolidayWeeks = {
  firstDay: string
  lastDay: string
  zones: DibodevSchoolZone[]
}

export type DibodevLeavePlanningStepKey = 'askZones' | 'announcePeriod' | 'setOrder' | 'writtenRequest'

export type DibodevLeavePlanningStep = {
  title: string
  description: string
  linkLabel: string
}

/** Content of the 2027 school holidays page in one language; the dates live in `schoolHolidays2027/pageShared.ts`. */
export type DibodevSchoolHolidays2027PageContent = DibodevReferenceDatesPageContent & {
  zoneLabelTemplate: string
  dates: DibodevSectionHeadingContent & {
    holidayColumnLabel: string
    backToSchoolTemplate: string
    noClassLabel: string
    items: Record<DibodevSchoolHolidayKey, string>
    callout: DibodevReferenceDatesCallout
  }
  zones: DibodevSectionHeadingContent & {
    zoneColumnLabel: string
    academiesColumnLabel: string
    academies: Record<DibodevSchoolZone, string>
    callout: DibodevReferenceDatesCallout
  }
  weeks: DibodevSectionHeadingContent & {
    weeksColumnLabel: string
    zonesColumnLabel: string
    zoneListConjunction: string
    singleZoneTemplate: string
    severalZonesTemplate: string
    allZonesLabel: string
  }
  leavePlanning: DibodevSectionHeadingContent & {
    steps: Record<DibodevLeavePlanningStepKey, DibodevLeavePlanningStep>
  }
}
