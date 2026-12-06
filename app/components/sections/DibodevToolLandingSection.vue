<template>
  <section class="relative w-full overflow-x-clip px-4 pt-[104px] pb-16 sm:px-8 sm:pt-[120px] lg:pt-[144px] lg:pb-24">
    <div
      class="bg-primary/10 pointer-events-none absolute -top-40 right-[-6%] h-[28rem] w-[28rem] rounded-full blur-[110px]"
      aria-hidden="true"
    />
    <div
      class="bg-accent-tint pointer-events-none absolute top-48 left-[-12%] h-[22rem] w-[22rem] rounded-full opacity-70 blur-[110px]"
      aria-hidden="true"
    />

    <div class="relative mx-auto grid w-full gap-8 sm:gap-10" :class="CONTENT_WIDTH_CLASSES[props.contentWidth]">
      <div
        class="grid justify-items-start gap-4 px-2 text-left sm:justify-items-center sm:gap-5 sm:px-0 sm:text-center"
      >
        <DibodevBreadcrumb :items="props.breadcrumbs" align="centerFromSmallScreens" />
        <h1
          class="text-[32px] leading-[1.12] font-medium tracking-[-0.01em] text-gray-100 sm:text-[44px] lg:text-[52px]"
        >
          <DibodevHyphenSafeText :text="props.titleBefore" /><span class="text-primary"
            ><DibodevHyphenSafeText :text="props.titleHighlight" /></span
          ><DibodevHyphenSafeText :text="props.titleAfter" />
        </h1>
        <p v-if="props.intro" class="max-w-[640px] text-[17px] leading-7 text-gray-200">{{ props.intro }}</p>
        <ul
          v-if="props.reassurances.length"
          class="flex flex-col items-start gap-2 text-[15px] text-gray-200 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-6 sm:gap-y-2"
        >
          <li v-for="reassurance in props.reassurances" :key="reassurance" class="flex items-center gap-2">
            <DibodevIcon
              name="Check"
              mode="stroke"
              :width="16"
              :height="16"
              class="text-primary shrink-0"
              aria-hidden="true"
            />
            {{ reassurance }}
          </li>
        </ul>
      </div>

      <div class="min-w-0">
        <slot name="tool" />
      </div>

      <div class="grid gap-8 border-t border-gray-300 px-2 pt-8 sm:px-0 lg:gap-5">
        <div class="grid gap-3 lg:gap-2">
          <h2 class="text-muted text-xs font-medium tracking-[0.08em] uppercase">{{ displayAboutTitle }}</h2>
          <p class="max-w-3xl text-base leading-7 text-gray-200 sm:text-[17px]">{{ props.description }}</p>
        </div>
        <div
          class="grid max-w-3xl grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-3.5 gap-y-0.5 lg:flex lg:items-start lg:gap-4"
        >
          <img
            :src="PORTRAIT_SRC"
            :alt="t('home.founder.portraitAlt')"
            :width="PORTRAIT_SIZE"
            :height="PORTRAIT_SIZE"
            loading="lazy"
            decoding="async"
            class="row-span-2 h-12 w-12 shrink-0 rounded-full object-cover"
          />
          <div class="contents lg:grid lg:gap-1">
            <p class="contents text-gray-200 lg:block lg:text-[15px] lg:leading-6">
              <span class="self-end text-base leading-6 lg:text-[15px]"
                >{{ props.authorIntro }}
                <NuxtLink
                  :to="localePath('about')"
                  class="font-medium text-gray-100 underline decoration-gray-400 underline-offset-2 transition-colors hover:decoration-gray-100"
                  >{{ PERSON_NAME }}</NuxtLink
                ></span
              ><span class="hidden lg:inline">, </span
              ><span
                class="col-span-2 mt-4 block text-base leading-7 first-letter:uppercase lg:mt-0 lg:inline lg:text-[15px] lg:leading-6"
                >{{ props.authorBio }}</span
              >
            </p>
            <p
              v-if="props.authorServiceOffer"
              class="col-span-2 mt-3 text-base leading-7 text-gray-200 lg:col-auto lg:mt-0 lg:text-[15px] lg:leading-6"
            >
              {{ props.authorServiceOffer }}
            </p>
            <p class="text-muted col-start-2 row-start-2 self-start text-sm lg:col-start-auto lg:row-start-auto">
              {{ t('toolPage.updatedOn') }} <time :datetime="props.updatedAt">{{ updatedAtLabel }}</time>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType } from 'vue'
import type { DibodevBreadcrumbItem } from '~/core/types/DibodevBreadcrumb'
import type {
  DibodevToolLandingContentWidth,
  DibodevToolLandingSectionProps,
} from '~/core/types/DibodevToolLandingSection'
import { computed } from 'vue'
import DibodevBreadcrumb from '~/components/navigations/DibodevBreadcrumb.vue'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'
import DibodevHyphenSafeText from '~/components/ui/DibodevHyphenSafeText.vue'
import { PERSON_NAME } from '~/config/schema'

const PORTRAIT_SRC: string = '/images/about/leo-guillaume-portrait-400.webp'
const PORTRAIT_SIZE: number = 48
const CONTENT_WIDTH_CLASSES: Record<DibodevToolLandingContentWidth, string> = {
  default: 'max-w-5xl',
  wide: 'max-w-site',
}

const props: DibodevToolLandingSectionProps = defineProps({
  breadcrumbs: {
    type: Array as PropType<DibodevBreadcrumbItem[]>,
    required: true,
  },
  titleBefore: {
    type: String as PropType<string>,
    default: '',
  },
  titleHighlight: {
    type: String as PropType<string>,
    required: true,
  },
  titleAfter: {
    type: String as PropType<string>,
    default: '',
  },
  intro: {
    type: String as PropType<string>,
    default: '',
  },
  contentWidth: {
    type: String as PropType<DibodevToolLandingContentWidth>,
    default: 'default',
  },
  aboutTitle: {
    type: String as PropType<string>,
    default: '',
  },
  description: {
    type: String as PropType<string>,
    required: true,
  },
  reassurances: {
    type: Array as PropType<string[]>,
    default: (): string[] => [],
  },
  authorIntro: {
    type: String as PropType<string>,
    required: true,
  },
  authorBio: {
    type: String as PropType<string>,
    default: '',
  },
  authorServiceOffer: {
    type: String as PropType<string>,
    default: '',
  },
  updatedAt: {
    type: String as PropType<string>,
    required: true,
  },
})

const { t, locale } = useI18n()
const localePath = useLocalePath()

/** Heading of the description: the one given by the page, or the shared "about the test" one. */
const displayAboutTitle: ComputedRef<string> = computed((): string =>
  props.aboutTitle.trim() ? props.aboutTitle : t('toolPage.aboutTitle'),
)

/** Update date in words ("29 septembre 2026"), read in UTC so the server and the browser agree. */
const updatedAtLabel: ComputedRef<string> = computed((): string =>
  new Intl.DateTimeFormat(locale.value, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${props.updatedAt}T00:00:00Z`),
  ),
)
</script>
