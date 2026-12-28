<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="WORKFLOW_AUTOMATION_SERVICE_PAGE_PATH"
    :serviceTypes="WORKFLOW_AUTOMATION_SERVICE_TYPES"
    :offerPricesInEuros="WORKFLOW_AUTOMATION_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="WORKFLOW_AUTOMATION_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="WORKFLOW_AUTOMATION_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="workflow_automation_service"
    shareImageIcon="zap"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  WORKFLOW_AUTOMATION_SERVICE_CONTACT_QUERY,
  WORKFLOW_AUTOMATION_SERVICE_OFFER_PRICES_EUR,
  WORKFLOW_AUTOMATION_SERVICE_PAGE_PATH,
  WORKFLOW_AUTOMATION_SERVICE_RELATED_ARTICLE_SLUGS,
  WORKFLOW_AUTOMATION_SERVICE_TYPES,
} from '~/core/constants/workflowAutomationService/pageShared'
import { WORKFLOW_AUTOMATION_SERVICE_PAGES } from '~/core/constants/workflowAutomationServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/automatisation-n8n-make',
      en: '/n8n-make-automation-service',
      es: '/automatizacion-n8n-make',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  WORKFLOW_AUTOMATION_SERVICE_PAGES[pageLocale] ?? WORKFLOW_AUTOMATION_SERVICE_PAGES.fr
</script>
