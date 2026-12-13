import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { SERVICE_AGREEMENT_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/serviceAgreement/pageContent.en'
import { SERVICE_AGREEMENT_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/serviceAgreement/pageContent.es'
import { SERVICE_AGREEMENT_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/serviceAgreement/pageContent.fr'

/** Content of the service agreement template page in each language (shared values in `serviceAgreement/pageShared.ts`). */
export const SERVICE_AGREEMENT_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: SERVICE_AGREEMENT_TEMPLATE_CONTENT_FR,
  en: SERVICE_AGREEMENT_TEMPLATE_CONTENT_EN,
  es: SERVICE_AGREEMENT_TEMPLATE_CONTENT_ES,
}
