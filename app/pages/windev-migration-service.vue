<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="WINDEV_MIGRATION_SERVICE_PAGE_PATH"
    :serviceTypes="WINDEV_MIGRATION_SERVICE_TYPES"
    :offerPricesInEuros="WINDEV_MIGRATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="WINDEV_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="WINDEV_MIGRATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    secondaryCtaTarget="#comparison"
    trackingLocation="windev_migration_service"
    shareImageIcon="clipboard"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'
import {
  WINDEV_MIGRATION_SERVICE_CONTACT_QUERY,
  WINDEV_MIGRATION_SERVICE_OFFER_PRICES_EUR,
  WINDEV_MIGRATION_SERVICE_PAGE_PATH,
  WINDEV_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS,
  WINDEV_MIGRATION_SERVICE_TYPES,
} from '~/core/constants/windevMigrationService/pageShared'
import { WINDEV_MIGRATION_SERVICE_PAGES } from '~/core/constants/windevMigrationServicePage'

definePageMeta({
  i18n: {
    paths: {
      fr: '/remplacer-application-windev-application-web',
      en: '/replace-windev-application-web-app',
      es: '/sustituir-aplicacion-windev-aplicacion-web',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  WINDEV_MIGRATION_SERVICE_PAGES[pageLocale] ?? WINDEV_MIGRATION_SERVICE_PAGES.fr
</script>
