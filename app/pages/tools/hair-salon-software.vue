<template>
  <DibodevSoftwareToolPageSections
    :page="page"
    :quiz="quiz"
    trackingLocation="hair_salon_software"
    :relatedServiceTeaser="HAIR_SALON_WEBSITE_TEASER"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevQuizDefinition } from '~/core/types/DibodevQuiz'
import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import DibodevSoftwareToolPageSections from '~/components/sections/DibodevSoftwareToolPageSections.vue'
import { HAIR_SALON_SOFTWARE_PAGES } from '~/core/constants/tools/hairSalonSoftwarePage'
import { HAIR_SALON_SOFTWARE_QUIZZES } from '~/core/constants/tools/hairSalonSoftwareQuiz'
import { HAIR_SALON_WEBSITE_TEASER } from '~/core/constants/tradeWebsites/tradeWebsiteTeasers'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/logiciel-salon-de-coiffure',
      en: '/tools/hair-salon-software',
      es: '/herramientas/software-peluqueria',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevSoftwareToolPageContent = HAIR_SALON_SOFTWARE_PAGES[pageLocale] ?? HAIR_SALON_SOFTWARE_PAGES.fr
const quiz: DibodevQuizDefinition = HAIR_SALON_SOFTWARE_QUIZZES[pageLocale] ?? HAIR_SALON_SOFTWARE_QUIZZES.fr
</script>
