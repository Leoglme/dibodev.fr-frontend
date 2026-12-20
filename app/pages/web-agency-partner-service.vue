<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="WEB_AGENCY_PARTNER_SERVICE_PAGE_PATH"
    :serviceTypes="WEB_AGENCY_PARTNER_SERVICE_TYPES"
    :offerPricesInEuros="WEB_AGENCY_PARTNER_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="WEB_AGENCY_PARTNER_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="WEB_AGENCY_PARTNER_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PHP_VULNERABILITY_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="web_agency_partner_service"
    shareImageIcon="wrench"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import { PHP_VULNERABILITY_CHECK_TEASER } from '~/core/constants/tools/toolTeasers'
import {
  WEB_AGENCY_PARTNER_SERVICE_CONTACT_QUERY,
  WEB_AGENCY_PARTNER_SERVICE_OFFER_PRICES_EUR,
  WEB_AGENCY_PARTNER_SERVICE_PAGE_PATH,
  WEB_AGENCY_PARTNER_SERVICE_RELATED_ARTICLE_SLUGS,
  WEB_AGENCY_PARTNER_SERVICE_TYPES,
} from '~/core/constants/webAgencyPartnerService/pageShared'
import { WEB_AGENCY_PARTNER_SERVICE_PAGES } from '~/core/constants/webAgencyPartnerServicePage'

definePageMeta({
  i18n: {
    paths: {
      fr: '/webmaster-agence-mises-a-jour-sites-clients',
      en: '/web-agency-client-site-updates',
      es: '/agencia-web-actualizaciones-webs-clientes',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  WEB_AGENCY_PARTNER_SERVICE_PAGES[pageLocale] ?? WEB_AGENCY_PARTNER_SERVICE_PAGES.fr
</script>
