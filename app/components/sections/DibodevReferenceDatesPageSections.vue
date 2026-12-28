<template>
  <DibodevLandingSection
    :breadcrumbs="breadcrumbs"
    :titlePart1="props.page.hero.titlePart1"
    :titleHighlight1="props.page.hero.titleHighlight"
    :titlePart2="props.page.hero.titlePart2"
    :description="props.page.hero.description"
    :ctaText="props.page.hero.cta"
    :ctaTarget="`#${props.firstTableAnchorId}`"
    :secondaryCta="heroSecondaryCta"
    :stats="props.page.hero.stats"
    compactTitle
    align="center"
    :reassurances="props.page.hero.reassurances"
    decorated
  />

  <slot />

  <DibodevSourcedFactsSection
    anchorId="sources"
    :eyebrow="props.page.sources.eyebrow"
    :title="props.page.sources.title"
    :intro="props.page.sources.intro"
    :facts="props.page.sources.facts"
    tone="offWhite"
  >
    <template #footer>
      <DibodevCallout
        icon="Search"
        :emphasizedIntro="props.page.sources.author.emphasizedIntro"
        :text="props.page.sources.author.text"
        :footnote="props.page.sources.author.footnote"
        tone="white"
      />
    </template>
  </DibodevSourcedFactsSection>
  <DibodevFaqSection
    :eyebrow="props.page.faq.eyebrow"
    :title="props.page.faq.title"
    :questions="props.page.faq.questions"
  />
  <DibodevResourceCardsSection
    :eyebrow="displayedResources.eyebrow"
    :title="displayedResources.title"
    :cards="displayedResources.cards"
    :pillsTitle="displayedResources.pillsTitle"
    :pills="props.relatedPages"
    :trackingLocation="props.trackingLocation"
  />
  <DibodevContactCtaSection
    :title="props.page.contactCta.title"
    :description="props.page.contactCta.description"
    :ctaText="props.page.contactCta.button"
    :trackingLocation="props.trackingLocation"
  />
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType, WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevBreadcrumbItem } from '~/core/types/DibodevBreadcrumb'
import type { DibodevLandingSecondaryCta } from '~/core/types/DibodevLandingSection'
import type {
  DibodevReferenceDatesPageContent,
  DibodevReferenceDatesPageSectionsProps,
  DibodevReferenceDatesResources,
} from '~/core/types/DibodevReferenceDatesPage'
import type { DibodevResourcePill } from '~/core/types/DibodevResourceCardsSection'
import type { ShareImagePage } from '~/core/types/ShareImagePage'
import { computed } from 'vue'
import DibodevCallout from '~/components/data-displays/DibodevCallout.vue'
import DibodevContactCtaSection from '~/components/sections/DibodevContactCtaSection.vue'
import DibodevFaqSection from '~/components/sections/DibodevFaqSection.vue'
import DibodevLandingSection from '~/components/sections/DibodevLandingSection.vue'
import DibodevResourceCardsSection from '~/components/sections/DibodevResourceCardsSection.vue'
import DibodevSourcedFactsSection from '~/components/sections/DibodevSourcedFactsSection.vue'
import { useBreadcrumbTrail } from '~/composables/useBreadcrumbTrail'
import { usePageShareImage } from '~/composables/usePageShareImage'
import { ORGANIZATION_ID, PERSON_ID } from '~/config/schema'
import { CALENDAR_2027_TEMPLATE_ROUTE_NAME } from '~/core/constants/freeTemplates/calendar2027/pageShared'
import { TEAM_PLANNING_RESOURCES } from '~/core/constants/teamPlanningResources'

const SITE_URL: string = 'https://dibodev.fr'

/** Every section common to the pages of official dates, with their meta tags, share image and WebPage JSON-LD; the tables go in the slot. */
const props: DibodevReferenceDatesPageSectionsProps = defineProps({
  page: {
    type: Object as PropType<DibodevReferenceDatesPageContent>,
    required: true,
  },
  shareImagePage: {
    type: String as PropType<ShareImagePage>,
    required: true,
  },
  updatedAt: {
    type: String as PropType<string>,
    required: true,
  },
  firstTableAnchorId: {
    type: String as PropType<string>,
    required: true,
  },
  relatedPages: {
    type: Array as PropType<DibodevResourcePill[]>,
    required: true,
  },
  trackingLocation: {
    type: String as PropType<string>,
    required: true,
  },
  secondaryCtaAnchorId: {
    type: String as PropType<string | null>,
    default: null,
  },
  resources: {
    type: Object as PropType<DibodevReferenceDatesResources | null>,
    default: null,
  },
})

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const route: ReturnType<typeof useRoute> = useRoute()
const localePath: ReturnType<typeof useLocalePath> = useLocalePath()
const displayedResources: DibodevReferenceDatesResources =
  props.resources ?? TEAM_PLANNING_RESOURCES[locale.value as SupportedLocale] ?? TEAM_PLANNING_RESOURCES.fr
usePageShareImage(props.shareImagePage)

const webPageSchemaJson: string = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}${route.path}#webpage`,
  url: `${SITE_URL}${route.path}`,
  name: props.page.meta.title,
  description: props.page.meta.description,
  inLanguage: props.page.meta.inLanguage,
  dateModified: props.updatedAt,
  author: { '@id': PERSON_ID },
  publisher: { '@id': ORGANIZATION_ID },
  about: { '@type': 'Thing', name: props.page.meta.schemaAbout },
})

const heroSecondaryCta: ComputedRef<DibodevLandingSecondaryCta> = computed(
  (): DibodevLandingSecondaryCta =>
    props.secondaryCtaAnchorId
      ? { text: props.page.hero.ctaSecondary, target: `#${props.secondaryCtaAnchorId}` }
      : {
          text: props.page.hero.ctaSecondary,
          to: localePath({ name: CALENDAR_2027_TEMPLATE_ROUTE_NAME }),
          trackedToolId: CALENDAR_2027_TEMPLATE_ROUTE_NAME,
        },
)

const breadcrumbs: ComputedRef<DibodevBreadcrumbItem[]> = useBreadcrumbTrail((): DibodevBreadcrumbItem[] => [
  { label: props.page.breadcrumbLabel, to: null },
])

useHead({
  title: props.page.meta.title,
  meta: [
    { name: 'description', content: props.page.meta.description },
    { property: 'og:title', content: props.page.meta.title },
    { property: 'og:description', content: props.page.meta.description },
  ],
  script: [{ type: 'application/ld+json', key: 'schema-reference-dates-webpage', innerHTML: webPageSchemaJson }],
})
</script>
