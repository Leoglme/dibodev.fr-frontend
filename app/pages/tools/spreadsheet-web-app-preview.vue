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
    :updatedAt="SPREADSHEET_APP_PREVIEW_PAGE_UPDATED_AT"
    contentWidth="wide"
  >
    <template #tool>
      <DibodevSpreadsheetAppPreview
        :anchorId="SPREADSHEET_APP_PREVIEW_ANCHOR_ID"
        :wording="page.preview"
        :contactRoute="prefilledContactRoute"
        :trackingLocation="SPREADSHEET_APP_PREVIEW_TRACKING_LOCATION"
      />
    </template>
  </DibodevToolLandingSection>

  <DibodevMethodSection
    :eyebrow="page.method.eyebrow"
    :title="page.method.title"
    :intro="page.method.intro"
    :steps="page.method.steps"
    tone="offWhite"
  />

  <DibodevComparisonTableSection
    :eyebrow="page.comparison.eyebrow"
    :title="page.comparison.title"
    :intro="page.comparison.intro"
    :criterionLabel="page.comparison.criterionLabel"
    :columns="page.comparison.columns"
    :highlightedColumn="DELIVERED_APP_COLUMN_INDEX"
    :rows="page.comparison.rows"
    :trackingLocation="`${SPREADSHEET_APP_PREVIEW_TRACKING_LOCATION}_comparison`"
    tone="white"
  >
    <template #footer>
      <DibodevToolTeaser
        :teaser="EXCEL_MIGRATION_SERVICE_TEASER"
        :trackingLocation="`${SPREADSHEET_APP_PREVIEW_TRACKING_LOCATION}_service`"
        tone="tint"
      />
    </template>
  </DibodevComparisonTableSection>

  <DibodevSourcedFactsSection
    :anchorId="page.alternatives.anchorId"
    :eyebrow="page.alternatives.eyebrow"
    :title="page.alternatives.title"
    :intro="page.alternatives.intro"
    :facts="page.alternatives.facts"
    tone="tint"
  >
    <template #footer>
      <DibodevCallout
        icon="Info"
        :emphasizedIntro="page.alternatives.calloutEmphasizedIntro"
        :text="page.alternatives.calloutText"
        tone="white"
      />
    </template>
  </DibodevSourcedFactsSection>

  <DibodevFaqSection :eyebrow="page.faq.eyebrow" :title="page.faq.title" :questions="page.faq.questions" />

  <DibodevContactCtaSection
    :title="page.contactCta.title"
    :description="page.contactCta.description"
    :ctaText="page.contactCta.button"
    :ctaTo="prefilledContactRoute"
    :secondaryLink="excelMigrationServiceLink"
    :trackingLocation="`${SPREADSHEET_APP_PREVIEW_TRACKING_LOCATION}_contact_cta`"
  />

  <DibodevMobileContactBar
    :text="page.mobileBar.text"
    :buttonLabel="page.mobileBar.button"
    :to="prefilledContactRoute"
    :hiddenWhileVisibleId="SPREADSHEET_APP_PREVIEW_ANCHOR_ID"
    :trackingLocation="`${SPREADSHEET_APP_PREVIEW_TRACKING_LOCATION}_mobile_bar`"
  />
</template>

<script lang="ts" setup>
import type { ComputedRef, WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevBreadcrumbItem } from '~/core/types/DibodevBreadcrumb'
import type { DibodevContactCtaSecondaryLink } from '~/core/types/DibodevContactCtaSection'
import type { DibodevSpreadsheetAppPreviewPageContent } from '~/core/types/DibodevSpreadsheetAppPreviewPage'
import DibodevCallout from '~/components/data-displays/DibodevCallout.vue'
import DibodevMobileContactBar from '~/components/data-displays/DibodevMobileContactBar.vue'
import DibodevToolTeaser from '~/components/data-displays/DibodevToolTeaser.vue'
import DibodevComparisonTableSection from '~/components/sections/DibodevComparisonTableSection.vue'
import DibodevContactCtaSection from '~/components/sections/DibodevContactCtaSection.vue'
import DibodevFaqSection from '~/components/sections/DibodevFaqSection.vue'
import DibodevMethodSection from '~/components/sections/DibodevMethodSection.vue'
import DibodevSourcedFactsSection from '~/components/sections/DibodevSourcedFactsSection.vue'
import DibodevSpreadsheetAppPreview from '~/components/sections/DibodevSpreadsheetAppPreview.vue'
import DibodevToolLandingSection from '~/components/sections/DibodevToolLandingSection.vue'
import { useBreadcrumbTrail } from '~/composables/useBreadcrumbTrail'
import { ORGANIZATION_ID, PERSON_ID } from '~/config/schema'
import { EXCEL_MIGRATION_SERVICE_TEASER } from '~/core/constants/serviceTeasers'
import {
  SPREADSHEET_APP_PREVIEW_ANCHOR_ID,
  SPREADSHEET_APP_PREVIEW_CONTACT_QUERY,
  SPREADSHEET_APP_PREVIEW_PAGE_UPDATED_AT,
  SPREADSHEET_APP_PREVIEW_TRACKING_LOCATION,
} from '~/core/constants/spreadsheetAppPreview/pageShared'
import { SPREADSHEET_APP_PREVIEW_PAGES } from '~/core/constants/spreadsheetAppPreviewPage'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/transformer-excel-en-application-web',
      en: '/tools/excel-to-web-app',
      es: '/herramientas/convertir-excel-en-aplicacion-web',
    },
  },
})

const SITE_URL: string = 'https://dibodev.fr'
/** The column of the app delivered by Dibodev, highlighted in the comparison. */
const DELIVERED_APP_COLUMN_INDEX: number = 2

const { t, locale }: { t: (key: string) => string; locale: WritableComputedRef<string> } = useI18n()
const localePath: ReturnType<typeof useLocalePath> = useLocalePath()
const route: ReturnType<typeof useRoute> = useRoute()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevSpreadsheetAppPreviewPageContent =
  SPREADSHEET_APP_PREVIEW_PAGES[pageLocale] ?? SPREADSHEET_APP_PREVIEW_PAGES.fr
const prefilledContactRoute: string = localePath({
  path: '/contact',
  query: SPREADSHEET_APP_PREVIEW_CONTACT_QUERY,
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
    icon: 'clipboard',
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
      datePublished: SPREADSHEET_APP_PREVIEW_PAGE_UPDATED_AT,
      dateModified: SPREADSHEET_APP_PREVIEW_PAGE_UPDATED_AT,
      author: { '@id': PERSON_ID },
      publisher: { '@id': ORGANIZATION_ID },
      about: { '@type': 'Thing', name: page.meta.schemaAbout },
      mainEntity: { '@id': `${SITE_URL}${route.path}#preview` },
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}${route.path}#preview`,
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
  script: [{ type: 'application/ld+json', key: 'schema-spreadsheet-app-preview', innerHTML: schemaJson }],
})
</script>
