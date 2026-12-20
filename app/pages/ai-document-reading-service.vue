<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="AI_DOCUMENT_READING_SERVICE_PAGE_PATH"
    :serviceTypes="AI_DOCUMENT_READING_SERVICE_TYPES"
    :offerPricesInEuros="AI_DOCUMENT_READING_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="AI_DOCUMENT_READING_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="AI_DOCUMENT_READING_SERVICE_CONTACT_QUERY"
    :checkerTeaser="E_INVOICING_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="ai_document_reading_service"
    shareImageIcon="receipt"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  AI_DOCUMENT_READING_SERVICE_CONTACT_QUERY,
  AI_DOCUMENT_READING_SERVICE_OFFER_PRICES_EUR,
  AI_DOCUMENT_READING_SERVICE_PAGE_PATH,
  AI_DOCUMENT_READING_SERVICE_RELATED_ARTICLE_SLUGS,
  AI_DOCUMENT_READING_SERVICE_TYPES,
} from '~/core/constants/aiDocumentReadingService/pageShared'
import { AI_DOCUMENT_READING_SERVICE_PAGES } from '~/core/constants/aiDocumentReadingServicePage'
import { E_INVOICING_CHECK_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/ia-lecture-bons-de-livraison-factures',
      en: '/ai-delivery-note-invoice-reading',
      es: '/ia-lectura-albaranes-facturas',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  AI_DOCUMENT_READING_SERVICE_PAGES[pageLocale] ?? AI_DOCUMENT_READING_SERVICE_PAGES.fr
</script>
