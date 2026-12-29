import type { SupportedLocale } from '~/core/constants/categorySlugs'
import { NBSP } from '~/core/constants/typography'

const MILLISECONDS_PER_DAY: number = 24 * 60 * 60 * 1000

/**
 * Formats calendar days given as `YYYY-MM-DD`, always in UTC so the server and the browser print the same day.
 * @class CalendarDateUtils
 */
export class CalendarDateUtils {
  /**
   * Formats a day and its month: "1er mars", "1 March", "1 de marzo".
   * @param {string} isoDate - The day, as `YYYY-MM-DD`.
   * @param {SupportedLocale} locale - The language of the page.
   * @returns {string} The day number and the month name.
   */
  public static formatDay(isoDate: string, locale: SupportedLocale): string {
    const dayNumber: number = CalendarDateUtils.parse(isoDate).getUTCDate()
    const monthName: string = CalendarDateUtils.formatPart(isoDate, locale, { month: 'long' })

    if (locale === 'es') return `${dayNumber}${NBSP}de${NBSP}${monthName}`
    if (locale === 'fr' && dayNumber === 1) return `1er${NBSP}${monthName}`
    return `${dayNumber}${NBSP}${monthName}`
  }

  /**
   * Formats a day with its weekday: "jeudi 6 mai", "Thursday 6 May", "jueves 6 de mayo".
   * @param {string} isoDate - The day, as `YYYY-MM-DD`.
   * @param {SupportedLocale} locale - The language of the page.
   * @returns {string} The weekday, the day number and the month name.
   */
  public static formatWeekdayAndDay(isoDate: string, locale: SupportedLocale): string {
    const weekdayName: string = CalendarDateUtils.formatPart(isoDate, locale, { weekday: 'long' })
    return `${weekdayName} ${CalendarDateUtils.formatDay(isoDate, locale)}`
  }

  /**
   * Formats a range of days with their weekdays: "Du samedi 1er mai au dimanche 9 mai".
   * @param {string} firstIsoDate - The first day, as `YYYY-MM-DD`.
   * @param {string} lastIsoDate - The last day, as `YYYY-MM-DD`.
   * @param {SupportedLocale} locale - The language of the page.
   * @returns {string} The range, written as a sentence fragment.
   */
  public static formatRange(firstIsoDate: string, lastIsoDate: string, locale: SupportedLocale): string {
    const firstDay: string = CalendarDateUtils.formatWeekdayAndDay(firstIsoDate, locale)
    const lastDay: string = CalendarDateUtils.formatWeekdayAndDay(lastIsoDate, locale)

    if (locale === 'fr') return `Du ${firstDay} au ${lastDay}`
    if (locale === 'es') return `Del ${firstDay} al ${lastDay}`
    return `${firstDay} to ${lastDay}`
  }

  /**
   * Formats the month of a day with a capital first letter: "Janvier".
   * @param {string} isoDate - Any day of the month, as `YYYY-MM-DD`.
   * @param {SupportedLocale} locale - The language of the page.
   * @returns {string} The month name.
   */
  public static formatMonthName(isoDate: string, locale: SupportedLocale): string {
    return CalendarDateUtils.capitalize(CalendarDateUtils.formatPart(isoDate, locale, { month: 'long' }))
  }

  /**
   * Counts the days of a range, both ends included.
   * @param {string} firstIsoDate - The first day, as `YYYY-MM-DD`.
   * @param {string} lastIsoDate - The last day, as `YYYY-MM-DD`.
   * @returns {number} The number of days.
   */
  public static countDays(firstIsoDate: string, lastIsoDate: string): number {
    const elapsedMilliseconds: number =
      CalendarDateUtils.parse(lastIsoDate).getTime() - CalendarDateUtils.parse(firstIsoDate).getTime()
    return elapsedMilliseconds / MILLISECONDS_PER_DAY + 1
  }

  /**
   * Gives today's date where the visitor is.
   * @returns {string} The day, as `YYYY-MM-DD`.
   */
  public static getToday(): string {
    const now: Date = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  }

  /**
   * Moves a day forward, or back with a negative number.
   * @param {string} isoDate - The day, as `YYYY-MM-DD`.
   * @param {number} dayCount - The number of days to add.
   * @returns {string} The new day, as `YYYY-MM-DD`.
   */
  public static addDays(isoDate: string, dayCount: number): string {
    const day: Date = CalendarDateUtils.parse(isoDate)
    day.setUTCDate(day.getUTCDate() + dayCount)
    return day.toISOString().slice(0, 10)
  }

  /**
   * Puts the first letter of a text in upper case.
   * @param {string} text - The text.
   * @returns {string} The text with a capital first letter.
   */
  public static capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1)
  }

  /**
   * Reads a `YYYY-MM-DD` day as midnight UTC.
   * @param {string} isoDate - The day, as `YYYY-MM-DD`.
   * @returns {Date} The date object.
   */
  private static parse(isoDate: string): Date {
    return new Date(`${isoDate}T00:00:00Z`)
  }

  /**
   * Formats one part of a day (weekday or month) in the given language.
   * @param {string} isoDate - The day, as `YYYY-MM-DD`.
   * @param {SupportedLocale} locale - The language of the page.
   * @param {Intl.DateTimeFormatOptions} options - The part to print.
   * @returns {string} The weekday or the month name.
   */
  private static formatPart(isoDate: string, locale: SupportedLocale, options: Intl.DateTimeFormatOptions): string {
    return new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(CalendarDateUtils.parse(isoDate))
  }
}
