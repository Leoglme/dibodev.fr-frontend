<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="MAINTENANCE_SERVICE_PAGE_PATH"
    :serviceTypes="MAINTENANCE_SERVICE_TYPES"
    :offerPricesInEuros="MAINTENANCE_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="MAINTENANCE_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="MAINTENANCE_SERVICE_CONTACT_QUERY"
    :checkerTeaser="WEBSITE_HEALTH_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="maintenance_service"
    shareImageIcon="server"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  MAINTENANCE_SERVICE_CONTACT_QUERY,
  MAINTENANCE_SERVICE_OFFER_PRICES_EUR,
  MAINTENANCE_SERVICE_PAGE_PATH,
  MAINTENANCE_SERVICE_RELATED_ARTICLE_SLUGS,
  MAINTENANCE_SERVICE_TYPES,
} from '~/core/constants/maintenanceService/pageShared'
import { MAINTENANCE_SERVICE_PAGES } from '~/core/constants/maintenanceServicePage'
import { WEBSITE_HEALTH_CHECK_TEASER } from '~/core/constants/websiteHealthCheck/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/maintenance-site-internet-application',
      en: '/website-app-maintenance',
      es: '/mantenimiento-web-aplicacion',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent = MAINTENANCE_SERVICE_PAGES[pageLocale] ?? MAINTENANCE_SERVICE_PAGES.fr
</script>
