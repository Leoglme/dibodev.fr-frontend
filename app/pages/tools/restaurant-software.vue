<template>
  <DibodevSoftwareToolPageSections :page="page" :quiz="quiz" trackingLocation="restaurant_software" />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevQuizDefinition } from '~/core/types/DibodevQuiz'
import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import DibodevSoftwareToolPageSections from '~/components/sections/DibodevSoftwareToolPageSections.vue'
import { RESTAURANT_SOFTWARE_PAGES } from '~/core/constants/tools/restaurantSoftwarePage'
import { RESTAURANT_SOFTWARE_QUIZZES } from '~/core/constants/tools/restaurantSoftwareQuiz'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/logiciel-restaurant',
      en: '/tools/restaurant-software',
      es: '/herramientas/software-restaurante',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevSoftwareToolPageContent = RESTAURANT_SOFTWARE_PAGES[pageLocale] ?? RESTAURANT_SOFTWARE_PAGES.fr
const quiz: DibodevQuizDefinition = RESTAURANT_SOFTWARE_QUIZZES[pageLocale] ?? RESTAURANT_SOFTWARE_QUIZZES.fr
</script>
