import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { INVOICE_FOLLOW_UP_SERVICE_PAGE_EN } from '~/core/constants/invoiceFollowUpService/pageContent.en'
import { INVOICE_FOLLOW_UP_SERVICE_PAGE_ES } from '~/core/constants/invoiceFollowUpService/pageContent.es'
import { INVOICE_FOLLOW_UP_SERVICE_PAGE_FR } from '~/core/constants/invoiceFollowUpService/pageContent.fr'

export const INVOICE_FOLLOW_UP_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: INVOICE_FOLLOW_UP_SERVICE_PAGE_FR,
  en: INVOICE_FOLLOW_UP_SERVICE_PAGE_EN,
  es: INVOICE_FOLLOW_UP_SERVICE_PAGE_ES,
}
