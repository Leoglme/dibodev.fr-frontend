<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="ACCESS_MIGRATION_SERVICE_PAGE_PATH"
    :serviceTypes="ACCESS_MIGRATION_SERVICE_TYPES"
    :offerPricesInEuros="ACCESS_MIGRATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="ACCESS_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="ACCESS_MIGRATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="access_migration_service"
    shareImageIcon="fileText"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  ACCESS_MIGRATION_SERVICE_CONTACT_QUERY,
  ACCESS_MIGRATION_SERVICE_OFFER_PRICES_EUR,
  ACCESS_MIGRATION_SERVICE_PAGE_PATH,
  ACCESS_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS,
  ACCESS_MIGRATION_SERVICE_TYPES,
} from '~/core/constants/accessMigrationService/pageShared'
import { ACCESS_MIGRATION_SERVICE_PAGES } from '~/core/constants/accessMigrationServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/remplacer-base-access-application-web',
      en: '/access-database-to-web-app',
      es: '/migrar-access-a-aplicacion-web',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  ACCESS_MIGRATION_SERVICE_PAGES[pageLocale] ?? ACCESS_MIGRATION_SERVICE_PAGES.fr
</script>
