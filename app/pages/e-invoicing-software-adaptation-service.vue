<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGE_PATH"
    :serviceTypes="E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_TYPES"
    :offerPricesInEuros="E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="E_INVOICING_SCOPE_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="e_invoicing_software_adaptation_service"
    shareImageIcon="receipt"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_CONTACT_QUERY,
  E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_OFFER_PRICES_EUR,
  E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGE_PATH,
  E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_RELATED_ARTICLE_SLUGS,
  E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_TYPES,
} from '~/core/constants/eInvoicingSoftwareAdaptationService/pageShared'
import { E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGES } from '~/core/constants/eInvoicingSoftwareAdaptationServicePage'
import { E_INVOICING_SCOPE_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/adapter-logiciel-facture-electronique',
      en: '/e-invoicing-custom-software-adaptation',
      es: '/adaptar-software-factura-electronica',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGES[pageLocale] ?? E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGES.fr
</script>
