<template>
  <DibodevToolLandingSection
    :breadcrumbs="breadcrumbs"
    :titleBefore="page.hero.titleBefore"
    :titleHighlight="page.hero.titleHighlight"
    :titleAfter="page.hero.titleAfter"
    :intro="page.hero.intro"
    :aboutTitle="page.hero.aboutTitle"
    :description="page.hero.description"
    :reassurances="page.hero.reassurances"
    :authorIntro="page.hero.authorIntro"
    :authorBio="page.hero.authorBio"
    :updatedAt="VBSCRIPT_MACRO_CHECK_PAGE_UPDATED_AT"
    contentWidth="wide"
  >
    <template #tool>
      <DibodevVbscriptMacroChecker
        :anchorId="VBSCRIPT_MACRO_CHECK_ANCHOR_ID"
        :wording="page.checker"
        :exampleProject="page.exampleProject"
        :contactRoute="prefilledContactRoute"
        :trackingLocation="VBSCRIPT_MACRO_CHECK_TRACKING_LOCATION"
      />
    </template>
  </DibodevToolLandingSection>

  <DibodevDataTableSection
    :anchorId="page.effects.anchorId"
    :eyebrow="page.effects.eyebrow"
    :title="page.effects.title"
    :intro="page.effects.intro"
    :rowHeadingLabel="page.effects.rowHeadingLabel"
    :columnLabels="page.effects.columnLabels"
    :rows="page.effects.rows"
    tone="offWhite"
  />

  <DibodevSourcedFactsSection
    :anchorId="page.timeline.anchorId"
    :eyebrow="page.timeline.eyebrow"
    :title="page.timeline.title"
    :intro="page.timeline.intro"
    :facts="page.timeline.facts"
    tone="white"
  >
    <template #footer>
      <DibodevCallout
        icon="Info"
        :emphasizedIntro="page.timeline.calloutEmphasizedIntro"
        :text="page.timeline.calloutText"
        tone="tint"
      />
    </template>
  </DibodevSourcedFactsSection>

  <DibodevMethodSection
    :eyebrow="page.method.eyebrow"
    :title="page.method.title"
    :intro="page.method.intro"
    :steps="page.method.steps"
    tone="tint"
  />

  <DibodevFaqSection :eyebrow="page.faq.eyebrow" :title="page.faq.title" :questions="page.faq.questions" />

  <DibodevContactCtaSection
    :title="page.contactCta.title"
    :description="page.contactCta.description"
    :ctaText="page.contactCta.button"
    :ctaTo="prefilledContactRoute"
    :secondaryLink="excelMigrationServiceLink"
    :trackingLocation="`${VBSCRIPT_MACRO_CHECK_TRACKING_LOCATION}_contact_cta`"
  />

  <DibodevMobileContactBar
    :text="page.mobileBar.text"
    :buttonLabel="page.mobileBar.button"
    :to="prefilledContactRoute"
    :hiddenWhileVisibleId="VBSCRIPT_MACRO_CHECK_ANCHOR_ID"
    :trackingLocation="`${VBSCRIPT_MACRO_CHECK_TRACKING_LOCATION}_mobile_bar`"
  />
</template>

<script lang="ts" setup>
import type { ComputedRef, WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevBreadcrumbItem } from '~/core/types/DibodevBreadcrumb'
import type { DibodevContactCtaSecondaryLink } from '~/core/types/DibodevContactCtaSection'
import type { DibodevVbscriptMacroCheckPageContent } from '~/core/types/DibodevVbscriptMacroCheckPage'
import DibodevCallout from '~/components/data-displays/DibodevCallout.vue'
import DibodevMobileContactBar from '~/components/data-displays/DibodevMobileContactBar.vue'
import DibodevContactCtaSection from '~/components/sections/DibodevContactCtaSection.vue'
import DibodevDataTableSection from '~/components/sections/DibodevDataTableSection.vue'
import DibodevFaqSection from '~/components/sections/DibodevFaqSection.vue'
import DibodevMethodSection from '~/components/sections/DibodevMethodSection.vue'
import DibodevSourcedFactsSection from '~/components/sections/DibodevSourcedFactsSection.vue'
import DibodevToolLandingSection from '~/components/sections/DibodevToolLandingSection.vue'
import DibodevVbscriptMacroChecker from '~/components/sections/DibodevVbscriptMacroChecker.vue'
import { useBreadcrumbTrail } from '~/composables/useBreadcrumbTrail'
import { ORGANIZATION_ID, PERSON_ID } from '~/config/schema'
import { EXCEL_MIGRATION_SERVICE_TEASER } from '~/core/constants/serviceTeasers'
import {
  VBSCRIPT_MACRO_CHECK_ANCHOR_ID,
  VBSCRIPT_MACRO_CHECK_CONTACT_QUERY,
  VBSCRIPT_MACRO_CHECK_PAGE_UPDATED_AT,
  VBSCRIPT_MACRO_CHECK_TRACKING_LOCATION,
} from '~/core/constants/vbscriptMacroCheck/pageShared'
import { VBSCRIPT_MACRO_CHECK_PAGES } from '~/core/constants/vbscriptMacroCheckPage'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/macros-excel-vbscript-windows-11',
      en: '/tools/excel-macros-vbscript-deprecation',
      es: '/herramientas/macros-excel-vbscript-windows-11',
    },
  },
})

const SITE_URL: string = 'https://dibodev.fr'

const { t, locale }: { t: (key: string) => string; locale: WritableComputedRef<string> } = useI18n()
const localePath: ReturnType<typeof useLocalePath> = useLocalePath()
const route: ReturnType<typeof useRoute> = useRoute()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevVbscriptMacroCheckPageContent =
  VBSCRIPT_MACRO_CHECK_PAGES[pageLocale] ?? VBSCRIPT_MACRO_CHECK_PAGES.fr
const prefilledContactRoute: string = localePath({
  path: '/contact',
  query: VBSCRIPT_MACRO_CHECK_CONTACT_QUERY,
})
const excelMigrationServiceLink: DibodevContactCtaSecondaryLink = {
  label: page.contactCta.serviceLinkLabel,
  to: localePath({ name: EXCEL_MIGRATION_SERVICE_TEASER.routeName }),
  toolId: EXCEL_MIGRATION_SERVICE_TEASER.toolId,
}

defineOgImageComponent(
  'DibodevToolShareImage',
  {
    titleLines: page.shareImage.titleLines,
    highlight: page.shareImage.highlight,
    subtitle: page.shareImage.subtitle,
    badge: page.shareImage.badge,
    icon: 'zap',
  },
  { alt: page.shareImage.alt },
)

const breadcrumbs: ComputedRef<DibodevBreadcrumbItem[]> = useBreadcrumbTrail((): DibodevBreadcrumbItem[] => [
  { label: t('nav.tools'), to: localePath('tools') },
  { label: page.breadcrumbLabel, to: null },
])

const schemaJson: string = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}${route.path}#webpage`,
      url: `${SITE_URL}${route.path}`,
      name: page.meta.title,
      description: page.meta.description,
      inLanguage: page.meta.inLanguage,
      datePublished: VBSCRIPT_MACRO_CHECK_PAGE_UPDATED_AT,
      dateModified: VBSCRIPT_MACRO_CHECK_PAGE_UPDATED_AT,
      author: { '@id': PERSON_ID },
      publisher: { '@id': ORGANIZATION_ID },
      about: { '@type': 'Thing', name: page.meta.schemaAbout },
      mainEntity: { '@id': `${SITE_URL}${route.path}#checker` },
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}${route.path}#checker`,
      name: page.applicationName,
      description: page.meta.description,
      url: `${SITE_URL}${route.path}`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      inLanguage: page.meta.inLanguage,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      author: { '@id': PERSON_ID },
      publisher: { '@id': ORGANIZATION_ID },
    },
  ],
})

useHead({
  title: page.meta.title,
  meta: [
    { name: 'description', content: page.meta.description },
    { property: 'og:title', content: page.meta.title },
    { property: 'og:description', content: page.meta.description },
  ],
  script: [{ type: 'application/ld+json', key: 'schema-vbscript-macro-check', innerHTML: schemaJson }],
})
</script>
