<template>
  <Form
    ref="contactForm"
    class="flex flex-col gap-10"
    @submit="onSubmit"
    @invalid-submit="onInvalidSubmit"
    @focusin="onFormFirstInteraction"
    @click="onFormFirstInteraction"
  >
    <fieldset class="contact-group grid gap-6">
      <legend class="contact-group__legend">
        {{ $t('contact.form.groups.need') }}
      </legend>
      <div class="flex flex-col gap-4">
        <DibodevLabel id="projectType">{{ $t('contact.form.projectTypeLabel') }}</DibodevLabel>

        <DibodevTogglePillGroup v-model:value="projectType" :options="projectTypeOptions" />

        <Field name="type de projet" rules="required" as="input" type="hidden" v-model="projectType" />
        <ErrorMessage name="type de projet" class="text-sm text-red-500" />
      </div>

      <div v-if="isWebsiteProject" class="flex flex-col gap-4">
        <DibodevLabel id="pagesRange">{{ $t('contact.form.pagesRangeLabel') }}</DibodevLabel>

        <DibodevTogglePillGroup v-model:value="pagesRange" :options="pagesOptions" :deselectable="true" />
      </div>

      <div class="flex flex-col gap-4">
        <DibodevLabel id="budgetRange">{{ $t('contact.form.budgetLabel') }}</DibodevLabel>

        <DibodevTogglePillGroup v-model:value="budgetRange" :options="budgetRangeOptions" :deselectable="true" />
      </div>
    </fieldset>

    <fieldset class="contact-group grid gap-6">
      <legend class="contact-group__legend">
        {{ $t('contact.form.groups.details') }}
      </legend>
      <div class="grid grid-cols-1 gap-10 sm:gap-4 lg:grid-cols-2 lg:items-start">
        <DibodevInput
          id="nom"
          autocomplete="name"
          :label="$t('contact.form.nameLabel')"
          :placeholder="$t('contact.form.namePlaceholder')"
          :value="fullName"
          rules="required"
          @update:value="fullName = $event.toString()"
        />

        <div class="flex flex-col gap-2">
          <DibodevInput
            id="telephone"
            type="tel"
            autocomplete="tel"
            :label="$t('contact.form.phoneLabel')"
            :placeholder="$t('contact.form.phonePlaceholder')"
            :value="phone"
            @update:value="phone = $event.toString()"
            @blur="onPhoneBlur"
          />
          <p class="text-muted text-sm">{{ $t('contact.form.phoneHelper') }}</p>
        </div>
      </div>

      <div>
        <DibodevInput
          id="email"
          autocomplete="email"
          :label="$t('contact.form.emailLabel')"
          :placeholder="$t('contact.form.emailPlaceholder')"
          :value="email"
          rules="required|email"
          @update:value="email = $event.toString()"
          @blur="onEmailBlur"
        />
      </div>
    </fieldset>

    <div>
      <DibodevInput
        id="message"
        :label="$t('contact.form.messageLabel')"
        :placeholder="$t('contact.form.messagePlaceholder')"
        :rows="6"
        :value="message"
        @update:value="message = $event.toString()"
      />
    </div>

    <DibodevAlert v-if="errorMessage" :message="errorMessage" variant="error" dismissible @hide="errorMessage = null" />
    <DibodevAlert
      v-if="successMessage"
      :message="successMessage"
      variant="success"
      dismissible
      @hide="successMessage = null"
    />

    <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <p class="text-muted text-sm leading-6">
        {{ $t('contact.form.privacyNote') }}
        <NuxtLink :to="localePath('/privacy')" class="text-primary underline underline-offset-4">
          {{ $t('footer.privacy') }}
        </NuxtLink>
      </p>
      <DibodevButton type="submit" icon="Send" class="w-full lg:w-auto" :disabled="isSubmitting">
        {{ isSubmitting ? $t('contact.form.submitting') : $t('contact.form.submit') }}
      </DibodevButton>
    </div>
  </Form>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { Ref, ComputedRef } from 'vue'
import { Form, Field, ErrorMessage } from 'vee-validate'
import type { FormContext, InvalidSubmissionContext } from 'vee-validate'
import DibodevLabel from '~/components/core/DibodevLabel.vue'
import DibodevInput from '~/components/core/DibodevInput.vue'
import DibodevButton from '~/components/core/DibodevButton.vue'
import DibodevTogglePillGroup from '~/components/ui/DibodevTogglePillGroup.vue'
import DibodevAlert from '~/components/feedback/DibodevAlert.vue'
import type { Option } from '~/components/ui/DibodevTogglePillGroup.vue'
import { debounce } from 'lodash-es'
import type { ContactFormPayload } from '~~/server/types/mail/contact'
import type { DibodevEInvoicingContactPrefill } from '~/core/types/DibodevEInvoicingContact'
import type { DibodevPhpVulnerabilityContactPrefill } from '~/core/types/DibodevPhpVulnerabilityContact'
import type { DibodevSiteCheckContactPrefill } from '~/core/types/DibodevSiteCheck'
import type { DibodevWordPressHackVerdict } from '~/core/types/DibodevWordPressHackCheck'
import type { DibodevHostingStatusContactPrefill } from '~/core/types/DibodevHostingStatusContact'
import type { DibodevEmailDeliverabilityVerdict } from '~/core/types/DibodevEmailDeliverabilityCheck'
import type { DibodevGdprCookieCheckVerdict } from '~/core/types/DibodevGdprCookieCheck'
import type { DibodevAiReadabilityVerdict } from '~/core/types/DibodevAiReadabilityCheck'
import type { DibodevGmailSendAsVerdict } from '~/core/types/DibodevGmailSendAsCheck'
import type { DibodevJoomlaVersionVerdict } from '~/core/types/DibodevJoomlaVersionCheck'
import type { DibodevGoogleUpdateImpactVerdict } from '~/core/types/DibodevGoogleUpdateImpact'
import { EInvoicingContactUtils } from '~/core/utils/EInvoicingContactUtils'
import { PhpVulnerabilityContactUtils } from '~/core/utils/PhpVulnerabilityContactUtils'
import { SiteCheckContactUtils } from '~/core/utils/SiteCheckContactUtils'
import { HostingStatusContactUtils } from '~/core/utils/HostingStatusContactUtils'
import {
  EMAIL_DELIVERABILITY_CONTACT_TOPIC,
  EMAIL_DELIVERABILITY_VERDICTS,
} from '~/core/constants/emailDeliverabilityCheck/pageShared'
import { WORDPRESS_HACK_CONTACT_TOPIC, WORDPRESS_HACK_VERDICTS } from '~/core/constants/wordpressHackCheck/pageShared'
import {
  GDPR_COOKIE_CHECK_CONTACT_TOPIC,
  GDPR_COOKIE_CHECK_VERDICTS,
} from '~/core/constants/gdprCookieCheck/pageShared'
import {
  AI_READABILITY_CHECK_CONTACT_TOPIC,
  AI_READABILITY_CHECK_VERDICTS,
} from '~/core/constants/aiReadabilityCheck/pageShared'
import { GMAIL_SEND_AS_CONTACT_TOPIC, GMAIL_SEND_AS_VERDICTS } from '~/core/constants/gmailSendAsCheck/pageShared'
import { WEBSITE_REDESIGN_CONTACT_TOPIC } from '~/core/constants/websiteRedesignPrompt'
import { JOOMLA_UPDATE_CONTACT_TOPIC } from '~/core/constants/joomlaUpdateService/pageShared'
import { JOOMLA_VERSION_CONTACT_TOPIC, JOOMLA_VERSION_VERDICTS } from '~/core/constants/joomlaVersionCheck/pageShared'
import { PROJECT_TAKEOVER_CONTACT_TOPIC } from '~/core/constants/projectTakeoverService/pageShared'
import { SERVICE_CONTACT_MESSAGE_KEYS_BY_TOPIC } from '~/core/constants/serviceContactTopics'
import {
  GOOGLE_UPDATE_CONTACT_TOPIC,
  GOOGLE_UPDATE_IMPACT_VERDICTS,
} from '~/core/constants/googleUpdateImpactCheck/pageShared'
import { useTracking } from '~/composables/useTracking'
import { useLeadSource } from '~/composables/useLeadSource'
import { TRACKING_EVENTS } from '~/core/constants/trackingEvents'

/** Project type, pages range and budget range keys (values sent to API are translated via $t). */
const PROJECT_TYPE_KEYS = ['software', 'website', 'mobile', 'automation', 'other'] as const
const PAGES_RANGE_KEYS = ['1_3', '3_6', '6_10', '10_plus'] as const
const BUDGET_RANGE_KEYS = ['under_2k', '2k_5k', '5k_15k', '15k_plus', 'unknown'] as const
type ProjectTypeKey = (typeof PROJECT_TYPE_KEYS)[number]
type PagesRangeKey = (typeof PAGES_RANGE_KEYS)[number]
type BudgetRangeKey = (typeof BUDGET_RANGE_KEYS)[number]

/** The pages question only makes sense for a website. */
const WEBSITE_PROJECT_TYPE: ProjectTypeKey = 'website'
/** Choices selected on arrival, so the form can be sent without thinking about them. */
const DEFAULT_PROJECT_TYPE: ProjectTypeKey = 'other'
const DEFAULT_BUDGET_RANGE: BudgetRangeKey = 'unknown'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { track } = useTracking()
const { getLeadSource } = useLeadSource()

/** Options built from i18n (label = translated, value = key for stable binding across locale change). */
const projectTypeOptions: ComputedRef<Option[]> = computed((): Option[] =>
  PROJECT_TYPE_KEYS.map(
    (key: ProjectTypeKey): Option => ({
      label: t(`contact.form.projectType.${key}`),
      value: key,
    }),
  ),
)
const pagesOptions: ComputedRef<Option[]> = computed((): Option[] =>
  PAGES_RANGE_KEYS.map(
    (key: PagesRangeKey): Option => ({
      label: t(`contact.form.pagesRange.${key}`),
      value: key,
    }),
  ),
)
const budgetRangeOptions: ComputedRef<Option[]> = computed((): Option[] =>
  BUDGET_RANGE_KEYS.map(
    (key: BudgetRangeKey): Option => ({
      label: t(`contact.form.budgetRange.${key}`),
      value: key,
    }),
  ),
)

/** REFS */
/** `?type=` and `?budget=` come from the budget estimator; ignored when they are not known keys. */
const route = useRoute()
const prefilledProjectType: ProjectTypeKey | null =
  PROJECT_TYPE_KEYS.find((key: ProjectTypeKey): boolean => key === String(route.query.type ?? '')) ?? null
const prefilledBudgetRange: BudgetRangeKey | null =
  BUDGET_RANGE_KEYS.find((key: BudgetRangeKey): boolean => key === String(route.query.budget ?? '')) ?? null
/** `?topic=php-vulnerability` comes from the PHP vulnerability pages, with the site and the verdict when a check was run. */
const phpVulnerabilityPrefill: DibodevPhpVulnerabilityContactPrefill | null = PhpVulnerabilityContactUtils.readPrefill(
  route.query,
)
/** `?topic=e-invoicing` comes from the e-invoicing software checker, with the tool and the verdict when a check was run. */
const eInvoicingPrefill: DibodevEInvoicingContactPrefill | null = EInvoicingContactUtils.readPrefill(route.query)
const wordpressHackPrefill: DibodevSiteCheckContactPrefill<DibodevWordPressHackVerdict> | null =
  SiteCheckContactUtils.readSitePrefill(route.query, WORDPRESS_HACK_CONTACT_TOPIC, WORDPRESS_HACK_VERDICTS)
/** `?topic=site-down` comes from the hosting status pages, with the provider and the state read when known. */
const siteDownPrefill: DibodevHostingStatusContactPrefill | null = HostingStatusContactUtils.readPrefill(route.query)
/** `?topic=email-deliverability` comes from the e-mail deliverability checker, with the domain and the verdict when a check was run. */
const emailDeliverabilityPrefill: DibodevSiteCheckContactPrefill<DibodevEmailDeliverabilityVerdict> | null =
  SiteCheckContactUtils.readSitePrefill(route.query, EMAIL_DELIVERABILITY_CONTACT_TOPIC, EMAIL_DELIVERABILITY_VERDICTS)
const gdprCookieCheckPrefill: DibodevSiteCheckContactPrefill<DibodevGdprCookieCheckVerdict> | null =
  SiteCheckContactUtils.readSitePrefill(route.query, GDPR_COOKIE_CHECK_CONTACT_TOPIC, GDPR_COOKIE_CHECK_VERDICTS)
/** `?topic=ai-readability` comes from the AI readability checker, with the site and the verdict when a check was run. */
const aiReadabilityPrefill: DibodevSiteCheckContactPrefill<DibodevAiReadabilityVerdict> | null =
  SiteCheckContactUtils.readSitePrefill(route.query, AI_READABILITY_CHECK_CONTACT_TOPIC, AI_READABILITY_CHECK_VERDICTS)
/** `?topic=gmail-send-as` comes from the Gmail "Send mail as" checker, with the domain and the verdict when a check was run. */
const gmailSendAsPrefill: DibodevSiteCheckContactPrefill<DibodevGmailSendAsVerdict> | null =
  SiteCheckContactUtils.readSitePrefill(route.query, GMAIL_SEND_AS_CONTACT_TOPIC, GMAIL_SEND_AS_VERDICTS)
/** `?topic=joomla-version` comes from the Joomla version checker, with the site and the verdict when a check was run. */
const joomlaVersionPrefill: DibodevSiteCheckContactPrefill<DibodevJoomlaVersionVerdict> | null =
  SiteCheckContactUtils.readSitePrefill(route.query, JOOMLA_VERSION_CONTACT_TOPIC, JOOMLA_VERSION_VERDICTS)
/** `?topic=google-update` comes from the Google update checker, with the verdict when the export was read. */
const googleUpdatePrefill: DibodevSiteCheckContactPrefill<DibodevGoogleUpdateImpactVerdict> | null =
  SiteCheckContactUtils.readSitePrefill(route.query, GOOGLE_UPDATE_CONTACT_TOPIC, GOOGLE_UPDATE_IMPACT_VERDICTS)
/** `?topic=website-redesign` comes from the redesign prompt of the PHP and WordPress pages, and from the redesign service page. */
const isWebsiteRedesignVisit: boolean = String(route.query.topic ?? '') === WEBSITE_REDESIGN_CONTACT_TOPIC
/** `?topic=joomla-update` comes from the Joomla update service page. */
const isJoomlaUpdateVisit: boolean = String(route.query.topic ?? '') === JOOMLA_UPDATE_CONTACT_TOPIC
/** `?topic=project-takeover` comes from the website and application takeover service page. */
const isProjectTakeoverVisit: boolean = String(route.query.topic ?? '') === PROJECT_TAKEOVER_CONTACT_TOPIC
/** Message key of the service page the visitor comes from, when its `?topic=` has one. */
const serviceContactMessageKey: string | undefined =
  SERVICE_CONTACT_MESSAGE_KEYS_BY_TOPIC[String(route.query.topic ?? '')]

const projectType: Ref<ProjectTypeKey | null> = ref<ProjectTypeKey | null>(prefilledProjectType ?? DEFAULT_PROJECT_TYPE)
const pagesRange: Ref<PagesRangeKey | null> = ref<PagesRangeKey | null>(null)
const budgetRange: Ref<BudgetRangeKey | null> = ref<BudgetRangeKey | null>(prefilledBudgetRange ?? DEFAULT_BUDGET_RANGE)
const fullName: Ref<string> = ref('')
const email: Ref<string> = ref('')
const phone: Ref<string> = ref('')
const message: Ref<string> = ref('')
const isSubmitting: Ref<boolean> = ref(false)
const errorMessage: Ref<string | null> = ref(null)
const successMessage: Ref<string | null> = ref(null)
const lastSentIntentKey: Ref<string | null> = ref(null)
const hasTrackedFormStart: Ref<boolean> = ref(false)
const contactForm: Ref<FormContext | null> = ref(null)

/** COMPUTED */
const isWebsiteProject: ComputedRef<boolean> = computed((): boolean => projectType.value === WEBSITE_PROJECT_TYPE)

/** METHODS */
/**
 * Writes the message of a visitor coming from a checker, a PHP or Joomla page, a hosting status page or the redesign prompt, with the check when known.
 * @returns {string} The message, or an empty string for every other visitor.
 */
function buildPrefilledMessage(): string {
  if (isWebsiteRedesignVisit) {
    return t('contact.form.websiteRedesign.message')
  }
  if (isJoomlaUpdateVisit) {
    return t('contact.form.joomlaUpdate.message')
  }
  if (isProjectTakeoverVisit) {
    return t('contact.form.projectTakeover.message')
  }
  if (serviceContactMessageKey) {
    return t(serviceContactMessageKey)
  }
  if (googleUpdatePrefill) {
    return googleUpdatePrefill.verdict
      ? t('contact.form.googleUpdate.messageWithVerdict', {
          verdict: t(`contact.form.googleUpdate.verdicts.${googleUpdatePrefill.verdict}`),
        })
      : t('contact.form.googleUpdate.messageWithoutVerdict')
  }
  if (joomlaVersionPrefill) {
    return joomlaVersionPrefill.site
      ? t('contact.form.joomlaVersion.messageWithSite', {
          site: joomlaVersionPrefill.site,
          verdict: t(`contact.form.joomlaVersion.verdicts.${joomlaVersionPrefill.verdict ?? 'unknown'}`),
        })
      : t('contact.form.joomlaVersion.messageWithoutSite')
  }
  if (aiReadabilityPrefill) {
    return aiReadabilityPrefill.site
      ? t('contact.form.aiReadability.messageWithSite', {
          site: aiReadabilityPrefill.site,
          verdict: t(`contact.form.aiReadability.verdicts.${aiReadabilityPrefill.verdict ?? 'unknown'}`),
        })
      : t('contact.form.aiReadability.messageWithoutSite')
  }
  if (gdprCookieCheckPrefill) {
    return gdprCookieCheckPrefill.site
      ? t('contact.form.gdprCheck.messageWithSite', {
          site: gdprCookieCheckPrefill.site,
          verdict: t(`contact.form.gdprCheck.verdicts.${gdprCookieCheckPrefill.verdict ?? 'unknown'}`),
        })
      : t('contact.form.gdprCheck.messageWithoutSite')
  }
  if (gmailSendAsPrefill) {
    return gmailSendAsPrefill.site
      ? t('contact.form.gmailSendAs.messageWithDomain', {
          domain: gmailSendAsPrefill.site,
          verdict: t(`contact.form.gmailSendAs.verdicts.${gmailSendAsPrefill.verdict ?? 'unknown'}`),
        })
      : t('contact.form.gmailSendAs.messageWithoutDomain')
  }
  if (emailDeliverabilityPrefill) {
    return emailDeliverabilityPrefill.site
      ? t('contact.form.emailDeliverability.messageWithDomain', {
          domain: emailDeliverabilityPrefill.site,
          verdict: t(`contact.form.emailDeliverability.verdicts.${emailDeliverabilityPrefill.verdict ?? 'unknown'}`),
        })
      : t('contact.form.emailDeliverability.messageWithoutDomain')
  }
  if (siteDownPrefill) {
    return siteDownPrefill.providerName
      ? t('contact.form.siteDown.messageWithProvider', {
          provider: siteDownPrefill.providerName,
          state: t(`contact.form.siteDown.states.${siteDownPrefill.state ?? 'unknown'}`),
        })
      : t('contact.form.siteDown.messageWithoutProvider')
  }
  if (eInvoicingPrefill) {
    return eInvoicingPrefill.softwareName
      ? t('contact.form.eInvoicing.messageWithSoftware', {
          software: eInvoicingPrefill.softwareName,
          verdict: t(`contact.form.eInvoicing.verdicts.${eInvoicingPrefill.verdict ?? 'unknown'}`),
        })
      : t('contact.form.eInvoicing.messageWithoutSoftware')
  }
  if (wordpressHackPrefill) {
    return wordpressHackPrefill.site
      ? t('contact.form.wordpressHack.messageWithSite', {
          site: wordpressHackPrefill.site,
          verdict: t(`contact.form.wordpressHack.verdicts.${wordpressHackPrefill.verdict ?? 'unknown'}`),
        })
      : t('contact.form.wordpressHack.messageWithoutSite')
  }
  if (!phpVulnerabilityPrefill) {
    return ''
  }
  if (phpVulnerabilityPrefill.topic === 'php-update') {
    return t('contact.form.phpUpdate.message')
  }
  if (!phpVulnerabilityPrefill.site) {
    return t('contact.form.phpVulnerability.messageWithoutSite')
  }
  return t('contact.form.phpVulnerability.messageWithSite', {
    site: phpVulnerabilityPrefill.site,
    verdict: t(`contact.form.phpVulnerability.verdicts.${phpVulnerabilityPrefill.verdict ?? 'unknown'}`),
  })
}

/**
 * Validates email format client-side.
 * @param {string} emailValue - The email to test.
 * @returns {boolean} True when the email looks valid.
 */
function isValidEmail(emailValue: string): boolean {
  const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(emailValue.trim())
}

/**
 * Map project type key to translated value for API.
 * @param {ProjectTypeKey | null} key - The selected project type.
 * @returns {string | null} The translated label.
 */
function getProjectTypeDisplay(key: ProjectTypeKey | null): string | null {
  return key ? t(`contact.form.projectType.${key}`) : null
}

/**
 * Map pages range key to translated value for API (only sent for a website project).
 * @param {PagesRangeKey | null} key - The selected pages range.
 * @returns {string | null} The translated label.
 */
function getPagesRangeDisplay(key: PagesRangeKey | null): string | null {
  return key && isWebsiteProject.value ? t(`contact.form.pagesRange.${key}`) : null
}

/**
 * Map budget range key to translated value for API.
 * @param {BudgetRangeKey | null} key - The selected budget range.
 * @returns {string} The translated label, or an empty string.
 */
function getBudgetRangeDisplay(key: BudgetRangeKey | null): string {
  return key ? t(`contact.form.budgetRange.${key}`) : ''
}

/**
 * Reset form fields after a successful submission.
 * @returns {void}
 */
function resetFormValues(): void {
  projectType.value = DEFAULT_PROJECT_TYPE
  pagesRange.value = null
  budgetRange.value = DEFAULT_BUDGET_RANGE
  fullName.value = ''
  email.value = ''
  phone.value = ''
  message.value = ''
  lastSentIntentKey.value = null
  contactForm.value?.resetForm({
    values: {
      'type de projet': DEFAULT_PROJECT_TYPE,
      nom: '',
      email: '',
      telephone: '',
      message: '',
    },
  })
}

/**
 * Sends a contact intent notification with the contact info filled so far (a valid email and/or a phone), deduplicated on the pair.
 * @returns {Promise<void>} Resolves once the intent request settles.
 */
async function sendContactIntent(): Promise<void> {
  const currentEmail: string | null = isValidEmail(email.value) ? email.value.trim() : null
  const currentPhone: string | null = phone.value.trim() || null

  if (!currentEmail && !currentPhone) {
    return
  }

  const intentKey: string = `${currentEmail ?? ''}|${currentPhone ?? ''}`
  if (intentKey === lastSentIntentKey.value) {
    return
  }

  try {
    const { data, error } = await useFetch<{ message: string }>('/api/mail/contact-intent', {
      method: 'POST',
      body: {
        email: currentEmail,
        phone: currentPhone,
        source: getLeadSource(),
        locale: locale.value,
        pagePath: route.path,
      },
    })

    if (error.value) {
      console.error('sendContactIntent: Failed to send contact intent:', error.value)
      return
    }

    if (data.value) {
      lastSentIntentKey.value = intentKey
      track(TRACKING_EVENTS.contactIntentSubmitted, {
        hasEmail: currentEmail !== null,
        hasPhone: currentPhone !== null,
      })
    }
  } catch (err) {
    console.error('sendContactIntent: Unexpected error:', err)
  }
}

/** Debounced contact intent sender shared by the email and phone blur handlers. */
const debouncedSendContactIntent = debounce(sendContactIntent, 500)

/**
 * Handles email input blur to send a contact intent notification.
 * @returns {Promise<void>} Resolves once the debounced intent is triggered.
 */
async function onEmailBlur(): Promise<void> {
  await debouncedSendContactIntent()
}

/**
 * Handles phone input blur to send a contact intent notification.
 * @returns {Promise<void>} Resolves once the debounced intent is triggered.
 */
async function onPhoneBlur(): Promise<void> {
  await debouncedSendContactIntent()
}

/**
 * Tracks the first interaction with the form (focus or click on a field), once per page view.
 * @param {Event} event - The focusin or click event bubbled up to the form.
 * @returns {void}
 */
function onFormFirstInteraction(event: Event): void {
  if (hasTrackedFormStart.value) {
    return
  }
  const target: EventTarget | null = event.target
  if (!(target instanceof HTMLElement) || !target.closest('input, textarea, button')) {
    return
  }
  hasTrackedFormStart.value = true
  const field: string = target.closest('[id]')?.id || target.getAttribute('name') || 'unknown'
  track(TRACKING_EVENTS.contactFormStarted, { field })
}

/**
 * Tracks a submit attempt blocked by validation, with the fields in error.
 * @param {InvalidSubmissionContext} context - The vee-validate context of the failed submission.
 * @returns {void}
 */
function onInvalidSubmit(context: InvalidSubmissionContext): void {
  track(TRACKING_EVENTS.contactFormInvalid, { fields: Object.keys(context.errors) })
}

/**
 * Handles form submission (vee-validate only calls it once every rule passes).
 * @returns {Promise<void>} Resolves once the request settles.
 */
async function onSubmit(): Promise<void> {
  errorMessage.value = null
  successMessage.value = null
  isSubmitting.value = true

  const payload: ContactFormPayload = {
    projectType: getProjectTypeDisplay(projectType.value),
    pagesRange: getPagesRangeDisplay(pagesRange.value),
    budget: getBudgetRangeDisplay(budgetRange.value),
    fullName: fullName.value.trim(),
    email: email.value.trim(),
    phone: phone.value.trim() || null,
    message: message.value.trim(),
    source: getLeadSource(),
    locale: locale.value,
    pagePath: route.path,
  }

  try {
    const { data, error } = await useFetch<{ message: string }>('/api/mail/contact', {
      method: 'POST',
      body: payload,
    })

    if (error.value) {
      const fallbackMessage: string =
        error.value.status === 400 ? t('contact.form.errorInvalid') : t('contact.form.errorServer')
      const errorResponseMessage: string =
        error.value.statusMessage || error.value.data?.message || error.value.message || fallbackMessage

      console.error('onSubmit: Failed to send contact form:', error.value)
      track(TRACKING_EVENTS.contactFormSubmitted, { status: 'error', errorStatus: error.value.status ?? null })
      errorMessage.value = errorResponseMessage
      isSubmitting.value = false
      return
    }

    if (data.value) {
      track(TRACKING_EVENTS.contactFormSubmitted, {
        status: 'success',
        projectType: payload.projectType,
        pagesRange: payload.pagesRange,
        budget: payload.budget,
        hasPhone: payload.phone !== null,
        hasMessage: payload.message !== '',
      })
      successMessage.value = t('contact.form.successMessage')
      resetFormValues()
    }
  } catch (err) {
    console.error('onSubmit: Unexpected error:', err)
    errorMessage.value = t('contact.form.errorUnexpected')
  } finally {
    isSubmitting.value = false
  }
}

/** LIFECYCLE */
/** Set after hydration: the page is prerendered without its query, and a value given during setup would be lost in the static HTML. */
onMounted((): void => {
  if (
    phpVulnerabilityPrefill ||
    eInvoicingPrefill ||
    wordpressHackPrefill ||
    siteDownPrefill ||
    emailDeliverabilityPrefill ||
    gmailSendAsPrefill ||
    gdprCookieCheckPrefill ||
    aiReadabilityPrefill ||
    isWebsiteRedesignVisit ||
    isJoomlaUpdateVisit ||
    isProjectTakeoverVisit ||
    serviceContactMessageKey ||
    joomlaVersionPrefill ||
    googleUpdatePrefill
  ) {
    message.value = buildPrefilledMessage()
  }
})
</script>

<style scoped>
.contact-group {
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;
}

.contact-group__legend {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  font-size: 1.125rem;
  font-weight: 500;
  color: var(--color-gray-100);
}
</style>
