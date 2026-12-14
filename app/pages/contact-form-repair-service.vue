<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="CONTACT_FORM_REPAIR_SERVICE_PAGE_PATH"
    :serviceTypes="CONTACT_FORM_REPAIR_SERVICE_TYPES"
    :offerPricesInEuros="CONTACT_FORM_REPAIR_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="CONTACT_FORM_REPAIR_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="CONTACT_FORM_REPAIR_SERVICE_CONTACT_QUERY"
    :checkerTeaser="EMAIL_DELIVERABILITY_CHECK_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="contact_form_repair_service"
    shareImageIcon="mail"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  CONTACT_FORM_REPAIR_SERVICE_CONTACT_QUERY,
  CONTACT_FORM_REPAIR_SERVICE_OFFER_PRICES_EUR,
  CONTACT_FORM_REPAIR_SERVICE_PAGE_PATH,
  CONTACT_FORM_REPAIR_SERVICE_RELATED_ARTICLE_SLUGS,
  CONTACT_FORM_REPAIR_SERVICE_TYPES,
} from '~/core/constants/contactFormRepairService/pageShared'
import { CONTACT_FORM_REPAIR_SERVICE_PAGES } from '~/core/constants/contactFormRepairServicePage'
import { EMAIL_DELIVERABILITY_CHECK_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/formulaire-de-contact-ne-fonctionne-plus',
      en: '/contact-form-not-working-fix',
      es: '/formulario-de-contacto-no-funciona',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  CONTACT_FORM_REPAIR_SERVICE_PAGES[pageLocale] ?? CONTACT_FORM_REPAIR_SERVICE_PAGES.fr
</script>
