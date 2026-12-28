import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { DIGITAL_PASS_SERVICE_PAGE_EN } from '~/core/constants/digitalPassService/pageContent.en'
import { DIGITAL_PASS_SERVICE_PAGE_ES } from '~/core/constants/digitalPassService/pageContent.es'
import { DIGITAL_PASS_SERVICE_PAGE_FR } from '~/core/constants/digitalPassService/pageContent.fr'

/** Content of the "custom digital pass with QR code" service page, by language. */
export const DIGITAL_PASS_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: DIGITAL_PASS_SERVICE_PAGE_FR,
  en: DIGITAL_PASS_SERVICE_PAGE_EN,
  es: DIGITAL_PASS_SERVICE_PAGE_ES,
}
