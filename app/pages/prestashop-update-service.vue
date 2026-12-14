<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="PRESTASHOP_UPDATE_SERVICE_PAGE_PATH"
    :serviceTypes="PRESTASHOP_UPDATE_SERVICE_TYPES"
    :offerPricesInEuros="PRESTASHOP_UPDATE_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="PRESTASHOP_UPDATE_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="PRESTASHOP_UPDATE_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PHP_VULNERABILITY_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="prestashop_update_service"
    shareImageIcon="wrench"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  PRESTASHOP_UPDATE_SERVICE_CONTACT_QUERY,
  PRESTASHOP_UPDATE_SERVICE_OFFER_PRICES_EUR,
  PRESTASHOP_UPDATE_SERVICE_PAGE_PATH,
  PRESTASHOP_UPDATE_SERVICE_RELATED_ARTICLE_SLUGS,
  PRESTASHOP_UPDATE_SERVICE_TYPES,
} from '~/core/constants/prestashopUpdateService/pageShared'
import { PRESTASHOP_UPDATE_SERVICE_PAGES } from '~/core/constants/prestashopUpdateServicePage'
import { PHP_VULNERABILITY_CHECK_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/mise-a-jour-prestashop-1-7',
      en: '/prestashop-1-7-upgrade',
      es: '/actualizar-prestashop-1-7',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  PRESTASHOP_UPDATE_SERVICE_PAGES[pageLocale] ?? PRESTASHOP_UPDATE_SERVICE_PAGES.fr
</script>
