import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevSpreadsheetAppPreviewPageContent } from '~/core/types/DibodevSpreadsheetAppPreviewPage'
import { SPREADSHEET_APP_PREVIEW_PAGE_EN } from '~/core/constants/spreadsheetAppPreview/pageContent.en'
import { SPREADSHEET_APP_PREVIEW_PAGE_ES } from '~/core/constants/spreadsheetAppPreview/pageContent.es'
import { SPREADSHEET_APP_PREVIEW_PAGE_FR } from '~/core/constants/spreadsheetAppPreview/pageContent.fr'

export const SPREADSHEET_APP_PREVIEW_PAGES: Record<SupportedLocale, DibodevSpreadsheetAppPreviewPageContent> = {
  fr: SPREADSHEET_APP_PREVIEW_PAGE_FR,
  en: SPREADSHEET_APP_PREVIEW_PAGE_EN,
  es: SPREADSHEET_APP_PREVIEW_PAGE_ES,
}
