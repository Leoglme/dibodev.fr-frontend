import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { WORKFLOW_AUTOMATION_SERVICE_PAGE_EN } from '~/core/constants/workflowAutomationService/pageContent.en'
import { WORKFLOW_AUTOMATION_SERVICE_PAGE_ES } from '~/core/constants/workflowAutomationService/pageContent.es'
import { WORKFLOW_AUTOMATION_SERVICE_PAGE_FR } from '~/core/constants/workflowAutomationService/pageContent.fr'

/** Content of the n8n and Make automation service page, by language. */
export const WORKFLOW_AUTOMATION_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: WORKFLOW_AUTOMATION_SERVICE_PAGE_FR,
  en: WORKFLOW_AUTOMATION_SERVICE_PAGE_EN,
  es: WORKFLOW_AUTOMATION_SERVICE_PAGE_ES,
}
