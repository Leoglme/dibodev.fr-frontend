<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGE_PATH"
    :serviceTypes="WHATSAPP_BUSINESS_INTEGRATION_SERVICE_TYPES"
    :offerPricesInEuros="WHATSAPP_BUSINESS_INTEGRATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="WHATSAPP_BUSINESS_INTEGRATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="WHATSAPP_BUSINESS_INTEGRATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="whatsapp_business_integration_service"
    shareImageIcon="phone"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  WHATSAPP_BUSINESS_INTEGRATION_SERVICE_CONTACT_QUERY,
  WHATSAPP_BUSINESS_INTEGRATION_SERVICE_OFFER_PRICES_EUR,
  WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGE_PATH,
  WHATSAPP_BUSINESS_INTEGRATION_SERVICE_RELATED_ARTICLE_SLUGS,
  WHATSAPP_BUSINESS_INTEGRATION_SERVICE_TYPES,
} from '~/core/constants/whatsappBusinessIntegrationService/pageShared'
import { WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGES } from '~/core/constants/whatsappBusinessIntegrationServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/integration-whatsapp-business-logiciel',
      en: '/whatsapp-business-api-integration',
      es: '/integracion-whatsapp-business-software',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGES[pageLocale] ?? WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGES.fr
</script>
