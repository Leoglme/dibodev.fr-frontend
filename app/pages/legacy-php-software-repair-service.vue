<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGE_PATH"
    :serviceTypes="LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_TYPES"
    :offerPricesInEuros="LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PHP_VULNERABILITY_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="legacy_php_software_repair_service"
    shareImageIcon="wrench"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_CONTACT_QUERY,
  LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_OFFER_PRICES_EUR,
  LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGE_PATH,
  LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_RELATED_ARTICLE_SLUGS,
  LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_TYPES,
} from '~/core/constants/legacyPhpSoftwareRepairService/pageShared'
import { LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGES } from '~/core/constants/legacyPhpSoftwareRepairServicePage'
import { PHP_VULNERABILITY_CHECK_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/vieux-logiciel-php-ne-fonctionne-plus',
      en: '/old-php-software-not-working',
      es: '/software-php-antiguo-no-funciona',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGES[pageLocale] ?? LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGES.fr
</script>
