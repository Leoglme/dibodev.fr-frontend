<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="HACKED_WORDPRESS_SERVICE_PAGE_PATH"
    :serviceTypes="HACKED_WORDPRESS_SERVICE_TYPES"
    :offerPricesInEuros="HACKED_WORDPRESS_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="HACKED_WORDPRESS_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="HACKED_WORDPRESS_SERVICE_CONTACT_QUERY"
    :checkerTeaser="HACKED_WORDPRESS_SERVICE_CHECKER_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="hacked_wordpress_service"
    shareImageIcon="shield"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  HACKED_WORDPRESS_SERVICE_CHECKER_TEASER,
  HACKED_WORDPRESS_SERVICE_CONTACT_QUERY,
  HACKED_WORDPRESS_SERVICE_OFFER_PRICES_EUR,
  HACKED_WORDPRESS_SERVICE_PAGE_PATH,
  HACKED_WORDPRESS_SERVICE_RELATED_ARTICLE_SLUGS,
  HACKED_WORDPRESS_SERVICE_TYPES,
} from '~/core/constants/hackedWordpressService/pageShared'
import { HACKED_WORDPRESS_SERVICE_PAGES } from '~/core/constants/hackedWordpressServicePage'

definePageMeta({
  i18n: {
    paths: {
      fr: '/site-wordpress-pirate-nettoyage',
      en: '/hacked-wordpress-site-cleanup',
      es: '/limpieza-wordpress-hackeado',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  HACKED_WORDPRESS_SERVICE_PAGES[pageLocale] ?? HACKED_WORDPRESS_SERVICE_PAGES.fr
</script>
