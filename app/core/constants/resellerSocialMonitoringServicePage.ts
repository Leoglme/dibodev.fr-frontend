import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { RESELLER_SOCIAL_MONITORING_SERVICE_PAGE_EN } from '~/core/constants/resellerSocialMonitoringService/pageContent.en'
import { RESELLER_SOCIAL_MONITORING_SERVICE_PAGE_ES } from '~/core/constants/resellerSocialMonitoringService/pageContent.es'
import { RESELLER_SOCIAL_MONITORING_SERVICE_PAGE_FR } from '~/core/constants/resellerSocialMonitoringService/pageContent.fr'

export const RESELLER_SOCIAL_MONITORING_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: RESELLER_SOCIAL_MONITORING_SERVICE_PAGE_FR,
  en: RESELLER_SOCIAL_MONITORING_SERVICE_PAGE_EN,
  es: RESELLER_SOCIAL_MONITORING_SERVICE_PAGE_ES,
}
