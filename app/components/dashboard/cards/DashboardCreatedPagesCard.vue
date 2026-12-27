<template>
  <DashboardCard
    :title="`Pages mises en ligne au point ${props.pointId}`"
    description="Chiffres Google de chaque page depuis sa mise en ligne, ses trois langues additionnées."
    divided
  >
    <DashboardEmptyState
      v-if="props.errorMessage"
      icon="circle-alert"
      :title="props.errorMessage"
      text="Le serveur ou Search Console n’a pas répondu."
      is-error
    >
      <DashboardButton variant="outline" icon="rotate-cw" class="max-md:h-11" @click="emit('retry')">
        Réessayer
      </DashboardButton>
    </DashboardEmptyState>
    <div
      v-else-if="props.isLoading"
      class="flex flex-col gap-2.5 px-4 py-4 sm:px-5"
      aria-busy="true"
      aria-label="Chargement des pages de ce point"
    >
      <span v-for="index in 5" :key="index" class="dash-skeleton h-12" />
    </div>
    <DashboardEmptyState
      v-else-if="props.pages.length === 0"
      icon="file-text"
      title="Aucune page mise en ligne à ce point"
      text="Les pages créées entre ce point et le suivant apparaîtront ici."
    />
    <template v-else>
      <p
        v-if="!props.isSearchConsoleConnected"
        class="flex items-center gap-2 border-b border-(--dash-line-soft) bg-(--dash-amber-tint) px-4 py-2.5 text-[13px] text-(--dash-amber) sm:px-5"
        role="status"
      >
        <DashboardIcon name="circle-alert" :size="15" class="shrink-0" />
        Search Console n’est pas connectée ici : les pages sont listées sans leurs chiffres.
      </p>
      <dl class="grid grid-cols-2 border-b border-(--dash-line-soft) @2xl/page:grid-cols-4">
        <div
          v-for="total in totals"
          :key="total.label"
          class="border-(--dash-line-soft) px-4 py-3.5 odd:border-r sm:px-5 @2xl/page:border-r @2xl/page:last:border-r-0 [&:nth-child(-n+2)]:border-b @2xl/page:[&:nth-child(-n+2)]:border-b-0"
        >
          <dt class="dash-label">{{ total.label }}</dt>
          <dd class="mt-1 text-[22px] leading-tight font-medium tracking-[-0.01em] text-gray-100 tabular-nums">
            {{ total.valueLabel }}
          </dd>
        </div>
      </dl>

      <div
        class="dash-label hidden items-center gap-x-4 border-b border-(--dash-line-soft) bg-(--dash-canvas) px-5 py-2.5 @4xl/page:grid"
        :class="COLUMNS_CLASS"
        aria-hidden="true"
      >
        <span>Page</span>
        <span>Impressions</span>
        <span class="text-right">Clics</span>
        <span class="text-right">Position</span>
      </div>
      <ul>
        <li
          v-for="page in visiblePages"
          :key="page.url"
          class="grid grid-cols-1 items-center gap-x-4 gap-y-2 border-b border-(--dash-line-soft) px-4 py-3 last:border-b-0 sm:px-5"
          :class="COLUMNS_CLASS"
        >
          <div class="min-w-0">
            <a
              :href="page.url"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-primary text-sm font-medium text-gray-100 hover:underline"
            >
              {{ page.title }}
            </a>
            <p class="text-muted mt-0.5 flex min-w-0 items-center gap-2 text-xs">
              <span class="shrink-0 rounded border border-gray-300 px-1.5 py-px text-[11px] font-medium text-gray-200">
                {{ KIND_LABELS[page.kind] }}
              </span>
              <span class="truncate">{{ WeeklyPointUtils.formatUrlForDisplay(page.url) }}</span>
            </p>
          </div>
          <template v-if="page.impressions > 0">
            <span class="flex items-center gap-2.5 text-sm text-gray-100 tabular-nums">
              <DashboardMeter class="!w-16 @4xl/page:!w-20" :value="page.impressions" :max="largestImpressionCount" />
              <span class="font-medium @max-4xl/page:hidden">
                {{ DashboardFormatUtils.formatNumber(page.impressions) }}
                <span class="sr-only">impressions</span>
              </span>
              <span class="text-[13px] text-gray-200 @4xl/page:hidden">
                {{ DashboardFormatUtils.plural(page.impressions, 'impression') }} ·
                {{ DashboardFormatUtils.plural(page.clicks, 'clic') }}
              </span>
              <DashboardPositionBadge
                v-if="page.position !== null"
                class="ml-auto @4xl/page:hidden"
                :position="page.position"
              />
            </span>
            <span class="text-right text-sm text-gray-100 tabular-nums @max-4xl/page:hidden">
              {{ DashboardFormatUtils.formatNumber(page.clicks) }}
              <span class="sr-only">clics</span>
            </span>
            <span class="text-right @max-4xl/page:hidden">
              <span class="sr-only">Position</span>
              <DashboardPositionBadge v-if="page.position !== null" :position="page.position" />
            </span>
          </template>
          <span v-else class="text-muted text-[13px] @4xl/page:col-span-3">
            {{ props.isSearchConsoleConnected ? 'Aucune impression pour l’instant' : MISSING_VALUE_LABEL }}
          </span>
        </li>
      </ul>
    </template>

    <template v-if="hiddenPageCount > 0 || isExpanded" #footer>
      <DashboardButton variant="ghost" class="max-md:h-10" @click="isExpanded = !isExpanded">
        {{ isExpanded ? 'Réduire la liste' : showMoreLabel }}
      </DashboardButton>
    </template>
  </DashboardCard>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType, Ref } from 'vue'
import type { DashboardCreatedPagesCardProps, DashboardCreatedPagesTotal } from '~/core/types/DashboardCreatedPagesCard'
import type { WeeklyCreatedPageKind, WeeklyCreatedPagePerformance } from '~~/server/types/dashboard/weeklyPages'
import { computed, ref, watch } from 'vue'
import DashboardButton from '~/components/dashboard/ui/DashboardButton.vue'
import DashboardCard from '~/components/dashboard/ui/DashboardCard.vue'
import DashboardEmptyState from '~/components/dashboard/ui/DashboardEmptyState.vue'
import DashboardIcon from '~/components/dashboard/ui/DashboardIcon.vue'
import DashboardMeter from '~/components/dashboard/ui/DashboardMeter.vue'
import DashboardPositionBadge from '~/components/dashboard/ui/DashboardPositionBadge.vue'
import { DashboardFormatUtils } from '~/core/utils/DashboardFormatUtils'
import { WeeklyPointUtils } from '~/core/utils/WeeklyPointUtils'

/** Pages put online at a weekly point, each with its Google figures since it went online, to judge whether it was worth writing. */
const props: DashboardCreatedPagesCardProps = defineProps({
  pointId: {
    type: String,
    required: true,
  },
  pages: {
    type: Array as PropType<WeeklyCreatedPagePerformance[]>,
    required: true,
  },
  isLoading: {
    type: Boolean,
    required: true,
  },
  isSearchConsoleConnected: {
    type: Boolean,
    required: true,
  },
  errorMessage: {
    type: String,
    required: true,
  },
})

const emit = defineEmits<{
  (e: 'retry'): void
}>()

const COLLAPSED_PAGE_COUNT: number = 12
const MISSING_VALUE_LABEL: string = WeeklyPointUtils.MISSING_VALUE_LABEL
const COLUMNS_CLASS: string = '@4xl/page:grid-cols-[minmax(0,2.6fr)_minmax(0,1.2fr)_minmax(0,0.5fr)_minmax(0,0.6fr)]'
const KIND_LABELS: Record<WeeklyCreatedPageKind, string> = {
  article: 'Article',
  tool: 'Outil',
  template: 'Modèle',
  project: 'Réalisation',
  page: 'Page',
}

const isExpanded: Ref<boolean> = ref<boolean>(false)

const visiblePages: ComputedRef<WeeklyCreatedPagePerformance[]> = computed((): WeeklyCreatedPagePerformance[] =>
  isExpanded.value ? props.pages : props.pages.slice(0, COLLAPSED_PAGE_COUNT),
)

const hiddenPageCount: ComputedRef<number> = computed((): number => props.pages.length - visiblePages.value.length)

const showMoreLabel: ComputedRef<string> = computed((): string =>
  hiddenPageCount.value === 1 ? 'Afficher la dernière page' : `Afficher les ${hiddenPageCount.value} autres pages`,
)

const largestImpressionCount: ComputedRef<number> = computed((): number =>
  Math.max(0, ...props.pages.map((page: WeeklyCreatedPagePerformance): number => page.impressions)),
)

const totals: ComputedRef<DashboardCreatedPagesTotal[]> = computed((): DashboardCreatedPagesTotal[] => {
  const seenPageCount: number = props.pages.filter(
    (page: WeeklyCreatedPagePerformance): boolean => page.impressions > 0,
  ).length
  const impressionCount: number = props.pages.reduce(
    (total: number, page: WeeklyCreatedPagePerformance): number => total + page.impressions,
    0,
  )
  const clickCount: number = props.pages.reduce(
    (total: number, page: WeeklyCreatedPagePerformance): number => total + page.clicks,
    0,
  )

  return [
    { label: 'Pages créées', valueLabel: DashboardFormatUtils.formatNumber(props.pages.length) },
    {
      label: 'Vues dans Google',
      valueLabel: props.isSearchConsoleConnected ? `${seenPageCount} sur ${props.pages.length}` : MISSING_VALUE_LABEL,
    },
    {
      label: 'Impressions',
      valueLabel: props.isSearchConsoleConnected
        ? DashboardFormatUtils.formatNumber(impressionCount)
        : MISSING_VALUE_LABEL,
    },
    {
      label: 'Clics',
      valueLabel: props.isSearchConsoleConnected ? DashboardFormatUtils.formatNumber(clickCount) : MISSING_VALUE_LABEL,
    },
  ]
})

watch(
  (): string => props.pointId,
  (): void => {
    isExpanded.value = false
  },
)
</script>
