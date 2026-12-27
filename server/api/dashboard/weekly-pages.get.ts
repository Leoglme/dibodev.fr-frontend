import type { H3Event } from 'h3'
import type {
  WeeklyCreatedPage,
  WeeklyCreatedPagePerformance,
  WeeklyCreatedPagesFile,
  WeeklyCreatedPagesResponse,
} from '~~/server/types/dashboard/weeklyPages'
import type { SearchPerformanceDateRange } from '~~/server/types/dashboard/searchPerformance'
import type { GscSearchAnalyticsRow, GscSearchAnalyticsRunner } from '~~/server/utils/gscSearchAnalytics'
import { createError, getQuery } from 'h3'
import weeklyPagesFile from '~~/content/data/weekly-pages.json'
import { SearchConsoleService } from '~~/server/services/SearchConsoleService'
import { requireDashboardAuth } from '~~/server/utils/dashboardAuth'

const POINT_ID_PATTERN: RegExp = /^S\d{1,3}$/
const PAGE_ROW_LIMIT: number = 25_000

/**
 * Removes the trailing slash of an address so the file and Search Console spell a page the same way.
 *
 * @param {string} url - A page address.
 * @returns {string} The address without its trailing slash.
 */
function normalisePageUrl(url: string): string {
  return url.endsWith('/') ? url.slice(0, -1) : url
}

/**
 * Adds up the Google figures of the three language versions of one page.
 *
 * @param {WeeklyCreatedPage} page - The created page.
 * @param {Map<string, GscSearchAnalyticsRow>} rowsByUrl - Search Console rows, keyed by page address.
 * @returns {WeeklyCreatedPagePerformance} The page with its impressions, clicks and average position.
 */
function buildPagePerformance(
  page: WeeklyCreatedPage,
  rowsByUrl: Map<string, GscSearchAnalyticsRow>,
): WeeklyCreatedPagePerformance {
  let impressions: number = 0
  let clicks: number = 0
  let weightedPosition: number = 0

  for (const url of [page.url, ...page.alternateUrls]) {
    const row: GscSearchAnalyticsRow | undefined = rowsByUrl.get(normalisePageUrl(url))
    const rowImpressions: number = row?.impressions ?? 0

    impressions += rowImpressions
    clicks += row?.clicks ?? 0
    weightedPosition += (row?.position ?? 0) * rowImpressions
  }
  return {
    url: page.url,
    title: page.title,
    kind: page.kind,
    publishedAt: page.publishedAt,
    impressions,
    clicks,
    position: impressions > 0 ? weightedPosition / impressions : null,
  }
}

/**
 * GET /api/dashboard/weekly-pages?point=S18
 * Returns the pages put online after one weekly point with their Google figures since that day,
 * French, English and Spanish versions added up. Figures stay at zero when Search Console is not configured.
 */
export default defineEventHandler(async (event: H3Event): Promise<WeeklyCreatedPagesResponse> => {
  requireDashboardAuth(event)

  const pointId: string = String(getQuery(event).point ?? '').trim()

  if (!POINT_ID_PATTERN.test(pointId)) {
    throw createError({ statusCode: 400, statusMessage: 'A weekly point id is required (S18).' })
  }
  const file: WeeklyCreatedPagesFile = weeklyPagesFile as WeeklyCreatedPagesFile
  const createdPages: WeeklyCreatedPage[] = file.points[pointId] ?? []
  const emptyRows: Map<string, GscSearchAnalyticsRow> = new Map()

  if (createdPages.length === 0) {
    return { gscConnected: true, pages: [] }
  }
  const range: SearchPerformanceDateRange = {
    startDate: createdPages.map((page: WeeklyCreatedPage): string => page.publishedAt).sort()[0]!,
    endDate: new Date().toISOString().slice(0, 10),
  }
  const run: GscSearchAnalyticsRunner | null = await SearchConsoleService.createSearchAnalyticsRunner()

  if (!run) {
    return {
      gscConnected: false,
      pages: createdPages.map(
        (page: WeeklyCreatedPage): WeeklyCreatedPagePerformance => buildPagePerformance(page, emptyRows),
      ),
    }
  }

  try {
    const rows: GscSearchAnalyticsRow[] = await run({
      ...range,
      dimensions: ['page'],
      rowLimit: PAGE_ROW_LIMIT,
      dataState: 'all',
    })
    const rowsByUrl: Map<string, GscSearchAnalyticsRow> = new Map(
      rows.map((row: GscSearchAnalyticsRow): [string, GscSearchAnalyticsRow] => [
        normalisePageUrl(row.keys?.[0] ?? ''),
        row,
      ]),
    )
    return {
      gscConnected: true,
      pages: createdPages
        .map((page: WeeklyCreatedPage): WeeklyCreatedPagePerformance => buildPagePerformance(page, rowsByUrl))
        .sort(
          (a: WeeklyCreatedPagePerformance, b: WeeklyCreatedPagePerformance): number =>
            b.impressions - a.impressions || b.clicks - a.clicks,
        ),
    }
  } catch (e: unknown) {
    const message: string = e instanceof Error ? e.message : 'Search Console request failed.'
    throw createError({ statusCode: 502, statusMessage: `Search Console: ${message}` })
  }
})
