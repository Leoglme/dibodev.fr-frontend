<template>
  <DibodevFreeTemplatePageSections
    :page="page"
    :teaser="TIME_TRACKING_SOFTWARE_TEASER"
    :trackingLocation="FREE_TEMPLATE_PAGE_TRACKING_LOCATION"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import DibodevFreeTemplatePageSections from '~/components/sections/DibodevFreeTemplatePageSections.vue'
import { CALENDAR_2027_TEMPLATE_PAGES } from '~/core/constants/freeTemplates/calendar2027Page'
import { FREE_TEMPLATE_PAGE_TRACKING_LOCATION } from '~/core/constants/freeTemplates/freeTemplateCatalog'
import { TIME_TRACKING_SOFTWARE_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/modeles-gratuits/calendrier-2027',
      en: '/tools/free-templates/france-public-holidays-2027',
      es: '/herramientas/plantillas-gratuitas/festivos-francia-2027',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevFreeTemplatePageContent = CALENDAR_2027_TEMPLATE_PAGES[pageLocale] ?? CALENDAR_2027_TEMPLATE_PAGES.fr
</script>
