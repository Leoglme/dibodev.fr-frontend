<template>
  <div class="flex gap-0.5 text-amber-500" role="img" :aria-label="props.ratingLabel">
    <DibodevIcon
      v-for="starNumber in props.rating"
      :key="starNumber"
      name="Star"
      :width="props.starSize"
      :height="props.starSize"
      aria-hidden="true"
    />
  </div>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type { DibodevStarRatingProps } from '~/core/types/DibodevStarRating'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'

/** Row of yellow stars, read by screen readers as its label. */
const props: DibodevStarRatingProps = defineProps({
  rating: {
    type: Number as PropType<number>,
    required: true,
  },
  ratingLabel: {
    type: String as PropType<string>,
    required: true,
  },
  starSize: {
    type: Number as PropType<number>,
    required: true,
  },
})
</script>
