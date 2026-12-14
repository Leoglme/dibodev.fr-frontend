<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="DATABASE_CONNECTION_ERROR_SERVICE_PAGE_PATH"
    :serviceTypes="DATABASE_CONNECTION_ERROR_SERVICE_TYPES"
    :offerPricesInEuros="DATABASE_CONNECTION_ERROR_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="DATABASE_CONNECTION_ERROR_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="DATABASE_CONNECTION_ERROR_SERVICE_CONTACT_QUERY"
    :checkerTeaser="WEBSITE_HEALTH_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="database_connection_error_service"
    shareImageIcon="server"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  DATABASE_CONNECTION_ERROR_SERVICE_CONTACT_QUERY,
  DATABASE_CONNECTION_ERROR_SERVICE_OFFER_PRICES_EUR,
  DATABASE_CONNECTION_ERROR_SERVICE_PAGE_PATH,
  DATABASE_CONNECTION_ERROR_SERVICE_RELATED_ARTICLE_SLUGS,
  DATABASE_CONNECTION_ERROR_SERVICE_TYPES,
} from '~/core/constants/databaseConnectionErrorService/pageShared'
import { DATABASE_CONNECTION_ERROR_SERVICE_PAGES } from '~/core/constants/databaseConnectionErrorServicePage'
import { WEBSITE_HEALTH_CHECK_TEASER } from '~/core/constants/websiteHealthCheck/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/erreur-connexion-base-de-donnees',
      en: '/database-connection-error-fix',
      es: '/error-conexion-base-de-datos',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  DATABASE_CONNECTION_ERROR_SERVICE_PAGES[pageLocale] ?? DATABASE_CONNECTION_ERROR_SERVICE_PAGES.fr
</script>
