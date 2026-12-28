import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { AI_MOCKUP_WEBSITE_SERVICE_PAGE_EN } from '~/core/constants/aiMockupWebsiteService/pageContent.en'
import { AI_MOCKUP_WEBSITE_SERVICE_PAGE_ES } from '~/core/constants/aiMockupWebsiteService/pageContent.es'
import { AI_MOCKUP_WEBSITE_SERVICE_PAGE_FR } from '~/core/constants/aiMockupWebsiteService/pageContent.fr'

export const AI_MOCKUP_WEBSITE_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: AI_MOCKUP_WEBSITE_SERVICE_PAGE_FR,
  en: AI_MOCKUP_WEBSITE_SERVICE_PAGE_EN,
  es: AI_MOCKUP_WEBSITE_SERVICE_PAGE_ES,
}
