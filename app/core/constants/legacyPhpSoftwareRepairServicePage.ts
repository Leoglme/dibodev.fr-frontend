import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGE_EN } from '~/core/constants/legacyPhpSoftwareRepairService/pageContent.en'
import { LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGE_ES } from '~/core/constants/legacyPhpSoftwareRepairService/pageContent.es'
import { LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGE_FR } from '~/core/constants/legacyPhpSoftwareRepairService/pageContent.fr'

/** Content of the legacy PHP software repair service page by locale. */
export const LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGE_FR,
  en: LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGE_EN,
  es: LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGE_ES,
}
