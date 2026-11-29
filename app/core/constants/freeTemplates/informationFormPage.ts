import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { INFORMATION_FORM_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/informationForm/pageContent.en'
import { INFORMATION_FORM_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/informationForm/pageContent.es'
import { INFORMATION_FORM_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/informationForm/pageContent.fr'

/** Content of the information form template page (new employee, client, member or pupil) in each language (shared values in `informationForm/pageShared.ts`). */
export const INFORMATION_FORM_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: INFORMATION_FORM_TEMPLATE_CONTENT_FR,
  en: INFORMATION_FORM_TEMPLATE_CONTENT_EN,
  es: INFORMATION_FORM_TEMPLATE_CONTENT_ES,
}
