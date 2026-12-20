<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGE_PATH"
    :serviceTypes="INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_TYPES"
    :offerPricesInEuros="INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_CONTACT_QUERY"
    :checkerTeaser="AI_AGENT_SERVICE_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="internal_documents_ai_assistant_service"
    shareImageIcon="fileText"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_CONTACT_QUERY,
  INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_OFFER_PRICES_EUR,
  INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGE_PATH,
  INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_RELATED_ARTICLE_SLUGS,
  INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_TYPES,
} from '~/core/constants/internalDocumentsAiAssistantService/pageShared'
import { INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGES } from '~/core/constants/internalDocumentsAiAssistantServicePage'
import { AI_AGENT_SERVICE_TEASER } from '~/core/constants/serviceTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/assistant-ia-documents-internes',
      en: '/ai-assistant-internal-documents',
      es: '/asistente-ia-documentos-internos',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGES[pageLocale] ?? INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGES.fr
</script>
