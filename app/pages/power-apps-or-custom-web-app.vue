<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="POWER_APPS_COMPARISON_PAGE_PATH"
    :serviceTypes="POWER_APPS_COMPARISON_SERVICE_TYPES"
    :offerPricesInEuros="POWER_APPS_COMPARISON_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="POWER_APPS_COMPARISON_RELATED_ARTICLE_SLUGS"
    :contactQuery="POWER_APPS_COMPARISON_CONTACT_QUERY"
    :checkerTeaser="SPREADSHEET_APP_PREVIEW_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    secondaryCtaTarget="#comparison"
    trackingLocation="power_apps_comparison"
    shareImageIcon="clipboard"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  POWER_APPS_COMPARISON_CONTACT_QUERY,
  POWER_APPS_COMPARISON_OFFER_PRICES_EUR,
  POWER_APPS_COMPARISON_PAGE_PATH,
  POWER_APPS_COMPARISON_RELATED_ARTICLE_SLUGS,
  POWER_APPS_COMPARISON_SERVICE_TYPES,
} from '~/core/constants/powerAppsComparison/pageShared'
import { POWER_APPS_COMPARISON_PAGES } from '~/core/constants/powerAppsComparisonPage'
import { SPREADSHEET_APP_PREVIEW_TEASER } from '~/core/constants/spreadsheetAppPreview/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/power-apps-ou-application-web-sur-mesure',
      en: '/power-apps-or-custom-web-app',
      es: '/power-apps-o-aplicacion-web-a-medida',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent = POWER_APPS_COMPARISON_PAGES[pageLocale] ?? POWER_APPS_COMPARISON_PAGES.fr
</script>
