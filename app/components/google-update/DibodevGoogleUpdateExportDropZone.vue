<template>
  <div class="grid content-start gap-6">
    <DibodevFileDropZone
      inputId="google-update-export-file"
      :title="props.wording.dropZoneTitle"
      :text="props.wording.dropZoneText"
      :buttonLabel="props.wording.dropZoneButton"
      :readingLabel="props.wording.readingLabel"
      :formatsNote="props.wording.dropZoneFormats"
      :privacyNote="props.wording.privacyNote"
      acceptedTypes=".zip,.csv,application/zip,text/csv"
      isMultiple
      :isReading="props.isReading"
      :errorMessage="props.errorMessage"
      @files-selected="(files: File[]): void => emit('files-selected', files)"
    />

    <button
      type="button"
      class="text-primary hover:text-primary-dark border-primary/40 hover:border-primary focus-visible:ring-primary inline-flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-[15px] leading-6 font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
      @click="emit('example')"
    >
      <DibodevIcon name="Eye" mode="stroke" :width="18" :height="18" aria-hidden="true" />
      {{ props.wording.exampleButton }}
    </button>

    <div class="grid gap-3">
      <h3 class="text-base leading-6 font-medium text-gray-100">{{ props.wording.exportStepsTitle }}</h3>
      <ol class="grid gap-2.5">
        <li
          v-for="(step, stepIndex) in props.wording.exportSteps"
          :key="step"
          class="grid grid-cols-[1.75rem_minmax(0,1fr)] items-start gap-2.5 text-[15px] leading-6 text-gray-200"
        >
          <span
            class="bg-surface-tint text-primary inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-medium"
            aria-hidden="true"
            >{{ stepIndex + 1 }}</span
          >
          <span>{{ step }}</span>
        </li>
      </ol>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type {
  DibodevGoogleUpdateExportDropZoneProps,
  DibodevGoogleUpdateImpactCheckerWording,
} from '~/core/types/DibodevGoogleUpdateImpactChecker'
import DibodevFileDropZone from '~/components/core/DibodevFileDropZone.vue'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'

/** Drop zone of the Search Console export, its example and the steps to get the file. */
const props: DibodevGoogleUpdateExportDropZoneProps = defineProps({
  wording: {
    type: Object as PropType<DibodevGoogleUpdateImpactCheckerWording>,
    required: true,
  },
  isReading: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
  errorMessage: {
    type: String as PropType<string>,
    default: '',
  },
})

const emit: {
  (event: 'files-selected', files: File[]): void
  (event: 'example'): void
} = defineEmits<{
  (event: 'files-selected', files: File[]): void
  (event: 'example'): void
}>()
</script>
