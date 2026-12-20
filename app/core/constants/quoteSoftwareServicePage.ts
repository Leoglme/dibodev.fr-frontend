import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { QUOTE_SOFTWARE_SERVICE_PAGE_EN } from '~/core/constants/quoteSoftwareService/pageContent.en'
import { QUOTE_SOFTWARE_SERVICE_PAGE_ES } from '~/core/constants/quoteSoftwareService/pageContent.es'
import { QUOTE_SOFTWARE_SERVICE_PAGE_FR } from '~/core/constants/quoteSoftwareService/pageContent.fr'

/** Content of the custom quoting software page in each language. */
export const QUOTE_SOFTWARE_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: QUOTE_SOFTWARE_SERVICE_PAGE_FR,
  en: QUOTE_SOFTWARE_SERVICE_PAGE_EN,
  es: QUOTE_SOFTWARE_SERVICE_PAGE_ES,
}
