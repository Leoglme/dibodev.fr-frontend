<template>
  <DibodevFounderSection
    :eyebrow="t('serviceProvider.eyebrow')"
    :title="t('serviceProvider.title', { years: YEARS_OF_EXPERIENCE })"
    :facts="facts"
  >
    <template #description>
      <p>{{ t('serviceProvider.description', { professionalYears: YEARS_SINCE_FIRST_DEVELOPER_JOB }) }}</p>
    </template>
    <template #footer>
      <DibodevExternalProofsPanel :trackingLocation="props.trackingLocation" />
    </template>
  </DibodevFounderSection>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType } from 'vue'
import type { DibodevAboutKeyFact } from '~/core/types/DibodevAboutPage'
import type { DibodevServiceProviderSectionProps } from '~/core/types/DibodevServiceProviderSection'
import { computed } from 'vue'
import DibodevExternalProofsPanel from '~/components/data-displays/DibodevExternalProofsPanel.vue'
import DibodevFounderSection from '~/components/sections/DibodevFounderSection.vue'
import { CareerUtils } from '~/core/utils/CareerUtils'

/** "Who does the work?" section of the service pages: Léo, his company, what he has built and the proofs to check on other sites. */
const props: DibodevServiceProviderSectionProps = defineProps({
  trackingLocation: {
    type: String as PropType<string>,
    required: true,
  },
})

const { t } = useI18n()

/** Facts listed under the description (i18n `serviceProvider.facts.*`), each with its line icon. */
const FACT_ICONS: Record<string, string> = {
  company: 'Store',
  software: 'Monitor',
  bookingPlatform: 'CalendarCheck',
  education: 'CheckCircle',
}
const YEARS_OF_EXPERIENCE: number = CareerUtils.getYearsOfExperience()
const YEARS_SINCE_FIRST_DEVELOPER_JOB: number = CareerUtils.getYearsSinceFirstDeveloperJob()

const facts: ComputedRef<DibodevAboutKeyFact[]> = computed((): DibodevAboutKeyFact[] =>
  Object.entries(FACT_ICONS).map(
    ([key, icon]: [string, string]): DibodevAboutKeyFact => ({
      label: t(`serviceProvider.facts.${key}.label`),
      value: t(`serviceProvider.facts.${key}.value`),
      icon,
    }),
  ),
)
</script>
