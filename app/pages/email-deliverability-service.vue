<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="EMAIL_DELIVERABILITY_SERVICE_PAGE_PATH"
    :serviceTypes="EMAIL_DELIVERABILITY_SERVICE_TYPES"
    :offerPricesInEuros="EMAIL_DELIVERABILITY_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="EMAIL_DELIVERABILITY_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="EMAIL_DELIVERABILITY_SERVICE_CONTACT_QUERY"
    :checkerTeaser="EMAIL_DELIVERABILITY_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="email_deliverability_service"
    shareImageIcon="mail"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  EMAIL_DELIVERABILITY_SERVICE_CONTACT_QUERY,
  EMAIL_DELIVERABILITY_SERVICE_OFFER_PRICES_EUR,
  EMAIL_DELIVERABILITY_SERVICE_PAGE_PATH,
  EMAIL_DELIVERABILITY_SERVICE_RELATED_ARTICLE_SLUGS,
  EMAIL_DELIVERABILITY_SERVICE_TYPES,
} from '~/core/constants/emailDeliverabilityService/pageShared'
import { EMAIL_DELIVERABILITY_SERVICE_PAGES } from '~/core/constants/emailDeliverabilityServicePage'
import { EMAIL_DELIVERABILITY_CHECK_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/mails-en-spam-spf-dkim-dmarc',
      en: '/emails-going-to-spam-fix',
      es: '/correos-en-spam-spf-dkim-dmarc',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  EMAIL_DELIVERABILITY_SERVICE_PAGES[pageLocale] ?? EMAIL_DELIVERABILITY_SERVICE_PAGES.fr
</script>
