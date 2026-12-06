import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { MOBILE_APP_SERVICE_PAGE_EN } from '~/core/constants/mobileAppService/pageContent.en'
import { MOBILE_APP_SERVICE_PAGE_ES } from '~/core/constants/mobileAppService/pageContent.es'
import { MOBILE_APP_SERVICE_PAGE_FR } from '~/core/constants/mobileAppService/pageContent.fr'

export const MOBILE_APP_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: MOBILE_APP_SERVICE_PAGE_FR,
  en: MOBILE_APP_SERVICE_PAGE_EN,
  es: MOBILE_APP_SERVICE_PAGE_ES,
}
