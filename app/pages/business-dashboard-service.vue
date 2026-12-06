<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="BUSINESS_DASHBOARD_SERVICE_PAGE_PATH"
    :serviceTypes="BUSINESS_DASHBOARD_SERVICE_TYPES"
    :offerPricesInEuros="BUSINESS_DASHBOARD_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="BUSINESS_DASHBOARD_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="BUSINESS_DASHBOARD_SERVICE_CONTACT_QUERY"
    :checkerTeaser="SOFTWARE_INTEGRATION_SERVICE_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="business_dashboard_service"
    shareImageIcon="clipboard"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  BUSINESS_DASHBOARD_SERVICE_CONTACT_QUERY,
  BUSINESS_DASHBOARD_SERVICE_OFFER_PRICES_EUR,
  BUSINESS_DASHBOARD_SERVICE_PAGE_PATH,
  BUSINESS_DASHBOARD_SERVICE_RELATED_ARTICLE_SLUGS,
  BUSINESS_DASHBOARD_SERVICE_TYPES,
} from '~/core/constants/businessDashboardService/pageShared'
import { BUSINESS_DASHBOARD_SERVICE_PAGES } from '~/core/constants/businessDashboardServicePage'
import { SOFTWARE_INTEGRATION_SERVICE_TEASER } from '~/core/constants/serviceTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/tableau-de-bord-sur-mesure',
      en: '/custom-business-dashboard',
      es: '/cuadro-de-mando-a-medida',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  BUSINESS_DASHBOARD_SERVICE_PAGES[pageLocale] ?? BUSINESS_DASHBOARD_SERVICE_PAGES.fr
</script>
