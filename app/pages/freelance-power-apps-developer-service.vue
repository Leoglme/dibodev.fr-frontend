<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGE_PATH"
    :serviceTypes="FREELANCE_POWER_APPS_DEVELOPER_SERVICE_TYPES"
    :offerPricesInEuros="FREELANCE_POWER_APPS_DEVELOPER_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="FREELANCE_POWER_APPS_DEVELOPER_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="FREELANCE_POWER_APPS_DEVELOPER_SERVICE_CONTACT_QUERY"
    :checkerTeaser="SPREADSHEET_APP_PREVIEW_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="freelance_power_apps_developer_service"
    shareImageIcon="clipboard"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  FREELANCE_POWER_APPS_DEVELOPER_SERVICE_CONTACT_QUERY,
  FREELANCE_POWER_APPS_DEVELOPER_SERVICE_OFFER_PRICES_EUR,
  FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGE_PATH,
  FREELANCE_POWER_APPS_DEVELOPER_SERVICE_RELATED_ARTICLE_SLUGS,
  FREELANCE_POWER_APPS_DEVELOPER_SERVICE_TYPES,
} from '~/core/constants/freelancePowerAppsDeveloperService/pageShared'
import { FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGES } from '~/core/constants/freelancePowerAppsDeveloperServicePage'
import { SPREADSHEET_APP_PREVIEW_TEASER } from '~/core/constants/spreadsheetAppPreview/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/developpeur-power-apps-freelance',
      en: '/freelance-power-apps-developer',
      es: '/desarrollador-power-apps-freelance',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGES[pageLocale] ?? FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGES.fr
</script>
