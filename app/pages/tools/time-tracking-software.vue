<template>
  <DibodevSoftwareToolPageSections :page="page" :quiz="quiz" trackingLocation="time_tracking_software" />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevQuizDefinition } from '~/core/types/DibodevQuiz'
import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import DibodevSoftwareToolPageSections from '~/components/sections/DibodevSoftwareToolPageSections.vue'
import { TIME_TRACKING_SOFTWARE_PAGES } from '~/core/constants/tools/timeTrackingSoftwarePage'
import { TIME_TRACKING_SOFTWARE_QUIZZES } from '~/core/constants/tools/timeTrackingSoftwareQuiz'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/logiciel-pointage-planning',
      en: '/tools/time-tracking-software',
      es: '/herramientas/software-control-horario',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevSoftwareToolPageContent = TIME_TRACKING_SOFTWARE_PAGES[pageLocale] ?? TIME_TRACKING_SOFTWARE_PAGES.fr
const quiz: DibodevQuizDefinition = TIME_TRACKING_SOFTWARE_QUIZZES[pageLocale] ?? TIME_TRACKING_SOFTWARE_QUIZZES.fr
</script>
