import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { BUSINESS_DASHBOARD_SERVICE_PAGE_EN } from '~/core/constants/businessDashboardService/pageContent.en'
import { BUSINESS_DASHBOARD_SERVICE_PAGE_ES } from '~/core/constants/businessDashboardService/pageContent.es'
import { BUSINESS_DASHBOARD_SERVICE_PAGE_FR } from '~/core/constants/businessDashboardService/pageContent.fr'

export const BUSINESS_DASHBOARD_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: BUSINESS_DASHBOARD_SERVICE_PAGE_FR,
  en: BUSINESS_DASHBOARD_SERVICE_PAGE_EN,
  es: BUSINESS_DASHBOARD_SERVICE_PAGE_ES,
}
