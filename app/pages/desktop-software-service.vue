<template>
  <DibodevUpdateServicePageSections
    :page="page"
    :servicePagePath="DESKTOP_SOFTWARE_SERVICE_PAGE_PATH"
    :serviceTypes="DESKTOP_SOFTWARE_SERVICE_TYPES"
    :offerPricesInEuros="DESKTOP_SOFTWARE_SERVICE_OFFER_PRICES_EUR"
    :hasStartingPrices="true"
    :relatedArticleSlugs="DESKTOP_SOFTWARE_SERVICE_RELATED_ARTICLE_SLUGS"
    :contactQuery="DESKTOP_SOFTWARE_SERVICE_CONTACT_QUERY"
    :checkerTeaser="PROJECT_SPECIFICATION_TEASER"
    :shouldShowWebsiteRedesignPrompt="false"
    trackingLocation="desktop_software_service"
    shareImageIcon="download"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import DibodevUpdateServicePageSections from '~/components/sections/DibodevUpdateServicePageSections.vue'
import {
  DESKTOP_SOFTWARE_SERVICE_CONTACT_QUERY,
  DESKTOP_SOFTWARE_SERVICE_OFFER_PRICES_EUR,
  DESKTOP_SOFTWARE_SERVICE_PAGE_PATH,
  DESKTOP_SOFTWARE_SERVICE_RELATED_ARTICLE_SLUGS,
  DESKTOP_SOFTWARE_SERVICE_TYPES,
} from '~/core/constants/desktopSoftwareService/pageShared'
import { DESKTOP_SOFTWARE_SERVICE_PAGES } from '~/core/constants/desktopSoftwareServicePage'
import { PROJECT_SPECIFICATION_TEASER } from '~/core/constants/projectSpecification/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/logiciel-windows-mac-sur-mesure',
      en: '/custom-desktop-software-windows-mac',
      es: '/software-escritorio-windows-mac-a-medida',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevUpdateServicePageContent =
  DESKTOP_SOFTWARE_SERVICE_PAGES[pageLocale] ?? DESKTOP_SOFTWARE_SERVICE_PAGES.fr
</script>
