<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="EXCEL_MIGRATION_SERVICE_PAGE_PATH"
    :serviceTypes="EXCEL_MIGRATION_SERVICE_TYPES"
    :offerPricesInEuros="EXCEL_MIGRATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="EXCEL_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="EXCEL_MIGRATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="excel_migration_service"
    shareImageIcon="fileText"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  EXCEL_MIGRATION_SERVICE_CONTACT_QUERY,
  EXCEL_MIGRATION_SERVICE_OFFER_PRICES_EUR,
  EXCEL_MIGRATION_SERVICE_PAGE_PATH,
  EXCEL_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS,
  EXCEL_MIGRATION_SERVICE_TYPES,
} from '~/core/constants/excelMigrationService/pageShared'
import { EXCEL_MIGRATION_SERVICE_PAGES } from '~/core/constants/excelMigrationServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/remplacer-fichier-excel-application-web',
      en: '/replace-excel-spreadsheet-with-web-app',
      es: '/reemplazar-excel-por-aplicacion-web',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  EXCEL_MIGRATION_SERVICE_PAGES[pageLocale] ?? EXCEL_MIGRATION_SERVICE_PAGES.fr
</script>
