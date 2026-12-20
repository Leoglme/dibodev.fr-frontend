<template>
  <DibodevLandingSection
    :breadcrumbs="breadcrumbs"
    :titlePart1="page.hero.titlePart1"
    :titleHighlight1="page.hero.titleHighlight1"
    :titlePart2="page.hero.titlePart2"
    :description="page.hero.description"
    :ctaText="page.hero.ctaText"
    :ctaPrimaryTo="contactRoute"
    :secondaryCta="heroSecondaryCta"
    :reassurances="page.hero.reassurances"
    :compactTitle="true"
    :decorated="true"
  />

  <DibodevServiceProviderSection :trackingLocation="`${DIBODEV_RELIABILITY_PAGE_TRACKING_LOCATION}_provider`" />

  <DibodevReferenceTableSection
    :anchorId="DIBODEV_RELIABILITY_PAGE_PROOFS_ANCHOR_ID"
    :eyebrow="page.proofs.eyebrow"
    :title="page.proofs.title"
    :intro="page.proofs.intro"
    :nameColumnLabel="page.proofs.nameColumnLabel"
    :detailColumnLabel="page.proofs.detailColumnLabel"
    :linkColumnLabel="page.proofs.linkColumnLabel"
    :rows="proofRows"
    tone="white"
  />

  <DibodevGuaranteesSection
    anchorId="ownership"
    :eyebrow="page.ownership.eyebrow"
    :title="page.ownership.title"
    :intro="page.ownership.intro"
    :guarantees="ownershipTiles"
    :columns="2"
    tone="tint"
  />

  <DibodevGuaranteesSection
    anchorId="limits"
    :eyebrow="page.limits.eyebrow"
    :title="page.limits.title"
    :intro="page.limits.intro"
    :guarantees="limitTiles"
    :columns="3"
    tone="white"
  />

  <DibodevFaqSection :eyebrow="page.faq.eyebrow" :title="page.faq.title" :questions="page.faq.questions" tone="tint" />

  <BlogRelatedArticles
    :title="page.relatedArticles.title"
    :intro="page.relatedArticles.intro"
    :articles="relatedArticles"
    :source="`${DIBODEV_RELIABILITY_PAGE_TRACKING_LOCATION}_related`"
  />

  <DibodevContactCtaSection
    :title="page.contactCta.title"
    :description="page.contactCta.description"
    :ctaText="page.contactCta.button"
    :ctaTo="contactRoute"
    :trackingLocation="`${DIBODEV_RELIABILITY_PAGE_TRACKING_LOCATION}_contact_cta`"
  />

  <DibodevMobileContactBar
    :text="page.mobileContactBar.text"
    :buttonLabel="page.mobileContactBar.buttonLabel"
    :to="contactRoute"
    :hiddenWhileVisibleId="LANDING_SECTION_ID"
    :trackingLocation="`${DIBODEV_RELIABILITY_PAGE_TRACKING_LOCATION}_mobile_bar`"
  />
</template>

<script lang="ts" setup>
import type { ComputedRef, WritableComputedRef } from 'vue'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevArticle } from '~/core/types/DibodevArticle'
import type { DibodevBreadcrumbItem } from '~/core/types/DibodevBreadcrumb'
import type { DibodevGuarantee } from '~/core/types/DibodevGuaranteesSection'
import type { DibodevLandingSecondaryCta } from '~/core/types/DibodevLandingSection'
import type { DibodevReferenceTableRow } from '~/core/types/DibodevReferenceTableSection'
import type {
  DibodevReliabilityLimitKey,
  DibodevReliabilityOwnershipKey,
  DibodevReliabilityPageContent,
  DibodevReliabilityProofKey,
  DibodevReliabilityProofLink,
  DibodevReliabilitySitePageLink,
  SchemaReliabilityAboutPage,
} from '~/core/types/DibodevReliabilityPage'
import { computed } from 'vue'
import BlogRelatedArticles from '~/components/blog/BlogRelatedArticles.vue'
import DibodevMobileContactBar from '~/components/data-displays/DibodevMobileContactBar.vue'
import DibodevContactCtaSection from '~/components/sections/DibodevContactCtaSection.vue'
import DibodevFaqSection from '~/components/sections/DibodevFaqSection.vue'
import DibodevGuaranteesSection from '~/components/sections/DibodevGuaranteesSection.vue'
import DibodevLandingSection from '~/components/sections/DibodevLandingSection.vue'
import DibodevReferenceTableSection from '~/components/sections/DibodevReferenceTableSection.vue'
import DibodevServiceProviderSection from '~/components/sections/DibodevServiceProviderSection.vue'
import { useAllArticlesWithTranslations } from '~/composables/useArticlesWithTranslations'
import { useBreadcrumbTrail } from '~/composables/useBreadcrumbTrail'
import { ORGANIZATION_ID, PERSON_ID } from '~/config/schema'
import { DIBODEV_RELIABILITY_PAGE_CONTENT_EN } from '~/core/constants/dibodevReliabilityPage/pageContent.en'
import { DIBODEV_RELIABILITY_PAGE_CONTENT_ES } from '~/core/constants/dibodevReliabilityPage/pageContent.es'
import { DIBODEV_RELIABILITY_PAGE_CONTENT_FR } from '~/core/constants/dibodevReliabilityPage/pageContent.fr'
import {
  DIBODEV_RELIABILITY_PAGE_CONTACT_QUERY,
  DIBODEV_RELIABILITY_PAGE_LIMIT_KEYS,
  DIBODEV_RELIABILITY_PAGE_LIMIT_PAGES,
  DIBODEV_RELIABILITY_PAGE_OWNERSHIP_KEYS,
  DIBODEV_RELIABILITY_PAGE_OWNERSHIP_PAGES,
  DIBODEV_RELIABILITY_PAGE_PROOF_KEYS,
  DIBODEV_RELIABILITY_PAGE_PROOF_LINKS,
  DIBODEV_RELIABILITY_PAGE_PROOFS_ANCHOR_ID,
  DIBODEV_RELIABILITY_PAGE_RELATED_ARTICLE_SLUGS,
  DIBODEV_RELIABILITY_PAGE_TRACKING_LOCATION,
  DIBODEV_RELIABILITY_PAGE_UPDATED_ON,
} from '~/core/constants/dibodevReliabilityPage/pageShared'
import { ArticleSelectionUtils } from '~/core/utils/ArticleSelectionUtils'
import { CareerUtils } from '~/core/utils/CareerUtils'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'

definePageMeta({
  i18n: {
    paths: {
      fr: '/dibodev-est-il-fiable',
      en: '/is-dibodev-reliable',
      es: '/dibodev-es-fiable',
    },
  },
})

/** Id of the landing section root: the contact bar of small screens waits until its buttons leave the screen. */
const LANDING_SECTION_ID: string = 'landing'
/** Address of the site, put in front of the page path for the JSON-LD. */
const SITE_URL: string = 'https://dibodev.fr'

/** The texts of the page in each language. */
const DIBODEV_RELIABILITY_PAGES: Record<SupportedLocale, DibodevReliabilityPageContent> = {
  fr: DIBODEV_RELIABILITY_PAGE_CONTENT_FR,
  en: DIBODEV_RELIABILITY_PAGE_CONTENT_EN,
  es: DIBODEV_RELIABILITY_PAGE_CONTENT_ES,
}

const { locale }: { locale: WritableComputedRef<string> } = useI18n()
const localePath: ReturnType<typeof useLocalePath> = useLocalePath()
const route: ReturnType<typeof useRoute> = useRoute()
const { data: articlesPool } = await useAllArticlesWithTranslations()

const pageLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
const page: DibodevReliabilityPageContent = DIBODEV_RELIABILITY_PAGES[pageLocale] ?? DIBODEV_RELIABILITY_PAGES.fr
const pageUrl: string = `${SITE_URL}${route.path}`

/** The contact page with the topic of this page, for the buttons of the header, the contact block and the bar of small screens. */
const contactRoute: string = localePath({ path: '/contact', query: DIBODEV_RELIABILITY_PAGE_CONTACT_QUERY })

const heroSecondaryCta: DibodevLandingSecondaryCta = {
  text: page.hero.secondaryCtaText,
  target: `#${DIBODEV_RELIABILITY_PAGE_PROOFS_ANCHOR_ID}`,
}

/** Years counted by `CareerUtils` (since December 2017, since the first developer job in October 2020), written into the limits. */
const careerYearsByPlaceholder: Record<string, string> = {
  years: String(CareerUtils.getYearsOfExperience()),
  professionalYears: String(CareerUtils.getYearsSinceFirstDeveloperJob()),
}

/** Lines of the proofs table, each with the address of the page where it can be checked. */
const proofRows: DibodevReferenceTableRow[] = DIBODEV_RELIABILITY_PAGE_PROOF_KEYS.map(
  (proofKey: DibodevReliabilityProofKey): DibodevReferenceTableRow => ({
    name: page.proofs.items[proofKey].name,
    detail: page.proofs.items[proofKey].detail,
    linkLabel: page.proofs.items[proofKey].linkLabel,
    linkUrl: resolveProofUrl(DIBODEV_RELIABILITY_PAGE_PROOF_LINKS[proofKey]),
  }),
)

/** Tiles of the "what belongs to you" section, each linking to the page that already states the commitment. */
const ownershipTiles: DibodevGuarantee[] = DIBODEV_RELIABILITY_PAGE_OWNERSHIP_KEYS.map(
  (ownershipKey: DibodevReliabilityOwnershipKey): DibodevGuarantee => ({
    title: page.ownership.items[ownershipKey].title,
    description: page.ownership.items[ownershipKey].description,
    link: {
      label: page.ownership.items[ownershipKey].linkLabel,
      to: resolveSitePagePath(DIBODEV_RELIABILITY_PAGE_OWNERSHIP_PAGES[ownershipKey]),
    },
  }),
)

/** Tiles of the limits section, with the years of experience filled in and a link to the page that tells more. */
const limitTiles: DibodevGuarantee[] = DIBODEV_RELIABILITY_PAGE_LIMIT_KEYS.map(
  (limitKey: DibodevReliabilityLimitKey): DibodevGuarantee => ({
    title: page.limits.items[limitKey].title,
    description: QuizTextUtils.fillTemplate(page.limits.items[limitKey].descriptionTemplate, careerYearsByPlaceholder),
    link: {
      label: page.limits.items[limitKey].linkLabel,
      to: resolveSitePagePath(DIBODEV_RELIABILITY_PAGE_LIMIT_PAGES[limitKey]),
    },
  }),
)

/** Outside pages of the proofs table, declared in the JSON-LD as the significant links of the page. */
const outsideProofUrls: string[] = DIBODEV_RELIABILITY_PAGE_PROOF_KEYS.flatMap(
  (proofKey: DibodevReliabilityProofKey): string[] => {
    const proofLink: DibodevReliabilityProofLink = DIBODEV_RELIABILITY_PAGE_PROOF_LINKS[proofKey]

    return proofLink.kind === 'otherSite' ? [proofLink.url] : []
  },
)

/** AboutPage JSON-LD tied to the site-wide Organization and Person; the FAQPage is published by the FAQ section. */
const aboutPageSchema: SchemaReliabilityAboutPage = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${pageUrl}#webpage`,
  url: pageUrl,
  name: page.meta.title,
  headline: `${page.hero.titlePart1}${page.hero.titleHighlight1}${page.hero.titlePart2}`,
  description: page.meta.description,
  inLanguage: page.meta.inLanguage,
  dateModified: DIBODEV_RELIABILITY_PAGE_UPDATED_ON,
  about: { '@id': ORGANIZATION_ID },
  mainEntity: { '@id': ORGANIZATION_ID },
  author: { '@id': PERSON_ID },
  publisher: { '@id': ORGANIZATION_ID },
  significantLink: outsideProofUrls,
}

const breadcrumbs: ComputedRef<DibodevBreadcrumbItem[]> = useBreadcrumbTrail((): DibodevBreadcrumbItem[] => [
  { label: page.breadcrumbLabel, to: null },
])

const relatedArticles: ComputedRef<DibodevArticle[]> = computed((): DibodevArticle[] =>
  ArticleSelectionUtils.selectBySlugs(articlesPool.value ?? [], DIBODEV_RELIABILITY_PAGE_RELATED_ARTICLE_SLUGS),
)

/**
 * Address of a proof: the outside page as is, or the page of this site in the language of the page.
 * @param {DibodevReliabilityProofLink} proofLink - Where the proof can be read.
 * @returns {string} The address opened by the link of the proofs table.
 */
function resolveProofUrl(proofLink: DibodevReliabilityProofLink): string {
  return proofLink.kind === 'otherSite' ? proofLink.url : localePath({ name: proofLink.routeName })
}

/**
 * Path of a page of this site in the language of the page, followed by the anchor of its section when it has one.
 * @param {DibodevReliabilitySitePageLink} sitePageLink - Route name and anchor of the page.
 * @returns {string} The localized path, with its anchor.
 */
function resolveSitePagePath(sitePageLink: DibodevReliabilitySitePageLink): string {
  return `${localePath({ name: sitePageLink.routeName })}${sitePageLink.hash}`
}

defineOgImageComponent(
  'DibodevToolShareImage',
  {
    titleLines: page.shareImage.titleLines,
    highlight: page.shareImage.highlight,
    subtitle: page.shareImage.subtitle,
    badge: page.shareImage.badge,
    icon: 'shield',
  },
  { alt: page.shareImage.alt },
)

useHead({
  title: page.meta.title,
  meta: [
    { name: 'description', content: page.meta.description },
    { property: 'og:title', content: page.meta.title },
    { property: 'og:description', content: page.meta.description },
  ],
  script: [
    {
      type: 'application/ld+json',
      key: 'schema-dibodev-reliability-about-page',
      innerHTML: JSON.stringify(aboutPageSchema),
    },
  ],
})
</script>
