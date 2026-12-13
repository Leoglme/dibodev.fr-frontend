<template>
  <DibodevFreeTemplatePageSections
    :page="page"
    :teaser="E_INVOICING_SCOPE_TEASER"
    :trackingLocation="FREE_TEMPLATE_PAGE_TRACKING_LOCATION"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import DibodevFreeTemplatePageSections from '~/components/sections/DibodevFreeTemplatePageSections.vue'
import { FREE_TEMPLATE_PAGE_TRACKING_LOCATION } from '~/core/constants/freeTemplates/freeTemplateCatalog'
import { QUOTE_TEMPLATE_PAGES } from '~/core/constants/freeTemplates/quoteTemplatePage'
import { E_INVOICING_SCOPE_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/modeles-gratuits/modele-de-devis',
      en: '/tools/free-templates/quote-template',
      es: '/herramientas/plantillas-gratuitas/modelo-de-presupuesto',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevFreeTemplatePageContent = QUOTE_TEMPLATE_PAGES[pageLocale] ?? QUOTE_TEMPLATE_PAGES.fr
</script>
