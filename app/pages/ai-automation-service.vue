<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="AI_AUTOMATION_SERVICE_PAGE_PATH"
    :serviceTypes="AI_AUTOMATION_SERVICE_TYPES"
    :offerPricesInEuros="AI_AUTOMATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="AI_AUTOMATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="AI_AUTOMATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PUBLIC_AID_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="ai_automation_service"
    shareImageIcon="sparkles"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  AI_AUTOMATION_SERVICE_CONTACT_QUERY,
  AI_AUTOMATION_SERVICE_OFFER_PRICES_EUR,
  AI_AUTOMATION_SERVICE_PAGE_PATH,
  AI_AUTOMATION_SERVICE_RELATED_ARTICLE_SLUGS,
  AI_AUTOMATION_SERVICE_TYPES,
} from '~/core/constants/aiAutomationService/pageShared'
import { AI_AUTOMATION_SERVICE_PAGES } from '~/core/constants/aiAutomationServicePage'
import { PUBLIC_AID_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/automatisation-ia-petite-entreprise',
      en: '/ai-automation-small-business',
      es: '/automatizacion-ia-pequena-empresa',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent = AI_AUTOMATION_SERVICE_PAGES[pageLocale] ?? AI_AUTOMATION_SERVICE_PAGES.fr
</script>
