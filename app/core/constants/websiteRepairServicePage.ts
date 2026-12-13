import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { WEBSITE_REPAIR_SERVICE_PAGE_EN } from '~/core/constants/websiteRepairService/pageContent.en'
import { WEBSITE_REPAIR_SERVICE_PAGE_ES } from '~/core/constants/websiteRepairService/pageContent.es'
import { WEBSITE_REPAIR_SERVICE_PAGE_FR } from '~/core/constants/websiteRepairService/pageContent.fr'

export const WEBSITE_REPAIR_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: WEBSITE_REPAIR_SERVICE_PAGE_FR,
  en: WEBSITE_REPAIR_SERVICE_PAGE_EN,
  es: WEBSITE_REPAIR_SERVICE_PAGE_ES,
}
