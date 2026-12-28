<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="VENUE_BOOKING_TOOL_SERVICE_PAGE_PATH"
    :serviceTypes="VENUE_BOOKING_TOOL_SERVICE_TYPES"
    :offerPricesInEuros="VENUE_BOOKING_TOOL_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="VENUE_BOOKING_TOOL_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="VENUE_BOOKING_TOOL_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="venue_booking_tool_service"
    shareImageIcon="clipboard"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  VENUE_BOOKING_TOOL_SERVICE_CONTACT_QUERY,
  VENUE_BOOKING_TOOL_SERVICE_OFFER_PRICES_EUR,
  VENUE_BOOKING_TOOL_SERVICE_PAGE_PATH,
  VENUE_BOOKING_TOOL_SERVICE_RELATED_ARTICLE_SLUGS,
  VENUE_BOOKING_TOOL_SERVICE_TYPES,
} from '~/core/constants/venueBookingToolService/pageShared'
import { VENUE_BOOKING_TOOL_SERVICE_PAGES } from '~/core/constants/venueBookingToolServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outil-reservation-privatisation-salles',
      en: '/custom-venue-booking-tool',
      es: '/herramienta-reservas-privatizacion-salas',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  VENUE_BOOKING_TOOL_SERVICE_PAGES[pageLocale] ?? VENUE_BOOKING_TOOL_SERVICE_PAGES.fr
</script>
