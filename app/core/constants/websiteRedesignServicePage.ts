import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { WEBSITE_REDESIGN_SERVICE_PAGE_EN } from '~/core/constants/websiteRedesignService/pageContent.en'
import { WEBSITE_REDESIGN_SERVICE_PAGE_ES } from '~/core/constants/websiteRedesignService/pageContent.es'
import { WEBSITE_REDESIGN_SERVICE_PAGE_FR } from '~/core/constants/websiteRedesignService/pageContent.fr'

export const WEBSITE_REDESIGN_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: WEBSITE_REDESIGN_SERVICE_PAGE_FR,
  en: WEBSITE_REDESIGN_SERVICE_PAGE_EN,
  es: WEBSITE_REDESIGN_SERVICE_PAGE_ES,
}
