<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGE_PATH"
    :serviceTypes="WOOCOMMERCE_PHP_UPDATE_SERVICE_TYPES"
    :offerPricesInEuros="WOOCOMMERCE_PHP_UPDATE_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="WOOCOMMERCE_PHP_UPDATE_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="WOOCOMMERCE_PHP_UPDATE_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PHP_VULNERABILITY_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="woocommerce_php_update_service"
    shareImageIcon="server"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import { PHP_VULNERABILITY_CHECK_TEASER } from '~/core/constants/tools/toolTeasers'
import {
  WOOCOMMERCE_PHP_UPDATE_SERVICE_CONTACT_QUERY,
  WOOCOMMERCE_PHP_UPDATE_SERVICE_OFFER_PRICES_EUR,
  WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGE_PATH,
  WOOCOMMERCE_PHP_UPDATE_SERVICE_RELATED_ARTICLE_SLUGS,
  WOOCOMMERCE_PHP_UPDATE_SERVICE_TYPES,
} from '~/core/constants/woocommercePhpUpdateService/pageShared'
import { WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGES } from '~/core/constants/woocommercePhpUpdateServicePage'

definePageMeta({
  i18n: {
    paths: {
      fr: '/mise-a-jour-php-boutique-woocommerce',
      en: '/woocommerce-php-update',
      es: '/actualizar-php-tienda-woocommerce',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGES[pageLocale] ?? WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGES.fr
</script>
