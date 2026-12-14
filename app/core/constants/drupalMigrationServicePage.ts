import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { DRUPAL_MIGRATION_SERVICE_PAGE_EN } from '~/core/constants/drupalMigrationService/pageContent.en'
import { DRUPAL_MIGRATION_SERVICE_PAGE_ES } from '~/core/constants/drupalMigrationService/pageContent.es'
import { DRUPAL_MIGRATION_SERVICE_PAGE_FR } from '~/core/constants/drupalMigrationService/pageContent.fr'

/** Content of the Drupal 7 end-of-life migration service page by locale. */
export const DRUPAL_MIGRATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: DRUPAL_MIGRATION_SERVICE_PAGE_FR,
  en: DRUPAL_MIGRATION_SERVICE_PAGE_EN,
  es: DRUPAL_MIGRATION_SERVICE_PAGE_ES,
}
