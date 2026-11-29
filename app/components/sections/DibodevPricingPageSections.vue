<template>
  <DibodevLandingSection
    :breadcrumbs="breadcrumbs"
    :titlePart1="props.page.hero.titlePart1"
    :titleHighlight1="props.page.hero.titleHighlight1"
    :titlePart2="props.page.hero.titlePart2"
    :description="props.page.hero.description"
    :ctaText="props.page.hero.ctaText"
    :ctaPrimaryTo="contactRoute"
    :secondaryCta="{ text: props.page.hero.secondaryCtaText, target: PRICES_ANCHOR }"
    :reassurances="props.page.hero.reassurances"
    :compactTitle="true"
    :decorated="true"
  />

  <section :id="PRICING_PAGE_PRICES_ANCHOR_ID" class="bg-gray-800 px-6 py-20 sm:px-8 lg:py-28" data-aos="fade-up">
    <div class="max-w-site mx-auto grid w-full gap-12 lg:gap-14">
      <div class="grid gap-4">
        <DibodevSectionHeading
          :eyebrow="props.page.prices.eyebrow"
          :title="props.page.prices.title"
          :intro="props.page.prices.intro"
          align="center"
        />
        <p class="text-muted text-center text-sm leading-6">{{ updatedOnLabel }}</p>
      </div>

      <div v-for="family in priceFamilies" :id="family.anchorId" :key="family.anchorId" class="grid scroll-mt-24 gap-5">
        <div class="grid gap-2">
          <h3 class="text-xl leading-snug font-medium text-gray-100 sm:text-2xl">{{ family.title }}</h3>
          <p class="max-w-3xl text-[15px] leading-6 text-gray-200 sm:text-base sm:leading-7">{{ family.intro }}</p>
        </div>

        <div class="hidden overflow-hidden rounded-2xl border border-gray-300 bg-white md:block">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="border-b border-gray-300">
                <th scope="col" class="text-muted w-[26%] px-6 py-4 text-xs font-medium tracking-[0.08em] uppercase">
                  {{ props.page.prices.nameColumnLabel }}
                </th>
                <th scope="col" class="text-muted px-6 py-4 text-xs font-medium tracking-[0.08em] uppercase">
                  {{ props.page.prices.coverageColumnLabel }}
                </th>
                <th scope="col" class="text-muted w-[28%] px-6 py-4 text-xs font-medium tracking-[0.08em] uppercase">
                  {{ props.page.prices.priceColumnLabel }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="line in family.lines" :key="line.id" class="border-b border-gray-300 last:border-b-0">
                <th scope="row" class="px-6 py-4 align-top text-[15px] font-medium text-gray-100">{{ line.name }}</th>
                <td class="px-6 py-4 align-top">
                  <span class="block text-sm leading-6 text-gray-200">{{ line.coverage }}</span>
                  <NuxtLink
                    :to="line.sourcePagePath"
                    class="text-primary hover:text-primary-dark mt-1 inline-block text-sm leading-6 font-medium transition-colors"
                  >
                    {{ line.linkLabel }}
                  </NuxtLink>
                </td>
                <td class="px-6 py-4 align-top">
                  <span class="block text-[15px] font-medium text-gray-100 tabular-nums">{{ line.price }}</span>
                  <span class="text-muted block text-sm leading-6">{{ line.priceCondition }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <ul class="grid gap-3 md:hidden">
          <li
            v-for="line in family.lines"
            :key="`card-${line.id}`"
            class="grid gap-1.5 rounded-2xl border border-gray-300 bg-white p-5"
          >
            <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <span class="text-base font-medium text-gray-100">{{ line.name }}</span>
              <span class="text-[15px] font-medium text-gray-100 tabular-nums">{{ line.price }}</span>
            </div>
            <p class="text-sm leading-6 text-gray-200">{{ line.coverage }}</p>
            <p class="text-muted text-sm leading-6">{{ line.priceCondition }}</p>
            <NuxtLink
              :to="line.sourcePagePath"
              class="text-primary hover:text-primary-dark tap-area w-fit text-sm leading-6 font-medium transition-colors"
            >
              {{ line.linkLabel }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <DibodevCallout
        icon="Info"
        :emphasizedIntro="props.page.prices.vatNoteEmphasizedIntro"
        :text="props.page.prices.vatNoteText"
        tone="white"
      />
    </div>
  </section>

  <DibodevGuaranteesSection
    anchorId="included"
    :eyebrow="props.page.included.eyebrow"
    :title="props.page.included.title"
    :intro="props.page.included.intro"
    :guarantees="props.page.included.items"
    :columns="3"
    tone="white"
  />

  <DibodevMethodSection
    :eyebrow="props.page.quote.eyebrow"
    :title="props.page.quote.title"
    :intro="props.page.quote.intro"
    :steps="props.page.quote.steps"
    tone="tint"
  />

  <DibodevGuaranteesSection
    anchorId="market"
    :eyebrow="props.page.market.eyebrow"
    :title="props.page.market.title"
    :intro="props.page.market.intro"
    :guarantees="marketLandmarks"
    :columns="2"
    tone="offWhite"
  />

  <DibodevFaqSection
    :eyebrow="props.page.faq.eyebrow"
    :title="props.page.faq.title"
    :questions="props.page.faq.questions"
  />

  <DibodevContactCtaSection
    :title="props.page.contactCta.title"
    :description="props.page.contactCta.description"
    :ctaText="props.page.contactCta.button"
    :ctaTo="contactRoute"
    trackingLocation="pricing_page_contact_cta"
  />

  <DibodevMobileContactBar
    :text="props.page.mobileContactBar.text"
    :buttonLabel="props.page.mobileContactBar.buttonLabel"
    :to="contactRoute"
    :hiddenWhileVisibleId="LANDING_SECTION_ID"
    trackingLocation="pricing_page_mobile_bar"
  />
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType } from 'vue'
import type { SchemaServiceOfferDefinition } from '~/config/serviceSchema'
import type { DibodevBreadcrumbItem } from '~/core/types/DibodevBreadcrumb'
import type { DibodevGuarantee } from '~/core/types/DibodevGuaranteesSection'
import type {
  DibodevPricingFamily,
  DibodevPricingLine,
  DibodevPricingLineSource,
  DibodevPricingLinkedFamily,
  DibodevPricingLinkedLine,
  DibodevPricingMarketLandmark,
  DibodevPricingPageContent,
  DibodevPricingPageSectionsProps,
} from '~/core/types/DibodevPricingPage'
import DibodevCallout from '~/components/data-displays/DibodevCallout.vue'
import DibodevMobileContactBar from '~/components/data-displays/DibodevMobileContactBar.vue'
import DibodevContactCtaSection from '~/components/sections/DibodevContactCtaSection.vue'
import DibodevFaqSection from '~/components/sections/DibodevFaqSection.vue'
import DibodevGuaranteesSection from '~/components/sections/DibodevGuaranteesSection.vue'
import DibodevLandingSection from '~/components/sections/DibodevLandingSection.vue'
import DibodevMethodSection from '~/components/sections/DibodevMethodSection.vue'
import DibodevSectionHeading from '~/components/sections/DibodevSectionHeading.vue'
import { useBreadcrumbTrail } from '~/composables/useBreadcrumbTrail'
import { buildServiceSchemaJson } from '~/config/serviceSchema'
import {
  PRICING_PAGE_CONTACT_QUERY,
  PRICING_PAGE_LINE_SOURCES,
  PRICING_PAGE_PATH,
  PRICING_PAGE_PRICES_ANCHOR_ID,
  PRICING_PAGE_SERVICE_TYPES,
  PRICING_PAGE_SOFTWARE_BAROMETER_ROUTE_NAME,
  PRICING_PAGE_UPDATED_ON,
  PRICING_PAGE_WEBSITE_BAROMETER_ROUTE_NAME,
} from '~/core/constants/pricingPage/pageShared'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'

/** Id of the landing section root: the contact bar of small screens waits until its buttons leave the screen. */
const LANDING_SECTION_ID: string = 'landing'
const PRICES_ANCHOR: string = `#${PRICING_PAGE_PRICES_ANCHOR_ID}`

/**
 * Every section of the pricing page: the summary, the published prices by family with a link to the page each one
 * comes from, what is always included, how a quote goes, the two market barometers and the FAQ, with the meta tags,
 * the share image and the Service JSON-LD.
 */
const props: DibodevPricingPageSectionsProps = defineProps({
  page: {
    type: Object as PropType<DibodevPricingPageContent>,
    required: true,
  },
})

const localePath: ReturnType<typeof useLocalePath> = useLocalePath()

/** The contact page with the message of the pricing page already written. */
const contactRoute: string = localePath({ path: '/contact', query: PRICING_PAGE_CONTACT_QUERY })

/** Day the prices were checked, written in the page language ("29 novembre 2026"). */
const updatedOnLabel: string = QuizTextUtils.fillTemplate(props.page.prices.updatedOnTemplate, {
  date: new Date(PRICING_PAGE_UPDATED_ON).toLocaleDateString(props.page.numberLocale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }),
})

/** The price families, each line with the localized path of the page that publishes its price. */
const priceFamilies: DibodevPricingLinkedFamily[] = props.page.prices.families.map(
  (family: DibodevPricingFamily): DibodevPricingLinkedFamily => ({
    ...family,
    lines: family.lines.map(
      (line: DibodevPricingLine): DibodevPricingLinkedLine => ({
        ...line,
        sourcePagePath: localePath({ name: PRICING_PAGE_LINE_SOURCES[line.id].routeName }),
      }),
    ),
  }),
)

/** The two price barometers of the site, each with a link to its page. */
const marketLandmarks: DibodevGuarantee[] = [
  toMarketLandmarkTile(props.page.market.websiteBarometer, PRICING_PAGE_WEBSITE_BAROMETER_ROUTE_NAME),
  toMarketLandmarkTile(props.page.market.softwareBarometer, PRICING_PAGE_SOFTWARE_BAROMETER_ROUTE_NAME),
]

/** The priced offers of the JSON-LD, one per line that has a published amount, in the page language. */
const schemaOffers: SchemaServiceOfferDefinition[] = props.page.prices.families.flatMap(
  (family: DibodevPricingFamily): SchemaServiceOfferDefinition[] =>
    family.lines.flatMap((line: DibodevPricingLine): SchemaServiceOfferDefinition[] => {
      const source: DibodevPricingLineSource = PRICING_PAGE_LINE_SOURCES[line.id]

      return source.priceInEuros === null
        ? []
        : [{ name: line.name, price: source.priceInEuros, isStartingPrice: source.isStartingPrice }]
    }),
)

const breadcrumbs: ComputedRef<DibodevBreadcrumbItem[]> = useBreadcrumbTrail((): DibodevBreadcrumbItem[] => [
  { label: props.page.breadcrumbLabel, to: null },
])

/**
 * Turns a market landmark into a tile of the guarantees section, with the link to its barometer page.
 * @param {DibodevPricingMarketLandmark} landmark - The texts of the landmark in the page language.
 * @param {string} routeName - Route name of the barometer page.
 * @returns {DibodevGuarantee} The tile.
 */
function toMarketLandmarkTile(landmark: DibodevPricingMarketLandmark, routeName: string): DibodevGuarantee {
  return {
    title: landmark.title,
    description: landmark.description,
    link: { label: landmark.linkLabel, to: localePath({ name: routeName }) },
  }
}

defineOgImageComponent(
  'DibodevToolShareImage',
  {
    titleLines: props.page.shareImage.titleLines,
    highlight: props.page.shareImage.highlight,
    subtitle: props.page.shareImage.subtitle,
    badge: props.page.shareImage.badge,
    icon: 'receipt',
  },
  { alt: props.page.shareImage.alt },
)

useHead({
  title: props.page.meta.title,
  meta: [
    { name: 'description', content: props.page.meta.description },
    { property: 'og:title', content: props.page.meta.title },
    { property: 'og:description', content: props.page.meta.description },
  ],
  script: [
    {
      type: 'application/ld+json',
      key: 'schema-pricing-page-service',
      innerHTML: buildServiceSchemaJson({
        pagePath: PRICING_PAGE_PATH,
        name: props.page.meta.serviceName,
        description: props.page.meta.description,
        serviceType: PRICING_PAGE_SERVICE_TYPES,
        offers: schemaOffers,
        areaServed: ['France'],
      }),
    },
  ],
})
</script>
