<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="AI_AGENT_SERVICE_PAGE_PATH"
    :serviceTypes="AI_AGENT_SERVICE_TYPES"
    :offerPricesInEuros="AI_AGENT_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="AI_AGENT_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="AI_AGENT_SERVICE_CONTACT_QUERY"
    :checkerTeaser="AI_AUTOMATION_SERVICE_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="ai_agent_service"
    shareImageIcon="sparkles"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  AI_AGENT_SERVICE_CONTACT_QUERY,
  AI_AGENT_SERVICE_OFFER_PRICES_EUR,
  AI_AGENT_SERVICE_PAGE_PATH,
  AI_AGENT_SERVICE_RELATED_ARTICLE_SLUGS,
  AI_AGENT_SERVICE_TYPES,
} from '~/core/constants/aiAgentService/pageShared'
import { AI_AGENT_SERVICE_PAGES } from '~/core/constants/aiAgentServicePage'
import { AI_AUTOMATION_SERVICE_TEASER } from '~/core/constants/serviceTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/agent-ia-chatbot-entreprise',
      en: '/ai-agent-chatbot-small-business',
      es: '/agente-ia-chatbot-empresa',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent = AI_AGENT_SERVICE_PAGES[pageLocale] ?? AI_AGENT_SERVICE_PAGES.fr
</script>
