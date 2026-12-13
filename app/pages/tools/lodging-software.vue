<template>
  <DibodevSoftwareToolPageSections :page="page" :quiz="quiz" trackingLocation="lodging_software" />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevQuizDefinition } from '~/core/types/DibodevQuiz'
import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import DibodevSoftwareToolPageSections from '~/components/sections/DibodevSoftwareToolPageSections.vue'
import { LODGING_SOFTWARE_PAGES } from '~/core/constants/tools/lodgingSoftwarePage'
import { LODGING_SOFTWARE_QUIZZES } from '~/core/constants/tools/lodgingSoftwareQuiz'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/logiciel-gite-chambre-hotes-hotel',
      en: '/tools/holiday-rental-hotel-software',
      es: '/herramientas/software-alojamiento-turistico',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevSoftwareToolPageContent = LODGING_SOFTWARE_PAGES[pageLocale] ?? LODGING_SOFTWARE_PAGES.fr
const quiz: DibodevQuizDefinition = LODGING_SOFTWARE_QUIZZES[pageLocale] ?? LODGING_SOFTWARE_QUIZZES.fr
</script>
