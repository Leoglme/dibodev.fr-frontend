import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGE_EN } from '~/core/constants/eInvoicingSoftwareAdaptationService/pageContent.en'
import { E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGE_ES } from '~/core/constants/eInvoicingSoftwareAdaptationService/pageContent.es'
import { E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGE_FR } from '~/core/constants/eInvoicingSoftwareAdaptationService/pageContent.fr'

export const E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGE_FR,
  en: E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGE_EN,
  es: E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGE_ES,
}
