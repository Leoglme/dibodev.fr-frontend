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
import { LEAVE_REQUEST_TEMPLATE_PAGES } from '~/core/constants/freeTemplates/leaveRequestPage'
import { FREE_TEMPLATE_PAGE_TRACKING_LOCATION } from '~/core/constants/freeTemplates/freeTemplateCatalog'
import { TIME_TRACKING_SOFTWARE_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/modeles-gratuits/demande-de-conge',
      en: '/tools/free-templates/leave-request',
      es: '/herramientas/plantillas-gratuitas/solicitud-de-vacaciones',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevFreeTemplatePageContent = LEAVE_REQUEST_TEMPLATE_PAGES[pageLocale] ?? LEAVE_REQUEST_TEMPLATE_PAGES.fr
</script>
