<template>
  <!-- `ph-no-capture`: what is shown here comes from the visitor's own file. -->
  <div
    :id="props.anchorId"
    class="ph-no-capture grid grid-cols-[minmax(0,1fr)] rounded-2xl border border-gray-300 bg-white shadow-[0_32px_80px_-44px_rgba(91,75,208,0.4)] lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)]"
  >
    <div class="min-w-0 p-4 sm:p-6">
      <slot name="file" />
    </div>

    <div class="bg-surface-tint min-w-0 rounded-b-[15px] lg:rounded-tr-[15px] lg:rounded-bl-none">
      <div ref="resultContainer" class="grid grid-cols-[minmax(0,1fr)] content-start gap-4 p-3 pt-2 sm:p-6">
        <div class="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1 sm:px-0">
          <p class="line-clamp-2 min-w-0 text-sm leading-6 font-medium wrap-anywhere text-gray-100" aria-live="polite">
            {{ props.resultLabel }}
          </p>
          <button
            v-if="!props.isExampleShown"
            type="button"
            class="hover:text-primary focus-visible:outline-primary flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-gray-300 bg-white px-4 text-sm font-medium whitespace-nowrap text-gray-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            @click="emit('return-to-example')"
          >
            <DibodevIcon name="X" mode="stroke" :width="16" :height="16" aria-hidden="true" />
            {{ props.returnToExampleLabel }}
          </button>
        </div>
        <slot />
        <div
          v-if="!props.isExampleShown"
          class="grid gap-4 rounded-2xl bg-white p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:p-6"
        >
          <div class="grid gap-1">
            <h3 class="text-lg leading-7 font-medium text-gray-100">{{ props.contactPrompt.title }}</h3>
            <p class="text-[15px] leading-6 text-gray-200">{{ props.contactPrompt.text }}</p>
          </div>
          <DibodevButton class="w-full sm:w-fit" :to="props.contactRoute" @click="trackContactClick">
            {{ props.contactPrompt.button }}
          </DibodevButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { PropType, Ref } from 'vue'
import type { DibodevFileToolContactPrompt, DibodevFileToolLayoutProps } from '~/core/types/DibodevFileToolLayout'
import { nextTick, ref } from 'vue'
import DibodevButton from '~/components/core/DibodevButton.vue'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'
import { useTracking } from '~/composables/useTracking'
import { TRACKING_EVENTS } from '~/core/constants/trackingEvents'
import { ResultRevealUtils } from '~/core/utils/ResultRevealUtils'

/** Two panels of a free tool that opens the visitor's own file: the file on the left, its result on the right, with the contact offer once the example is gone. */
const props: DibodevFileToolLayoutProps = defineProps({
  anchorId: {
    type: String as PropType<string>,
    required: true,
  },
  resultLabel: {
    type: String as PropType<string>,
    required: true,
  },
  isExampleShown: {
    type: Boolean as PropType<boolean>,
    required: true,
  },
  returnToExampleLabel: {
    type: String as PropType<string>,
    required: true,
  },
  contactPrompt: {
    type: Object as PropType<DibodevFileToolContactPrompt>,
    required: true,
  },
  contactRoute: {
    type: String as PropType<string>,
    required: true,
  },
  trackingLocation: {
    type: String as PropType<string>,
    required: true,
  },
})

const emit: (event: 'return-to-example') => void = defineEmits<{
  (event: 'return-to-example'): void
}>()

const { track } = useTracking()

/* REFS */
const resultContainer: Ref<HTMLElement | null> = ref(null)

/* METHODS */
/**
 * Scrolls to a result just shown when it sits under the fold, as on a phone where it follows the file.
 * @returns {Promise<void>} Resolves once the result is in view.
 */
async function revealResult(): Promise<void> {
  await nextTick()
  ResultRevealUtils.revealBelowTheFold(resultContainer.value)
}

/**
 * Tracks the click on the contact button under the visitor's own result.
 * @returns {void}
 */
function trackContactClick(): void {
  track(TRACKING_EVENTS.ctaProjectDiscussion, { location: `${props.trackingLocation}_result` })
}

defineExpose({ revealResult })
</script>
