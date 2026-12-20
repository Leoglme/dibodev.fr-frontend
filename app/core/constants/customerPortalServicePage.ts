import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { CUSTOMER_PORTAL_SERVICE_PAGE_EN } from '~/core/constants/customerPortalService/pageContent.en'
import { CUSTOMER_PORTAL_SERVICE_PAGE_ES } from '~/core/constants/customerPortalService/pageContent.es'
import { CUSTOMER_PORTAL_SERVICE_PAGE_FR } from '~/core/constants/customerPortalService/pageContent.fr'

/** Content of the online customer portal page in each language. */
export const CUSTOMER_PORTAL_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: CUSTOMER_PORTAL_SERVICE_PAGE_FR,
  en: CUSTOMER_PORTAL_SERVICE_PAGE_EN,
  es: CUSTOMER_PORTAL_SERVICE_PAGE_ES,
}
