<template>
  <div
    :id="props.anchorId"
    class="grid items-start gap-6 text-left lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-8"
  >
    <div class="grid content-start gap-6 rounded-2xl border border-gray-300 bg-white p-4 sm:p-6">
      <fieldset v-for="providerKind in SPF_PROVIDER_KINDS" :key="providerKind" class="grid gap-3">
        <legend class="grid gap-1">
          <span class="text-[15px] font-medium text-gray-100">{{
            props.wording.providerGroupTitles[providerKind]
          }}</span>
          <span class="text-muted text-sm leading-6">{{ props.wording.providerGroupHints[providerKind] }}</span>
        </legend>
        <ul class="mt-3 grid gap-2 sm:grid-cols-2">
          <li v-for="provider in PROVIDERS_BY_KIND[providerKind]" :key="provider.key">
            <label class="spf-provider-option">
              <input
                v-model="selectedProviderKeys"
                type="checkbox"
                :value="provider.key"
                class="spf-provider-option__checkbox"
              />
              <span class="grid min-w-0 gap-0.5">
                <span class="text-[15px] leading-5 font-medium text-gray-100">{{ provider.name }}</span>
                <span
                  v-if="provider.spfMechanism"
                  class="font-mono text-[13px] leading-5 wrap-anywhere text-gray-200"
                  >{{ provider.spfMechanism }}</span
                >
                <span v-else class="text-muted text-[13px] leading-5">{{ props.wording.noSpfEntryLabel }}</span>
                <span v-if="props.wording.providerNotes[provider.key]" class="text-muted text-[13px] leading-5">{{
                  props.wording.providerNotes[provider.key]
                }}</span>
              </span>
            </label>
          </li>
        </ul>
      </fieldset>

      <div class="grid gap-1.5 border-t border-gray-300 pt-5">
        <DibodevInput
          id="spf-custom-entries"
          :rows="3"
          autocomplete="off"
          :label="props.wording.customEntriesLabel"
          :placeholder="props.wording.customEntriesPlaceholder"
          :value="customEntriesText"
          @update:value="onCustomEntriesInput"
        />
        <p class="text-muted text-sm leading-6">{{ props.wording.customEntriesHint }}</p>
        <p v-if="invalidCustomEntriesText" class="text-sm leading-6 text-gray-100" role="status">
          {{ invalidCustomEntriesText }}
        </p>
      </div>

      <div class="grid gap-1.5 border-t border-gray-300 pt-5">
        <p id="spf-all-qualifier-label" class="text-[15px] font-medium text-gray-100">
          {{ props.wording.allQualifierLabel }}
        </p>
        <div class="grid gap-2 sm:grid-cols-2" role="group" aria-labelledby="spf-all-qualifier-label">
          <button
            v-for="allQualifier in SPF_ALL_QUALIFIERS"
            :key="allQualifier"
            type="button"
            class="spf-choice-button"
            :aria-pressed="selectedAllQualifier === allQualifier"
            @click="selectedAllQualifier = allQualifier"
          >
            {{ props.wording.allQualifierLabels[allQualifier] }}
          </button>
        </div>
        <p class="text-muted text-sm leading-6">{{ props.wording.allQualifierHints[selectedAllQualifier] }}</p>
      </div>

      <div class="grid gap-1.5 border-t border-gray-300 pt-5">
        <DibodevInput
          id="spf-dmarc-report-address"
          type="email"
          autocomplete="email"
          :label="props.wording.reportAddressLabel"
          :placeholder="props.wording.reportAddressPlaceholder"
          :value="reportAddress"
          @update:value="onReportAddressInput"
        />
        <p class="text-muted text-sm leading-6">
          {{ props.wording.reportAddressHint }}
        </p>
        <p v-if="shouldShowInvalidReportAddress" class="text-sm leading-6 text-gray-100" role="status">
          {{ props.wording.invalidReportAddressText }}
        </p>
      </div>

      <div>
        <button type="button" class="spf-secondary-button" @click="clearAll">
          <DibodevIcon name="RotateCcw" mode="stroke" :width="16" :height="16" aria-hidden="true" />
          {{ props.wording.clearButton }}
        </button>
      </div>
    </div>

    <div
      class="bg-primary-dark relative grid content-start gap-6 overflow-hidden rounded-2xl p-6 text-white sm:p-8 lg:sticky lg:top-28"
    >
      <div
        class="pointer-events-none absolute -top-16 -right-12 h-56 w-56 rounded-full bg-white/10 blur-2xl"
        aria-hidden="true"
      />
      <div class="relative grid gap-6">
        <DibodevDnsTxtRecord
          v-if="spfRecord.hasMechanisms"
          :title="props.wording.spfResultLabel"
          :hostName="SPF_RECORD_HOST"
          :hostHint="props.wording.spfHostHint"
          :recordValue="spfRecord.record"
          :typeLabel="props.wording.recordTypeLabel"
          :hostLabel="props.wording.recordHostLabel"
          :valueLabel="props.wording.recordValueLabel"
          :copyButtonLabel="props.wording.copySpfButton"
          :copyStatusText="copyStatusTexts.spf"
          @copy="copyRecord('spf')"
        >
          <p class="text-[15px] leading-6 font-medium">{{ dnsLookupCountText }}</p>
          <p v-if="spfRecord.exceedsDnsLookupLimit" class="spf-warning" role="alert">
            <DibodevIcon
              class="mt-[3px] shrink-0"
              name="AlertCircle"
              mode="stroke"
              :width="18"
              :height="18"
              aria-hidden="true"
            />
            {{ dnsLookupLimitWarningText }}
          </p>
          <p v-if="spfRecord.exceedsTxtStringLength" class="spf-warning">
            <DibodevIcon
              class="mt-[3px] shrink-0"
              name="AlertCircle"
              mode="stroke"
              :width="18"
              :height="18"
              aria-hidden="true"
            />
            {{ props.wording.txtStringLengthWarning }}
          </p>
          <p class="text-sm leading-6 text-white/85">{{ props.wording.dnsLookupNestedNote }}</p>
        </DibodevDnsTxtRecord>
        <section v-else class="grid gap-3" aria-live="polite">
          <h2 class="text-xs font-medium tracking-[0.08em] text-white/85 uppercase">
            {{ props.wording.spfResultLabel }}
          </h2>
          <p class="text-[15px] leading-6 text-white/85">
            {{
              hasSelectedOnlyNoSpfEntryProviders
                ? props.wording.onlyNoSpfEntryProvidersText
                : props.wording.emptySpfText
            }}
          </p>
        </section>

        <DibodevDnsTxtRecord
          class="border-t border-white/20 pt-6"
          :title="props.wording.dmarcResultLabel"
          :hostName="DMARC_RECORD_HOST"
          :recordValue="dmarcRecord.record"
          :typeLabel="props.wording.recordTypeLabel"
          :hostLabel="props.wording.recordHostLabel"
          :valueLabel="props.wording.recordValueLabel"
          :copyButtonLabel="props.wording.copyDmarcButton"
          :copyStatusText="copyStatusTexts.dmarc"
          @copy="copyRecord('dmarc')"
        >
          <p v-if="!dmarcRecord.isReportAddressValid" class="text-sm leading-6 text-white/85">
            {{ props.wording.dmarcWithoutReportsNote }}
          </p>
        </DibodevDnsTxtRecord>

        <p class="border-t border-white/20 pt-6 text-[15px] leading-6 text-white/85">
          {{ props.wording.checkLinkText }}
          <NuxtLink
            :to="props.checkToolPath"
            class="font-medium text-white underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {{ props.wording.checkLinkLabel }}
          </NuxtLink>
        </p>

        <p class="text-sm leading-6 text-white/85">{{ props.wording.privacyNote }}</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { ComputedRef, PropType, Ref } from 'vue'
import type {
  DibodevDmarcRecordResult,
  DibodevSpfAllQualifier,
  DibodevSpfCopyStatus,
  DibodevSpfGeneratedRecordKind,
  DibodevSpfProvider,
  DibodevSpfProviderKey,
  DibodevSpfProviderKind,
  DibodevSpfRecordResult,
} from '~/core/types/DibodevSpfRecord'
import type { DibodevSpfRecordGeneratorProps } from '~/core/types/DibodevSpfRecordGenerator'
import type { DibodevSpfRecordGeneratorWording } from '~/core/types/DibodevSpfRecordGeneratorPage'
import type { UseTrackingReturn } from '~/composables/useTracking'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import DibodevInput from '~/components/core/DibodevInput.vue'
import DibodevDnsTxtRecord from '~/components/data-displays/DibodevDnsTxtRecord.vue'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'
import { useTracking } from '~/composables/useTracking'
import {
  DEFAULT_SPF_ALL_QUALIFIER,
  DMARC_RECORD_HOST,
  SPF_ALL_QUALIFIERS,
  SPF_PROVIDER_KINDS,
  SPF_PROVIDERS,
  SPF_RECORD_HOST,
} from '~/core/constants/spfRecordGenerator/pageShared'
import { TRACKING_EVENTS } from '~/core/constants/trackingEvents'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'
import { MAXIMUM_SPF_DNS_LOOKUP_COUNT, SpfRecordUtils } from '~/core/utils/SpfRecordUtils'

/** Writes the SPF record of the providers ticked and of the free field, counts its DNS lookups, and writes a starting DMARC record. */
const props: DibodevSpfRecordGeneratorProps = defineProps({
  anchorId: {
    type: String as PropType<string>,
    required: true,
  },
  wording: {
    type: Object as PropType<DibodevSpfRecordGeneratorWording>,
    required: true,
  },
  checkToolPath: {
    type: String as PropType<string>,
    required: true,
  },
  trackingLocation: {
    type: String as PropType<string>,
    required: true,
  },
})

const { track }: UseTrackingReturn = useTracking()

const GENERATION_TRACKING_DELAY_MS: number = 1500

const PROVIDERS_BY_KIND: Record<DibodevSpfProviderKind, DibodevSpfProvider[]> = {
  mailbox: SPF_PROVIDERS.filter((provider: DibodevSpfProvider): boolean => provider.kind === 'mailbox'),
  sendingService: SPF_PROVIDERS.filter((provider: DibodevSpfProvider): boolean => provider.kind === 'sendingService'),
}

const selectedProviderKeys: Ref<DibodevSpfProviderKey[]> = ref([])
const customEntriesText: Ref<string> = ref('')
const selectedAllQualifier: Ref<DibodevSpfAllQualifier> = ref(DEFAULT_SPF_ALL_QUALIFIER)
const reportAddress: Ref<string> = ref('')
const copyStatuses: Ref<Record<DibodevSpfGeneratedRecordKind, DibodevSpfCopyStatus>> = ref({
  spf: 'idle',
  dmarc: 'idle',
})
const hasTrackedStart: Ref<boolean> = ref(false)
const hasTrackedGeneration: Ref<boolean> = ref(false)
const generationTrackingTimer: Ref<ReturnType<typeof setTimeout> | null> = ref(null)

const selectedProviders: ComputedRef<DibodevSpfProvider[]> = computed((): DibodevSpfProvider[] =>
  SPF_PROVIDERS.filter((provider: DibodevSpfProvider): boolean => selectedProviderKeys.value.includes(provider.key)),
)

const selectedProviderMechanisms: ComputedRef<string[]> = computed((): string[] =>
  selectedProviders.value
    .map((provider: DibodevSpfProvider): string | null => provider.spfMechanism)
    .filter((spfMechanism: string | null): spfMechanism is string => spfMechanism !== null),
)

const spfRecord: ComputedRef<DibodevSpfRecordResult> = computed(
  (): DibodevSpfRecordResult =>
    SpfRecordUtils.buildSpfRecord({
      providerMechanisms: selectedProviderMechanisms.value,
      customEntriesText: customEntriesText.value,
      allQualifier: selectedAllQualifier.value,
    }),
)

const dmarcRecord: ComputedRef<DibodevDmarcRecordResult> = computed(
  (): DibodevDmarcRecordResult => SpfRecordUtils.buildDmarcRecord(reportAddress.value),
)

const hasSelectedOnlyNoSpfEntryProviders: ComputedRef<boolean> = computed(
  (): boolean => selectedProviders.value.length > 0 && !spfRecord.value.hasMechanisms,
)

const shouldShowInvalidReportAddress: ComputedRef<boolean> = computed(
  (): boolean => dmarcRecord.value.hasReportAddress && !dmarcRecord.value.isReportAddressValid,
)

const invalidCustomEntriesText: ComputedRef<string> = computed((): string =>
  spfRecord.value.invalidCustomEntries.length > 0
    ? QuizTextUtils.fillTemplate(props.wording.invalidCustomEntriesTemplate, {
        entries: spfRecord.value.invalidCustomEntries.join(', '),
      })
    : '',
)

const dnsLookupCountText: ComputedRef<string> = computed((): string =>
  QuizTextUtils.fillTemplate(props.wording.dnsLookupCountTemplate, {
    count: String(spfRecord.value.dnsLookupCount),
    limit: String(MAXIMUM_SPF_DNS_LOOKUP_COUNT),
  }),
)

const dnsLookupLimitWarningText: ComputedRef<string> = computed((): string =>
  QuizTextUtils.fillTemplate(props.wording.dnsLookupLimitWarningTemplate, {
    count: String(spfRecord.value.dnsLookupCount),
    limit: String(MAXIMUM_SPF_DNS_LOOKUP_COUNT),
  }),
)

const copyStatusTexts: ComputedRef<Record<DibodevSpfGeneratedRecordKind, string>> = computed(
  (): Record<DibodevSpfGeneratedRecordKind, string> => ({
    spf: describeCopyStatus(copyStatuses.value.spf),
    dmarc: describeCopyStatus(copyStatuses.value.dmarc),
  }),
)

/**
 * Writes the status line under a copy button.
 * @param {DibodevSpfCopyStatus} copyStatus - State of the last copy of the record.
 * @returns {string} The status, empty before any copy.
 */
function describeCopyStatus(copyStatus: DibodevSpfCopyStatus): string {
  if (copyStatus === 'copied') {
    return props.wording.copiedStatus
  }
  if (copyStatus === 'failed') {
    return props.wording.copyFailedStatus
  }
  return ''
}

/**
 * Copies one generated record to the clipboard, says whether it worked and tracks the copy.
 * @param {DibodevSpfGeneratedRecordKind} recordKind - The SPF or the DMARC record.
 * @returns {Promise<void>}
 */
async function copyRecord(recordKind: DibodevSpfGeneratedRecordKind): Promise<void> {
  const recordText: string = recordKind === 'spf' ? spfRecord.value.record : dmarcRecord.value.record

  try {
    await navigator.clipboard.writeText(recordText)
    copyStatuses.value = { ...copyStatuses.value, [recordKind]: 'copied' }
    track(TRACKING_EVENTS.spfRecordCopied, { location: props.trackingLocation, record: recordKind })
  } catch {
    copyStatuses.value = { ...copyStatuses.value, [recordKind]: 'failed' }
  }
}

/**
 * Keeps the free field of extra SPF entries in sync with what is typed.
 * @param {string | number} value - Text of the field.
 * @returns {void}
 */
function onCustomEntriesInput(value: string | number): void {
  customEntriesText.value = String(value)
}

/**
 * Keeps the DMARC report address in sync with what is typed.
 * @param {string | number} value - Text of the field.
 * @returns {void}
 */
function onReportAddressInput(value: string | number): void {
  reportAddress.value = String(value)
}

/**
 * Unticks every provider, empties the fields and puts the ending back to `~all`.
 * @returns {void}
 */
function clearAll(): void {
  selectedProviderKeys.value = []
  customEntriesText.value = ''
  reportAddress.value = ''
  selectedAllQualifier.value = DEFAULT_SPF_ALL_QUALIFIER
}

/**
 * Tracks the first action in the generator, once per page view.
 * @returns {void}
 */
function trackGeneratorStart(): void {
  if (hasTrackedStart.value) {
    return
  }
  hasTrackedStart.value = true
  track(TRACKING_EVENTS.spfRecordGeneratorStarted, { location: props.trackingLocation })
}

/**
 * Tracks the first SPF record once it has stayed unchanged for a moment: the providers ticked and the shape of the record, never the IPs, domains or address typed.
 * @returns {void}
 */
function scheduleGenerationTracking(): void {
  if (hasTrackedGeneration.value) {
    return
  }
  if (generationTrackingTimer.value) {
    clearTimeout(generationTrackingTimer.value)
  }
  if (!spfRecord.value.hasMechanisms) {
    return
  }
  generationTrackingTimer.value = setTimeout((): void => {
    hasTrackedGeneration.value = true
    track(TRACKING_EVENTS.spfRecordGenerated, {
      location: props.trackingLocation,
      providers: [...selectedProviderKeys.value],
      hasCustomEntries: customEntriesText.value.trim() !== '',
      allQualifier: selectedAllQualifier.value,
      dnsLookupCount: spfRecord.value.dnsLookupCount,
      exceedsDnsLookupLimit: spfRecord.value.exceedsDnsLookupLimit,
      hasReportAddress: dmarcRecord.value.isReportAddressValid,
    })
  }, GENERATION_TRACKING_DELAY_MS)
}

watch(
  [selectedProviderKeys, customEntriesText, selectedAllQualifier, reportAddress],
  (): void => {
    trackGeneratorStart()
    copyStatuses.value = { spf: 'idle', dmarc: 'idle' }
  },
  { deep: true },
)

watch(spfRecord, (): void => scheduleGenerationTracking())

onBeforeUnmount((): void => {
  if (generationTrackingTimer.value) {
    clearTimeout(generationTrackingTimer.value)
  }
})
</script>

<style scoped>
.spf-provider-option {
  display: flex;
  min-height: 2.75rem;
  height: 100%;
  cursor: pointer;
  align-items: flex-start;
  gap: 0.75rem;
  border: 1px solid var(--color-gray-400);
  border-radius: 0.75rem;
  background-color: white;
  padding: 0.75rem;
  transition:
    border-color 0.15s,
    background-color 0.15s;
}

.spf-provider-option:hover {
  border-color: var(--color-gray-100);
}

.spf-provider-option:has(.spf-provider-option__checkbox:checked) {
  border-color: var(--color-primary);
  background-color: color-mix(in srgb, var(--color-primary) 6%, white);
}

.spf-provider-option:has(.spf-provider-option__checkbox:focus-visible) {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.spf-provider-option__checkbox {
  margin-top: 0.125rem;
  height: 1.125rem;
  width: 1.125rem;
  flex-shrink: 0;
  cursor: pointer;
  accent-color: var(--color-primary);
}

.spf-choice-button {
  min-height: 2.75rem;
  cursor: pointer;
  border: 1px solid var(--color-gray-400);
  border-radius: 0.5rem;
  background-color: white;
  padding: 0.375rem 0.875rem;
  font-size: 15px;
  line-height: 1.25rem;
  font-weight: 500;
  color: var(--color-gray-100);
  transition:
    border-color 0.15s,
    background-color 0.15s,
    color 0.15s;
}

.spf-choice-button:hover {
  border-color: var(--color-gray-100);
}

.spf-choice-button[aria-pressed='true'] {
  border-color: var(--color-gray-100);
  background-color: var(--color-gray-100);
  color: white;
}

.spf-secondary-button {
  display: inline-flex;
  min-height: 2.75rem;
  cursor: pointer;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid var(--color-gray-400);
  border-radius: 0.5rem;
  padding: 0 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-gray-100);
  transition: border-color 0.15s;
}

.spf-secondary-button:hover {
  border-color: var(--color-gray-100);
}

.spf-warning {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  border-radius: 0.75rem;
  background-color: rgb(255 255 255 / 0.16);
  padding: 0.75rem 1rem;
  font-size: 15px;
  line-height: 1.5rem;
  font-weight: 500;
}

.spf-choice-button:focus-visible,
.spf-secondary-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
</style>
