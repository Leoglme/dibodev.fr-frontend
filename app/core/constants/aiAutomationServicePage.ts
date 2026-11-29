import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { AI_AUTOMATION_SERVICE_PAGE_EN } from '~/core/constants/aiAutomationService/pageContent.en'
import { AI_AUTOMATION_SERVICE_PAGE_ES } from '~/core/constants/aiAutomationService/pageContent.es'
import { AI_AUTOMATION_SERVICE_PAGE_FR } from '~/core/constants/aiAutomationService/pageContent.fr'

export const AI_AUTOMATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: AI_AUTOMATION_SERVICE_PAGE_FR,
  en: AI_AUTOMATION_SERVICE_PAGE_EN,
  es: AI_AUTOMATION_SERVICE_PAGE_ES,
}
