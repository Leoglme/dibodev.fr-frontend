<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="MOBILE_APP_SERVICE_PAGE_PATH"
    :serviceTypes="MOBILE_APP_SERVICE_TYPES"
    :offerPricesInEuros="MOBILE_APP_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="MOBILE_APP_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="MOBILE_APP_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="mobile_app_service"
    shareImageIcon="phone"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  MOBILE_APP_SERVICE_CONTACT_QUERY,
  MOBILE_APP_SERVICE_OFFER_PRICES_EUR,
  MOBILE_APP_SERVICE_PAGE_PATH,
  MOBILE_APP_SERVICE_RELATED_ARTICLE_SLUGS,
  MOBILE_APP_SERVICE_TYPES,
} from '~/core/constants/mobileAppService/pageShared'
import { MOBILE_APP_SERVICE_PAGES } from '~/core/constants/mobileAppServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/application-mobile-entreprise',
      en: '/mobile-app-development-small-business',
      es: '/aplicacion-movil-empresa',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent = MOBILE_APP_SERVICE_PAGES[pageLocale] ?? MOBILE_APP_SERVICE_PAGES.fr
</script>
