<template>
  <DibodevFreeTemplatePageSections
    :page="page"
    :teaser="INVENTORY_MANAGEMENT_SOFTWARE_TEASER"
    :trackingLocation="FREE_TEMPLATE_PAGE_TRACKING_LOCATION"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import DibodevFreeTemplatePageSections from '~/components/sections/DibodevFreeTemplatePageSections.vue'
import { FREE_TEMPLATE_PAGE_TRACKING_LOCATION } from '~/core/constants/freeTemplates/freeTemplateCatalog'
import { STOCK_ISSUE_SLIP_TEMPLATE_PAGES } from '~/core/constants/freeTemplates/stockIssueSlipPage'
import { INVENTORY_MANAGEMENT_SOFTWARE_TEASER } from '~/core/constants/tools/toolTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/modeles-gratuits/bon-de-sortie',
      en: '/tools/free-templates/stock-issue-slip',
      es: '/herramientas/plantillas-gratuitas/vale-de-salida',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevFreeTemplatePageContent =
  STOCK_ISSUE_SLIP_TEMPLATE_PAGES[pageLocale] ?? STOCK_ISSUE_SLIP_TEMPLATE_PAGES.fr
</script>
