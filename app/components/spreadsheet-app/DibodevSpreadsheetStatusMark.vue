<template>
  <svg
    class="shrink-0"
    :class="`status-mark--${props.status}`"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <circle v-if="props.status !== 'done'" cx="8" cy="8" r="6.25" stroke="currentColor" stroke-width="1.5" />
    <path v-if="props.status === 'inProgress'" d="M8 4.25a3.75 3.75 0 0 1 0 7.5z" fill="currentColor" />
    <template v-if="props.status === 'done'">
      <circle cx="8" cy="8" r="7" fill="currentColor" />
      <path
        d="m5.1 8.2 2 2 3.8-4.2"
        stroke="#ffffff"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </template>
  </svg>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type { DibodevSpreadsheetRowStatus } from '~/core/types/DibodevSpreadsheet'
import type { DibodevSpreadsheetStatusMarkProps } from '~/core/types/DibodevSpreadsheetApp'

/** Mark of a status: an empty circle, a half-filled one, a tick; always beside its name. */
const props: DibodevSpreadsheetStatusMarkProps = defineProps({
  status: {
    type: String as PropType<DibodevSpreadsheetRowStatus>,
    required: true,
  },
})
</script>

<style scoped>
.status-mark--todo {
  color: var(--color-muted);
}

.status-mark--inProgress {
  color: #b45309;
}

.status-mark--done {
  color: #047857;
}
</style>
