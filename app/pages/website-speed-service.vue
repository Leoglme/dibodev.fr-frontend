<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="WEBSITE_SPEED_SERVICE_PAGE_PATH"
    :serviceTypes="WEBSITE_SPEED_SERVICE_TYPES"
    :offerPricesInEuros="WEBSITE_SPEED_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="WEBSITE_SPEED_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="WEBSITE_SPEED_SERVICE_CONTACT_QUERY"
    :checkerTeaser="WEBSITE_HEALTH_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="website_speed_service"
    shareImageIcon="zap"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import { WEBSITE_HEALTH_CHECK_TEASER } from '~/core/constants/websiteHealthCheck/pageShared'
import {
  WEBSITE_SPEED_SERVICE_CONTACT_QUERY,
  WEBSITE_SPEED_SERVICE_OFFER_PRICES_EUR,
  WEBSITE_SPEED_SERVICE_PAGE_PATH,
  WEBSITE_SPEED_SERVICE_RELATED_ARTICLE_SLUGS,
  WEBSITE_SPEED_SERVICE_TYPES,
} from '~/core/constants/websiteSpeedService/pageShared'
import { WEBSITE_SPEED_SERVICE_PAGES } from '~/core/constants/websiteSpeedServicePage'

definePageMeta({
  i18n: {
    paths: {
      fr: '/site-internet-lent-accelerer',
      en: '/slow-website-speed-up',
      es: '/web-lenta-acelerar',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent = WEBSITE_SPEED_SERVICE_PAGES[pageLocale] ?? WEBSITE_SPEED_SERVICE_PAGES.fr
</script>
