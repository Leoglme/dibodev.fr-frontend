<template>
  <DibodevSoftwareToolPageSections :page="page" :quiz="quiz" trackingLocation="construction_company_software" />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevQuizDefinition } from '~/core/types/DibodevQuiz'
import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import DibodevSoftwareToolPageSections from '~/components/sections/DibodevSoftwareToolPageSections.vue'
import { CONSTRUCTION_COMPANY_SOFTWARE_PAGES } from '~/core/constants/tools/constructionCompanySoftwarePage'
import { CONSTRUCTION_COMPANY_SOFTWARE_QUIZZES } from '~/core/constants/tools/constructionCompanySoftwareQuiz'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/logiciel-batiment',
      en: '/tools/construction-company-software',
      es: '/herramientas/software-empresa-construccion',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevSoftwareToolPageContent =
  CONSTRUCTION_COMPANY_SOFTWARE_PAGES[pageLocale] ?? CONSTRUCTION_COMPANY_SOFTWARE_PAGES.fr
const quiz: DibodevQuizDefinition =
  CONSTRUCTION_COMPANY_SOFTWARE_QUIZZES[pageLocale] ?? CONSTRUCTION_COMPANY_SOFTWARE_QUIZZES.fr
</script>
