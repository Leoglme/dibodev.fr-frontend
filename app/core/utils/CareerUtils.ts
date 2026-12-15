/** Léo started coding in 2017, self-taught; the month is not known, so the count starts in December to never run ahead. */
const DEVELOPER_START_YEAR: number = 2017
const DEVELOPER_START_MONTH_INDEX: number = 11
const FIRST_DEVELOPER_JOB_YEAR: number = 2020
const FIRST_DEVELOPER_JOB_MONTH_INDEX: number = 9

/**
 * Figures about Léo's career shown on the site.
 */
export class CareerUtils {
  /**
   * Counts the full years of experience since 2017, so the figure goes up by itself every December.
   * @param {Date} today - Date to count up to.
   * @returns {number} Whole years of experience.
   */
  public static getYearsOfExperience(today: Date = new Date()): number {
    return CareerUtils.countFullYearsSince(DEVELOPER_START_YEAR, DEVELOPER_START_MONTH_INDEX, today)
  }

  /**
   * Counts the full years since Léo's first developer job, at Kodeva in October 2020, so the figure goes up by itself every October.
   * @param {Date} today - Date to count up to.
   * @returns {number} Whole years since the first developer job.
   */
  public static getYearsSinceFirstDeveloperJob(today: Date = new Date()): number {
    return CareerUtils.countFullYearsSince(FIRST_DEVELOPER_JOB_YEAR, FIRST_DEVELOPER_JOB_MONTH_INDEX, today)
  }

  /**
   * Counts the full years between a start month and a date.
   * @param {number} startYear - Year of the start.
   * @param {number} startMonthIndex - Month of the start, 0 for January.
   * @param {Date} today - Date to count up to.
   * @returns {number} Whole years since the start.
   */
  private static countFullYearsSince(startYear: number, startMonthIndex: number, today: Date): number {
    const hasReachedStartMonth: boolean = today.getMonth() >= startMonthIndex
    return today.getFullYear() - startYear - (hasReachedStartMonth ? 0 : 1)
  }
}
