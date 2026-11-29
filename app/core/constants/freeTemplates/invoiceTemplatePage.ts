import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { INVOICE_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/invoiceTemplate/pageContent.en'
import { INVOICE_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/invoiceTemplate/pageContent.es'
import { INVOICE_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/invoiceTemplate/pageContent.fr'

/** Content of the invoice and deposit invoice template page in each language (shared values in `invoiceTemplate/pageShared.ts`). */
export const INVOICE_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: INVOICE_TEMPLATE_CONTENT_FR,
  en: INVOICE_TEMPLATE_CONTENT_EN,
  es: INVOICE_TEMPLATE_CONTENT_ES,
}
