import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { WORDPRESS_WHITE_SCREEN_SERVICE_PAGE_EN } from '~/core/constants/wordpressWhiteScreenService/pageContent.en'
import { WORDPRESS_WHITE_SCREEN_SERVICE_PAGE_ES } from '~/core/constants/wordpressWhiteScreenService/pageContent.es'
import { WORDPRESS_WHITE_SCREEN_SERVICE_PAGE_FR } from '~/core/constants/wordpressWhiteScreenService/pageContent.fr'

export const WORDPRESS_WHITE_SCREEN_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: WORDPRESS_WHITE_SCREEN_SERVICE_PAGE_FR,
  en: WORDPRESS_WHITE_SCREEN_SERVICE_PAGE_EN,
  es: WORDPRESS_WHITE_SCREEN_SERVICE_PAGE_ES,
}
