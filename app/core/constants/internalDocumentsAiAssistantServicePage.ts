import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGE_EN } from '~/core/constants/internalDocumentsAiAssistantService/pageContent.en'
import { INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGE_ES } from '~/core/constants/internalDocumentsAiAssistantService/pageContent.es'
import { INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGE_FR } from '~/core/constants/internalDocumentsAiAssistantService/pageContent.fr'

export const INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGE_FR,
  en: INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGE_EN,
  es: INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGE_ES,
}
