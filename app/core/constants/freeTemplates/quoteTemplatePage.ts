import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { QUOTE_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/quoteTemplate/pageContent.en'
import { QUOTE_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/quoteTemplate/pageContent.es'
import { QUOTE_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/quoteTemplate/pageContent.fr'

/** Content of the quote template page in each language (shared values in `quoteTemplate/pageShared.ts`). */
export const QUOTE_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: QUOTE_TEMPLATE_CONTENT_FR,
  en: QUOTE_TEMPLATE_CONTENT_EN,
  es: QUOTE_TEMPLATE_CONTENT_ES,
}
