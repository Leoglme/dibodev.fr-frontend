import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { WINDEV_MIGRATION_SERVICE_PAGE_EN } from '~/core/constants/windevMigrationService/pageContent.en'
import { WINDEV_MIGRATION_SERVICE_PAGE_ES } from '~/core/constants/windevMigrationService/pageContent.es'
import { WINDEV_MIGRATION_SERVICE_PAGE_FR } from '~/core/constants/windevMigrationService/pageContent.fr'

/** Content of the WinDev migration service page, by language. */
export const WINDEV_MIGRATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: WINDEV_MIGRATION_SERVICE_PAGE_FR,
  en: WINDEV_MIGRATION_SERVICE_PAGE_EN,
  es: WINDEV_MIGRATION_SERVICE_PAGE_ES,
}
