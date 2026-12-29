<template>
  <div
    class="border-accent-tint grid grid-cols-[minmax(0,1fr)] gap-6 rounded-2xl border bg-white p-5 text-left sm:p-7"
    aria-live="polite"
  >
    <div class="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-2">
      <span
        class="grid h-10 w-10 place-items-center rounded-xl"
        :class="VERDICT_TONES[props.result.verdict].colorClass"
      >
        <DibodevIcon
          :name="VERDICT_TONES[props.result.verdict].icon"
          mode="stroke"
          :width="22"
          :height="22"
          aria-hidden="true"
        />
      </span>
      <h2 class="self-center text-xl leading-7 font-medium text-gray-100 sm:text-2xl sm:leading-8">
        {{ verdictWording.title }}
      </h2>
      <p class="col-span-2 text-[15px] leading-6 text-gray-200 sm:col-span-1 sm:col-start-2">
        {{ verdictWording.text }}
      </p>
    </div>

    <ul v-if="props.result.usages.length > 0" class="grid grid-cols-[minmax(0,1fr)] gap-6">
      <li
        v-for="usage in props.result.usages"
        :key="usage.key"
        class="border-accent-tint grid grid-cols-[minmax(0,1fr)] gap-3 border-t pt-6"
      >
        <div class="grid gap-1">
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <h3 class="text-base leading-6 font-medium text-gray-100">{{ props.wording.usages[usage.key].title }}</h3>
            <span
              class="rounded-full px-2.5 py-0.5 text-[13px] leading-5 font-medium whitespace-nowrap"
              :class="VERDICT_TONES[usage.impact].colorClass"
              >{{ props.wording.impactLabels[usage.impact] }}</span
            >
          </div>
          <p class="text-[15px] leading-6 text-gray-200">{{ props.wording.usages[usage.key].advice }}</p>
        </div>
        <ul class="grid grid-cols-[minmax(0,1fr)] gap-2">
          <li
            v-for="place in getShownPlaces(usage)"
            :key="`${place.moduleName}-${place.lineNumber}`"
            class="bg-surface-tint grid gap-0.5 rounded-lg px-3.5 py-2.5"
          >
            <p class="text-sm leading-6 font-medium wrap-anywhere text-gray-100">{{ buildPlaceLabel(place) }}</p>
            <p v-if="place.lineText" class="line-clamp-6 font-mono text-[13px] leading-5 wrap-anywhere text-gray-200">
              {{ place.lineText }}
            </p>
          </li>
        </ul>
        <p v-if="countHiddenPlaces(usage) > 0" class="text-muted text-sm leading-6">
          {{ buildHiddenPlacesText(countHiddenPlaces(usage)) }}
        </p>
      </li>
    </ul>

    <div v-if="hasMacros" class="border-accent-tint grid gap-1.5 border-t pt-5 text-sm leading-6 text-gray-200">
      <p v-if="unaffectedObjectsText">{{ unaffectedObjectsText }}</p>
      <p>{{ readSummaryText }}</p>
      <p>{{ props.wording.limitNote }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType } from 'vue'
import type {
  DibodevUnaffectedObjectKey,
  DibodevVbscriptCheckResult,
  DibodevVbscriptUsage,
  DibodevVbscriptUsagePlace,
  DibodevVbscriptVerdict,
} from '~/core/types/DibodevVbscriptMacroCheck'
import type {
  DibodevVbscriptCheckReportProps,
  DibodevVbscriptCheckReportWording,
  DibodevVbscriptVerdictTone,
  DibodevVbscriptVerdictWording,
} from '~/core/types/DibodevVbscriptMacroCheckPage'
import { computed } from 'vue'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'
import { UNAFFECTED_OBJECT_NAMES } from '~/core/constants/vbscriptMacroCheck/pageShared'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'

/** What depends on VBScript in the macros of a file: the verdict, each usage with its lines and what to do, then what was read. */
const props: DibodevVbscriptCheckReportProps = defineProps({
  result: {
    type: Object as PropType<DibodevVbscriptCheckResult>,
    required: true,
  },
  wording: {
    type: Object as PropType<DibodevVbscriptCheckReportWording>,
    required: true,
  },
})

const { locale } = useI18n()

const VERDICT_TONES: Record<DibodevVbscriptVerdict, DibodevVbscriptVerdictTone> = {
  stops: { icon: 'XCircle', colorClass: 'bg-[#fdecea] text-[#b42318]' },
  toCheck: { icon: 'AlertCircle', colorClass: 'bg-[#fdf1dc] text-[#b45309]' },
  dependsOnOffice: { icon: 'AlertCircle', colorClass: 'bg-[#fdf1dc] text-[#b45309]' },
  clear: { icon: 'CheckCircle', colorClass: 'bg-[#e4f8ec] text-[#047857]' },
}
const MAXIMUM_SHOWN_PLACE_COUNT: number = 5

/* COMPUTED */
/** Macro sheets or a ticked reference are enough, even without a line of VBA. */
const hasMacros: ComputedRef<boolean> = computed(
  (): boolean => props.result.moduleCount > 0 || props.result.usages.length > 0,
)
const verdictWording: ComputedRef<DibodevVbscriptVerdictWording> = computed(
  (): DibodevVbscriptVerdictWording =>
    hasMacros.value ? props.wording.verdicts[props.result.verdict] : props.wording.noMacro,
)
const unaffectedObjectsText: ComputedRef<string> = computed((): string =>
  props.result.unaffectedObjectKeys.length > 0
    ? QuizTextUtils.fillTemplate(props.wording.unaffectedObjectsTemplate, {
        objects: props.result.unaffectedObjectKeys
          .map((key: DibodevUnaffectedObjectKey): string => UNAFFECTED_OBJECT_NAMES[key])
          .join(', '),
      })
    : '',
)
const readSummaryText: ComputedRef<string> = computed((): string =>
  QuizTextUtils.fillTemplate(props.wording.readSummaryTemplate, {
    modules: formatCount(props.result.moduleCount),
    lines: formatCount(props.result.lineCount),
  }),
)

/* METHODS */
/**
 * Writes a count in the language of the page.
 * @param {number} count - The count.
 * @returns {string} The text.
 */
function formatCount(count: number): string {
  return new Intl.NumberFormat(locale.value).format(count)
}

/**
 * Counts the lines left out of a long list; a single one is shown rather than announced.
 * @param {DibodevVbscriptUsage} usage - The usage.
 * @returns {number} The number of lines left out.
 */
function countHiddenPlaces(usage: DibodevVbscriptUsage): number {
  const count: number = usage.places.length - MAXIMUM_SHOWN_PLACE_COUNT

  return count > 1 ? count : 0
}

/**
 * Keeps the first lines of a usage.
 * @param {DibodevVbscriptUsage} usage - The usage.
 * @returns {DibodevVbscriptUsagePlace[]} The lines shown.
 */
function getShownPlaces(usage: DibodevVbscriptUsage): DibodevVbscriptUsagePlace[] {
  return usage.places.slice(0, usage.places.length - countHiddenPlaces(usage))
}

/**
 * Says how many more lines there are.
 * @param {number} count - The number of lines left out.
 * @returns {string} The sentence.
 */
function buildHiddenPlacesText(count: number): string {
  return QuizTextUtils.fillTemplate(props.wording.hiddenPlacesTemplate, { count: formatCount(count) })
}

/**
 * Names the place of a usage: a line of a module, a whole script, or a reference of the project.
 * @param {DibodevVbscriptUsagePlace} place - The place.
 * @returns {string} The name.
 */
function buildPlaceLabel(place: DibodevVbscriptUsagePlace): string {
  return place.lineNumber > 0
    ? QuizTextUtils.fillTemplate(props.wording.placeTemplate, {
        module: place.moduleName,
        line: String(place.lineNumber),
      })
    : place.moduleName || props.wording.wholeProjectLabel
}
</script>
