import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { JOB_DESCRIPTION_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/jobDescription/pageContent.en'
import { JOB_DESCRIPTION_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/jobDescription/pageContent.es'
import { JOB_DESCRIPTION_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/jobDescription/pageContent.fr'

/** Content of the job description and job profile template page in each language (shared values in `jobDescription/pageShared.ts`). */
export const JOB_DESCRIPTION_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: JOB_DESCRIPTION_TEMPLATE_CONTENT_FR,
  en: JOB_DESCRIPTION_TEMPLATE_CONTENT_EN,
  es: JOB_DESCRIPTION_TEMPLATE_CONTENT_ES,
}
