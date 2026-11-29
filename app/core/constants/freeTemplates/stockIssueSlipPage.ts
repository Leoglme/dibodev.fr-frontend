import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { STOCK_ISSUE_SLIP_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/stockIssueSlip/pageContent.en'
import { STOCK_ISSUE_SLIP_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/stockIssueSlip/pageContent.es'
import { STOCK_ISSUE_SLIP_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/stockIssueSlip/pageContent.fr'

/** Content of the stock issue slip and equipment sign-out slip template page in each language (shared values in `stockIssueSlip/pageShared.ts`). */
export const STOCK_ISSUE_SLIP_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: STOCK_ISSUE_SLIP_TEMPLATE_CONTENT_FR,
  en: STOCK_ISSUE_SLIP_TEMPLATE_CONTENT_EN,
  es: STOCK_ISSUE_SLIP_TEMPLATE_CONTENT_ES,
}
