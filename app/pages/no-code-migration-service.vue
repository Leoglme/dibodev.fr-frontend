<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="NO_CODE_MIGRATION_SERVICE_PAGE_PATH"
    :serviceTypes="NO_CODE_MIGRATION_SERVICE_TYPES"
    :offerPricesInEuros="NO_CODE_MIGRATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="NO_CODE_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="NO_CODE_MIGRATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="no_code_migration_service"
    shareImageIcon="hammer"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  NO_CODE_MIGRATION_SERVICE_CONTACT_QUERY,
  NO_CODE_MIGRATION_SERVICE_OFFER_PRICES_EUR,
  NO_CODE_MIGRATION_SERVICE_PAGE_PATH,
  NO_CODE_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS,
  NO_CODE_MIGRATION_SERVICE_TYPES,
} from '~/core/constants/noCodeMigrationService/pageShared'
import { NO_CODE_MIGRATION_SERVICE_PAGES } from '~/core/constants/noCodeMigrationServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/remplacer-airtable-bubble-application-sur-mesure',
      en: '/replace-airtable-bubble-custom-app',
      es: '/reemplazar-airtable-bubble-aplicacion-a-medida',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  NO_CODE_MIGRATION_SERVICE_PAGES[pageLocale] ?? NO_CODE_MIGRATION_SERVICE_PAGES.fr
</script>
