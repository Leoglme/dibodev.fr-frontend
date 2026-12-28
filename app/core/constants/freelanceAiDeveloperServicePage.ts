import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { FREELANCE_AI_DEVELOPER_SERVICE_PAGE_EN } from '~/core/constants/freelanceAiDeveloperService/pageContent.en'
import { FREELANCE_AI_DEVELOPER_SERVICE_PAGE_ES } from '~/core/constants/freelanceAiDeveloperService/pageContent.es'
import { FREELANCE_AI_DEVELOPER_SERVICE_PAGE_FR } from '~/core/constants/freelanceAiDeveloperService/pageContent.fr'

export const FREELANCE_AI_DEVELOPER_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: FREELANCE_AI_DEVELOPER_SERVICE_PAGE_FR,
  en: FREELANCE_AI_DEVELOPER_SERVICE_PAGE_EN,
  es: FREELANCE_AI_DEVELOPER_SERVICE_PAGE_ES,
}
