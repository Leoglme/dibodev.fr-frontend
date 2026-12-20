<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="INVOICE_FOLLOW_UP_SERVICE_PAGE_PATH"
    :serviceTypes="INVOICE_FOLLOW_UP_SERVICE_TYPES"
    :offerPricesInEuros="INVOICE_FOLLOW_UP_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="INVOICE_FOLLOW_UP_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="INVOICE_FOLLOW_UP_SERVICE_CONTACT_QUERY"
    :checkerTeaser="INVOICE_FOLLOW_UP_SERVICE_FREE_TEMPLATE_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="invoice_follow_up_service"
    shareImageIcon="receipt"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  INVOICE_FOLLOW_UP_SERVICE_CONTACT_QUERY,
  INVOICE_FOLLOW_UP_SERVICE_FREE_TEMPLATE_TEASER,
  INVOICE_FOLLOW_UP_SERVICE_OFFER_PRICES_EUR,
  INVOICE_FOLLOW_UP_SERVICE_PAGE_PATH,
  INVOICE_FOLLOW_UP_SERVICE_RELATED_ARTICLE_SLUGS,
  INVOICE_FOLLOW_UP_SERVICE_TYPES,
} from '~/core/constants/invoiceFollowUpService/pageShared'
import { INVOICE_FOLLOW_UP_SERVICE_PAGES } from '~/core/constants/invoiceFollowUpServicePage'

definePageMeta({
  i18n: {
    paths: {
      fr: '/suivi-factures-retard-relances',
      en: '/overdue-invoice-tracking-tool',
      es: '/seguimiento-facturas-impagadas',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  INVOICE_FOLLOW_UP_SERVICE_PAGES[pageLocale] ?? INVOICE_FOLLOW_UP_SERVICE_PAGES.fr
</script>
