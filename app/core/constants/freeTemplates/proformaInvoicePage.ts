import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { PROFORMA_INVOICE_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/proformaInvoice/pageContent.en'
import { PROFORMA_INVOICE_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/proformaInvoice/pageContent.es'
import { PROFORMA_INVOICE_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/proformaInvoice/pageContent.fr'

/** Content of the pro forma invoice template page in each language (shared values in `proformaInvoice/pageShared.ts`). */
export const PROFORMA_INVOICE_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: PROFORMA_INVOICE_TEMPLATE_CONTENT_FR,
  en: PROFORMA_INVOICE_TEMPLATE_CONTENT_EN,
  es: PROFORMA_INVOICE_TEMPLATE_CONTENT_ES,
}
