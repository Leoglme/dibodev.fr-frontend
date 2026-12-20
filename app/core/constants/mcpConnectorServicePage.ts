import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { MCP_CONNECTOR_SERVICE_PAGE_EN } from '~/core/constants/mcpConnectorService/pageContent.en'
import { MCP_CONNECTOR_SERVICE_PAGE_ES } from '~/core/constants/mcpConnectorService/pageContent.es'
import { MCP_CONNECTOR_SERVICE_PAGE_FR } from '~/core/constants/mcpConnectorService/pageContent.fr'

export const MCP_CONNECTOR_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: MCP_CONNECTOR_SERVICE_PAGE_FR,
  en: MCP_CONNECTOR_SERVICE_PAGE_EN,
  es: MCP_CONNECTOR_SERVICE_PAGE_ES,
}
