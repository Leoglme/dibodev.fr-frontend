<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="HOSTING_MIGRATION_SERVICE_PAGE_PATH"
    :serviceTypes="HOSTING_MIGRATION_SERVICE_TYPES"
    :offerPricesInEuros="HOSTING_MIGRATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="HOSTING_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="HOSTING_MIGRATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="WEBSITE_HEALTH_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="hosting_migration_service"
    shareImageIcon="server"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  HOSTING_MIGRATION_SERVICE_CONTACT_QUERY,
  HOSTING_MIGRATION_SERVICE_OFFER_PRICES_EUR,
  HOSTING_MIGRATION_SERVICE_PAGE_PATH,
  HOSTING_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS,
  HOSTING_MIGRATION_SERVICE_TYPES,
} from '~/core/constants/hostingMigrationService/pageShared'
import { HOSTING_MIGRATION_SERVICE_PAGES } from '~/core/constants/hostingMigrationServicePage'
import { WEBSITE_HEALTH_CHECK_TEASER } from '~/core/constants/websiteHealthCheck/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/changer-hebergeur-site-internet',
      en: '/website-hosting-migration',
      es: '/cambiar-hosting-sitio-web',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  HOSTING_MIGRATION_SERVICE_PAGES[pageLocale] ?? HOSTING_MIGRATION_SERVICE_PAGES.fr
</script>
