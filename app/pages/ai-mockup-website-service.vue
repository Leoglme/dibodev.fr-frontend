<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="AI_MOCKUP_WEBSITE_SERVICE_PAGE_PATH"
    :serviceTypes="AI_MOCKUP_WEBSITE_SERVICE_TYPES"
    :offerPricesInEuros="AI_MOCKUP_WEBSITE_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="AI_MOCKUP_WEBSITE_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="AI_MOCKUP_WEBSITE_SERVICE_CONTACT_QUERY"
    :checkerTeaser="WEBSITE_HEALTH_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="ai_mockup_website_service"
    shareImageIcon="sparkles"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import { WEBSITE_HEALTH_CHECK_TEASER } from '~/core/constants/websiteHealthCheck/pageShared'
import {
  AI_MOCKUP_WEBSITE_SERVICE_CONTACT_QUERY,
  AI_MOCKUP_WEBSITE_SERVICE_OFFER_PRICES_EUR,
  AI_MOCKUP_WEBSITE_SERVICE_PAGE_PATH,
  AI_MOCKUP_WEBSITE_SERVICE_RELATED_ARTICLE_SLUGS,
  AI_MOCKUP_WEBSITE_SERVICE_TYPES,
} from '~/core/constants/aiMockupWebsiteService/pageShared'
import { AI_MOCKUP_WEBSITE_SERVICE_PAGES } from '~/core/constants/aiMockupWebsiteServicePage'

definePageMeta({
  i18n: {
    paths: {
      fr: '/maquette-ia-en-vrai-site-internet',
      en: '/turn-ai-mockup-into-real-website',
      es: '/convertir-maqueta-ia-en-sitio-web',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  AI_MOCKUP_WEBSITE_SERVICE_PAGES[pageLocale] ?? AI_MOCKUP_WEBSITE_SERVICE_PAGES.fr
</script>
