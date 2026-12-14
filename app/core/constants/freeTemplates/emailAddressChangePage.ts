import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { EMAIL_ADDRESS_CHANGE_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/emailAddressChange/pageContent.en'
import { EMAIL_ADDRESS_CHANGE_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/emailAddressChange/pageContent.es'
import { EMAIL_ADDRESS_CHANGE_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/emailAddressChange/pageContent.fr'

/** Content of the email address change template page in each language (shared values in `emailAddressChange/pageShared.ts`). */
export const EMAIL_ADDRESS_CHANGE_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: EMAIL_ADDRESS_CHANGE_TEMPLATE_CONTENT_FR,
  en: EMAIL_ADDRESS_CHANGE_TEMPLATE_CONTENT_EN,
  es: EMAIL_ADDRESS_CHANGE_TEMPLATE_CONTENT_ES,
}
