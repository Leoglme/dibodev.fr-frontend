import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import { BUSINESS_AI_ASSISTANT_PAGE_CONTENT_EN } from '~/core/constants/tools/businessAiAssistant/pageContent.en'
import { BUSINESS_AI_ASSISTANT_PAGE_CONTENT_ES } from '~/core/constants/tools/businessAiAssistant/pageContent.es'
import { BUSINESS_AI_ASSISTANT_PAGE_CONTENT_FR } from '~/core/constants/tools/businessAiAssistant/pageContent.fr'

/** Content of the "which AI for my business" page in each language (shared values in `businessAiAssistant/pageShared.ts`). */
export const BUSINESS_AI_ASSISTANT_PAGES: Record<SupportedLocale, DibodevSoftwareToolPageContent> = {
  fr: BUSINESS_AI_ASSISTANT_PAGE_CONTENT_FR,
  en: BUSINESS_AI_ASSISTANT_PAGE_CONTENT_EN,
  es: BUSINESS_AI_ASSISTANT_PAGE_CONTENT_ES,
}
