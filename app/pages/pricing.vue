<template>
  <DibodevPricingPageSections :page="page" />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevPricingPageContent } from '~/core/types/DibodevPricingPage'
import DibodevPricingPageSections from '~/components/sections/DibodevPricingPageSections.vue'
import { PRICING_PAGE_EN } from '~/core/constants/pricingPage/pageContent.en'
import { PRICING_PAGE_ES } from '~/core/constants/pricingPage/pageContent.es'
import { PRICING_PAGE_FR } from '~/core/constants/pricingPage/pageContent.fr'

definePageMeta({
  i18n: {
    paths: {
      fr: '/tarifs',
      en: '/pricing',
      es: '/tarifas',
    },
  },
})

/** The texts of the pricing page in each language. */
const PRICING_PAGES: Record<SupportedLocale, DibodevPricingPageContent> = {
  fr: PRICING_PAGE_FR,
  en: PRICING_PAGE_EN,
  es: PRICING_PAGE_ES,
}

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevPricingPageContent = PRICING_PAGES[pageLocale] ?? PRICING_PAGES.fr
</script>
