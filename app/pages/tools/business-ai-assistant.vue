<template>
  <DibodevSoftwareToolPageSections
    :page="page"
    :quiz="quiz"
    :relatedServiceTeaser="AI_AUTOMATION_SERVICE_TEASER"
    trackingLocation="business_ai_assistant"
  />
</template>

<script lang="ts" setup>
import type { WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevQuizDefinition } from '~/core/types/DibodevQuiz'
import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import DibodevSoftwareToolPageSections from '~/components/sections/DibodevSoftwareToolPageSections.vue'
import { AI_AUTOMATION_SERVICE_TEASER } from '~/core/constants/serviceTeasers'
import { BUSINESS_AI_ASSISTANT_PAGES } from '~/core/constants/tools/businessAiAssistantPage'
import { BUSINESS_AI_ASSISTANT_QUIZZES } from '~/core/constants/tools/businessAiAssistantQuiz'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/quelle-ia-pour-mon-entreprise',
      en: '/tools/which-ai-for-my-business',
      es: '/herramientas/que-ia-para-mi-empresa',
    },
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevSoftwareToolPageContent = BUSINESS_AI_ASSISTANT_PAGES[pageLocale] ?? BUSINESS_AI_ASSISTANT_PAGES.fr
const quiz: DibodevQuizDefinition = BUSINESS_AI_ASSISTANT_QUIZZES[pageLocale] ?? BUSINESS_AI_ASSISTANT_QUIZZES.fr
</script>
