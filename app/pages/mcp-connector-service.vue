<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="MCP_CONNECTOR_SERVICE_PAGE_PATH"
    :serviceTypes="MCP_CONNECTOR_SERVICE_TYPES"
    :offerPricesInEuros="MCP_CONNECTOR_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="MCP_CONNECTOR_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="MCP_CONNECTOR_SERVICE_CONTACT_QUERY"
    :checkerTeaser="SOFTWARE_INTEGRATION_SERVICE_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="mcp_connector_service"
    shareImageIcon="server"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  MCP_CONNECTOR_SERVICE_CONTACT_QUERY,
  MCP_CONNECTOR_SERVICE_OFFER_PRICES_EUR,
  MCP_CONNECTOR_SERVICE_PAGE_PATH,
  MCP_CONNECTOR_SERVICE_RELATED_ARTICLE_SLUGS,
  MCP_CONNECTOR_SERVICE_TYPES,
} from '~/core/constants/mcpConnectorService/pageShared'
import { MCP_CONNECTOR_SERVICE_PAGES } from '~/core/constants/mcpConnectorServicePage'
import { SOFTWARE_INTEGRATION_SERVICE_TEASER } from '~/core/constants/serviceTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/connecteur-mcp-sur-mesure',
      en: '/custom-mcp-server-development',
      es: '/conector-mcp-a-medida',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent = MCP_CONNECTOR_SERVICE_PAGES[pageLocale] ?? MCP_CONNECTOR_SERVICE_PAGES.fr
</script>
