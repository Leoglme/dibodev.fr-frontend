<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="DIGITAL_PASS_SERVICE_PAGE_PATH"
    :serviceTypes="DIGITAL_PASS_SERVICE_TYPES"
    :offerPricesInEuros="DIGITAL_PASS_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="DIGITAL_PASS_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="DIGITAL_PASS_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="digital_pass_service"
    shareImageIcon="hammer"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  DIGITAL_PASS_SERVICE_CONTACT_QUERY,
  DIGITAL_PASS_SERVICE_OFFER_PRICES_EUR,
  DIGITAL_PASS_SERVICE_PAGE_PATH,
  DIGITAL_PASS_SERVICE_RELATED_ARTICLE_SLUGS,
  DIGITAL_PASS_SERVICE_TYPES,
} from '~/core/constants/digitalPassService/pageShared'
import { DIGITAL_PASS_SERVICE_PAGES } from '~/core/constants/digitalPassServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/pass-numerique-qr-code-sur-mesure',
      en: '/custom-digital-pass-qr-code',
      es: '/pase-digital-codigo-qr-a-medida',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent = DIGITAL_PASS_SERVICE_PAGES[pageLocale] ?? DIGITAL_PASS_SERVICE_PAGES.fr
</script>
