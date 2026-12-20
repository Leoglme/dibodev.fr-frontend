import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { RESELLER_PORTAL_SERVICE_PAGE_EN } from '~/core/constants/resellerPortalService/pageContent.en'
import { RESELLER_PORTAL_SERVICE_PAGE_ES } from '~/core/constants/resellerPortalService/pageContent.es'
import { RESELLER_PORTAL_SERVICE_PAGE_FR } from '~/core/constants/resellerPortalService/pageContent.fr'

export const RESELLER_PORTAL_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: RESELLER_PORTAL_SERVICE_PAGE_FR,
  en: RESELLER_PORTAL_SERVICE_PAGE_EN,
  es: RESELLER_PORTAL_SERVICE_PAGE_ES,
}
