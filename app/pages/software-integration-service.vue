<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="SOFTWARE_INTEGRATION_SERVICE_PAGE_PATH"
    :serviceTypes="SOFTWARE_INTEGRATION_SERVICE_TYPES"
    :offerPricesInEuros="SOFTWARE_INTEGRATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="SOFTWARE_INTEGRATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="SOFTWARE_INTEGRATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="INVENTORY_MANAGEMENT_SOFTWARE_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="software_integration_service"
    shareImageIcon="wrench"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  SOFTWARE_INTEGRATION_SERVICE_CONTACT_QUERY,
  SOFTWARE_INTEGRATION_SERVICE_OFFER_PRICES_EUR,
  SOFTWARE_INTEGRATION_SERVICE_PAGE_PATH,
  SOFTWARE_INTEGRATION_SERVICE_RELATED_ARTICLE_SLUGS,
  SOFTWARE_INTEGRATION_SERVICE_TYPES,
} from '~/core/constants/softwareIntegrationService/pageShared'
import { SOFTWARE_INTEGRATION_SERVICE_PAGES } from '~/core/constants/softwareIntegrationServicePage'
import { INVENTORY_MANAGEMENT_SOFTWARE_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/relier-deux-logiciels',
      en: '/connect-two-software-tools',
      es: '/conectar-dos-programas',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  SOFTWARE_INTEGRATION_SERVICE_PAGES[pageLocale] ?? SOFTWARE_INTEGRATION_SERVICE_PAGES.fr
</script>
