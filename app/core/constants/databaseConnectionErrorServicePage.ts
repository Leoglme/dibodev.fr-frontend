import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { DATABASE_CONNECTION_ERROR_SERVICE_PAGE_EN } from '~/core/constants/databaseConnectionErrorService/pageContent.en'
import { DATABASE_CONNECTION_ERROR_SERVICE_PAGE_ES } from '~/core/constants/databaseConnectionErrorService/pageContent.es'
import { DATABASE_CONNECTION_ERROR_SERVICE_PAGE_FR } from '~/core/constants/databaseConnectionErrorService/pageContent.fr'

export const DATABASE_CONNECTION_ERROR_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: DATABASE_CONNECTION_ERROR_SERVICE_PAGE_FR,
  en: DATABASE_CONNECTION_ERROR_SERVICE_PAGE_EN,
  es: DATABASE_CONNECTION_ERROR_SERVICE_PAGE_ES,
}
