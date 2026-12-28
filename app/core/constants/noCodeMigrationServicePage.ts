import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NO_CODE_MIGRATION_SERVICE_PAGE_EN } from '~/core/constants/noCodeMigrationService/pageContent.en'
import { NO_CODE_MIGRATION_SERVICE_PAGE_ES } from '~/core/constants/noCodeMigrationService/pageContent.es'
import { NO_CODE_MIGRATION_SERVICE_PAGE_FR } from '~/core/constants/noCodeMigrationService/pageContent.fr'

export const NO_CODE_MIGRATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: NO_CODE_MIGRATION_SERVICE_PAGE_FR,
  en: NO_CODE_MIGRATION_SERVICE_PAGE_EN,
  es: NO_CODE_MIGRATION_SERVICE_PAGE_ES,
}
