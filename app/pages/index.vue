<template>
  <DibodevHomeLandingSection />
  <DibodevClientLogosSection />
  <DibodevServicesSection />
  <DibodevFeaturedProjectsSection />
  <DibodevTestimonialSection
    :eyebrow="t('testimonial.eyebrow')"
    :title="t('testimonial.title')"
    :quote="t('testimonial.quote')"
    :authorName="t('testimonial.authorName')"
    :authorRole="t('testimonial.authorRole')"
    :sourceNote="t('testimonial.sourceNote')"
    :sourceLinkLabel="t('testimonial.sourceLink')"
    :sourceHref="MALT_PROFILE_URL"
    :rating="5"
    :ratingLabel="t('testimonial.ratingLabel')"
    :verifiedLabel="t('testimonial.verifiedLabel')"
  />
  <DibodevMethodSection
    :eyebrow="t('method.eyebrow')"
    :title="t('method.title')"
    :intro="t('method.subtitle')"
    :steps="methodSteps"
  />
  <DibodevFounderSection
    :eyebrow="t('home.founder.eyebrow')"
    :title="t('home.founder.title', { years: YEARS_OF_EXPERIENCE })"
    :facts="founderFacts"
  >
    <template #description>
      <i18n-t keypath="home.founder.paragraph1" tag="p" scope="global">
        <template #professionalYears>{{ YEARS_SINCE_FIRST_DEVELOPER_JOB }}</template>
        <template #link>
          <NuxtLink :to="localePath('custom-business-software')" class="text-primary font-medium hover:underline">
            {{ t('home.founder.businessSoftwareLink') }}
          </NuxtLink>
        </template>
      </i18n-t>
      <p>{{ t('home.founder.paragraph2') }}</p>
    </template>
  </DibodevFounderSection>
  <DibodevLatestArticlesSection />
  <DibodevHomeFaqSection />
  <DibodevContactCtaSection />
</template>
<script setup lang="ts">
import { computed } from 'vue'
import type { ComputedRef } from 'vue'
import type { DibodevAboutKeyFact } from '~/core/types/DibodevAboutPage'
import type { DibodevMethodStep } from '~/core/types/DibodevMethodSection'
import DibodevHomeLandingSection from '~/components/sections/DibodevHomeLandingSection.vue'
import DibodevClientLogosSection from '~/components/sections/DibodevClientLogosSection.vue'
import DibodevServicesSection from '~/components/sections/DibodevServicesSection.vue'
import DibodevFeaturedProjectsSection from '~/components/sections/DibodevFeaturedProjectsSection.vue'
import DibodevTestimonialSection from '~/components/sections/DibodevTestimonialSection.vue'
import DibodevMethodSection from '~/components/sections/DibodevMethodSection.vue'
import DibodevFounderSection from '~/components/sections/DibodevFounderSection.vue'
import DibodevLatestArticlesSection from '~/components/sections/DibodevLatestArticlesSection.vue'
import DibodevHomeFaqSection from '~/components/sections/DibodevHomeFaqSection.vue'
import DibodevContactCtaSection from '~/components/sections/DibodevContactCtaSection.vue'
import { MALT_PROFILE_URL } from '~/config/contact'
import { usePageShareImage } from '~/composables/usePageShareImage'
import { CareerUtils } from '~/core/utils/CareerUtils'

const METHOD_STEP_KEYS: string[] = ['discovery', 'quote', 'build', 'support']
/** Facts of the founder section (i18n `home.founder.facts.*`), each with its line icon. */
const FOUNDER_FACT_ICONS: Record<string, string> = {
  location: 'MapPin',
  area: 'Monitor',
  education: 'CheckCircle',
}
const YEARS_OF_EXPERIENCE: number = CareerUtils.getYearsOfExperience()
const YEARS_SINCE_FIRST_DEVELOPER_JOB: number = CareerUtils.getYearsSinceFirstDeveloperJob()

const { t } = useI18n()
const localePath: ReturnType<typeof useLocalePath> = useLocalePath()
usePageShareImage('home')

const founderFacts: ComputedRef<DibodevAboutKeyFact[]> = computed((): DibodevAboutKeyFact[] =>
  Object.entries(FOUNDER_FACT_ICONS).map(
    ([key, icon]: [string, string]): DibodevAboutKeyFact => ({
      label: t(`home.founder.facts.${key}.label`),
      value: t(`home.founder.facts.${key}.value`),
      icon,
    }),
  ),
)

const methodSteps: ComputedRef<DibodevMethodStep[]> = computed((): DibodevMethodStep[] =>
  METHOD_STEP_KEYS.map(
    (key: string): DibodevMethodStep => ({
      label: t(`method.${key}.label`),
      title: t(`method.${key}.title`),
      description: t(`method.${key}.description`),
    }),
  ),
)
</script>
