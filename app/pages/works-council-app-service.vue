<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="WORKS_COUNCIL_APP_SERVICE_PAGE_PATH"
    :serviceTypes="WORKS_COUNCIL_APP_SERVICE_TYPES"
    :offerPricesInEuros="WORKS_COUNCIL_APP_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="WORKS_COUNCIL_APP_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="WORKS_COUNCIL_APP_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="works_council_app_service"
    shareImageIcon="phone"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  WORKS_COUNCIL_APP_SERVICE_CONTACT_QUERY,
  WORKS_COUNCIL_APP_SERVICE_OFFER_PRICES_EUR,
  WORKS_COUNCIL_APP_SERVICE_PAGE_PATH,
  WORKS_COUNCIL_APP_SERVICE_RELATED_ARTICLE_SLUGS,
  WORKS_COUNCIL_APP_SERVICE_TYPES,
} from '~/core/constants/worksCouncilAppService/pageShared'
import { WORKS_COUNCIL_APP_SERVICE_PAGES } from '~/core/constants/worksCouncilAppServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/application-cse-sur-mesure',
      en: '/custom-works-council-app',
      es: '/aplicacion-comite-empresa-a-medida',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  WORKS_COUNCIL_APP_SERVICE_PAGES[pageLocale] ?? WORKS_COUNCIL_APP_SERVICE_PAGES.fr
</script>
