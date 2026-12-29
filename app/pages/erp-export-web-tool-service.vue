<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="ERP_EXPORT_WEB_TOOL_SERVICE_PAGE_PATH"
    :serviceTypes="ERP_EXPORT_WEB_TOOL_SERVICE_TYPES"
    :offerPricesInEuros="ERP_EXPORT_WEB_TOOL_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="ERP_EXPORT_WEB_TOOL_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="ERP_EXPORT_WEB_TOOL_SERVICE_CONTACT_QUERY"
    :checkerTeaser="SPREADSHEET_APP_PREVIEW_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    secondaryCtaTarget="#demo"
    trackingLocation="erp_export_web_tool_service"
    shareImageIcon="clipboard"
  >
    <template #demo>
      <DibodevSpreadsheetAppDemoSection demoKey="customerDeliveries" trackingLocation="erp_export_web_tool_service" />
    </template>
  </DibodevUpdateServicePageSections>
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevSpreadsheetAppDemoSection from '~/components/sections/DibodevSpreadsheetAppDemoSection.vue'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  ERP_EXPORT_WEB_TOOL_SERVICE_CONTACT_QUERY,
  ERP_EXPORT_WEB_TOOL_SERVICE_OFFER_PRICES_EUR,
  ERP_EXPORT_WEB_TOOL_SERVICE_PAGE_PATH,
  ERP_EXPORT_WEB_TOOL_SERVICE_RELATED_ARTICLE_SLUGS,
  ERP_EXPORT_WEB_TOOL_SERVICE_TYPES,
} from '~/core/constants/erpExportWebToolService/pageShared'
import { ERP_EXPORT_WEB_TOOL_SERVICE_PAGES } from '~/core/constants/erpExportWebToolServicePage'
import { SPREADSHEET_APP_PREVIEW_TEASER } from '~/core/constants/spreadsheetAppPreview/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outil-web-a-partir-export-sage-ebp',
      en: '/web-tool-from-sage-ebp-export',
      es: '/herramienta-web-a-partir-exportacion-sage-ebp',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  ERP_EXPORT_WEB_TOOL_SERVICE_PAGES[pageLocale] ?? ERP_EXPORT_WEB_TOOL_SERVICE_PAGES.fr
</script>
