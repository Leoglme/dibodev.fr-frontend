<template>
  <DibodevFreeTemplatePageSections
    :page="page"
    :teaser="GMAIL_SEND_AS_CHECK_TEASER"
    :trackingLocation="FREE_TEMPLATE_PAGE_TRACKING_LOCATION"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import DibodevFreeTemplatePageSections from '~/components/sections/DibodevFreeTemplatePageSections.vue'
import { EMAIL_ADDRESS_CHANGE_TEMPLATE_PAGES } from '~/core/constants/freeTemplates/emailAddressChangePage'
import { FREE_TEMPLATE_PAGE_TRACKING_LOCATION } from '~/core/constants/freeTemplates/freeTemplateCatalog'
import { GMAIL_SEND_AS_CHECK_TEASER } from '~/core/constants/gmailSendAsCheck/pageShared'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/modeles-gratuits/changement-adresse-mail',
      en: '/tools/free-templates/email-address-change',
      es: '/herramientas/plantillas-gratuitas/cambio-de-direccion-de-correo',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevFreeTemplatePageContent =
  EMAIL_ADDRESS_CHANGE_TEMPLATE_PAGES[pageLocale] ?? EMAIL_ADDRESS_CHANGE_TEMPLATE_PAGES.fr
</script>
