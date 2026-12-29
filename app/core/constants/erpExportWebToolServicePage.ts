import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { ERP_EXPORT_WEB_TOOL_SERVICE_PAGE_EN } from '~/core/constants/erpExportWebToolService/pageContent.en'
import { ERP_EXPORT_WEB_TOOL_SERVICE_PAGE_ES } from '~/core/constants/erpExportWebToolService/pageContent.es'
import { ERP_EXPORT_WEB_TOOL_SERVICE_PAGE_FR } from '~/core/constants/erpExportWebToolService/pageContent.fr'

/** Content of the page on a web tool built from Sage 100, EBP or ERP exports, by language. */
export const ERP_EXPORT_WEB_TOOL_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: ERP_EXPORT_WEB_TOOL_SERVICE_PAGE_FR,
  en: ERP_EXPORT_WEB_TOOL_SERVICE_PAGE_EN,
  es: ERP_EXPORT_WEB_TOOL_SERVICE_PAGE_ES,
}
