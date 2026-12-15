<template>
  <div class="grid gap-8 rounded-lg border border-gray-300 bg-white p-6 sm:p-8 lg:gap-10 lg:p-10">
    <h3 class="text-xl leading-snug font-medium text-gray-100 lg:text-2xl">{{ t('externalProofs.title') }}</h3>

    <ul class="grid gap-10 md:gap-8 lg:grid-cols-3 lg:gap-12">
      <li
        v-for="proof in EXTERNAL_PROOFS"
        :key="proof.key"
        class="grid content-start gap-4 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-8 md:gap-y-3 lg:grid-cols-1 lg:grid-rows-[auto_1fr_auto] lg:gap-4"
      >
        <div class="flex h-16 items-center gap-3 md:row-span-2 lg:row-span-1">
          <img
            :src="proof.logoSrc"
            :alt="t(`externalProofs.${proof.key}.logoAlt`)"
            :width="proof.logoWidth"
            :height="proof.logoHeight"
            class="w-auto shrink-0"
            :class="proof.logoHeightClass"
            loading="lazy"
            decoding="async"
          />
          <DibodevStarRating
            v-if="proof.rating > 0"
            :rating="proof.rating"
            :ratingLabel="t(`externalProofs.${proof.key}.ratingLabel`)"
            :starSize="18"
          />
        </div>

        <figure v-if="proof.kind === 'clientReview'" class="grid content-start gap-2 md:col-start-2 lg:col-start-auto">
          <blockquote class="text-base leading-7 text-gray-100">
            <p>{{ t(`externalProofs.${proof.key}.text`) }}</p>
          </blockquote>
          <figcaption class="text-muted text-sm leading-5">
            {{ t(`externalProofs.${proof.key}.attribution`) }}
          </figcaption>
        </figure>
        <p v-else class="text-base leading-7 text-gray-100 md:col-start-2 lg:col-start-auto">
          {{ t(`externalProofs.${proof.key}.text`) }}
        </p>

        <DibodevLink
          externalLink
          :link="proof.href"
          :aria-label="t(`externalProofs.${proof.key}.linkAriaLabel`)"
          class="w-fit text-[15px] leading-6 md:col-start-2 lg:col-start-auto"
          @click="trackProofClick(proof)"
        >
          <span
            >{{ t(`externalProofs.${proof.key}.linkLabel`) }}&nbsp;<DibodevIcon
              name="ExternalLink"
              mode="stroke"
              :width="14"
              :height="14"
              class="align-[-2px]"
              aria-hidden="true"
          /></span>
        </DibodevLink>
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type { DibodevExternalProof } from '~/core/types/DibodevExternalProof'
import type { DibodevExternalProofsPanelProps } from '~/core/types/DibodevExternalProofsPanel'
import DibodevLink from '~/components/core/DibodevLink.vue'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'
import DibodevStarRating from '~/components/ui/DibodevStarRating.vue'
import { useTracking } from '~/composables/useTracking'
import { EXTERNAL_PROOFS } from '~/core/constants/externalProofs'
import { TRACKING_EVENTS } from '~/core/constants/trackingEvents'

/**
 * Panel of the proofs about Léo that a visitor can check on other sites, each with the site's logo and a link to the proof.
 */
const props: DibodevExternalProofsPanelProps = defineProps({
  trackingLocation: {
    type: String as PropType<string>,
    required: true,
  },
})

const { t } = useI18n()
const { track } = useTracking()

/**
 * Sends the click on a proof link to PostHog: a press article has its own event, a listing or a review counts as a profile visit.
 * @param {DibodevExternalProof} proof - Proof whose link was clicked.
 * @returns {void}
 */
function trackProofClick(proof: DibodevExternalProof): void {
  if (proof.kind === 'pressArticle') {
    track(TRACKING_EVENTS.pressArticleClicked, { media: proof.siteName, location: props.trackingLocation })
    return
  }
  track(TRACKING_EVENTS.externalProfileClicked, { platform: proof.siteName, location: props.trackingLocation })
}
</script>
