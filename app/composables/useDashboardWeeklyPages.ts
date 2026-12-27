import type { Ref } from 'vue'
import type { WeeklyCreatedPagesResponse } from '~~/server/types/dashboard/weeklyPages'

export type UseDashboardWeeklyPagesReturn = {
  weeklyPagesByPoint: Ref<Record<string, WeeklyCreatedPagesResponse>>
  weeklyPagesErrorByPoint: Ref<Record<string, string>>
  loadWeeklyPages: (pointId: string, force?: boolean) => Promise<void>
}

/**
 * Pages put online after each weekly point with their Google figures, read once per point and per session.
 *
 * @returns {UseDashboardWeeklyPagesReturn} The pages and the load error of each point, and the loader.
 */
export function useDashboardWeeklyPages(): UseDashboardWeeklyPagesReturn {
  const weeklyPagesByPoint: Ref<Record<string, WeeklyCreatedPagesResponse>> = useState(
    'dashboard-weekly-pages',
    (): Record<string, WeeklyCreatedPagesResponse> => ({}),
  )
  const weeklyPagesErrorByPoint: Ref<Record<string, string>> = useState(
    'dashboard-weekly-pages-errors',
    (): Record<string, string> => ({}),
  )
  const loadingPointIds: Ref<string[]> = useState('dashboard-weekly-pages-loading', (): string[] => [])

  /**
   * Loads the pages of one point, from the session cache unless forced.
   *
   * @param {string} pointId - The weekly point ("S18").
   * @param {boolean} force - Bypass the cache.
   * @returns {Promise<void>}
   */
  async function loadWeeklyPages(pointId: string, force: boolean = false): Promise<void> {
    if (loadingPointIds.value.includes(pointId) || (weeklyPagesByPoint.value[pointId] && !force)) {
      return
    }
    loadingPointIds.value = [...loadingPointIds.value, pointId]
    weeklyPagesErrorByPoint.value = { ...weeklyPagesErrorByPoint.value, [pointId]: '' }
    try {
      const response: WeeklyCreatedPagesResponse = await $fetch<WeeklyCreatedPagesResponse>(
        '/api/dashboard/weekly-pages',
        { query: { point: pointId } },
      )

      weeklyPagesByPoint.value = { ...weeklyPagesByPoint.value, [pointId]: response }
    } catch {
      weeklyPagesErrorByPoint.value = {
        ...weeklyPagesErrorByPoint.value,
        [pointId]: 'Impossible de charger les pages de ce point.',
      }
    } finally {
      loadingPointIds.value = loadingPointIds.value.filter(
        (loadingPointId: string): boolean => loadingPointId !== pointId,
      )
    }
  }

  return { weeklyPagesByPoint, weeklyPagesErrorByPoint, loadWeeklyPages }
}
