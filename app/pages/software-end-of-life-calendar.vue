<template>
  <DibodevLandingSection
    :breadcrumbs="breadcrumbs"
    :titlePart1="page.hero.titlePart1"
    :titleHighlight1="page.hero.titleHighlight"
    :titlePart2="page.hero.titlePart2"
    :description="page.hero.description"
    :ctaText="page.hero.cta"
    :ctaTarget="FIRST_PERIOD_ANCHOR"
    :secondaryCta="heroSecondaryCta"
    :stats="page.hero.stats"
    compactTitle
    align="center"
    :reassurances="page.hero.reassurances"
    decorated
  />
  <DibodevPriceListSection
    v-for="(periodKey, periodIndex) in SOFTWARE_END_OF_LIFE_CALENDAR_PERIOD_KEYS"
    :key="periodKey"
    :anchorId="SOFTWARE_END_OF_LIFE_CALENDAR_PERIOD_ANCHOR_IDS[periodKey]"
    :eyebrow="page.periods[periodKey].eyebrow"
    :title="page.periods[periodKey].title"
    :intro="page.periods[periodKey].intro"
    :productColumnLabel="page.table.softwareColumnLabel"
    :coverageColumnLabel="page.table.whatChangesColumnLabel"
    :priceColumnLabel="page.table.endDateColumnLabel"
    :products="calendarRowsByPeriod[periodKey]"
    :tone="periodIndex % 2 === 0 ? 'offWhite' : 'white'"
  >
    <template v-if="periodIndex === 0" #footer>
      <DibodevCallout
        icon="Info"
        :emphasizedIntro="page.table.readingNoteEmphasizedIntro"
        :text="page.table.readingNoteText"
        :footnote="page.table.readingNoteFootnote"
        tone="white"
      />
    </template>
  </DibodevPriceListSection>
  <DibodevGuaranteesSection
    anchorId="que-faire"
    :eyebrow="page.actions.eyebrow"
    :title="page.actions.title"
    :intro="page.actions.intro"
    :guarantees="actionGuarantees"
    :columns="2"
    tone="tint"
  />
  <DibodevSourcedFactsSection
    anchorId="sources"
    :eyebrow="page.sources.eyebrow"
    :title="page.sources.title"
    :intro="page.sources.intro"
    :facts="page.sources.facts"
    tone="offWhite"
  >
    <template #footer>
      <DibodevCallout
        icon="Search"
        :emphasizedIntro="page.sources.authorEmphasizedIntro"
        :text="page.sources.authorText"
        :footnote="page.sources.authorFootnote"
        tone="white"
      />
    </template>
  </DibodevSourcedFactsSection>
  <DibodevFaqSection :eyebrow="page.faq.eyebrow" :title="page.faq.title" :questions="page.faq.questions" />
  <BlogRelatedArticles
    :title="page.relatedArticles.title"
    :intro="page.relatedArticles.intro"
    :articles="relatedArticles"
    source="software_end_of_life_calendar_related"
  />
  <DibodevContactCtaSection
    :title="page.contactCta.title"
    :description="page.contactCta.description"
    :ctaText="page.contactCta.button"
    trackingLocation="software_end_of_life_calendar"
  />
</template>

<script lang="ts" setup>
import type { ComputedRef, WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevArticle } from '~/core/types/DibodevArticle'
import type { DibodevBreadcrumbItem } from '~/core/types/DibodevBreadcrumb'
import type { DibodevGuarantee } from '~/core/types/DibodevGuaranteesSection'
import type { DibodevLandingSecondaryCta } from '~/core/types/DibodevLandingSection'
import type { DibodevPricedProduct } from '~/core/types/DibodevPriceListSection'
import type {
  DibodevSoftwareEndOfLifeActionKey,
  DibodevSoftwareEndOfLifeCalendarPageContent,
  DibodevSoftwareEndOfLifeEntrySource,
  DibodevSoftwareEndOfLifeEntryWording,
  DibodevSoftwareEndOfLifePeriodKey,
  DibodevSoftwareEndOfLifeSource,
} from '~/core/types/DibodevSoftwareEndOfLifeCalendarPage'
import { computed } from 'vue'
import BlogRelatedArticles from '~/components/blog/BlogRelatedArticles.vue'
import DibodevCallout from '~/components/data-displays/DibodevCallout.vue'
import DibodevContactCtaSection from '~/components/sections/DibodevContactCtaSection.vue'
import DibodevFaqSection from '~/components/sections/DibodevFaqSection.vue'
import DibodevGuaranteesSection from '~/components/sections/DibodevGuaranteesSection.vue'
import DibodevLandingSection from '~/components/sections/DibodevLandingSection.vue'
import DibodevPriceListSection from '~/components/sections/DibodevPriceListSection.vue'
import DibodevSourcedFactsSection from '~/components/sections/DibodevSourcedFactsSection.vue'
import { useAllArticlesWithTranslations } from '~/composables/useArticlesWithTranslations'
import { useBreadcrumbTrail } from '~/composables/useBreadcrumbTrail'
import { usePageShareImage } from '~/composables/usePageShareImage'
import { ORGANIZATION_ID, PERSON_ID } from '~/config/schema'
import {
  SOFTWARE_END_OF_LIFE_CALENDAR_ACTION_KEYS,
  SOFTWARE_END_OF_LIFE_CALENDAR_ACTION_ROUTE_NAMES,
  SOFTWARE_END_OF_LIFE_CALENDAR_ENTRIES,
  SOFTWARE_END_OF_LIFE_CALENDAR_PAGE_UPDATED_AT,
  SOFTWARE_END_OF_LIFE_CALENDAR_PERIOD_ANCHOR_IDS,
  SOFTWARE_END_OF_LIFE_CALENDAR_PERIOD_KEYS,
  SOFTWARE_END_OF_LIFE_CALENDAR_RELATED_ARTICLE_SLUGS,
  SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES,
} from '~/core/constants/softwareEndOfLifeCalendar/pageShared'
import { SOFTWARE_END_OF_LIFE_CALENDAR_PAGES } from '~/core/constants/softwareEndOfLifeCalendarPage'
import { PHP_VULNERABILITY_CHECK_TEASER } from '~/core/constants/tools/toolTeasers'
import { ArticleSelectionUtils } from '~/core/utils/ArticleSelectionUtils'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'

definePageMeta({
  i18n: {
    paths: {
      fr: '/calendrier-fin-de-support-logiciels',
      en: '/software-end-of-life-calendar',
      es: '/calendario-fin-de-soporte-software',
    },
  },
})

const FIRST_PERIOD_ANCHOR: string = `#${SOFTWARE_END_OF_LIFE_CALENDAR_PERIOD_ANCHOR_IDS.endedOrEndingIn2026}`
const SITE_URL: string = 'https://dibodev.fr'

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const localePath: ReturnType<typeof useLocalePath> = useLocalePath()
const route: ReturnType<typeof useRoute> = useRoute()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevSoftwareEndOfLifeCalendarPageContent =
  SOFTWARE_END_OF_LIFE_CALENDAR_PAGES[pageLocale] ?? SOFTWARE_END_OF_LIFE_CALENDAR_PAGES.fr
usePageShareImage('softwareEndOfLifeCalendar')
const { data: articlesPool } = await useAllArticlesWithTranslations()

const webPageSchemaJson: string = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}${route.path}#webpage`,
  url: `${SITE_URL}${route.path}`,
  name: page.meta.title,
  description: page.meta.description,
  inLanguage: page.meta.inLanguage,
  dateModified: SOFTWARE_END_OF_LIFE_CALENDAR_PAGE_UPDATED_AT,
  author: { '@id': PERSON_ID },
  publisher: { '@id': ORGANIZATION_ID },
  about: { '@type': 'Thing', name: page.meta.schemaAbout },
})

const breadcrumbs: ComputedRef<DibodevBreadcrumbItem[]> = useBreadcrumbTrail((): DibodevBreadcrumbItem[] => [
  { label: page.breadcrumbLabel, to: null },
])

const heroSecondaryCta: ComputedRef<DibodevLandingSecondaryCta> = computed(
  (): DibodevLandingSecondaryCta => ({
    text: page.hero.ctaSecondary,
    to: localePath({ name: PHP_VULNERABILITY_CHECK_TEASER.routeName }),
    trackedToolId: PHP_VULNERABILITY_CHECK_TEASER.toolId,
  }),
)

const calendarRowsByPeriod: ComputedRef<Record<DibodevSoftwareEndOfLifePeriodKey, DibodevPricedProduct[]>> = computed(
  (): Record<DibodevSoftwareEndOfLifePeriodKey, DibodevPricedProduct[]> => ({
    endedOrEndingIn2026: buildCalendarRows('endedOrEndingIn2026'),
    endingIn2027: buildCalendarRows('endingIn2027'),
    endingIn2028: buildCalendarRows('endingIn2028'),
    withoutFixedDate: buildCalendarRows('withoutFixedDate'),
  }),
)

const actionGuarantees: ComputedRef<DibodevGuarantee[]> = computed((): DibodevGuarantee[] =>
  SOFTWARE_END_OF_LIFE_CALENDAR_ACTION_KEYS.map(
    (actionKey: DibodevSoftwareEndOfLifeActionKey): DibodevGuarantee => ({
      title: page.actions.items[actionKey].title,
      description: page.actions.items[actionKey].description,
      link: {
        label: page.actions.items[actionKey].linkLabel,
        to: localePath({ name: SOFTWARE_END_OF_LIFE_CALENDAR_ACTION_ROUTE_NAMES[actionKey] }),
      },
    }),
  ),
)

const relatedArticles: ComputedRef<DibodevArticle[]> = computed((): DibodevArticle[] =>
  ArticleSelectionUtils.selectBySlugs(articlesPool.value ?? [], SOFTWARE_END_OF_LIFE_CALENDAR_RELATED_ARTICLE_SLUGS),
)

/**
 * Builds the table rows of one period, in the order of `SOFTWARE_END_OF_LIFE_CALENDAR_ENTRIES`.
 * @param {DibodevSoftwareEndOfLifePeriodKey} periodKey - The table to fill.
 * @returns {DibodevPricedProduct[]} One row per software version of that period.
 */
function buildCalendarRows(periodKey: DibodevSoftwareEndOfLifePeriodKey): DibodevPricedProduct[] {
  return SOFTWARE_END_OF_LIFE_CALENDAR_ENTRIES.filter(
    (entrySource: DibodevSoftwareEndOfLifeEntrySource): boolean => entrySource.periodKey === periodKey,
  ).map((entrySource: DibodevSoftwareEndOfLifeEntrySource): DibodevPricedProduct => {
    const entryWording: DibodevSoftwareEndOfLifeEntryWording = page.entries[entrySource.entryKey]
    const officialSource: DibodevSoftwareEndOfLifeSource = SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES[entrySource.sourceKey]
    return {
      name: entryWording.softwareName,
      coverage: entryWording.whatChanges,
      price: entryWording.endOfSecurityFixesLabel,
      priceCondition: entryWording.endOfSecurityFixesNote,
      link: {
        label: QuizTextUtils.fillTemplate(page.table.sourceLinkTemplate, {
          publisherName: officialSource.publisherName,
        }),
        to: officialSource.url,
      },
    }
  })
}

useHead({
  title: page.meta.title,
  meta: [
    { name: 'description', content: page.meta.description },
    { property: 'og:title', content: page.meta.title },
    { property: 'og:description', content: page.meta.description },
  ],
  script: [
    { type: 'application/ld+json', key: 'schema-software-end-of-life-calendar-webpage', innerHTML: webPageSchemaJson },
  ],
})
</script>
