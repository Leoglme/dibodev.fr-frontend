import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { SAAS_MVP_DEVELOPMENT_SERVICE_PAGE_EN } from '~/core/constants/saasMvpDevelopmentService/pageContent.en'
import { SAAS_MVP_DEVELOPMENT_SERVICE_PAGE_ES } from '~/core/constants/saasMvpDevelopmentService/pageContent.es'
import { SAAS_MVP_DEVELOPMENT_SERVICE_PAGE_FR } from '~/core/constants/saasMvpDevelopmentService/pageContent.fr'

export const SAAS_MVP_DEVELOPMENT_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: SAAS_MVP_DEVELOPMENT_SERVICE_PAGE_FR,
  en: SAAS_MVP_DEVELOPMENT_SERVICE_PAGE_EN,
  es: SAAS_MVP_DEVELOPMENT_SERVICE_PAGE_ES,
}
