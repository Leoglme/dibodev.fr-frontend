<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="PROJECT_TAKEOVER_SERVICE_PAGE_PATH"
    :serviceTypes="PROJECT_TAKEOVER_SERVICE_TYPES"
    :offerPricesInEuros="PROJECT_TAKEOVER_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="PROJECT_TAKEOVER_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="PROJECT_TAKEOVER_CONTACT_QUERY"
    :checkerTeaser="WEBSITE_HEALTH_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="project_takeover_service"
    shareImageIcon="wrench"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  PROJECT_TAKEOVER_CONTACT_QUERY,
  PROJECT_TAKEOVER_SERVICE_OFFER_PRICES_EUR,
  PROJECT_TAKEOVER_SERVICE_PAGE_PATH,
  PROJECT_TAKEOVER_SERVICE_RELATED_ARTICLE_SLUGS,
  PROJECT_TAKEOVER_SERVICE_TYPES,
} from '~/core/constants/projectTakeoverService/pageShared'
import { PROJECT_TAKEOVER_SERVICE_PAGES } from '~/core/constants/projectTakeoverServicePage'
import { WEBSITE_HEALTH_CHECK_TEASER } from '~/core/constants/websiteHealthCheck/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/reprise-site-internet-application',
      en: '/website-app-takeover',
      es: '/recuperar-web-aplicacion',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  PROJECT_TAKEOVER_SERVICE_PAGES[pageLocale] ?? PROJECT_TAKEOVER_SERVICE_PAGES.fr
</script>
