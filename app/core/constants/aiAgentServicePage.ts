import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { AI_AGENT_SERVICE_PAGE_EN } from '~/core/constants/aiAgentService/pageContent.en'
import { AI_AGENT_SERVICE_PAGE_ES } from '~/core/constants/aiAgentService/pageContent.es'
import { AI_AGENT_SERVICE_PAGE_FR } from '~/core/constants/aiAgentService/pageContent.fr'

export const AI_AGENT_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: AI_AGENT_SERVICE_PAGE_FR,
  en: AI_AGENT_SERVICE_PAGE_EN,
  es: AI_AGENT_SERVICE_PAGE_ES,
}
