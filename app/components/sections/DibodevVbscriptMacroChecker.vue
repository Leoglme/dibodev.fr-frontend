<template>
  <DibodevFileToolLayout
    ref="toolLayout"
    :anchorId="props.anchorId"
    :resultLabel="ownLabel || props.wording.exampleLabel"
    :isExampleShown="!ownResult"
    :returnToExampleLabel="props.wording.backToExampleButton"
    :contactPrompt="props.wording.contactPrompt"
    :contactRoute="props.contactRoute"
    :trackingLocation="props.trackingLocation"
    @return-to-example="returnToExample"
  >
    <template #file>
      <div class="grid content-start gap-6 lg:top-28 lg:[@media(min-height:48rem)]:sticky">
        <DibodevFileDropZone
          inputId="vbscript-macro-file"
          :title="props.wording.dropZoneTitle"
          :text="props.wording.dropZoneText"
          :buttonLabel="props.wording.dropZoneButton"
          :readingLabel="props.wording.readingLabel"
          :formatsNote="props.wording.formatsNote"
          :privacyNote="props.wording.privacyNote"
          :acceptedTypes="VBSCRIPT_MACRO_CHECK_ACCEPTED_TYPES"
          :isReading="isReading"
          :errorMessage="errorMessage"
          @files-selected="onFilesSelected"
        />
        <form class="grid gap-3" novalidate @submit.prevent="checkPastedCode">
          <DibodevInput
            id="vbscript-macro-code"
            :rows="4"
            :label="props.wording.pastedCodeLabel"
            :placeholder="props.wording.pastedCodePlaceholder"
            :value="pastedCode"
            @update:value="onPastedCodeInput"
          />
          <DibodevButton class="w-full" outlined :disabled="!hasPastedCode">
            {{ props.wording.pastedCodeButton }}
          </DibodevButton>
        </form>
      </div>
    </template>

    <DibodevVbscriptCheckReport :result="ownResult ?? exampleResult" :wording="props.wording.report" />
  </DibodevFileToolLayout>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType, Ref, ShallowRef } from 'vue'
import type {
  DibodevMacroProject,
  DibodevMacroReadErrorKind,
  DibodevMacroReadResult,
  DibodevVbscriptCheckResult,
} from '~/core/types/DibodevVbscriptMacroCheck'
import type {
  DibodevVbscriptMacroCheckerProps,
  DibodevVbscriptMacroCheckerWording,
} from '~/core/types/DibodevVbscriptMacroCheckPage'
import { computed, ref, shallowRef } from 'vue'
import DibodevButton from '~/components/core/DibodevButton.vue'
import DibodevFileDropZone from '~/components/core/DibodevFileDropZone.vue'
import DibodevFileToolLayout from '~/components/core/DibodevFileToolLayout.vue'
import DibodevInput from '~/components/core/DibodevInput.vue'
import DibodevVbscriptCheckReport from '~/components/vbscript-macro-check/DibodevVbscriptCheckReport.vue'
import { useTracking } from '~/composables/useTracking'
import { TRACKING_EVENTS } from '~/core/constants/trackingEvents'
import { VBSCRIPT_MACRO_CHECK_ACCEPTED_TYPES } from '~/core/constants/vbscriptMacroCheck/pageShared'
import { MacroFileUtils } from '~/core/utils/MacroFileUtils'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'
import { VbscriptUsageUtils } from '~/core/utils/VbscriptUsageUtils'

/** The macros of the visitor's file checked for VBScript, entirely in the browser; an invented example fills the report until then. */
const props: DibodevVbscriptMacroCheckerProps = defineProps({
  anchorId: {
    type: String as PropType<string>,
    required: true,
  },
  wording: {
    type: Object as PropType<DibodevVbscriptMacroCheckerWording>,
    required: true,
  },
  exampleProject: {
    type: Object as PropType<DibodevMacroProject>,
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

const { track } = useTracking()

const exampleResult: DibodevVbscriptCheckResult = VbscriptUsageUtils.check(props.exampleProject)

/* REFS */
const ownResult: ShallowRef<DibodevVbscriptCheckResult | null> = shallowRef(null)
const ownLabel: Ref<string> = ref('')
const pastedCode: Ref<string> = ref('')
const isReading: Ref<boolean> = ref(false)
const errorMessage: Ref<string> = ref('')
const toolLayout: Ref<InstanceType<typeof DibodevFileToolLayout> | null> = ref(null)

/* COMPUTED */
const hasPastedCode: ComputedRef<boolean> = computed((): boolean => pastedCode.value.trim() !== '')

/* METHODS */
/**
 * Tells why a file cannot be read, and keeps the report shown before it.
 * @param {DibodevMacroReadErrorKind} errorKind - The reason.
 * @returns {void}
 */
function showError(errorKind: DibodevMacroReadErrorKind): void {
  errorMessage.value = props.wording.errors[errorKind]
  track(TRACKING_EVENTS.vbscriptMacrosUnreadable, { location: props.trackingLocation, errorKind })
}

/**
 * Checks the macros read and shows the report.
 * @param {DibodevMacroReadResult} readResult - The macros, or why they could not be read.
 * @param {string} label - What the report is about.
 * @param {'file' | 'code'} source - Whether they come from a file or from pasted code.
 * @returns {Promise<void>} Resolves once the report is in view.
 */
async function showReport(readResult: DibodevMacroReadResult, label: string, source: 'file' | 'code'): Promise<void> {
  if (!readResult.isRead) {
    showError(readResult.errorKind)
    return
  }
  const result: DibodevVbscriptCheckResult = VbscriptUsageUtils.check(readResult.project)

  errorMessage.value = ''
  ownResult.value = result
  ownLabel.value = label
  track(TRACKING_EVENTS.vbscriptMacrosChecked, {
    location: props.trackingLocation,
    source,
    verdict: result.verdict,
    usageCount: result.usages.length,
    moduleCount: result.moduleCount,
  })
  await toolLayout.value?.revealResult()
}

/**
 * Reads the file dropped or chosen.
 * @param {File[]} files - The files, only the first one is read.
 * @returns {Promise<void>} Resolves once the file is checked, or refused with its reason.
 */
async function onFilesSelected(files: File[]): Promise<void> {
  const [file] = files

  if (!file) {
    return
  }
  isReading.value = true
  try {
    await showReport(
      await MacroFileUtils.read(file),
      QuizTextUtils.fillTemplate(props.wording.ownFileTemplate, { name: file.name }),
      'file',
    )
  } finally {
    isReading.value = false
  }
}

/**
 * Keeps the code typed or pasted.
 * @param {string | number} value - The text of the field.
 * @returns {void}
 */
function onPastedCodeInput(value: string | number): void {
  pastedCode.value = String(value)
}

/**
 * Checks the pasted code.
 * @returns {Promise<void>} Resolves once the report is shown.
 */
async function checkPastedCode(): Promise<void> {
  if (hasPastedCode.value) {
    await showReport(
      MacroFileUtils.readText(pastedCode.value, props.wording.pastedCodeModuleName),
      props.wording.ownCodeLabel,
      'code',
    )
  }
}

/**
 * Forgets the visitor's macros and shows the example again.
 * @returns {void}
 */
function returnToExample(): void {
  ownResult.value = null
  ownLabel.value = ''
  pastedCode.value = ''
  errorMessage.value = ''
}
</script>
