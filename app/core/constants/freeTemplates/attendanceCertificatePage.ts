import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { ATTENDANCE_CERTIFICATE_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/attendanceCertificate/pageContent.en'
import { ATTENDANCE_CERTIFICATE_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/attendanceCertificate/pageContent.es'
import { ATTENDANCE_CERTIFICATE_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/attendanceCertificate/pageContent.fr'

/** Content of the attendance certificate template page in each language (shared values in `attendanceCertificate/pageShared.ts`). */
export const ATTENDANCE_CERTIFICATE_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: ATTENDANCE_CERTIFICATE_TEMPLATE_CONTENT_FR,
  en: ATTENDANCE_CERTIFICATE_TEMPLATE_CONTENT_EN,
  es: ATTENDANCE_CERTIFICATE_TEMPLATE_CONTENT_ES,
}
