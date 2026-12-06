import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { INTERNAL_MEMO_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/internalMemo/pageContent.en'
import { INTERNAL_MEMO_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/internalMemo/pageContent.es'
import { INTERNAL_MEMO_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/internalMemo/pageContent.fr'

/** Content of the internal memo template page in each language (shared values in `internalMemo/pageShared.ts`). */
export const INTERNAL_MEMO_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: INTERNAL_MEMO_TEMPLATE_CONTENT_FR,
  en: INTERNAL_MEMO_TEMPLATE_CONTENT_EN,
  es: INTERNAL_MEMO_TEMPLATE_CONTENT_ES,
}
