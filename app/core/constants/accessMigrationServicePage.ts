import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { ACCESS_MIGRATION_SERVICE_PAGE_EN } from '~/core/constants/accessMigrationService/pageContent.en'
import { ACCESS_MIGRATION_SERVICE_PAGE_ES } from '~/core/constants/accessMigrationService/pageContent.es'
import { ACCESS_MIGRATION_SERVICE_PAGE_FR } from '~/core/constants/accessMigrationService/pageContent.fr'

export const ACCESS_MIGRATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: ACCESS_MIGRATION_SERVICE_PAGE_FR,
  en: ACCESS_MIGRATION_SERVICE_PAGE_EN,
  es: ACCESS_MIGRATION_SERVICE_PAGE_ES,
}
