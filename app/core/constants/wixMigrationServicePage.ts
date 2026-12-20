import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { WIX_MIGRATION_SERVICE_PAGE_EN } from '~/core/constants/wixMigrationService/pageContent.en'
import { WIX_MIGRATION_SERVICE_PAGE_ES } from '~/core/constants/wixMigrationService/pageContent.es'
import { WIX_MIGRATION_SERVICE_PAGE_FR } from '~/core/constants/wixMigrationService/pageContent.fr'

/** Content of the Wix migration service page in each language. */
export const WIX_MIGRATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: WIX_MIGRATION_SERVICE_PAGE_FR,
  en: WIX_MIGRATION_SERVICE_PAGE_EN,
  es: WIX_MIGRATION_SERVICE_PAGE_ES,
}
