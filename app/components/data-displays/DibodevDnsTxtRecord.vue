<template>
  <section class="grid gap-3" aria-live="polite">
    <h2 class="text-xs font-medium tracking-[0.08em] text-white/85 uppercase">{{ props.title }}</h2>
    <dl class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-sm leading-6">
      <dt class="text-white/85">{{ props.typeLabel }}</dt>
      <dd>TXT</dd>
      <dt class="text-white/85">{{ props.hostLabel }}</dt>
      <dd>
        <span class="font-mono">{{ props.hostName }}</span>
        <span v-if="props.hostHint" class="ml-1 text-white/85">{{ props.hostHint }}</span>
      </dd>
      <dt class="text-white/85">{{ props.valueLabel }}</dt>
    </dl>
    <code
      class="rounded-xl bg-white/10 px-3 py-3 font-mono text-[13px] leading-6 wrap-anywhere sm:px-4 sm:text-[15px]"
      >{{ props.recordValue }}</code
    >
    <slot />
    <button
      type="button"
      class="text-primary-dark flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-[15px] leading-6 font-medium transition-colors hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      @click="emit('copy')"
    >
      <DibodevIcon name="Copy" mode="stroke" :width="18" :height="18" aria-hidden="true" />
      {{ props.copyButtonLabel }}
    </button>
    <p class="min-h-6 text-center text-sm leading-6 text-white/85" role="status">{{ props.copyStatusText }}</p>
  </section>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type { DibodevDnsTxtRecordProps } from '~/core/types/DibodevDnsTxtRecord'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'

/** A DNS TXT record to publish (type, host name, value) with its copy button; the default slot sits between the value and the button. */
const props: DibodevDnsTxtRecordProps = defineProps({
  title: {
    type: String as PropType<string>,
    required: true,
  },
  hostName: {
    type: String as PropType<string>,
    required: true,
  },
  hostHint: {
    type: String as PropType<string>,
    default: '',
  },
  recordValue: {
    type: String as PropType<string>,
    required: true,
  },
  typeLabel: {
    type: String as PropType<string>,
    required: true,
  },
  hostLabel: {
    type: String as PropType<string>,
    required: true,
  },
  valueLabel: {
    type: String as PropType<string>,
    required: true,
  },
  copyButtonLabel: {
    type: String as PropType<string>,
    required: true,
  },
  copyStatusText: {
    type: String as PropType<string>,
    required: true,
  },
})

const emit: (event: 'copy') => void = defineEmits<{
  (event: 'copy'): void
}>()
</script>
