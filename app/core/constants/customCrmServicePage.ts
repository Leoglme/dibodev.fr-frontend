import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { CUSTOM_CRM_SERVICE_PAGE_EN } from '~/core/constants/customCrmService/pageContent.en'
import { CUSTOM_CRM_SERVICE_PAGE_ES } from '~/core/constants/customCrmService/pageContent.es'
import { CUSTOM_CRM_SERVICE_PAGE_FR } from '~/core/constants/customCrmService/pageContent.fr'

/** Content of the custom CRM service page, by language. */
export const CUSTOM_CRM_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: CUSTOM_CRM_SERVICE_PAGE_FR,
  en: CUSTOM_CRM_SERVICE_PAGE_EN,
  es: CUSTOM_CRM_SERVICE_PAGE_ES,
}
