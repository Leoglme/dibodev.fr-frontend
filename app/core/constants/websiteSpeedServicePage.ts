import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { WEBSITE_SPEED_SERVICE_PAGE_EN } from '~/core/constants/websiteSpeedService/pageContent.en'
import { WEBSITE_SPEED_SERVICE_PAGE_ES } from '~/core/constants/websiteSpeedService/pageContent.es'
import { WEBSITE_SPEED_SERVICE_PAGE_FR } from '~/core/constants/websiteSpeedService/pageContent.fr'

/** Content of the slow website service page in each language. */
export const WEBSITE_SPEED_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: WEBSITE_SPEED_SERVICE_PAGE_FR,
  en: WEBSITE_SPEED_SERVICE_PAGE_EN,
  es: WEBSITE_SPEED_SERVICE_PAGE_ES,
}
