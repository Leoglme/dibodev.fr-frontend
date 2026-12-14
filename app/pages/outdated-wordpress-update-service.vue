<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGE_PATH"
    :serviceTypes="OUTDATED_WORDPRESS_UPDATE_SERVICE_TYPES"
    :offerPricesInEuros="OUTDATED_WORDPRESS_UPDATE_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="false"
    :relatedArticleSlugs="OUTDATED_WORDPRESS_UPDATE_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="OUTDATED_WORDPRESS_UPDATE_SERVICE_CONTACT_QUERY"
    :checkerTeaser="WEBSITE_HEALTH_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="outdated_wordpress_update_service"
    shareImageIcon="server"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  OUTDATED_WORDPRESS_UPDATE_SERVICE_CONTACT_QUERY,
  OUTDATED_WORDPRESS_UPDATE_SERVICE_OFFER_PRICES_EUR,
  OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGE_PATH,
  OUTDATED_WORDPRESS_UPDATE_SERVICE_RELATED_ARTICLE_SLUGS,
  OUTDATED_WORDPRESS_UPDATE_SERVICE_TYPES,
} from '~/core/constants/outdatedWordpressUpdateService/pageShared'
import { OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGES } from '~/core/constants/outdatedWordpressUpdateServicePage'
import { WEBSITE_HEALTH_CHECK_TEASER } from '~/core/constants/websiteHealthCheck/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/mise-a-jour-site-wordpress-ancien',
      en: '/outdated-wordpress-update',
      es: '/actualizar-wordpress-antiguo',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGES[pageLocale] ?? OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGES.fr
</script>
