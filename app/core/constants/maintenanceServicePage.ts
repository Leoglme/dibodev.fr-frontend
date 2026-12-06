import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { MAINTENANCE_SERVICE_PAGE_EN } from '~/core/constants/maintenanceService/pageContent.en'
import { MAINTENANCE_SERVICE_PAGE_ES } from '~/core/constants/maintenanceService/pageContent.es'
import { MAINTENANCE_SERVICE_PAGE_FR } from '~/core/constants/maintenanceService/pageContent.fr'

export const MAINTENANCE_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: MAINTENANCE_SERVICE_PAGE_FR,
  en: MAINTENANCE_SERVICE_PAGE_EN,
  es: MAINTENANCE_SERVICE_PAGE_ES,
}
