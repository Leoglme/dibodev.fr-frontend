import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { AI_DOCUMENT_READING_SERVICE_PAGE_EN } from '~/core/constants/aiDocumentReadingService/pageContent.en'
import { AI_DOCUMENT_READING_SERVICE_PAGE_ES } from '~/core/constants/aiDocumentReadingService/pageContent.es'
import { AI_DOCUMENT_READING_SERVICE_PAGE_FR } from '~/core/constants/aiDocumentReadingService/pageContent.fr'

/** Content of the AI delivery note and supplier invoice reading page by locale. */
export const AI_DOCUMENT_READING_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: AI_DOCUMENT_READING_SERVICE_PAGE_FR,
  en: AI_DOCUMENT_READING_SERVICE_PAGE_EN,
  es: AI_DOCUMENT_READING_SERVICE_PAGE_ES,
}
