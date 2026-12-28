<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="CUSTOM_CRM_SERVICE_PAGE_PATH"
    :serviceTypes="CUSTOM_CRM_SERVICE_TYPES"
    :offerPricesInEuros="CUSTOM_CRM_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="CUSTOM_CRM_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="CUSTOM_CRM_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="custom_crm_service"
    shareImageIcon="clipboard"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  CUSTOM_CRM_SERVICE_CONTACT_QUERY,
  CUSTOM_CRM_SERVICE_OFFER_PRICES_EUR,
  CUSTOM_CRM_SERVICE_PAGE_PATH,
  CUSTOM_CRM_SERVICE_RELATED_ARTICLE_SLUGS,
  CUSTOM_CRM_SERVICE_TYPES,
} from '~/core/constants/customCrmService/pageShared'
import { CUSTOM_CRM_SERVICE_PAGES } from '~/core/constants/customCrmServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/crm-sur-mesure-petite-entreprise',
      en: '/custom-crm-small-business',
      es: '/crm-a-medida-pequena-empresa',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent = CUSTOM_CRM_SERVICE_PAGES[pageLocale] ?? CUSTOM_CRM_SERVICE_PAGES.fr
</script>
