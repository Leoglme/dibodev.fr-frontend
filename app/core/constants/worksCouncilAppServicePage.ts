import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { WORKS_COUNCIL_APP_SERVICE_PAGE_EN } from '~/core/constants/worksCouncilAppService/pageContent.en'
import { WORKS_COUNCIL_APP_SERVICE_PAGE_ES } from '~/core/constants/worksCouncilAppService/pageContent.es'
import { WORKS_COUNCIL_APP_SERVICE_PAGE_FR } from '~/core/constants/worksCouncilAppService/pageContent.fr'

export const WORKS_COUNCIL_APP_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: WORKS_COUNCIL_APP_SERVICE_PAGE_FR,
  en: WORKS_COUNCIL_APP_SERVICE_PAGE_EN,
  es: WORKS_COUNCIL_APP_SERVICE_PAGE_ES,
}
