<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="FREELANCE_AI_DEVELOPER_SERVICE_PAGE_PATH"
    :serviceTypes="FREELANCE_AI_DEVELOPER_SERVICE_TYPES"
    :offerPricesInEuros="FREELANCE_AI_DEVELOPER_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="FREELANCE_AI_DEVELOPER_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="FREELANCE_AI_DEVELOPER_SERVICE_CONTACT_QUERY"
    :checkerTeaser="BUSINESS_AI_ASSISTANT_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="freelance_ai_developer_service"
    shareImageIcon="sparkles"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  FREELANCE_AI_DEVELOPER_SERVICE_CONTACT_QUERY,
  FREELANCE_AI_DEVELOPER_SERVICE_OFFER_PRICES_EUR,
  FREELANCE_AI_DEVELOPER_SERVICE_PAGE_PATH,
  FREELANCE_AI_DEVELOPER_SERVICE_RELATED_ARTICLE_SLUGS,
  FREELANCE_AI_DEVELOPER_SERVICE_TYPES,
} from '~/core/constants/freelanceAiDeveloperService/pageShared'
import { FREELANCE_AI_DEVELOPER_SERVICE_PAGES } from '~/core/constants/freelanceAiDeveloperServicePage'
import { BUSINESS_AI_ASSISTANT_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/developpeur-ia-freelance',
      en: '/freelance-ai-developer',
      es: '/desarrollador-ia-freelance',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  FREELANCE_AI_DEVELOPER_SERVICE_PAGES[pageLocale] ?? FREELANCE_AI_DEVELOPER_SERVICE_PAGES.fr
</script>
