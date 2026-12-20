<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="CUSTOMER_PORTAL_SERVICE_PAGE_PATH"
    :serviceTypes="CUSTOMER_PORTAL_SERVICE_TYPES"
    :offerPricesInEuros="CUSTOMER_PORTAL_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="CUSTOMER_PORTAL_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="CUSTOMER_PORTAL_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="customer_portal_service"
    shareImageIcon="download"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  CUSTOMER_PORTAL_SERVICE_CONTACT_QUERY,
  CUSTOMER_PORTAL_SERVICE_OFFER_PRICES_EUR,
  CUSTOMER_PORTAL_SERVICE_PAGE_PATH,
  CUSTOMER_PORTAL_SERVICE_RELATED_ARTICLE_SLUGS,
  CUSTOMER_PORTAL_SERVICE_TYPES,
} from '~/core/constants/customerPortalService/pageShared'
import { CUSTOMER_PORTAL_SERVICE_PAGES } from '~/core/constants/customerPortalServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/espace-client-en-ligne-sur-mesure',
      en: '/customer-portal-development',
      es: '/area-de-clientes-a-medida',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  CUSTOMER_PORTAL_SERVICE_PAGES[pageLocale] ?? CUSTOMER_PORTAL_SERVICE_PAGES.fr
</script>
