import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { PRESTASHOP_UPDATE_SERVICE_PAGE_EN } from '~/core/constants/prestashopUpdateService/pageContent.en'
import { PRESTASHOP_UPDATE_SERVICE_PAGE_ES } from '~/core/constants/prestashopUpdateService/pageContent.es'
import { PRESTASHOP_UPDATE_SERVICE_PAGE_FR } from '~/core/constants/prestashopUpdateService/pageContent.fr'

/** Content of the PrestaShop 1.7 upgrade service page by locale. */
export const PRESTASHOP_UPDATE_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: PRESTASHOP_UPDATE_SERVICE_PAGE_FR,
  en: PRESTASHOP_UPDATE_SERVICE_PAGE_EN,
  es: PRESTASHOP_UPDATE_SERVICE_PAGE_ES,
}
