import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { PROJECT_TAKEOVER_SERVICE_PAGE_EN } from '~/core/constants/projectTakeoverService/pageContent.en'
import { PROJECT_TAKEOVER_SERVICE_PAGE_ES } from '~/core/constants/projectTakeoverService/pageContent.es'
import { PROJECT_TAKEOVER_SERVICE_PAGE_FR } from '~/core/constants/projectTakeoverService/pageContent.fr'

export const PROJECT_TAKEOVER_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: PROJECT_TAKEOVER_SERVICE_PAGE_FR,
  en: PROJECT_TAKEOVER_SERVICE_PAGE_EN,
  es: PROJECT_TAKEOVER_SERVICE_PAGE_ES,
}
