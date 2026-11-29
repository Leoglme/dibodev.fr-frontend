import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { SOFTWARE_INTEGRATION_SERVICE_PAGE_EN } from '~/core/constants/softwareIntegrationService/pageContent.en'
import { SOFTWARE_INTEGRATION_SERVICE_PAGE_ES } from '~/core/constants/softwareIntegrationService/pageContent.es'
import { SOFTWARE_INTEGRATION_SERVICE_PAGE_FR } from '~/core/constants/softwareIntegrationService/pageContent.fr'

export const SOFTWARE_INTEGRATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: SOFTWARE_INTEGRATION_SERVICE_PAGE_FR,
  en: SOFTWARE_INTEGRATION_SERVICE_PAGE_EN,
  es: SOFTWARE_INTEGRATION_SERVICE_PAGE_ES,
}
