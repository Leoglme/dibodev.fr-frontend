<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="WIX_MIGRATION_SERVICE_PAGE_PATH"
    :serviceTypes="WIX_MIGRATION_SERVICE_TYPES"
    :offerPricesInEuros="WIX_MIGRATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="WIX_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="WIX_MIGRATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="WEBSITE_HEALTH_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="wix_migration_service"
    shareImageIcon="hammer"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import { WEBSITE_HEALTH_CHECK_TEASER } from '~/core/constants/websiteHealthCheck/pageShared'
import {
  WIX_MIGRATION_SERVICE_CONTACT_QUERY,
  WIX_MIGRATION_SERVICE_OFFER_PRICES_EUR,
  WIX_MIGRATION_SERVICE_PAGE_PATH,
  WIX_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS,
  WIX_MIGRATION_SERVICE_TYPES,
} from '~/core/constants/wixMigrationService/pageShared'
import { WIX_MIGRATION_SERVICE_PAGES } from '~/core/constants/wixMigrationServicePage'

definePageMeta({
  i18n: {
    paths: {
      fr: '/quitter-wix-refaire-site-internet',
      en: '/move-website-off-wix',
      es: '/dejar-wix-rehacer-web',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent = WIX_MIGRATION_SERVICE_PAGES[pageLocale] ?? WIX_MIGRATION_SERVICE_PAGES.fr
</script>
