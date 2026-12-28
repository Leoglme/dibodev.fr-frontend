<template>
  <DashboardCard
    :title="`Le point ${props.pointId} en un tableau`"
    :description="`Chaque chiffre, son évolution, l’objectif qu’il avait et celui du point ${props.nextPointId}.`"
    divided
  >
    <div
      class="dash-label hidden items-center gap-x-4 border-b border-(--dash-line-soft) bg-(--dash-canvas) px-5 py-2.5 @4xl/page:grid"
      :class="COLUMNS_CLASS"
      aria-hidden="true"
    >
      <span>Indicateur</span>
      <span class="text-right">{{ props.pointId }}</span>
      <span>Évolution</span>
      <span>Objectif {{ props.pointId }}</span>
      <span>Objectif {{ props.nextPointId }}</span>
    </div>

    <section v-for="group in props.groups" :key="group.channelKey" :aria-label="group.label">
      <h3
        class="dash-label flex items-center gap-2 border-b border-(--dash-line-soft) px-4 pt-4 pb-2 sm:px-5 @4xl/page:pt-3.5"
      >
        <DashboardChannelLogo :channel="group.channelKey" size="sm" aria-hidden="true" />
        {{ group.label }}
      </h3>
      <ul>
        <li
          v-for="row in group.rows"
          :key="row.metricKey"
          class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-b border-(--dash-line-soft) px-4 py-3 sm:px-5"
          :class="COLUMNS_CLASS"
        >
          <span class="min-w-0 text-sm text-gray-100">
            {{ row.label }}
            <span v-if="row.hint" class="text-muted block text-xs">{{ row.hint }}</span>
          </span>
          <span class="text-right text-[15px] font-medium text-gray-100 tabular-nums">{{ row.valueLabel }}</span>
          <div class="col-span-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 @4xl/page:contents">
            <span><DashboardDeltaBadge :delta="row.delta" :empty-label="WeeklyPointUtils.NO_COMPARISON_LABEL" /></span>
            <span class="inline-flex items-center gap-1.5 text-[13px] text-gray-200 tabular-nums">
              <template v-if="row.pointTarget">
                <span
                  class="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full"
                  :class="
                    row.pointTarget.isReached
                      ? 'bg-(--dash-green-tint) text-(--dash-green)'
                      : 'bg-(--dash-red-tint) text-(--dash-red)'
                  "
                >
                  <DashboardIcon :name="row.pointTarget.isReached ? 'check' : 'x'" :size="12" :stroke-width="2.4" />
                </span>
                <span class="text-muted @4xl/page:sr-only">Objectif {{ props.pointId }}</span>
                {{ row.pointTarget.goalLabel }}
                <span class="sr-only">{{ row.pointTarget.isReached ? 'atteint' : 'manqué' }}</span>
              </template>
              <span v-else class="text-muted @max-4xl/page:hidden">{{ MISSING_VALUE_LABEL }}</span>
            </span>
            <span class="inline-flex items-center gap-2 text-[13px] text-gray-200 tabular-nums">
              <template v-if="row.nextTarget">
                <DashboardIcon name="target" :size="14" class="text-muted shrink-0 @4xl/page:hidden" />
                <span class="text-muted @4xl/page:sr-only">Objectif {{ props.nextPointId }}</span>
                <span class="font-medium text-gray-100">{{ row.nextTarget.goalLabel }}</span>
                <template v-if="row.nextTarget.percent !== null">
                  <DashboardMeter class="!w-12 @max-4xl/page:hidden" :value="row.nextTarget.percent" :max="100" />
                  <span class="text-muted text-xs">{{ row.nextTarget.percent }}&nbsp;%</span>
                </template>
              </template>
              <span v-else class="text-muted @max-4xl/page:hidden">{{ MISSING_VALUE_LABEL }}</span>
            </span>
          </div>
        </li>
      </ul>
    </section>

    <section v-if="props.looseTargets.length > 0" :aria-label="`Autres objectifs du point ${props.nextPointId}`">
      <h3 class="dash-label flex items-center gap-2 border-b border-(--dash-line-soft) px-4 pt-4 pb-2 sm:px-5">
        <DashboardIcon name="target" :size="13" />
        Autres objectifs du point {{ props.nextPointId }}
      </h3>
      <ul>
        <li
          v-for="target in props.looseTargets"
          :key="target.label"
          class="flex items-center justify-between gap-4 border-b border-(--dash-line-soft) px-4 py-3 last:border-b-0 sm:px-5"
        >
          <span class="min-w-0 text-sm text-gray-100">{{ target.label }}</span>
          <span class="shrink-0 text-[15px] font-medium text-gray-100 tabular-nums">{{ target.goalLabel }}</span>
        </li>
      </ul>
    </section>

    <template #footer>
      <span>Le pourcentage dit quelle part de l’objectif du point {{ props.nextPointId }} est déjà atteinte.</span>
    </template>
  </DashboardCard>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type { DashboardWeeklyRecapCardProps } from '~/core/types/DashboardWeeklyRecapCard'
import type { DashboardWeeklyLooseTarget, DashboardWeeklyRecapGroup } from '~/core/types/DashboardWeeklyStats'
import DashboardChannelLogo from '~/components/dashboard/logos/DashboardChannelLogo.vue'
import DashboardCard from '~/components/dashboard/ui/DashboardCard.vue'
import DashboardDeltaBadge from '~/components/dashboard/ui/DashboardDeltaBadge.vue'
import DashboardIcon from '~/components/dashboard/ui/DashboardIcon.vue'
import DashboardMeter from '~/components/dashboard/ui/DashboardMeter.vue'
import { WeeklyPointUtils } from '~/core/utils/WeeklyPointUtils'

/** The table of a weekly point: each figure by channel with its evolution, the goal it had and the goal of the next point. */
const props: DashboardWeeklyRecapCardProps = defineProps({
  pointId: {
    type: String,
    required: true,
  },
  nextPointId: {
    type: String,
    required: true,
  },
  groups: {
    type: Array as PropType<DashboardWeeklyRecapGroup[]>,
    required: true,
  },
  looseTargets: {
    type: Array as PropType<DashboardWeeklyLooseTarget[]>,
    required: true,
  },
})

const MISSING_VALUE_LABEL: string = WeeklyPointUtils.MISSING_VALUE_LABEL
const COLUMNS_CLASS: string =
  '@4xl/page:grid-cols-[minmax(0,1.9fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.3fr)]'
</script>
