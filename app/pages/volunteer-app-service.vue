<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="VOLUNTEER_APP_SERVICE_PAGE_PATH"
    :serviceTypes="VOLUNTEER_APP_SERVICE_TYPES"
    :offerPricesInEuros="VOLUNTEER_APP_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="VOLUNTEER_APP_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="VOLUNTEER_APP_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="volunteer_app_service"
    shareImageIcon="phone"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  VOLUNTEER_APP_SERVICE_CONTACT_QUERY,
  VOLUNTEER_APP_SERVICE_OFFER_PRICES_EUR,
  VOLUNTEER_APP_SERVICE_PAGE_PATH,
  VOLUNTEER_APP_SERVICE_RELATED_ARTICLE_SLUGS,
  VOLUNTEER_APP_SERVICE_TYPES,
} from '~/core/constants/volunteerAppService/pageShared'
import { VOLUNTEER_APP_SERVICE_PAGES } from '~/core/constants/volunteerAppServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/application-benevoles-association',
      en: '/volunteer-app-for-nonprofits',
      es: '/aplicacion-voluntarios-asociacion',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent = VOLUNTEER_APP_SERVICE_PAGES[pageLocale] ?? VOLUNTEER_APP_SERVICE_PAGES.fr
</script>
