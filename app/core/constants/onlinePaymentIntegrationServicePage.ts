import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGE_EN } from '~/core/constants/onlinePaymentIntegrationService/pageContent.en'
import { ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGE_ES } from '~/core/constants/onlinePaymentIntegrationService/pageContent.es'
import { ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGE_FR } from '~/core/constants/onlinePaymentIntegrationService/pageContent.fr'

export const ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGE_FR,
  en: ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGE_EN,
  es: ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGE_ES,
}
