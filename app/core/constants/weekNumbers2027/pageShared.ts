import type { DibodevPublicHolidayDate } from '~/core/types/DibodevPublicHolidays2027Page'
import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'
import type {
  DibodevNumberedWeek,
  DibodevWeekKeyDate,
  DibodevWeekQuarter,
  DibodevWeekQuarterKey,
} from '~/core/types/DibodevWeekNumbers2027Page'
import { PUBLIC_HOLIDAYS_2027_DATES } from '~/core/constants/publicHolidays2027/pageShared'
import { CalendarDateUtils } from '~/core/utils/CalendarDateUtils'

/** Day the sources were last read and the weeks last checked: move it at each re-read. */
export const WEEK_NUMBERS_2027_PAGE_UPDATED_AT: string = '2026-12-28'

/** Route name of the page (`app/pages/week-numbers-2027.vue`). */
export const WEEK_NUMBERS_2027_ROUTE_NAME: string = 'week-numbers-2027'

export const WEEK_NUMBERS_2027_TABLE_ANCHOR_ID: string = 'semaines'

/** Microsoft, WEEKNUM function, System 2: week 1 contains the first Thursday. English page on purpose: the French version says "mardi" by mistake. */
export const ISO_WEEK_RULE_SOURCE: DibodevSourceReference = {
  name: 'Microsoft',
  url: 'https://support.microsoft.com/en-us/excel/functions/weeknum-function',
}

const DAYS_PER_WEEK: number = 7
const WEEK_COUNT: number = 52
const WEEKS_PER_QUARTER: number = 13

/** Monday of the week that contains 4 January 2027, so week 1 under ISO 8601. */
const FIRST_MONDAY: string = '2027-01-04'

/** The holidays of 2027, plus 1 January 2028, which falls in week 52 of 2027. */
const HOLIDAYS_OF_THE_WEEKS: DibodevPublicHolidayDate[] = [
  ...PUBLIC_HOLIDAYS_2027_DATES,
  { holidayKey: 'newYear', isoDate: '2028-01-01' },
]

const QUARTER_KEYS: DibodevWeekQuarterKey[] = ['first', 'second', 'third', 'fourth']

/** The 52 weeks of 2027, from Monday 4 January 2027 to Sunday 2 January 2028, each with its public holidays. */
const WEEKS_2027: DibodevNumberedWeek[] = Array.from(
  { length: WEEK_COUNT },
  (_: unknown, weekIndex: number): DibodevNumberedWeek => {
    const monday: string = CalendarDateUtils.addDays(FIRST_MONDAY, weekIndex * DAYS_PER_WEEK)
    const sunday: string = CalendarDateUtils.addDays(monday, DAYS_PER_WEEK - 1)
    return {
      weekNumber: weekIndex + 1,
      monday,
      sunday,
      holidays: HOLIDAYS_OF_THE_WEEKS.filter(
        (holiday: DibodevPublicHolidayDate): boolean => holiday.isoDate >= monday && holiday.isoDate <= sunday,
      ),
    }
  },
)

/** The same weeks in four groups of thirteen. */
export const WEEKS_2027_BY_QUARTER: DibodevWeekQuarter[] = QUARTER_KEYS.map(
  (quarterKey: DibodevWeekQuarterKey, quarterIndex: number): DibodevWeekQuarter => ({
    quarterKey,
    weeks: WEEKS_2027.slice(quarterIndex * WEEKS_PER_QUARTER, (quarterIndex + 1) * WEEKS_PER_QUARTER),
  }),
)

/** Clock changes fall on the last Sunday of March and October; the school dates are those of `schoolHolidays2027/pageShared.ts`. */
export const WEEK_NUMBERS_2027_KEY_DATES: DibodevWeekKeyDate[] = [
  { keyDateKey: 'summerTime', isoDate: '2027-03-28' },
  { keyDateKey: 'summerHolidays', isoDate: '2027-07-03' },
  { keyDateKey: 'backToSchool', isoDate: '2027-09-02' },
  { keyDateKey: 'winterTime', isoDate: '2027-10-31' },
  { keyDateKey: 'christmas', isoDate: '2027-12-25' },
  { keyDateKey: 'newYearsEve', isoDate: '2027-12-31' },
]

/**
 * Gives the week number of a day between 4 January 2027 and 2 January 2028.
 * @param {string} isoDate - The day, as `YYYY-MM-DD`.
 * @returns {number} The ISO 8601 week number.
 */
export function getWeekNumber2027(isoDate: string): number {
  return Math.ceil(CalendarDateUtils.countDays(FIRST_MONDAY, isoDate) / DAYS_PER_WEEK)
}
