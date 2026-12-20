import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGE_EN } from '~/core/constants/woocommercePhpUpdateService/pageContent.en'
import { WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGE_ES } from '~/core/constants/woocommercePhpUpdateService/pageContent.es'
import { WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGE_FR } from '~/core/constants/woocommercePhpUpdateService/pageContent.fr'

/** Content of the WooCommerce PHP update service page by locale. */
export const WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGE_FR,
  en: WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGE_EN,
  es: WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGE_ES,
}
