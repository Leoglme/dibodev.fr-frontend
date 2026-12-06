import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { MISSION_ORDER_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/missionOrder/pageContent.en'
import { MISSION_ORDER_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/missionOrder/pageContent.es'
import { MISSION_ORDER_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/missionOrder/pageContent.fr'

/** Content of the mission order, standing order and end-of-mission report template page in each language (shared values in `missionOrder/pageShared.ts`). */
export const MISSION_ORDER_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: MISSION_ORDER_TEMPLATE_CONTENT_FR,
  en: MISSION_ORDER_TEMPLATE_CONTENT_EN,
  es: MISSION_ORDER_TEMPLATE_CONTENT_ES,
}
