<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="AUTOMATIC_REMINDERS_SERVICE_PAGE_PATH"
    :serviceTypes="AUTOMATIC_REMINDERS_SERVICE_TYPES"
    :offerPricesInEuros="AUTOMATIC_REMINDERS_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="AUTOMATIC_REMINDERS_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="AUTOMATIC_REMINDERS_SERVICE_CONTACT_QUERY"
    :checkerTeaser="AI_AUTOMATION_SERVICE_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="automatic_reminders_service"
    shareImageIcon="phone"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  AUTOMATIC_REMINDERS_SERVICE_CONTACT_QUERY,
  AUTOMATIC_REMINDERS_SERVICE_OFFER_PRICES_EUR,
  AUTOMATIC_REMINDERS_SERVICE_PAGE_PATH,
  AUTOMATIC_REMINDERS_SERVICE_RELATED_ARTICLE_SLUGS,
  AUTOMATIC_REMINDERS_SERVICE_TYPES,
} from '~/core/constants/automaticRemindersService/pageShared'
import { AUTOMATIC_REMINDERS_SERVICE_PAGES } from '~/core/constants/automaticRemindersServicePage'
import { AI_AUTOMATION_SERVICE_TEASER } from '~/core/constants/serviceTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/rappels-rendez-vous-sms-whatsapp',
      en: '/appointment-reminders-sms-whatsapp',
      es: '/recordatorios-citas-sms-whatsapp',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  AUTOMATIC_REMINDERS_SERVICE_PAGES[pageLocale] ?? AUTOMATIC_REMINDERS_SERVICE_PAGES.fr
</script>
