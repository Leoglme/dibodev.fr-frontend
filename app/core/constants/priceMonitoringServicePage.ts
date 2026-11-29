import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { PRICE_MONITORING_SERVICE_PAGE_EN } from '~/core/constants/priceMonitoringService/pageContent.en'
import { PRICE_MONITORING_SERVICE_PAGE_ES } from '~/core/constants/priceMonitoringService/pageContent.es'
import { PRICE_MONITORING_SERVICE_PAGE_FR } from '~/core/constants/priceMonitoringService/pageContent.fr'

export const PRICE_MONITORING_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: PRICE_MONITORING_SERVICE_PAGE_FR,
  en: PRICE_MONITORING_SERVICE_PAGE_EN,
  es: PRICE_MONITORING_SERVICE_PAGE_ES,
}
