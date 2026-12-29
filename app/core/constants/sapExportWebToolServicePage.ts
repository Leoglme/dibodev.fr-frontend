import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { SAP_EXPORT_WEB_TOOL_SERVICE_PAGE_EN } from '~/core/constants/sapExportWebToolService/pageContent.en'
import { SAP_EXPORT_WEB_TOOL_SERVICE_PAGE_ES } from '~/core/constants/sapExportWebToolService/pageContent.es'
import { SAP_EXPORT_WEB_TOOL_SERVICE_PAGE_FR } from '~/core/constants/sapExportWebToolService/pageContent.fr'

/** Content of the SAP export web tool service page, by language. */
export const SAP_EXPORT_WEB_TOOL_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: SAP_EXPORT_WEB_TOOL_SERVICE_PAGE_FR,
  en: SAP_EXPORT_WEB_TOOL_SERVICE_PAGE_EN,
  es: SAP_EXPORT_WEB_TOOL_SERVICE_PAGE_ES,
}
