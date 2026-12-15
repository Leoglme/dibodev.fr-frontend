<template>
  <section id="founder" class="bg-gray-800 px-6 py-20 sm:px-8 lg:py-28" data-aos="fade-up">
    <div class="max-w-site mx-auto grid w-full gap-20 lg:gap-32">
      <div class="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-20">
        <div class="relative mx-auto w-full max-w-sm lg:mx-0">
          <div class="bg-accent-tint absolute -top-4 -left-4 h-32 w-32 rounded-2xl" aria-hidden="true" />
          <img
            :src="FOUNDER_PORTRAIT_SRC"
            :srcset="FOUNDER_PORTRAIT_SRCSET"
            :sizes="PORTRAIT_SIZES"
            :alt="t('home.founder.portraitAlt')"
            :width="FOUNDER_PORTRAIT_SIZE"
            :height="FOUNDER_PORTRAIT_SIZE"
            loading="lazy"
            decoding="async"
            class="relative aspect-[4/5] w-full rounded-xl object-cover shadow-[0_18px_40px_rgba(20,20,20,0.08)]"
          />
        </div>

        <div class="grid gap-7">
          <div class="grid gap-4">
            <p class="text-primary text-xs font-medium tracking-[0.08em] uppercase">{{ props.eyebrow }}</p>
            <h2
              class="text-[28px] leading-[1.15] font-medium tracking-[-0.01em] text-gray-100 sm:text-[36px] lg:text-[40px]"
            >
              {{ props.title }}
            </h2>
          </div>
          <div class="grid gap-7 text-[17px] leading-7 text-gray-200">
            <slot name="description" />
          </div>

          <dl class="grid gap-8 border-t border-gray-300 pt-7 sm:gap-6 lg:gap-4">
            <div v-for="fact in props.facts" :key="fact.label" class="flex items-start gap-4">
              <span
                class="bg-accent-tint text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                aria-hidden="true"
              >
                <DibodevIcon :name="fact.icon" mode="stroke" :width="18" :height="18" />
              </span>
              <div class="grid gap-0.5">
                <dt class="text-muted text-xs font-medium tracking-[0.08em] uppercase">{{ fact.label }}</dt>
                <dd class="text-[15px] leading-6 text-gray-100">{{ fact.value }}</dd>
              </div>
            </div>
          </dl>

          <DibodevLink :link="localePath('about')">
            <span>{{ t('home.founder.cta') }}</span>
            <DibodevIcon name="ArrowRight" mode="stroke" :width="18" :height="18" aria-hidden="true" />
          </DibodevLink>
        </div>
      </div>

      <slot name="footer" />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import type { DibodevAboutKeyFact } from '~/core/types/DibodevAboutPage'
import type { DibodevFounderSectionProps } from '~/core/types/DibodevFounderSection'
import DibodevLink from '~/components/core/DibodevLink.vue'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'
import { FOUNDER_PORTRAIT_SIZE, FOUNDER_PORTRAIT_SRC, FOUNDER_PORTRAIT_SRCSET } from '~/core/constants/founderPortrait'

/** Léo's portrait, his key facts and a link to the About page; slots `description` (under the title) and `footer` (full width, at the bottom). */
const props: DibodevFounderSectionProps = defineProps({
  eyebrow: {
    type: String as PropType<string>,
    required: true,
  },
  title: {
    type: String as PropType<string>,
    required: true,
  },
  facts: {
    type: Array as PropType<DibodevAboutKeyFact[]>,
    required: true,
  },
})

const { t } = useI18n()
const localePath: ReturnType<typeof useLocalePath> = useLocalePath()

const PORTRAIT_SIZES: string = '(min-width: 1024px) 384px, (min-width: 640px) 384px, calc(100vw - 48px)'
</script>
