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
    :updatedAt="SPF_RECORD_GENERATOR_PAGE_UPDATED_AT"
    contentWidth="wide"
  >
    <template #tool>
      <DibodevSpfRecordGenerator
        :anchorId="SPF_RECORD_GENERATOR_ANCHOR_ID"
        :wording="page.generator"
        :checkToolPath="checkToolPath"
        :trackingLocation="SPF_RECORD_GENERATOR_TRACKING_LOCATION"
      />
      <DibodevToolTeaser
        :teaser="EMAIL_DELIVERABILITY_SERVICE_TEASER"
        :trackingLocation="`${SPF_RECORD_GENERATOR_TRACKING_LOCATION}_service`"
        tone="white"
        class="mt-6"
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

  <DibodevSourcedFactsSection
    :anchorId="page.rules.anchorId"
    :eyebrow="page.rules.eyebrow"
    :title="page.rules.title"
    :intro="page.rules.intro"
    :facts="page.rules.facts"
    tone="white"
  >
    <template #footer>
      <DibodevCallout
        icon="ShieldCheck"
        :emphasizedIntro="page.rules.calloutEmphasizedIntro"
        :text="page.rules.calloutText"
        tone="tint"
      />
    </template>
  </DibodevSourcedFactsSection>

  <DibodevReferenceTableSection
    :anchorId="page.providers.anchorId"
    :eyebrow="page.providers.eyebrow"
    :title="page.providers.title"
    :intro="page.providers.intro"
    :nameColumnLabel="page.providers.nameColumnLabel"
    :detailColumnLabel="page.providers.detailColumnLabel"
    :linkColumnLabel="page.providers.linkColumnLabel"
    :rows="providerRows"
    tone="tint"
  />

  <DibodevFaqSection :eyebrow="page.faq.eyebrow" :title="page.faq.title" :questions="page.faq.questions" />

  <DibodevContactCtaSection
    :title="page.contactCta.title"
    :description="page.contactCta.description"
    :ctaText="page.contactCta.button"
    :ctaTo="prefilledContactRoute"
    :secondaryLink="checkToolLink"
    :trackingLocation="`${SPF_RECORD_GENERATOR_TRACKING_LOCATION}_contact_cta`"
  />

  <DibodevMobileContactBar
    :text="page.mobileBar.text"
    :buttonLabel="page.mobileBar.button"
    :to="prefilledContactRoute"
    :hiddenWhileVisibleId="SPF_RECORD_GENERATOR_ANCHOR_ID"
    :trackingLocation="`${SPF_RECORD_GENERATOR_TRACKING_LOCATION}_mobile_bar`"
  />
</template>

<script lang="ts" setup>
import type { ComputedRef, WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevBreadcrumbItem } from '~/core/types/DibodevBreadcrumb'
import type { DibodevContactCtaSecondaryLink } from '~/core/types/DibodevContactCtaSection'
import type { DibodevReferenceTableRow } from '~/core/types/DibodevReferenceTableSection'
import type { DibodevSpfProvider } from '~/core/types/DibodevSpfRecord'
import type { DibodevSpfRecordGeneratorPageContent } from '~/core/types/DibodevSpfRecordGeneratorPage'
import DibodevCallout from '~/components/data-displays/DibodevCallout.vue'
import DibodevMobileContactBar from '~/components/data-displays/DibodevMobileContactBar.vue'
import DibodevToolTeaser from '~/components/data-displays/DibodevToolTeaser.vue'
import DibodevContactCtaSection from '~/components/sections/DibodevContactCtaSection.vue'
import DibodevFaqSection from '~/components/sections/DibodevFaqSection.vue'
import DibodevMethodSection from '~/components/sections/DibodevMethodSection.vue'
import DibodevReferenceTableSection from '~/components/sections/DibodevReferenceTableSection.vue'
import DibodevSourcedFactsSection from '~/components/sections/DibodevSourcedFactsSection.vue'
import DibodevSpfRecordGenerator from '~/components/sections/DibodevSpfRecordGenerator.vue'
import DibodevToolLandingSection from '~/components/sections/DibodevToolLandingSection.vue'
import { useBreadcrumbTrail } from '~/composables/useBreadcrumbTrail'
import { ORGANIZATION_ID, PERSON_ID } from '~/config/schema'
import {
  EMAIL_DELIVERABILITY_CHECK_ROUTE_NAME,
  EMAIL_DELIVERABILITY_CONTACT_TOPIC,
} from '~/core/constants/emailDeliverabilityCheck/pageShared'
import { EMAIL_DELIVERABILITY_SERVICE_TEASER } from '~/core/constants/serviceTeasers'
import {
  SPF_PROVIDERS,
  SPF_RECORD_GENERATOR_ANCHOR_ID,
  SPF_RECORD_GENERATOR_PAGE_UPDATED_AT,
  SPF_RECORD_GENERATOR_TRACKING_LOCATION,
} from '~/core/constants/spfRecordGenerator/pageShared'
import { SPF_RECORD_GENERATOR_PAGES } from '~/core/constants/spfRecordGeneratorPage'
import { EMAIL_DELIVERABILITY_CHECK_TEASER } from '~/core/constants/tools/toolTeasers'
import { SiteCheckContactUtils } from '~/core/utils/SiteCheckContactUtils'

definePageMeta({
  i18n: {
    paths: {
      fr: '/outils/generateur-spf-dmarc',
      en: '/tools/spf-dmarc-record-generator',
      es: '/herramientas/generador-spf-dmarc',
    },
  },
})

const SITE_URL: string = 'https://dibodev.fr'

const { t, locale }: { t: (key: string) => string; locale: WritableComputedRef<string> } = useI18n()
const localePath: ReturnType<typeof useLocalePath> = useLocalePath()
const route: ReturnType<typeof useRoute> = useRoute()
const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevSpfRecordGeneratorPageContent =
  SPF_RECORD_GENERATOR_PAGES[pageLocale] ?? SPF_RECORD_GENERATOR_PAGES.fr
const checkToolPath: string = localePath({ name: EMAIL_DELIVERABILITY_CHECK_ROUTE_NAME })
const prefilledContactRoute: string = localePath({
  path: '/contact',
  query: SiteCheckContactUtils.buildContactQuery(EMAIL_DELIVERABILITY_CONTACT_TOPIC, null, null),
})
const checkToolLink: DibodevContactCtaSecondaryLink = {
  label: page.contactCta.checkToolLabel,
  to: checkToolPath,
  toolId: EMAIL_DELIVERABILITY_CHECK_TEASER.toolId,
}
const providerRows: DibodevReferenceTableRow[] = SPF_PROVIDERS.map(
  (provider: DibodevSpfProvider): DibodevReferenceTableRow => ({
    name: provider.name,
    detail: page.providers.details[provider.key],
    linkLabel: page.providers.linkLabel,
    linkUrl: provider.sourceUrl,
  }),
)

defineOgImageComponent(
  'DibodevToolShareImage',
  {
    titleLines: page.shareImage.titleLines,
    highlight: page.shareImage.highlight,
    subtitle: page.shareImage.subtitle,
    badge: page.shareImage.badge,
    icon: 'mail',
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
      datePublished: SPF_RECORD_GENERATOR_PAGE_UPDATED_AT,
      dateModified: SPF_RECORD_GENERATOR_PAGE_UPDATED_AT,
      author: { '@id': PERSON_ID },
      publisher: { '@id': ORGANIZATION_ID },
      about: { '@type': 'Thing', name: page.meta.schemaAbout },
      mainEntity: { '@id': `${SITE_URL}${route.path}#generator` },
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}${route.path}#generator`,
      name: page.applicationName,
      description: page.meta.description,
      url: `${SITE_URL}${route.path}`,
      applicationCategory: 'UtilitiesApplication',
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
  script: [{ type: 'application/ld+json', key: 'schema-spf-record-generator', innerHTML: schemaJson }],
})
</script>
