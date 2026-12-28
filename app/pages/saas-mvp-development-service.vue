<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="SAAS_MVP_DEVELOPMENT_SERVICE_PAGE_PATH"
    :serviceTypes="SAAS_MVP_DEVELOPMENT_SERVICE_TYPES"
    :offerPricesInEuros="SAAS_MVP_DEVELOPMENT_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="SAAS_MVP_DEVELOPMENT_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="SAAS_MVP_DEVELOPMENT_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="saas_mvp_development_service"
    shareImageIcon="hammer"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  SAAS_MVP_DEVELOPMENT_SERVICE_CONTACT_QUERY,
  SAAS_MVP_DEVELOPMENT_SERVICE_OFFER_PRICES_EUR,
  SAAS_MVP_DEVELOPMENT_SERVICE_PAGE_PATH,
  SAAS_MVP_DEVELOPMENT_SERVICE_RELATED_ARTICLE_SLUGS,
  SAAS_MVP_DEVELOPMENT_SERVICE_TYPES,
} from '~/core/constants/saasMvpDevelopmentService/pageShared'
import { SAAS_MVP_DEVELOPMENT_SERVICE_PAGES } from '~/core/constants/saasMvpDevelopmentServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/creation-saas-mvp-developpeur-freelance',
      en: '/saas-mvp-development-freelance',
      es: '/desarrollo-saas-mvp-freelance',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  SAAS_MVP_DEVELOPMENT_SERVICE_PAGES[pageLocale] ?? SAAS_MVP_DEVELOPMENT_SERVICE_PAGES.fr
</script>
