import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGE_EN } from '~/core/constants/whatsappBusinessIntegrationService/pageContent.en'
import { WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGE_ES } from '~/core/constants/whatsappBusinessIntegrationService/pageContent.es'
import { WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGE_FR } from '~/core/constants/whatsappBusinessIntegrationService/pageContent.fr'

/** Content of the WhatsApp Business integration service page, by language. */
export const WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGE_FR,
  en: WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGE_EN,
  es: WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGE_ES,
}
