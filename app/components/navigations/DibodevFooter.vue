<template>
  <footer class="border-t border-gray-300 bg-gray-800 px-6 sm:px-8">
    <div
      class="max-w-site mx-auto grid w-full gap-x-8 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[minmax(17.5rem,1fr)_repeat(3,auto)] lg:grid-rows-[auto_1fr] lg:gap-x-[clamp(2.5rem,21.875vw_-_11.5rem,7rem)] lg:gap-y-7 lg:py-22"
    >
      <div class="grid content-start gap-6 sm:col-span-2 lg:col-span-1">
        <DibodevLogo :large="true" :size="30" />
        <p class="max-w-xs text-[15px] leading-6 text-gray-200 lg:max-w-84">{{ $t('footer.description') }}</p>
        <a
          :href="FRANCE_NUM_PROFILE_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="group focus-visible:outline-primary inline-flex w-fit items-center gap-3.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
          @click="track(TRACKING_EVENTS.externalProfileClicked, { platform: 'France Num', location: 'footer' })"
        >
          <img
            :src="FRANCE_NUM_ACTIVATOR_LOGO_SRC"
            alt=""
            class="h-14 w-auto shrink-0"
            width="400"
            height="364"
            loading="lazy"
            decoding="async"
          />
          <span class="max-w-40 text-[13px] leading-5 text-gray-200 transition-colors group-hover:text-gray-100">
            {{ $t('footer.franceNum') }}
          </span>
        </a>
      </div>

      <nav class="grid content-start gap-5 lg:row-span-2 lg:pt-1.25" :aria-label="$t('footer.pagesTitle')">
        <h2
          class="text-muted text-xs font-medium tracking-[0.08em] uppercase lg:text-sm lg:tracking-normal lg:text-gray-100 lg:normal-case"
        >
          {{ $t('footer.pagesTitle') }}
        </h2>
        <ul class="grid gap-3.5 lg:gap-3">
          <li v-for="link in footerLinks" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="tap-area inline-block text-[15px] leading-6 text-gray-200 transition-colors [--tap-area-extension:7px] hover:text-gray-100"
            >
              {{ link.title }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <nav class="grid content-start gap-5 lg:row-span-2 lg:pt-1.25" :aria-label="$t('footer.toolsTitle')">
        <h2
          class="text-muted text-xs font-medium tracking-[0.08em] uppercase lg:text-sm lg:tracking-normal lg:text-gray-100 lg:normal-case"
        >
          {{ $t('footer.toolsTitle') }}
        </h2>
        <ul class="grid gap-3.5 lg:gap-3">
          <li v-for="toolLink in toolLinks" :key="toolLink.key">
            <NuxtLink
              :to="toolLink.to"
              class="tap-area inline-block text-[15px] leading-6 text-gray-200 transition-colors [--tap-area-extension:7px] hover:text-gray-100"
            >
              {{ toolLink.title }}
            </NuxtLink>
          </li>
          <li>
            <DibodevLink :link="localePath('tools')" class="text-[15px] leading-6 [--tap-area-extension:7px]">
              <span>{{ $t('footer.tools.allTools') }}</span>
              <DibodevIcon name="ArrowRight" mode="stroke" :width="16" :height="16" aria-hidden="true" />
            </DibodevLink>
          </li>
        </ul>
      </nav>

      <nav class="grid content-start gap-5 lg:row-span-2 lg:pt-1.25" :aria-label="$t('footer.projectTypesTitle')">
        <h2
          class="text-muted text-xs font-medium tracking-[0.08em] uppercase lg:text-sm lg:tracking-normal lg:text-gray-100 lg:normal-case"
        >
          {{ $t('footer.projectTypesTitle') }}
        </h2>
        <ul class="grid gap-3.5 lg:gap-3">
          <li v-for="categoryLink in categoryLinks" :key="categoryLink.key">
            <NuxtLink
              :to="categoryLink.to"
              class="tap-area inline-block text-[15px] leading-6 text-gray-200 transition-colors [--tap-area-extension:7px] hover:text-gray-100"
            >
              {{ categoryLink.title }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="grid content-start gap-5 lg:col-start-1 lg:row-start-2 lg:gap-6">
        <h2 class="text-muted text-xs font-medium tracking-[0.08em] uppercase lg:sr-only">
          {{ $t('footer.contactTitle') }}
        </h2>
        <ul class="grid gap-3.5 lg:gap-3">
          <li>
            <a
              :href="`mailto:${CONTACT_EMAIL}`"
              class="tap-area inline-flex items-center gap-2.5 text-[15px] leading-6 text-gray-200 transition-colors [--tap-area-extension:7px] hover:text-gray-100"
              @click="track(TRACKING_EVENTS.contactEmail, { location: 'footer' })"
            >
              <span class="text-muted hidden shrink-0 lg:flex" aria-hidden="true">
                <DibodevIcon name="Mail" mode="stroke" :width="18" :height="18" />
              </span>
              <span>{{ CONTACT_EMAIL }}</span>
            </a>
          </li>
          <li class="lg:-order-1">
            <PhoneLink variant="footer" />
          </li>
          <li class="flex items-center gap-2.5 text-[15px] leading-6 text-gray-200">
            <span class="text-muted hidden shrink-0 lg:flex" aria-hidden="true">
              <DibodevIcon name="MapPin" mode="stroke" :width="18" :height="18" />
            </span>
            <span>{{ $t('footer.location') }}</span>
          </li>
        </ul>
        <ul class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <li v-for="social in socials" :key="social.name">
            <a
              :href="social.link"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-primary tap-area inline-flex items-center gap-2 text-[15px] font-medium text-gray-100 transition-colors"
              @click="track(TRACKING_EVENTS.externalProfileClicked, { platform: social.name, location: 'footer' })"
            >
              <span>{{ social.name }}</span>
              <DibodevIcon
                name="ExternalLink"
                :width="14"
                :height="14"
                mode="stroke"
                class="lg:text-muted"
                aria-hidden="true"
              />
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="-mx-6 border-t border-gray-300 px-6 sm:-mx-8 sm:px-8">
      <!-- On desktop the assistant launcher covers the right end of the bar. -->
      <div
        class="text-muted max-w-site mx-auto flex w-full flex-col gap-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between lg:flex-wrap lg:justify-start lg:gap-x-10 lg:gap-y-3 lg:pr-95"
      >
        <p class="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-1.5">
          <span>© {{ currentYear }} Dibodev · {{ $t('footer.allRightsReserved') }}</span>
          <span class="hidden sm:inline" aria-hidden="true">·</span>
          <span>{{ $t('legal.publisher.siret') }}</span>
        </p>
        <div class="flex flex-wrap items-center gap-x-6 gap-y-3 lg:gap-x-10">
          <div class="w-fit lg:hidden">
            <DibodevLanguageSwitcher id="language-switcher" :options="languages" />
          </div>
          <ul class="flex flex-wrap items-center gap-x-5 gap-y-2 lg:gap-x-7">
            <li v-for="legal in legalLinks" :key="legal.to">
              <NuxtLink :to="legal.to" class="transition-colors hover:text-gray-100">{{ legal.title }}</NuxtLink>
            </li>
          </ul>
          <ul class="hidden items-center gap-3.5 lg:flex" :aria-label="$t('accessibility.chooseLanguage')">
            <li aria-hidden="true">
              <DibodevIcon name="Globe" mode="stroke" :width="16" :height="16" />
            </li>
            <li v-for="language in languages" :key="language.value">
              <span
                v-if="language.value === locale"
                class="font-medium text-gray-100 underline decoration-2 underline-offset-4"
                aria-current="true"
              >
                {{ language.label }}
              </span>
              <NuxtLink
                v-else
                :to="switchLocalePathWithSlug(String(language.value))"
                :hreflang="String(language.value)"
                class="transition-colors hover:text-gray-100"
                @click="track(TRACKING_EVENTS.localeSwitched, { from: locale, to: String(language.value) })"
              >
                {{ language.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>
<script setup lang="ts">
import type { ComputedRef } from 'vue'
import type { DibodevSelectOption } from '~/core/types/DibodevSelect'
import type { DibodevFooterLink, DibodevFooterSocialLink } from '~/core/types/DibodevFooter'
import type { CategoryKey } from '~/core/constants/projectEnums'
import type { SupportedLocale } from '~/core/constants/categorySlugs'
import { allCategoryKeys, categoryToSlug } from '~/core/constants/categorySlugs'
import DibodevLogo from '~/components/branding/DibodevLogo.vue'
import DibodevIcon from '~/components/ui/DibodevIcon.vue'
import PhoneLink from '~/components/core/PhoneLink.vue'
import DibodevLink from '~/components/core/DibodevLink.vue'
import DibodevLanguageSwitcher from '~/components/core/DibodevLanguageSwitcher.vue'
import {
  CONTACT_EMAIL,
  FRANCE_NUM_ACTIVATOR_LOGO_SRC,
  FRANCE_NUM_PROFILE_URL,
  MALT_PROFILE_URL,
} from '~/config/contact'
import { useTracking } from '~/composables/useTracking'
import { FREE_TEMPLATES_HUB_ROUTE_NAME } from '~/core/constants/freeTemplates/freeTemplateCatalog'
import { TOWN_HALL_WEBSITES_STUDY_ROUTE_NAME } from '~/core/constants/townHallWebsitesStudy/pageShared'
import { TRADE_WEBSITES_HUB_ROUTE_NAME } from '~/core/constants/tradeWebsites/tradeWebsiteCatalog'
import { TRACKING_EVENTS } from '~/core/constants/trackingEvents'

/* I18N */
const { t, locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePathWithSlug = useSwitchLocalePathWithSlug()
const { track } = useTracking()

/* DATAS */
const socials: DibodevFooterSocialLink[] = [
  { name: 'LinkedIn', link: 'https://www.linkedin.com/in/dibodev/' },
  { name: 'Malt', link: MALT_PROFILE_URL },
  { name: 'GitHub', link: 'https://github.com/Leoglme/' },
]

const languages: DibodevSelectOption[] = [
  { label: 'FR', value: 'fr' },
  { label: 'EN', value: 'en' },
  { label: 'ES', value: 'es' },
]

const currentYear: number = new Date().getFullYear()

const footerLinks: ComputedRef<DibodevFooterLink[]> = computed((): DibodevFooterLink[] => [
  { title: t('footer.home'), to: localePath('/') },
  { title: t('footer.pricing'), to: localePath('pricing') },
  { title: t('footer.businessSoftware'), to: localePath('custom-business-software') },
  { title: t('footer.freelanceRennes'), to: localePath('freelance-web-developer-rennes') },
  { title: t('footer.aiAppTakeover'), to: localePath('ai-app-takeover') },
  { title: t('footer.priceBarometer'), to: localePath('custom-software-price-barometer') },
  { title: t('footer.websitePriceBarometer'), to: localePath('website-price-barometer') },
  { title: t('footer.townHallStudy'), to: localePath({ name: TOWN_HALL_WEBSITES_STUDY_ROUTE_NAME }) },
  { title: t('footer.tradeWebsites'), to: localePath({ name: TRADE_WEBSITES_HUB_ROUTE_NAME }) },
  { title: t('footer.publicAid'), to: localePath('tools-public-aid-simulator') },
  { title: t('footer.phpCheck'), to: localePath('tools-php-vulnerability-check') },
  { title: t('footer.phpUpdate'), to: localePath('php-update-service') },
  { title: t('footer.gmailBusinessEmail'), to: localePath('gmail-business-email-service') },
  { title: t('footer.projectTakeover'), to: localePath('project-takeover-service') },
  { title: t('footer.hackedWordpress'), to: localePath('hacked-wordpress-service') },
  { title: t('footer.softwareIntegration'), to: localePath('software-integration-service') },
  { title: t('footer.priceMonitoring'), to: localePath('price-monitoring-service') },
  { title: t('footer.aiAutomation'), to: localePath('ai-automation-service') },
  { title: t('footer.aiAgent'), to: localePath('ai-agent-service') },
  { title: t('footer.businessDashboard'), to: localePath('business-dashboard-service') },
  { title: t('footer.mobileApp'), to: localePath('mobile-app-service') },
  { title: t('footer.siteMaintenance'), to: localePath('maintenance-service') },
  { title: t('footer.websiteRepair'), to: localePath('website-repair-service') },
  { title: t('footer.emailSpamFix'), to: localePath('email-deliverability-service') },
  { title: t('footer.wordpressWhiteScreen'), to: localePath('wordpress-white-screen-service') },
  { title: t('footer.databaseConnectionError'), to: localePath('database-connection-error-service') },
  { title: t('footer.contactFormRepair'), to: localePath('contact-form-repair-service') },
  { title: t('footer.hostingMigration'), to: localePath('hosting-migration-service') },
  { title: t('footer.prestashopUpdate'), to: localePath('prestashop-update-service') },
  { title: t('footer.drupalMigration'), to: localePath('drupal-migration-service') },
  { title: t('footer.outdatedWordpressUpdate'), to: localePath('outdated-wordpress-update-service') },
  { title: t('footer.accessMigration'), to: localePath('access-migration-service') },
  { title: t('footer.excelMigration'), to: localePath('excel-migration-service') },
  { title: t('footer.invoiceFollowUp'), to: localePath('invoice-follow-up-service') },
  { title: t('footer.resellerPortal'), to: localePath('reseller-portal-service') },
  { title: t('footer.eInvoicingSoftwareAdaptation'), to: localePath('e-invoicing-software-adaptation-service') },
  { title: t('footer.mcpConnector'), to: localePath('mcp-connector-service') },
  { title: t('footer.internalDocumentsAiAssistant'), to: localePath('internal-documents-ai-assistant-service') },
  { title: t('footer.automaticReminders'), to: localePath('automatic-reminders-service') },
  { title: t('footer.woocommercePhpUpdate'), to: localePath('woocommerce-php-update-service') },
  { title: t('footer.legacyPhpSoftwareRepair'), to: localePath('legacy-php-software-repair-service') },
  { title: t('footer.websiteSpeed'), to: localePath('website-speed-service') },
  { title: t('footer.wixMigration'), to: localePath('wix-migration-service') },
  { title: t('footer.quoteSoftware'), to: localePath('quote-software-service') },
  { title: t('footer.customerPortal'), to: localePath('customer-portal-service') },
  { title: t('footer.aiDocumentReading'), to: localePath('ai-document-reading-service') },
  { title: t('footer.webAgencyPartner'), to: localePath('web-agency-partner-service') },
  { title: t('footer.resellerSocialMonitoring'), to: localePath('reseller-social-monitoring-service') },
  { title: t('footer.aiMockupWebsite'), to: localePath('ai-mockup-website-service') },
  { title: t('footer.worksCouncilApp'), to: localePath('works-council-app-service') },
  { title: t('footer.venueBookingTool'), to: localePath('venue-booking-tool-service') },
  { title: t('footer.volunteerApp'), to: localePath('volunteer-app-service') },
  { title: t('footer.saasMvpDevelopment'), to: localePath('saas-mvp-development-service') },
  { title: t('footer.freelanceAiDeveloper'), to: localePath('freelance-ai-developer-service') },
  { title: t('footer.websiteRedesign'), to: localePath('website-redesign-service') },
  { title: t('footer.desktopSoftware'), to: localePath('desktop-software-service') },
  { title: t('footer.onlinePayment'), to: localePath('online-payment-integration-service') },
  { title: t('footer.noCodeMigration'), to: localePath('no-code-migration-service') },
  { title: t('footer.customCrm'), to: localePath('custom-crm-service') },
  { title: t('footer.workflowAutomation'), to: localePath('workflow-automation-service') },
  { title: t('footer.whatsappBusinessIntegration'), to: localePath('whatsapp-business-integration-service') },
  { title: t('footer.digitalPass'), to: localePath('digital-pass-service') },
  { title: t('footer.sapExportWebTool'), to: localePath('sap-export-web-tool-service') },
  { title: t('footer.erpExportWebTool'), to: localePath('erp-export-web-tool-service') },
  { title: t('footer.powerAppsDevelopment'), to: localePath('freelance-power-apps-developer-service') },
  { title: t('footer.powerAppsComparison'), to: localePath('power-apps-or-custom-web-app') },
  { title: t('footer.windevMigration'), to: localePath('windev-migration-service') },
  { title: t('footer.endOfLifeCalendar'), to: localePath('software-end-of-life-calendar') },
  { title: t('footer.publicHolidays2027'), to: localePath('french-public-holidays-2027') },
  { title: t('footer.schoolHolidays2027'), to: localePath('french-school-holidays-2027') },
  { title: t('footer.weekNumbers2027'), to: localePath('week-numbers-2027') },
  { title: t('footer.frenchSalesDates2027'), to: localePath('french-sales-dates-2027') },
  { title: t('footer.digitalDeadlines2027'), to: localePath('digital-deadlines-2027') },
  { title: t('footer.eInvoicingCheck'), to: localePath('tools-e-invoicing-software-check') },
  { title: t('footer.myProjects'), to: localePath('projects') },
  { title: t('footer.blog'), to: localePath('/blog') },
  { title: t('footer.about'), to: localePath('about') },
  { title: t('footer.dibodevReliability'), to: localePath('dibodev-reliability') },
  { title: t('footer.contactPage'), to: localePath('/contact') },
])

/** Free tools, linked from every page for internal linking. */
const toolLinks: ComputedRef<DibodevFooterLink[]> = computed((): DibodevFooterLink[] => [
  {
    key: 'drivingSchoolSoftware',
    title: t('footer.tools.drivingSchoolSoftware'),
    to: localePath('tools-driving-school-software'),
  },
  {
    key: 'eventRentalSoftware',
    title: t('footer.tools.eventRentalSoftware'),
    to: localePath('tools-event-rental-software'),
  },
  {
    key: 'bikeShopSoftware',
    title: t('footer.tools.bikeShopSoftware'),
    to: localePath('tools-bike-shop-software'),
  },
  {
    key: 'autoRepairShopSoftware',
    title: t('footer.tools.autoRepairShopSoftware'),
    to: localePath('tools-auto-repair-shop-software'),
  },
  {
    key: 'plumbingHeatingSoftware',
    title: t('footer.tools.plumbingHeatingSoftware'),
    to: localePath('tools-plumbing-heating-software'),
  },
  {
    key: 'fieldServiceSoftware',
    title: t('footer.tools.fieldServiceSoftware'),
    to: localePath('tools-field-service-software'),
  },
  {
    key: 'electricianSoftware',
    title: t('footer.tools.electricianSoftware'),
    to: localePath('tools-electrician-software'),
  },
  {
    key: 'personalTrainerSoftware',
    title: t('footer.tools.personalTrainerSoftware'),
    to: localePath('tools-personal-trainer-software'),
  },
  {
    key: 'landscapingSoftware',
    title: t('footer.tools.landscapingSoftware'),
    to: localePath('tools-landscaping-software'),
  },
  {
    key: 'cleaningBusinessSoftware',
    title: t('footer.tools.cleaningBusinessSoftware'),
    to: localePath('tools-cleaning-business-software'),
  },
  {
    key: 'bodyShopSoftware',
    title: t('footer.tools.bodyShopSoftware'),
    to: localePath('tools-body-shop-software'),
  },
  {
    key: 'inventoryManagementSoftware',
    title: t('footer.tools.inventoryManagementSoftware'),
    to: localePath('tools-inventory-management-software'),
  },
  {
    key: 'carpentrySoftware',
    title: t('footer.tools.carpentrySoftware'),
    to: localePath('tools-carpentry-software'),
  },
  {
    key: 'trainingCenterSoftware',
    title: t('footer.tools.trainingCenterSoftware'),
    to: localePath('tools-training-center-software'),
  },
  {
    key: 'leisureBookingSoftware',
    title: t('footer.tools.leisureBookingSoftware'),
    to: localePath('tools-leisure-booking-software'),
  },
  {
    key: 'constructionCompanySoftware',
    title: t('footer.tools.constructionCompanySoftware'),
    to: localePath('tools-construction-company-software'),
  },
  {
    key: 'restaurantSoftware',
    title: t('footer.tools.restaurantSoftware'),
    to: localePath('tools-restaurant-software'),
  },
  {
    key: 'hairSalonSoftware',
    title: t('footer.tools.hairSalonSoftware'),
    to: localePath('tools-hair-salon-software'),
  },
  {
    key: 'lodgingSoftware',
    title: t('footer.tools.lodgingSoftware'),
    to: localePath('tools-lodging-software'),
  },
  {
    key: 'timeTrackingSoftware',
    title: t('footer.tools.timeTrackingSoftware'),
    to: localePath('tools-time-tracking-software'),
  },
  {
    key: 'businessAiAssistant',
    title: t('footer.tools.businessAiAssistant'),
    to: localePath('tools-business-ai-assistant'),
  },
  {
    key: 'eInvoicingScope',
    title: t('footer.tools.eInvoicingScope'),
    to: localePath('tools-e-invoicing-scope-check'),
  },
  {
    key: 'wordpressHackCheck',
    title: t('footer.tools.wordpressHackCheck'),
    to: localePath('tools-wordpress-hack-check'),
  },
  {
    key: 'emailDeliverabilityCheck',
    title: t('footer.tools.emailDeliverabilityCheck'),
    to: localePath('tools-email-deliverability-check'),
  },
  {
    key: 'gmailSendAsCheck',
    title: t('footer.tools.gmailSendAsCheck'),
    to: localePath('tools-gmail-send-as-check'),
  },
  {
    key: 'websiteHealthCheck',
    title: t('footer.tools.websiteHealthCheck'),
    to: localePath('tools-website-health-check'),
  },
  {
    key: 'googleUpdateImpactCheck',
    title: t('footer.tools.googleUpdateImpactCheck'),
    to: localePath('tools-google-update-impact-check'),
  },
  {
    key: 'aiReadabilityCheck',
    title: t('footer.tools.aiReadabilityCheck'),
    to: localePath('tools-ai-readability-check'),
  },
  {
    key: 'gdprCookieCheck',
    title: t('footer.tools.gdprCookieCheck'),
    to: localePath('tools-gdpr-cookie-check'),
  },
  {
    key: 'legalNoticeGenerator',
    title: t('footer.tools.legalNoticeGenerator'),
    to: localePath('tools-legal-notice-generator'),
  },
  {
    key: 'webAccessibilityScope',
    title: t('footer.tools.webAccessibilityScope'),
    to: localePath('tools-web-accessibility-scope-check'),
  },
  {
    key: 'projectSpecification',
    title: t('footer.tools.projectSpecification'),
    to: localePath('tools-project-specification'),
  },
  {
    key: 'coldCallingCheck',
    title: t('footer.tools.coldCallingCheck'),
    to: localePath('tools-cold-calling-check'),
  },
  {
    key: 'hostingStatus',
    title: t('footer.tools.hostingStatus'),
    to: localePath('tools-web-host-status'),
  },
  {
    key: 'workHoursCalculator',
    title: t('footer.tools.workHoursCalculator'),
    to: localePath('tools-work-hours-calculator'),
  },
  {
    key: 'spreadsheetAppPreview',
    title: t('footer.tools.spreadsheetAppPreview'),
    to: localePath('tools-spreadsheet-web-app-preview'),
  },
  {
    key: 'vbscriptMacroCheck',
    title: t('footer.tools.vbscriptMacroCheck'),
    to: localePath('tools-vbscript-macro-check'),
  },
  {
    key: 'spfRecordGenerator',
    title: t('footer.tools.spfRecordGenerator'),
    to: localePath('tools-spf-record-generator'),
  },
  {
    key: 'vatCalculator',
    title: t('footer.tools.vatCalculator'),
    to: localePath('tools-vat-calculator'),
  },
  {
    key: 'budgetEstimator',
    title: t('footer.tools.budgetEstimator'),
    to: `${localePath('custom-business-software')}#estimator`,
  },
  {
    key: 'freeTemplates',
    title: t('footer.tools.freeTemplates'),
    to: localePath({ name: FREE_TEMPLATES_HUB_ROUTE_NAME }),
  },
])

/** Category listing pages, linked from every page for internal linking. */
const categoryLinks: ComputedRef<DibodevFooterLink[]> = computed((): DibodevFooterLink[] => {
  const currentLocale: SupportedLocale = (locale.value as SupportedLocale) || 'fr'
  return allCategoryKeys().map(
    (key: CategoryKey): DibodevFooterLink => ({
      key,
      title: t(`projects.categories.${key}`),
      to: localePath({ name: 'projects-category-slug', params: { slug: categoryToSlug(currentLocale, key) } }),
    }),
  )
})

const legalLinks: ComputedRef<DibodevFooterLink[]> = computed((): DibodevFooterLink[] => [
  { title: t('footer.legal'), to: localePath('/legal') },
  { title: t('footer.privacy'), to: localePath('/privacy') },
])
</script>
