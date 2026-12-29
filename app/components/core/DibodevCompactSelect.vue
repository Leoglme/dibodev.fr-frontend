<template>
  <span class="relative block min-w-0">
    <select class="compact-select" :aria-label="props.accessibleLabel || undefined" @change="onChange">
      <!-- `selected` on the options: a `value` on the select is lost when the page comes from the server. -->
      <option
        v-for="option in props.options"
        :key="String(option.value)"
        :value="String(option.value)"
        :selected="String(option.value) === props.selectedValue"
      >
        {{ option.label }}
      </option>
    </select>
    <span class="text-muted pointer-events-none absolute inset-y-0 right-3 flex items-center">
      <DibodevIcon name="ChevronDown" mode="stroke" :width="16" :height="16" aria-hidden="true" />
    </span>
  </span>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type { DibodevCompactSelectProps } from '~/core/types/DibodevCompactSelect'
import type { DibodevSelectOption } from '~/core/types/DibodevSelect'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'

/** Select of the panels and toolbars: it shrinks with its container, where `DibodevSelect` is as wide as its longest option. */
const props: DibodevCompactSelectProps = defineProps({
  options: {
    type: Array as PropType<DibodevSelectOption[]>,
    required: true,
  },
  selectedValue: {
    type: String as PropType<string>,
    required: true,
  },
  accessibleLabel: {
    type: String as PropType<string>,
    default: '',
  },
})

const emit: (event: 'update:selectedValue', value: string) => void = defineEmits<{
  (event: 'update:selectedValue', value: string): void
}>()

/**
 * Hands the chosen value to the parent.
 * @param {Event} event - The change event of the select.
 * @returns {void}
 */
function onChange(event: Event): void {
  emit('update:selectedValue', (event.target as HTMLSelectElement).value)
}
</script>

<style scoped>
.compact-select {
  appearance: none;
  background-color: var(--color-gray-900);
  border: 1px solid var(--color-gray-300);
  border-radius: 8px;
  color: var(--color-gray-100);
  cursor: pointer;
  font-size: 16px;
  height: 44px;
  overflow: hidden;
  padding: 0 34px 0 12px;
  text-overflow: ellipsis;
  transition: border-color 0.15s ease;
  white-space: nowrap;
  width: 100%;
}

.compact-select:hover {
  border-color: var(--color-gray-400);
}

.compact-select:focus {
  border-color: var(--color-primary);
  outline: none;
}

@media (min-width: 640px) {
  .compact-select {
    font-size: 15px;
  }
}
</style>
