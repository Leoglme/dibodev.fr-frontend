<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="WEBSITE_REPAIR_SERVICE_PAGE_PATH"
    :serviceTypes="WEBSITE_REPAIR_SERVICE_TYPES"
    :offerPricesInEuros="WEBSITE_REPAIR_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="WEBSITE_REPAIR_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="WEBSITE_REPAIR_SERVICE_CONTACT_QUERY"
    :checkerTeaser="WEBSITE_HEALTH_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="website_repair_service"
    shareImageIcon="wrench"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  WEBSITE_REPAIR_SERVICE_CONTACT_QUERY,
  WEBSITE_REPAIR_SERVICE_OFFER_PRICES_EUR,
  WEBSITE_REPAIR_SERVICE_PAGE_PATH,
  WEBSITE_REPAIR_SERVICE_RELATED_ARTICLE_SLUGS,
  WEBSITE_REPAIR_SERVICE_TYPES,
} from '~/core/constants/websiteRepairService/pageShared'
import { WEBSITE_REPAIR_SERVICE_PAGES } from '~/core/constants/websiteRepairServicePage'
import { WEBSITE_HEALTH_CHECK_TEASER } from '~/core/constants/websiteHealthCheck/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/depannage-site-internet',
      en: '/website-repair-service',
      es: '/reparacion-sitio-web',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  WEBSITE_REPAIR_SERVICE_PAGES[pageLocale] ?? WEBSITE_REPAIR_SERVICE_PAGES.fr
</script>
