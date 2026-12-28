<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="WEBSITE_REDESIGN_SERVICE_PAGE_PATH"
    :serviceTypes="WEBSITE_REDESIGN_SERVICE_TYPES"
    :offerPricesInEuros="WEBSITE_REDESIGN_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="WEBSITE_REDESIGN_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="WEBSITE_REDESIGN_CONTACT_QUERY"
    :checkerTeaser="WEBSITE_HEALTH_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="website_redesign_service"
    shareImageIcon="hammer"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import { WEBSITE_HEALTH_CHECK_TEASER } from '~/core/constants/websiteHealthCheck/pageShared'
import { WEBSITE_REDESIGN_CONTACT_QUERY } from '~/core/constants/websiteRedesignPrompt'
import {
  WEBSITE_REDESIGN_SERVICE_OFFER_PRICES_EUR,
  WEBSITE_REDESIGN_SERVICE_PAGE_PATH,
  WEBSITE_REDESIGN_SERVICE_RELATED_ARTICLE_SLUGS,
  WEBSITE_REDESIGN_SERVICE_TYPES,
} from '~/core/constants/websiteRedesignService/pageShared'
import { WEBSITE_REDESIGN_SERVICE_PAGES } from '~/core/constants/websiteRedesignServicePage'

definePageMeta({
  i18n: {
    paths: {
      fr: '/refonte-site-internet',
      en: '/website-redesign-service',
      es: '/rediseno-sitio-web',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  WEBSITE_REDESIGN_SERVICE_PAGES[pageLocale] ?? WEBSITE_REDESIGN_SERVICE_PAGES.fr
</script>
