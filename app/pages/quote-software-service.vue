<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="QUOTE_SOFTWARE_SERVICE_PAGE_PATH"
    :serviceTypes="QUOTE_SOFTWARE_SERVICE_TYPES"
    :offerPricesInEuros="QUOTE_SOFTWARE_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="QUOTE_SOFTWARE_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="QUOTE_SOFTWARE_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="quote_software_service"
    shareImageIcon="fileText"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  QUOTE_SOFTWARE_SERVICE_CONTACT_QUERY,
  QUOTE_SOFTWARE_SERVICE_OFFER_PRICES_EUR,
  QUOTE_SOFTWARE_SERVICE_PAGE_PATH,
  QUOTE_SOFTWARE_SERVICE_RELATED_ARTICLE_SLUGS,
  QUOTE_SOFTWARE_SERVICE_TYPES,
} from '~/core/constants/quoteSoftwareService/pageShared'
import { QUOTE_SOFTWARE_SERVICE_PAGES } from '~/core/constants/quoteSoftwareServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/logiciel-de-devis-sur-mesure',
      en: '/custom-quoting-software',
      es: '/software-presupuestos-a-medida',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  QUOTE_SOFTWARE_SERVICE_PAGES[pageLocale] ?? QUOTE_SOFTWARE_SERVICE_PAGES.fr
</script>
