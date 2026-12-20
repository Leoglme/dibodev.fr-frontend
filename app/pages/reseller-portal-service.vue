<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="RESELLER_PORTAL_SERVICE_PAGE_PATH"
    :serviceTypes="RESELLER_PORTAL_SERVICE_TYPES"
    :offerPricesInEuros="RESELLER_PORTAL_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="RESELLER_PORTAL_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="RESELLER_PORTAL_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="reseller_portal_service"
    shareImageIcon="truck"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  RESELLER_PORTAL_SERVICE_CONTACT_QUERY,
  RESELLER_PORTAL_SERVICE_OFFER_PRICES_EUR,
  RESELLER_PORTAL_SERVICE_PAGE_PATH,
  RESELLER_PORTAL_SERVICE_RELATED_ARTICLE_SLUGS,
  RESELLER_PORTAL_SERVICE_TYPES,
} from '~/core/constants/resellerPortalService/pageShared'
import { RESELLER_PORTAL_SERVICE_PAGES } from '~/core/constants/resellerPortalServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/portail-revendeurs-sur-mesure',
      en: '/reseller-portal-development',
      es: '/portal-distribuidores-a-medida',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  RESELLER_PORTAL_SERVICE_PAGES[pageLocale] ?? RESELLER_PORTAL_SERVICE_PAGES.fr
</script>
