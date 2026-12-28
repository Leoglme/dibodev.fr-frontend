import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { VOLUNTEER_APP_SERVICE_PAGE_EN } from '~/core/constants/volunteerAppService/pageContent.en'
import { VOLUNTEER_APP_SERVICE_PAGE_ES } from '~/core/constants/volunteerAppService/pageContent.es'
import { VOLUNTEER_APP_SERVICE_PAGE_FR } from '~/core/constants/volunteerAppService/pageContent.fr'

export const VOLUNTEER_APP_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: VOLUNTEER_APP_SERVICE_PAGE_FR,
  en: VOLUNTEER_APP_SERVICE_PAGE_EN,
  es: VOLUNTEER_APP_SERVICE_PAGE_ES,
}
