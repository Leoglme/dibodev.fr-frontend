import type {
  DibodevBridgePeriod,
  DibodevMonthWorkingDays,
  DibodevPublicHolidayDate,
} from '~/core/types/DibodevPublicHolidays2027Page'

/** Day the official pages were last read: move it at each re-read. */
export const PUBLIC_HOLIDAYS_2027_PAGE_UPDATED_AT: string = '2026-12-28'

/** Route name of the page (`app/pages/french-public-holidays-2027.vue`). */
export const PUBLIC_HOLIDAYS_2027_ROUTE_NAME: string = 'french-public-holidays-2027'

export const PUBLIC_HOLIDAYS_2027_TABLE_ANCHOR_ID: string = 'jours-feries'

/** The eleven public holidays of article L3133-1 of the Labour Code, dated by Service-Public (news A19019, page F2405) and checked by calculation from Easter Sunday, 28 March 2027. */
export const PUBLIC_HOLIDAYS_2027_DATES: DibodevPublicHolidayDate[] = [
  { holidayKey: 'newYear', isoDate: '2027-01-01' },
  { holidayKey: 'easterMonday', isoDate: '2027-03-29' },
  { holidayKey: 'labourDay', isoDate: '2027-05-01' },
  { holidayKey: 'ascension', isoDate: '2027-05-06' },
  { holidayKey: 'victoryDay', isoDate: '2027-05-08' },
  { holidayKey: 'whitMonday', isoDate: '2027-05-17' },
  { holidayKey: 'nationalDay', isoDate: '2027-07-14' },
  { holidayKey: 'assumption', isoDate: '2027-08-15' },
  { holidayKey: 'allSaints', isoDate: '2027-11-01' },
  { holidayKey: 'armistice', isoDate: '2027-11-11' },
  { holidayKey: 'christmas', isoDate: '2027-12-25' },
]

/** Bridges and long breaks, calculated for a Monday to Friday week with every public holiday off, shortest leave first. */
export const PUBLIC_HOLIDAYS_2027_BRIDGES: DibodevBridgePeriod[] = [
  { bridgeKey: 'ascension', leaveDayCount: 1, firstDayOff: '2027-05-06', lastDayOff: '2027-05-09' },
  { bridgeKey: 'armistice', leaveDayCount: 1, firstDayOff: '2027-11-11', lastDayOff: '2027-11-14' },
  { bridgeKey: 'beforeNationalDay', leaveDayCount: 2, firstDayOff: '2027-07-10', lastDayOff: '2027-07-14' },
  { bridgeKey: 'afterNationalDay', leaveDayCount: 2, firstDayOff: '2027-07-14', lastDayOff: '2027-07-18' },
  { bridgeKey: 'easterWeek', leaveDayCount: 4, firstDayOff: '2027-03-27', lastDayOff: '2027-04-04' },
  { bridgeKey: 'earlyMay', leaveDayCount: 4, firstDayOff: '2027-05-01', lastDayOff: '2027-05-09' },
  { bridgeKey: 'allSaintsWeek', leaveDayCount: 4, firstDayOff: '2027-10-30', lastDayOff: '2027-11-07' },
  { bridgeKey: 'ascensionToWhitMonday', leaveDayCount: 6, firstDayOff: '2027-05-06', lastDayOff: '2027-05-17' },
]

/** Counted by script from the eleven dates above; the year adds up to 7 weekday holidays, 254 and 303 days. */
export const PUBLIC_HOLIDAYS_2027_WORKING_DAYS_BY_MONTH: DibodevMonthWorkingDays[] = [
  {
    firstDayOfMonth: '2027-01-01',
    weekdayHolidayCount: 1,
    weekdayWorkingDayCount: 20,
    mondayToSaturdayWorkingDayCount: 25,
  },
  {
    firstDayOfMonth: '2027-02-01',
    weekdayHolidayCount: 0,
    weekdayWorkingDayCount: 20,
    mondayToSaturdayWorkingDayCount: 24,
  },
  {
    firstDayOfMonth: '2027-03-01',
    weekdayHolidayCount: 1,
    weekdayWorkingDayCount: 22,
    mondayToSaturdayWorkingDayCount: 26,
  },
  {
    firstDayOfMonth: '2027-04-01',
    weekdayHolidayCount: 0,
    weekdayWorkingDayCount: 22,
    mondayToSaturdayWorkingDayCount: 26,
  },
  {
    firstDayOfMonth: '2027-05-01',
    weekdayHolidayCount: 2,
    weekdayWorkingDayCount: 19,
    mondayToSaturdayWorkingDayCount: 22,
  },
  {
    firstDayOfMonth: '2027-06-01',
    weekdayHolidayCount: 0,
    weekdayWorkingDayCount: 22,
    mondayToSaturdayWorkingDayCount: 26,
  },
  {
    firstDayOfMonth: '2027-07-01',
    weekdayHolidayCount: 1,
    weekdayWorkingDayCount: 21,
    mondayToSaturdayWorkingDayCount: 26,
  },
  {
    firstDayOfMonth: '2027-08-01',
    weekdayHolidayCount: 0,
    weekdayWorkingDayCount: 22,
    mondayToSaturdayWorkingDayCount: 26,
  },
  {
    firstDayOfMonth: '2027-09-01',
    weekdayHolidayCount: 0,
    weekdayWorkingDayCount: 22,
    mondayToSaturdayWorkingDayCount: 26,
  },
  {
    firstDayOfMonth: '2027-10-01',
    weekdayHolidayCount: 0,
    weekdayWorkingDayCount: 21,
    mondayToSaturdayWorkingDayCount: 26,
  },
  {
    firstDayOfMonth: '2027-11-01',
    weekdayHolidayCount: 2,
    weekdayWorkingDayCount: 20,
    mondayToSaturdayWorkingDayCount: 24,
  },
  {
    firstDayOfMonth: '2027-12-01',
    weekdayHolidayCount: 0,
    weekdayWorkingDayCount: 23,
    mondayToSaturdayWorkingDayCount: 26,
  },
]
