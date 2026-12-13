<template>
  <DibodevFreeTemplatePageSections
    :page="page"
    :teaser="FIELD_SERVICE_SOFTWARE_TEASER"
    :trackingLocation="FREE_TEMPLATE_PAGE_TRACKING_LOCATION"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import DibodevFreeTemplatePageSections from '~/components/sections/DibodevFreeTemplatePageSections.vue'
import { FREE_TEMPLATE_PAGE_TRACKING_LOCATION } from '~/core/constants/freeTemplates/freeTemplateCatalog'
import { SERVICE_AGREEMENT_TEMPLATE_PAGES } from '~/core/constants/freeTemplates/serviceAgreementPage'
import { FIELD_SERVICE_SOFTWARE_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/modeles-gratuits/contrat-de-prestation-de-services',
      en: '/tools/free-templates/service-agreement',
      es: '/herramientas/plantillas-gratuitas/contrato-de-prestacion-de-servicios',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevFreeTemplatePageContent =
  SERVICE_AGREEMENT_TEMPLATE_PAGES[pageLocale] ?? SERVICE_AGREEMENT_TEMPLATE_PAGES.fr
</script>
