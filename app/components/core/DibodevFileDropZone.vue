<template>
  <div class="grid content-start gap-4">
    <div
      class="grid justify-items-center gap-3 rounded-2xl border-2 border-dashed px-5 py-8 text-center transition-colors sm:px-8"
      :class="isDraggingOver ? 'border-primary bg-surface-tint' : 'border-gray-300 bg-white'"
      @dragenter.prevent="onDragEnter"
      @dragover.prevent="onDragEnter"
      @dragleave.prevent="onDragLeave"
      @drop.prevent="onDrop"
    >
      <DibodevIcon
        name="FileSpreadsheet"
        mode="stroke"
        :width="32"
        :height="32"
        class="text-primary"
        aria-hidden="true"
      />
      <p class="text-lg leading-7 font-medium text-gray-100">{{ props.title }}</p>
      <p class="max-w-md text-[15px] leading-6 text-gray-200">{{ props.text }}</p>
      <input
        :id="props.inputId"
        ref="fileInput"
        type="file"
        class="sr-only"
        :accept="props.acceptedTypes"
        :multiple="props.isMultiple"
        tabindex="-1"
        aria-hidden="true"
        @change="onFileInputChange"
      />
      <button
        type="button"
        class="bg-primary hover:bg-primary-dark focus-visible:ring-primary inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-[15px] leading-6 font-medium text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
        :disabled="props.isReading"
        @click="openFilePicker"
      >
        <DibodevIcon name="Download" mode="stroke" :width="18" :height="18" class="rotate-180" aria-hidden="true" />
        {{ props.isReading ? props.readingLabel : props.buttonLabel }}
      </button>
      <p class="text-muted text-sm">{{ props.formatsNote }}</p>
      <p class="flex items-start gap-2 text-left text-sm leading-6 text-gray-200">
        <DibodevIcon
          name="ShieldCheck"
          mode="stroke"
          :width="16"
          :height="16"
          class="text-primary mt-1 shrink-0"
          aria-hidden="true"
        />
        {{ props.privacyNote }}
      </p>
    </div>

    <p v-if="props.errorMessage" class="rounded-lg bg-red-50 px-4 py-3 text-[15px] leading-6 text-red-800" role="alert">
      {{ props.errorMessage }}
    </p>
  </div>
</template>

<script lang="ts" setup>
import type { PropType, Ref } from 'vue'
import type { DibodevFileDropZoneProps } from '~/core/types/DibodevFileDropZone'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'

/** Drop zone and file picker of a tool: the files never leave the browser, the parent reads them. */
const props: DibodevFileDropZoneProps = defineProps({
  inputId: {
    type: String as PropType<string>,
    required: true,
  },
  title: {
    type: String as PropType<string>,
    required: true,
  },
  text: {
    type: String as PropType<string>,
    required: true,
  },
  buttonLabel: {
    type: String as PropType<string>,
    required: true,
  },
  readingLabel: {
    type: String as PropType<string>,
    required: true,
  },
  formatsNote: {
    type: String as PropType<string>,
    required: true,
  },
  privacyNote: {
    type: String as PropType<string>,
    required: true,
  },
  acceptedTypes: {
    type: String as PropType<string>,
    required: true,
  },
  isMultiple: {
    type: Boolean as PropType<boolean>,
    default: false,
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

const emit: (event: 'files-selected', files: File[]) => void = defineEmits<{
  (event: 'files-selected', files: File[]): void
}>()

/* REFS */
const fileInput: Ref<HTMLInputElement | null> = ref(null)
const isDraggingOver: Ref<boolean> = ref(false)

/* METHODS */
/**
 * Opens the file picker of the system.
 * @returns {void}
 */
function openFilePicker(): void {
  fileInput.value?.click()
}

/**
 * Hands the chosen files to the parent, then empties the field so the same file can be chosen again.
 * @param {Event} event - The change event of the field.
 * @returns {void}
 */
function onFileInputChange(event: Event): void {
  const input: EventTarget | null = event.target

  if (!(input instanceof HTMLInputElement) || !input.files || input.files.length === 0) {
    return
  }
  emit('files-selected', Array.from(input.files))
  input.value = ''
}

/**
 * Highlights the zone while a file is dragged over it.
 * @returns {void}
 */
function onDragEnter(): void {
  isDraggingOver.value = true
}

/**
 * Removes the highlight when the file leaves the zone.
 * @returns {void}
 */
function onDragLeave(): void {
  isDraggingOver.value = false
}

/**
 * Hands the dropped files to the parent.
 * @param {DragEvent} event - The drop event.
 * @returns {void}
 */
function onDrop(event: DragEvent): void {
  isDraggingOver.value = false
  const files: File[] = Array.from(event.dataTransfer?.files ?? [])

  if (files.length > 0 && !props.isReading) {
    emit('files-selected', files)
  }
}

/**
 * Refuses a file dropped beside the zone: the browser would open it in place of the page, and the work in progress would be lost.
 * @param {DragEvent} event - The drag or drop event, already handled when it comes from the zone.
 * @returns {void}
 */
function refuseFileBesideZone(event: DragEvent): void {
  if (event.defaultPrevented || !event.dataTransfer?.types.includes('Files')) {
    return
  }
  event.preventDefault()
  event.dataTransfer.dropEffect = 'none'
}

onMounted((): void => {
  window.addEventListener('dragover', refuseFileBesideZone)
  window.addEventListener('drop', refuseFileBesideZone)
})

onBeforeUnmount((): void => {
  window.removeEventListener('dragover', refuseFileBesideZone)
  window.removeEventListener('drop', refuseFileBesideZone)
})
</script>
