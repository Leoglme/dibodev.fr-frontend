<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGE_PATH"
    :serviceTypes="ONLINE_PAYMENT_INTEGRATION_SERVICE_TYPES"
    :offerPricesInEuros="ONLINE_PAYMENT_INTEGRATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="ONLINE_PAYMENT_INTEGRATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="ONLINE_PAYMENT_INTEGRATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="online_payment_integration_service"
    shareImageIcon="receipt"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  ONLINE_PAYMENT_INTEGRATION_SERVICE_CONTACT_QUERY,
  ONLINE_PAYMENT_INTEGRATION_SERVICE_OFFER_PRICES_EUR,
  ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGE_PATH,
  ONLINE_PAYMENT_INTEGRATION_SERVICE_RELATED_ARTICLE_SLUGS,
  ONLINE_PAYMENT_INTEGRATION_SERVICE_TYPES,
} from '~/core/constants/onlinePaymentIntegrationService/pageShared'
import { ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGES } from '~/core/constants/onlinePaymentIntegrationServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/paiement-en-ligne-site-application',
      en: '/online-payment-integration-website-app',
      es: '/pago-en-linea-sitio-web-aplicacion',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGES[pageLocale] ?? ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGES.fr
</script>
