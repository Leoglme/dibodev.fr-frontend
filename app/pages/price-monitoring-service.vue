<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="PRICE_MONITORING_SERVICE_PAGE_PATH"
    :serviceTypes="PRICE_MONITORING_SERVICE_TYPES"
    :offerPricesInEuros="PRICE_MONITORING_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="PRICE_MONITORING_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="PRICE_MONITORING_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PUBLIC_AID_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="price_monitoring_service"
    shareImageIcon="trendingDown"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  PRICE_MONITORING_SERVICE_CONTACT_QUERY,
  PRICE_MONITORING_SERVICE_OFFER_PRICES_EUR,
  PRICE_MONITORING_SERVICE_PAGE_PATH,
  PRICE_MONITORING_SERVICE_RELATED_ARTICLE_SLUGS,
  PRICE_MONITORING_SERVICE_TYPES,
} from '~/core/constants/priceMonitoringService/pageShared'
import { PRICE_MONITORING_SERVICE_PAGES } from '~/core/constants/priceMonitoringServicePage'
import { PUBLIC_AID_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/suivi-prix-concurrents',
      en: '/competitor-price-tracking',
      es: '/seguimiento-precios-competencia',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  PRICE_MONITORING_SERVICE_PAGES[pageLocale] ?? PRICE_MONITORING_SERVICE_PAGES.fr
</script>
