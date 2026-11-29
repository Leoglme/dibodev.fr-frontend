import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { HACKED_WORDPRESS_SERVICE_PAGE_EN } from '~/core/constants/hackedWordpressService/pageContent.en'
import { HACKED_WORDPRESS_SERVICE_PAGE_ES } from '~/core/constants/hackedWordpressService/pageContent.es'
import { HACKED_WORDPRESS_SERVICE_PAGE_FR } from '~/core/constants/hackedWordpressService/pageContent.fr'

export const HACKED_WORDPRESS_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: HACKED_WORDPRESS_SERVICE_PAGE_FR,
  en: HACKED_WORDPRESS_SERVICE_PAGE_EN,
  es: HACKED_WORDPRESS_SERVICE_PAGE_ES,
}
