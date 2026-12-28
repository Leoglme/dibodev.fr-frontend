<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="RESELLER_SOCIAL_MONITORING_SERVICE_PAGE_PATH"
    :serviceTypes="RESELLER_SOCIAL_MONITORING_SERVICE_TYPES"
    :offerPricesInEuros="RESELLER_SOCIAL_MONITORING_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="RESELLER_SOCIAL_MONITORING_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="RESELLER_SOCIAL_MONITORING_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="reseller_social_monitoring_service"
    shareImageIcon="clipboard"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  RESELLER_SOCIAL_MONITORING_SERVICE_CONTACT_QUERY,
  RESELLER_SOCIAL_MONITORING_SERVICE_OFFER_PRICES_EUR,
  RESELLER_SOCIAL_MONITORING_SERVICE_PAGE_PATH,
  RESELLER_SOCIAL_MONITORING_SERVICE_RELATED_ARTICLE_SLUGS,
  RESELLER_SOCIAL_MONITORING_SERVICE_TYPES,
} from '~/core/constants/resellerSocialMonitoringService/pageShared'
import { RESELLER_SOCIAL_MONITORING_SERVICE_PAGES } from '~/core/constants/resellerSocialMonitoringServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/suivi-publications-revendeurs-instagram-facebook',
      en: '/reseller-social-media-monitoring',
      es: '/seguimiento-publicaciones-distribuidores-instagram-facebook',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  RESELLER_SOCIAL_MONITORING_SERVICE_PAGES[pageLocale] ?? RESELLER_SOCIAL_MONITORING_SERVICE_PAGES.fr
</script>
