<template>
  <DashboardPage title="Statistiques" icon="chart-column">
    <template #actions>
      <DashboardButton
        variant="ghost"
        square
        icon="refresh-cw"
        :loading="isLoadingWeeklyPoints"
        aria-label="Actualiser les statistiques"
        data-tip="Actualiser"
        @click="reloadWeeklyPoints"
      />
    </template>
    <template v-if="selectedPoint" #toolbar>
      <DashboardSelect
        id="weekly-stats-point"
        :model-value="selectedPoint.id"
        :options="pointOptions"
        screen-reader-label="Point affiché"
        @update:model-value="onSelectPoint"
      />
      <p class="text-muted min-w-0 flex-1 truncate text-[13px]">
        Semaine {{ WeeklyPointUtils.formatWeekRange(selectedPoint.weekStart, selectedPoint.weekEnd) }}
      </p>
      <DashboardSegmented
        :model-value="activeTab"
        :options="DASHBOARD_WEEKLY_STAT_TABS"
        screen-reader-label="Partie des statistiques"
        @update:model-value="onSelectTab"
      />
    </template>

    <template v-if="selectedPoint && activeTab === 'tableau'">
      <DashboardWeeklyRecapCard
        :point-id="selectedPoint.id"
        :next-point-id="nextPointId"
        :groups="recapGroups"
        :loose-targets="looseTargets"
      />
      <div class="grid gap-4 @4xl/page:grid-cols-2">
        <DashboardCard
          title="Objectifs atteints, point après point"
          description="Parmi les objectifs chiffrés fixés au point précédent."
        >
          <template v-if="targetHistory.points.length > 0">
            <div class="px-2 pt-4 pb-1 sm:px-3">
              <DashboardChartLegend class="px-2 pb-2" :series="targetHistory.series" />
              <DashboardSeriesChart
                form="stackedBars"
                :series="targetHistory.series"
                :points="targetHistory.points"
                :highlighted-point-id="highlightedTargetHistoryPointId"
                :description="targetHistory.description"
              />
            </div>
            <DashboardSeriesChartFigures :series="targetHistory.series" :points="targetHistory.points" />
          </template>
          <p v-else class="text-muted px-4 py-6 text-sm sm:px-5">Aucun objectif chiffré n’a encore été jugé.</p>
        </DashboardCard>
        <DashboardCard
          :title="`D’où viennent les visites du point ${selectedPoint.id}`"
          description="Clics depuis Google et Bing, visites venues d’un assistant IA."
        >
          <div v-if="visitShare.length > 0" class="px-4 pt-5 pb-5 sm:px-5">
            <DashboardShareBar
              :segments="visitShare"
              :description="`Répartition des visites du point ${selectedPoint.id} par origine.`"
            />
          </div>
          <p v-else class="text-muted px-4 py-6 text-sm sm:px-5">Aucune visite mesurée à ce point.</p>
        </DashboardCard>
      </div>
    </template>

    <template v-else-if="selectedPoint && activeTab === 'graphiques'">
      <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <p class="text-muted min-w-0 text-[13px]">
          Le point {{ selectedPoint.id }} est mis en avant ; la ligne pointillée est l’objectif du point
          {{ nextPointId }}.
        </p>
        <DashboardSegmented
          :model-value="chartRange"
          :options="DASHBOARD_WEEKLY_STAT_RANGE_OPTIONS"
          screen-reader-label="Points affichés par les graphiques"
          @update:model-value="onSelectRange"
        />
      </div>
      <div class="grid gap-4 @4xl/page:grid-cols-2">
        <DashboardMetricEvolutionCard v-for="chart in charts" :key="chart.key" :chart="chart" />
      </div>
    </template>

    <DashboardCreatedPagesCard
      v-else-if="selectedPoint"
      :point-id="selectedPoint.id"
      :pages="selectedPointPages?.pages ?? []"
      :is-loading="!selectedPointPages && !selectedPointPagesError"
      :is-search-console-connected="selectedPointPages?.gscConnected ?? true"
      :error-message="selectedPointPages ? '' : selectedPointPagesError"
      @retry="loadShownPages(true)"
    />

    <DashboardEmptyState
      v-else-if="weeklyPointsError"
      icon="circle-alert"
      :title="weeklyPointsError"
      text="Le serveur n’a pas répondu. Les points eux-mêmes ne sont pas perdus."
      is-error
    >
      <DashboardButton variant="outline" icon="rotate-cw" class="max-md:h-11" @click="reloadWeeklyPoints">
        Réessayer
      </DashboardButton>
    </DashboardEmptyState>
    <div
      v-else-if="isLoadingWeeklyPoints || !weeklyPointsFile"
      class="flex flex-col gap-5 md:gap-6"
      aria-busy="true"
      aria-label="Chargement des statistiques"
    >
      <span class="dash-skeleton h-[420px]" />
      <div class="grid gap-4 @4xl/page:grid-cols-2">
        <span v-for="index in 2" :key="index" class="dash-skeleton h-[320px]" />
      </div>
    </div>
    <DashboardEmptyState
      v-else
      icon="chart-column"
      title="Aucun point hebdo pour l’instant"
      text="Les statistiques apparaîtront ici dès le premier point enregistré."
    />
  </DashboardPage>
</template>

<script lang="ts" setup>
import type { ComputedRef, Ref } from 'vue'
import type { UseDashboardToastReturn } from '~/composables/useDashboardToast'
import type { UseDashboardWeeklyPagesReturn } from '~/composables/useDashboardWeeklyPages'
import type { UseDashboardWeeklyPointsReturn } from '~/composables/useDashboardWeeklyPoints'
import type { DashboardSelectOption } from '~/core/types/Dashboard'
import type { DashboardSeriesChartPoint } from '~/core/types/DashboardSeriesChart'
import type { DashboardShareBarSegment } from '~/core/types/DashboardShareBar'
import type { DashboardWeeklyPoint } from '~/core/types/DashboardWeeklyPoint'
import type {
  DashboardWeeklyLooseTarget,
  DashboardWeeklyRecapGroup,
  DashboardWeeklyStatChart,
  DashboardWeeklyStatRange,
  DashboardWeeklyStatTabKey,
  DashboardWeeklyTargetHistory,
} from '~/core/types/DashboardWeeklyStats'
import type { WeeklyCreatedPagesResponse } from '~~/server/types/dashboard/weeklyPages'
import { computed, onMounted, ref, watch } from 'vue'
import DashboardCreatedPagesCard from '~/components/dashboard/cards/DashboardCreatedPagesCard.vue'
import DashboardMetricEvolutionCard from '~/components/dashboard/cards/DashboardMetricEvolutionCard.vue'
import DashboardWeeklyRecapCard from '~/components/dashboard/cards/DashboardWeeklyRecapCard.vue'
import DashboardChartLegend from '~/components/dashboard/charts/DashboardChartLegend.vue'
import DashboardSeriesChart from '~/components/dashboard/charts/DashboardSeriesChart.vue'
import DashboardSeriesChartFigures from '~/components/dashboard/charts/DashboardSeriesChartFigures.vue'
import DashboardShareBar from '~/components/dashboard/charts/DashboardShareBar.vue'
import DashboardPage from '~/components/dashboard/shell/DashboardPage.vue'
import DashboardButton from '~/components/dashboard/ui/DashboardButton.vue'
import DashboardCard from '~/components/dashboard/ui/DashboardCard.vue'
import DashboardEmptyState from '~/components/dashboard/ui/DashboardEmptyState.vue'
import DashboardSegmented from '~/components/dashboard/ui/DashboardSegmented.vue'
import DashboardSelect from '~/components/dashboard/ui/DashboardSelect.vue'
import { useDashboardToast } from '~/composables/useDashboardToast'
import { useDashboardWeeklyPages } from '~/composables/useDashboardWeeklyPages'
import { useDashboardWeeklyPoints } from '~/composables/useDashboardWeeklyPoints'
import {
  DASHBOARD_WEEKLY_STAT_DEFAULT_RANGE,
  DASHBOARD_WEEKLY_STAT_DEFAULT_TAB,
  DASHBOARD_WEEKLY_STAT_RANGE_OPTIONS,
  DASHBOARD_WEEKLY_STAT_TABS,
} from '~/core/constants/dashboardWeeklyStats'
import { WeeklyPointUtils } from '~/core/utils/WeeklyPointUtils'
import { WeeklyStatsUtils } from '~/core/utils/WeeklyStatsUtils'

definePageMeta({
  layout: 'dashboard',
})

useHead({
  title: 'Statistiques · Dibodev Admin',
})

const route: ReturnType<typeof useRoute> = useRoute()
const router: ReturnType<typeof useRouter> = useRouter()

const { weeklyPointsFile, isLoadingWeeklyPoints, weeklyPointsError, loadWeeklyPoints }: UseDashboardWeeklyPointsReturn =
  useDashboardWeeklyPoints()
const { weeklyPagesByPoint, weeklyPagesErrorByPoint, loadWeeklyPages }: UseDashboardWeeklyPagesReturn =
  useDashboardWeeklyPages()
const { showToast }: UseDashboardToastReturn = useDashboardToast()

const chartRange: Ref<DashboardWeeklyStatRange> = ref<DashboardWeeklyStatRange>(DASHBOARD_WEEKLY_STAT_DEFAULT_RANGE)

const sortedPoints: ComputedRef<DashboardWeeklyPoint[]> = computed((): DashboardWeeklyPoint[] =>
  WeeklyPointUtils.sortPoints(weeklyPointsFile.value?.points ?? []),
)

const selectedPoint: ComputedRef<DashboardWeeklyPoint | null> = computed(
  (): DashboardWeeklyPoint | null =>
    sortedPoints.value.find((point: DashboardWeeklyPoint): boolean => point.id === route.query.point) ??
    sortedPoints.value[sortedPoints.value.length - 1] ??
    null,
)

const activeTab: ComputedRef<DashboardWeeklyStatTabKey> = computed(
  (): DashboardWeeklyStatTabKey =>
    DASHBOARD_WEEKLY_STAT_TABS.find(
      (tab: (typeof DASHBOARD_WEEKLY_STAT_TABS)[number]): boolean => tab.value === route.query.tab,
    )?.value ?? DASHBOARD_WEEKLY_STAT_DEFAULT_TAB,
)

const nextPointId: ComputedRef<string> = computed((): string =>
  selectedPoint.value ? WeeklyStatsUtils.resolveNextPointId(sortedPoints.value, selectedPoint.value) : '',
)

const pointOptions: ComputedRef<DashboardSelectOption[]> = computed((): DashboardSelectOption[] =>
  WeeklyStatsUtils.buildPointOptions(sortedPoints.value),
)

const recapGroups: ComputedRef<DashboardWeeklyRecapGroup[]> = computed((): DashboardWeeklyRecapGroup[] =>
  selectedPoint.value ? WeeklyStatsUtils.buildRecapGroups(sortedPoints.value, selectedPoint.value) : [],
)

const looseTargets: ComputedRef<DashboardWeeklyLooseTarget[]> = computed((): DashboardWeeklyLooseTarget[] =>
  selectedPoint.value ? WeeklyStatsUtils.buildLooseTargets(selectedPoint.value) : [],
)

const charts: ComputedRef<DashboardWeeklyStatChart[]> = computed((): DashboardWeeklyStatChart[] =>
  selectedPoint.value ? WeeklyStatsUtils.buildCharts(sortedPoints.value, selectedPoint.value, chartRange.value) : [],
)

const targetHistory: ComputedRef<DashboardWeeklyTargetHistory> = computed(
  (): DashboardWeeklyTargetHistory => WeeklyStatsUtils.buildTargetHistory(sortedPoints.value),
)

const highlightedTargetHistoryPointId: ComputedRef<string | null> = computed((): string | null =>
  targetHistory.value.points.some((point: DashboardSeriesChartPoint): boolean => point.id === selectedPoint.value?.id)
    ? (selectedPoint.value?.id ?? null)
    : null,
)

const visitShare: ComputedRef<DashboardShareBarSegment[]> = computed((): DashboardShareBarSegment[] =>
  selectedPoint.value ? WeeklyStatsUtils.buildVisitShare(selectedPoint.value) : [],
)

const selectedPointPages: ComputedRef<WeeklyCreatedPagesResponse | null> = computed(
  (): WeeklyCreatedPagesResponse | null =>
    selectedPoint.value ? (weeklyPagesByPoint.value[selectedPoint.value.id] ?? null) : null,
)

const selectedPointPagesError: ComputedRef<string> = computed((): string =>
  selectedPoint.value ? (weeklyPagesErrorByPoint.value[selectedPoint.value.id] ?? '') : '',
)

/**
 * Writes the selected point in the address, so the page can be reloaded or shared on that point.
 *
 * @param {string} pointId - Id of the point to show.
 * @returns {void}
 */
function onSelectPoint(pointId: string): void {
  router.replace({ query: { ...route.query, point: pointId } }).catch((): void => undefined)
}

/**
 * Writes the shown part of the page in the address.
 *
 * @param {string} tab - Value of the chosen segment.
 * @returns {void}
 */
function onSelectTab(tab: string): void {
  router.replace({ query: { ...route.query, tab } }).catch((): void => undefined)
}

/**
 * Changes the points drawn by the evolution charts.
 *
 * @param {string} range - Value of the chosen segment.
 * @returns {void}
 */
function onSelectRange(range: string): void {
  chartRange.value = range === 'recent' ? 'recent' : 'all'
}

/**
 * Reads the weekly points again from the server, and the listed pages with them.
 *
 * @returns {Promise<void>}
 */
async function reloadWeeklyPoints(): Promise<void> {
  await loadWeeklyPoints(true)

  if (weeklyPointsError.value && weeklyPointsFile.value) {
    showToast({ tone: 'red', title: weeklyPointsError.value, text: 'Les points affichés sont ceux déjà chargés.' })
  }
  loadShownPages(true)
}

/**
 * Loads the pages of the selected point once the part that lists them is shown.
 *
 * @param {boolean} force - Read them again even when they were already loaded.
 * @returns {void}
 */
function loadShownPages(force: boolean = false): void {
  if (activeTab.value === 'pages' && selectedPoint.value) {
    loadWeeklyPages(selectedPoint.value.id, force).catch((): void => undefined)
  }
}

watch(
  (): string => `${activeTab.value}:${selectedPoint.value?.id ?? ''}`,
  (): void => loadShownPages(),
)

onMounted((): void => {
  loadWeeklyPoints().catch((): void => undefined)
  loadShownPages()
})
</script>
