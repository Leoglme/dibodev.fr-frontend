<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="SAP_EXPORT_WEB_TOOL_SERVICE_PAGE_PATH"
    :serviceTypes="SAP_EXPORT_WEB_TOOL_SERVICE_TYPES"
    :offerPricesInEuros="SAP_EXPORT_WEB_TOOL_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="SAP_EXPORT_WEB_TOOL_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="SAP_EXPORT_WEB_TOOL_SERVICE_CONTACT_QUERY"
    :checkerTeaser="SPREADSHEET_APP_PREVIEW_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    secondaryCtaTarget="#demo"
    trackingLocation="sap_export_web_tool_service"
    shareImageIcon="clipboard"
  >
    <template #demo>
      <DibodevSpreadsheetAppDemoSection demoKey="supplierOrders" trackingLocation="sap_export_web_tool_service" />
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
  SAP_EXPORT_WEB_TOOL_SERVICE_CONTACT_QUERY,
  SAP_EXPORT_WEB_TOOL_SERVICE_OFFER_PRICES_EUR,
  SAP_EXPORT_WEB_TOOL_SERVICE_PAGE_PATH,
  SAP_EXPORT_WEB_TOOL_SERVICE_RELATED_ARTICLE_SLUGS,
  SAP_EXPORT_WEB_TOOL_SERVICE_TYPES,
} from '~/core/constants/sapExportWebToolService/pageShared'
import { SAP_EXPORT_WEB_TOOL_SERVICE_PAGES } from '~/core/constants/sapExportWebToolServicePage'
import { SPREADSHEET_APP_PREVIEW_TEASER } from '~/core/constants/spreadsheetAppPreview/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outil-web-a-partir-export-sap',
      en: '/web-tool-from-sap-export',
      es: '/herramienta-web-a-partir-exportacion-sap',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  SAP_EXPORT_WEB_TOOL_SERVICE_PAGES[pageLocale] ?? SAP_EXPORT_WEB_TOOL_SERVICE_PAGES.fr
</script>
