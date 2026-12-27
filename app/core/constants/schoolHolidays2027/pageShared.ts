import type {
  DibodevLeavePlanningStepKey,
  DibodevSchoolHoliday,
  DibodevSchoolHolidayPeriod,
  DibodevSchoolHolidayWeeks,
  DibodevSchoolZone,
} from '~/core/types/DibodevSchoolHolidays2027Page'
import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'
import { CALENDAR_2027_TEMPLATE_ROUTE_NAME } from '~/core/constants/freeTemplates/calendar2027/pageShared'
import { LEAVE_REQUEST_TEMPLATE_ROUTE_NAME } from '~/core/constants/freeTemplates/leaveRequest/pageShared'
import { WEEKLY_SCHEDULE_TEMPLATE_ROUTE_NAME } from '~/core/constants/freeTemplates/weeklySchedule/pageShared'
import { PUBLIC_HOLIDAYS_2027_ROUTE_NAME } from '~/core/constants/publicHolidays2027/pageShared'

/** Day the official pages were last read: move it at each re-read. */
export const SCHOOL_HOLIDAYS_2027_PAGE_UPDATED_AT: string = '2026-12-28'

/** Route name of the page (`app/pages/french-school-holidays-2027.vue`). */
export const SCHOOL_HOLIDAYS_2027_ROUTE_NAME: string = 'french-school-holidays-2027'

export const SCHOOL_HOLIDAYS_2027_TABLE_ANCHOR_ID: string = 'dates-par-zone'

/** Open data of the Ministry of Education, school calendar dataset: same dates as Service-Public. */
export const SCHOOL_CALENDAR_OPEN_DATA_SOURCE: DibodevSourceReference = {
  name: 'data.education.gouv.fr',
  url: 'https://data.education.gouv.fr/explore/dataset/fr-en-calendrier-scolaire/',
}

/** Calendar page of the Ministry of Education, by département, Corsica and overseas included. */
export const SCHOOL_CALENDAR_MINISTRY_SOURCE: DibodevSourceReference = {
  name: 'education.gouv.fr',
  url: 'https://www.education.gouv.fr/calendrier-scolaire-toutes-les-dates-des-cours-et-des-vacances-100148',
}

/** Service-Public, dates of paid leave in the private sector: period, order of departures, notice. */
export const PAID_LEAVE_DATES_SOURCE: DibodevSourceReference = {
  name: 'Service-Public',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2258',
}

export const SCHOOL_ZONES: DibodevSchoolZone[] = ['A', 'B', 'C']

/**
 * Gives the three zones the same period.
 * @param {DibodevSchoolHolidayPeriod} period - The dates of a holiday every zone takes together.
 * @returns {Record<DibodevSchoolZone, DibodevSchoolHolidayPeriod>} The period under each zone.
 */
function buildPeriodForAllZones(
  period: DibodevSchoolHolidayPeriod,
): Record<DibodevSchoolZone, DibodevSchoolHolidayPeriod> {
  return { A: period, B: period, C: period }
}

/** Orders of 22 October 2025 (2026-2027) and 21 July 2026 (2027-2028), read on Service-Public (F31952) and in the open data of the ministry. */
export const SCHOOL_HOLIDAYS_2027: DibodevSchoolHoliday[] = [
  {
    holidayKey: 'christmas2026',
    periodByZone: buildPeriodForAllZones({ startsOn: '2026-12-19', backToSchoolOn: '2027-01-04' }),
  },
  {
    holidayKey: 'winter',
    periodByZone: {
      A: { startsOn: '2027-02-13', backToSchoolOn: '2027-03-01' },
      B: { startsOn: '2027-02-20', backToSchoolOn: '2027-03-08' },
      C: { startsOn: '2027-02-06', backToSchoolOn: '2027-02-22' },
    },
  },
  {
    holidayKey: 'spring',
    periodByZone: {
      A: { startsOn: '2027-04-10', backToSchoolOn: '2027-04-26' },
      B: { startsOn: '2027-04-17', backToSchoolOn: '2027-05-03' },
      C: { startsOn: '2027-04-03', backToSchoolOn: '2027-04-19' },
    },
  },
  {
    holidayKey: 'ascension',
    periodByZone: buildPeriodForAllZones({ startsOn: '2027-05-07', backToSchoolOn: null }),
  },
  {
    holidayKey: 'summer',
    periodByZone: buildPeriodForAllZones({ startsOn: '2027-07-03', backToSchoolOn: '2027-09-02' }),
  },
  {
    holidayKey: 'allSaints',
    periodByZone: buildPeriodForAllZones({ startsOn: '2027-10-23', backToSchoolOn: '2027-11-08' }),
  },
  {
    holidayKey: 'christmas2027',
    periodByZone: buildPeriodForAllZones({ startsOn: '2027-12-18', backToSchoolOn: '2028-01-03' }),
  },
]

/** Working weeks (Monday to Friday) of the holidays, with the zones off, worked out from the dates above. */
export const SCHOOL_HOLIDAYS_2027_WEEKS: DibodevSchoolHolidayWeeks[] = [
  { firstDay: '2027-02-08', lastDay: '2027-02-12', zones: ['C'] },
  { firstDay: '2027-02-15', lastDay: '2027-02-19', zones: ['A', 'C'] },
  { firstDay: '2027-02-22', lastDay: '2027-02-26', zones: ['A', 'B'] },
  { firstDay: '2027-03-01', lastDay: '2027-03-05', zones: ['B'] },
  { firstDay: '2027-04-05', lastDay: '2027-04-09', zones: ['C'] },
  { firstDay: '2027-04-12', lastDay: '2027-04-16', zones: ['A', 'C'] },
  { firstDay: '2027-04-19', lastDay: '2027-04-23', zones: ['A', 'B'] },
  { firstDay: '2027-04-26', lastDay: '2027-04-30', zones: ['B'] },
  { firstDay: '2027-07-05', lastDay: '2027-09-01', zones: ['A', 'B', 'C'] },
  { firstDay: '2027-10-25', lastDay: '2027-11-05', zones: ['A', 'B', 'C'] },
  { firstDay: '2027-12-20', lastDay: '2027-12-31', zones: ['A', 'B', 'C'] },
]

/** Steps of the leave planning section, in display order. */
export const LEAVE_PLANNING_STEP_KEYS: DibodevLeavePlanningStepKey[] = [
  'askZones',
  'announcePeriod',
  'setOrder',
  'writtenRequest',
]

/** Page opened by each step of the leave planning section. */
export const LEAVE_PLANNING_STEP_ROUTE_NAMES: Record<DibodevLeavePlanningStepKey, string> = {
  askZones: CALENDAR_2027_TEMPLATE_ROUTE_NAME,
  announcePeriod: PUBLIC_HOLIDAYS_2027_ROUTE_NAME,
  setOrder: WEEKLY_SCHEDULE_TEMPLATE_ROUTE_NAME,
  writtenRequest: LEAVE_REQUEST_TEMPLATE_ROUTE_NAME,
}
