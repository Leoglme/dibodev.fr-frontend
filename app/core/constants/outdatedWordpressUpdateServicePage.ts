import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGE_EN } from '~/core/constants/outdatedWordpressUpdateService/pageContent.en'
import { OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGE_ES } from '~/core/constants/outdatedWordpressUpdateService/pageContent.es'
import { OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGE_FR } from '~/core/constants/outdatedWordpressUpdateService/pageContent.fr'

export const OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGE_FR,
  en: OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGE_EN,
  es: OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGE_ES,
}
