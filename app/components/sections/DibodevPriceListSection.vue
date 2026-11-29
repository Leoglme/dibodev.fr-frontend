<template>
  <section :id="props.anchorId" class="px-6 py-20 sm:px-8 lg:py-28" :class="toneClass" data-aos="fade-up">
    <div class="max-w-site mx-auto grid w-full gap-10 lg:gap-12">
      <DibodevSectionHeading :eyebrow="props.eyebrow" :title="props.title" :intro="props.intro" align="center" />

      <DibodevPriceTable
        :nameColumnLabel="props.productColumnLabel"
        :coverageColumnLabel="props.coverageColumnLabel"
        :priceColumnLabel="props.priceColumnLabel"
        :rows="props.products"
      />

      <slot name="footer" />
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType } from 'vue'
import type { DibodevPricedProduct, DibodevPriceListSectionProps } from '~/core/types/DibodevPriceListSection'
import type { DibodevSectionTone } from '~/core/types/DibodevSectionTone'
import { computed } from 'vue'
import DibodevPriceTable from '~/components/data-displays/DibodevPriceTable.vue'
import DibodevSectionHeading from '~/components/sections/DibodevSectionHeading.vue'
import { SECTION_TONE_CLASSES } from '~/core/constants/sectionTone'

const props: DibodevPriceListSectionProps = defineProps({
  anchorId: {
    type: String as PropType<string>,
    default: 'prices',
  },
  eyebrow: {
    type: String as PropType<string>,
    default: '',
  },
  title: {
    type: String as PropType<string>,
    required: true,
  },
  intro: {
    type: String as PropType<string>,
    default: '',
  },
  productColumnLabel: {
    type: String as PropType<string>,
    required: true,
  },
  coverageColumnLabel: {
    type: String as PropType<string>,
    required: true,
  },
  priceColumnLabel: {
    type: String as PropType<string>,
    required: true,
  },
  products: {
    type: Array as PropType<DibodevPricedProduct[]>,
    required: true,
  },
  tone: {
    type: String as PropType<DibodevSectionTone>,
    default: 'offWhite',
  },
})

const toneClass: ComputedRef<string> = computed((): string => SECTION_TONE_CLASSES[props.tone])
</script>
