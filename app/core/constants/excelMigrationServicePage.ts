import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { EXCEL_MIGRATION_SERVICE_PAGE_EN } from '~/core/constants/excelMigrationService/pageContent.en'
import { EXCEL_MIGRATION_SERVICE_PAGE_ES } from '~/core/constants/excelMigrationService/pageContent.es'
import { EXCEL_MIGRATION_SERVICE_PAGE_FR } from '~/core/constants/excelMigrationService/pageContent.fr'

export const EXCEL_MIGRATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: EXCEL_MIGRATION_SERVICE_PAGE_FR,
  en: EXCEL_MIGRATION_SERVICE_PAGE_EN,
  es: EXCEL_MIGRATION_SERVICE_PAGE_ES,
}
