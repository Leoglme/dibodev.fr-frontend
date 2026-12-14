<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="DRUPAL_MIGRATION_SERVICE_PAGE_PATH"
    :serviceTypes="DRUPAL_MIGRATION_SERVICE_TYPES"
    :offerPricesInEuros="DRUPAL_MIGRATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="DRUPAL_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="DRUPAL_MIGRATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PHP_VULNERABILITY_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="drupal_migration_service"
    shareImageIcon="wrench"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  DRUPAL_MIGRATION_SERVICE_CONTACT_QUERY,
  DRUPAL_MIGRATION_SERVICE_OFFER_PRICES_EUR,
  DRUPAL_MIGRATION_SERVICE_PAGE_PATH,
  DRUPAL_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS,
  DRUPAL_MIGRATION_SERVICE_TYPES,
} from '~/core/constants/drupalMigrationService/pageShared'
import { DRUPAL_MIGRATION_SERVICE_PAGES } from '~/core/constants/drupalMigrationServicePage'
import { PHP_VULNERABILITY_CHECK_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/drupal-7-fin-de-support-migration',
      en: '/drupal-7-end-of-life-migration',
      es: '/drupal-7-fin-de-soporte-migracion',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  DRUPAL_MIGRATION_SERVICE_PAGES[pageLocale] ?? DRUPAL_MIGRATION_SERVICE_PAGES.fr
</script>
