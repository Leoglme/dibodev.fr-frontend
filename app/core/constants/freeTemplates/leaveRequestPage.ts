import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { LEAVE_REQUEST_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/leaveRequest/pageContent.en'
import { LEAVE_REQUEST_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/leaveRequest/pageContent.es'
import { LEAVE_REQUEST_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/leaveRequest/pageContent.fr'

/** Content of the leave request, unpaid leave letter and leave planner template page in each language (shared values in `leaveRequest/pageShared.ts`). */
export const LEAVE_REQUEST_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: LEAVE_REQUEST_TEMPLATE_CONTENT_FR,
  en: LEAVE_REQUEST_TEMPLATE_CONTENT_EN,
  es: LEAVE_REQUEST_TEMPLATE_CONTENT_ES,
}
