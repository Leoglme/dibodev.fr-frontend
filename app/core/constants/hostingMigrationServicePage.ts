import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { HOSTING_MIGRATION_SERVICE_PAGE_EN } from '~/core/constants/hostingMigrationService/pageContent.en'
import { HOSTING_MIGRATION_SERVICE_PAGE_ES } from '~/core/constants/hostingMigrationService/pageContent.es'
import { HOSTING_MIGRATION_SERVICE_PAGE_FR } from '~/core/constants/hostingMigrationService/pageContent.fr'

export const HOSTING_MIGRATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: HOSTING_MIGRATION_SERVICE_PAGE_FR,
  en: HOSTING_MIGRATION_SERVICE_PAGE_EN,
  es: HOSTING_MIGRATION_SERVICE_PAGE_ES,
}
