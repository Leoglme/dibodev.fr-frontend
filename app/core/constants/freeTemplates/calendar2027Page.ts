import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { CALENDAR_2027_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/calendar2027/pageContent.en'
import { CALENDAR_2027_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/calendar2027/pageContent.es'
import { CALENDAR_2027_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/calendar2027/pageContent.fr'

/** Content of the 2027 calendar template page (public holidays, working days, school holidays, leave planner) in each language (shared values in `calendar2027/pageShared.ts`). */
export const CALENDAR_2027_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: CALENDAR_2027_TEMPLATE_CONTENT_FR,
  en: CALENDAR_2027_TEMPLATE_CONTENT_EN,
  es: CALENDAR_2027_TEMPLATE_CONTENT_ES,
}
