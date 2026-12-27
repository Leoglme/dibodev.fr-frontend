<template>
  <div class="flex flex-col gap-2.5">
    <div class="flex flex-wrap gap-[5px]" role="img" :aria-label="props.description">
      <span
        v-for="(dotState, dotIndex) in dotStates"
        :key="dotIndex"
        class="h-3.5 w-3.5 rounded-full"
        :class="{
          'bg-(--dash-ink-tint)': dotState === 'empty',
          'border-[1.5px] border-dashed border-gray-200/70': dotState === 'goal',
        }"
        :style="dotState === 'filled' ? { background: props.color } : undefined"
      />
    </div>
    <p class="text-muted flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
      <span class="inline-flex items-center gap-1.5">
        <span class="h-2.5 w-2.5 rounded-full" :style="{ background: props.color }" aria-hidden="true" />
        {{ props.filledLabel }}
      </span>
      <span v-if="missingToGoalCount > 0" class="inline-flex items-center gap-1.5">
        <span class="h-2.5 w-2.5 rounded-full border-[1.5px] border-dashed border-gray-200/70" aria-hidden="true" />
        {{ props.goalLabel }}
      </span>
      <span class="inline-flex items-center gap-1.5">
        <span class="h-2.5 w-2.5 rounded-full bg-(--dash-ink-tint)" aria-hidden="true" />
        {{ props.emptyLabel }}
      </span>
    </p>
  </div>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType } from 'vue'
import type { DashboardDotMatrixDotState, DashboardDotMatrixProps } from '~/core/types/DashboardDotMatrix'
import { computed } from 'vue'

/** A share of a small whole drawn one dot per unit ("10 answers out of 36"), the dots still missing to reach the goal outlined. */
const props: DashboardDotMatrixProps = defineProps({
  filledCount: {
    type: Number,
    required: true,
  },
  totalCount: {
    type: Number,
    required: true,
  },
  goalCount: {
    type: Number as PropType<number | null>,
    default: null,
  },
  color: {
    type: String,
    required: true,
  },
  filledLabel: {
    type: String,
    required: true,
  },
  goalLabel: {
    type: String,
    required: true,
  },
  emptyLabel: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
})

const missingToGoalCount: ComputedRef<number> = computed((): number =>
  props.goalCount === null ? 0 : Math.max(0, Math.min(props.totalCount, props.goalCount) - props.filledCount),
)

const dotStates: ComputedRef<DashboardDotMatrixDotState[]> = computed((): DashboardDotMatrixDotState[] =>
  Array.from({ length: props.totalCount }, (_: unknown, dotIndex: number): DashboardDotMatrixDotState => {
    if (dotIndex < props.filledCount) return 'filled'
    return dotIndex < props.filledCount + missingToGoalCount.value ? 'goal' : 'empty'
  }),
)
</script>
