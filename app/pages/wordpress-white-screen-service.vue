<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="WORDPRESS_WHITE_SCREEN_SERVICE_PAGE_PATH"
    :serviceTypes="WORDPRESS_WHITE_SCREEN_SERVICE_TYPES"
    :offerPricesInEuros="WORDPRESS_WHITE_SCREEN_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="WORDPRESS_WHITE_SCREEN_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="WORDPRESS_WHITE_SCREEN_SERVICE_CONTACT_QUERY"
    :checkerTeaser="WEBSITE_HEALTH_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="wordpress_white_screen_service"
    shareImageIcon="wrench"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  WORDPRESS_WHITE_SCREEN_SERVICE_CONTACT_QUERY,
  WORDPRESS_WHITE_SCREEN_SERVICE_OFFER_PRICES_EUR,
  WORDPRESS_WHITE_SCREEN_SERVICE_PAGE_PATH,
  WORDPRESS_WHITE_SCREEN_SERVICE_RELATED_ARTICLE_SLUGS,
  WORDPRESS_WHITE_SCREEN_SERVICE_TYPES,
} from '~/core/constants/wordpressWhiteScreenService/pageShared'
import { WORDPRESS_WHITE_SCREEN_SERVICE_PAGES } from '~/core/constants/wordpressWhiteScreenServicePage'
import { WEBSITE_HEALTH_CHECK_TEASER } from '~/core/constants/websiteHealthCheck/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/site-wordpress-page-blanche',
      en: '/wordpress-white-screen-fix',
      es: '/wordpress-pantalla-blanca',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  WORDPRESS_WHITE_SCREEN_SERVICE_PAGES[pageLocale] ?? WORDPRESS_WHITE_SCREEN_SERVICE_PAGES.fr
</script>
