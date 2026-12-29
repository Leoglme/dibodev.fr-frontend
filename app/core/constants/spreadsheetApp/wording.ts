import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type {
  DibodevSpreadsheetAppWording,
  DibodevSpreadsheetDemoSectionWording,
} from '~/core/types/DibodevSpreadsheetApp'
import {
  SPREADSHEET_APP_WORDING_EN,
  SPREADSHEET_DEMO_SECTION_WORDING_EN,
} from '~/core/constants/spreadsheetApp/wording.en'
import {
  SPREADSHEET_APP_WORDING_ES,
  SPREADSHEET_DEMO_SECTION_WORDING_ES,
} from '~/core/constants/spreadsheetApp/wording.es'
import {
  SPREADSHEET_APP_WORDING_FR,
  SPREADSHEET_DEMO_SECTION_WORDING_FR,
} from '~/core/constants/spreadsheetApp/wording.fr'
import { NBSP } from '~/core/constants/typography'

/** Day the examples are dated from in the page sent by the server; the browser replaces it with the visitor's own day. */
export const SPREADSHEET_DEMO_REFERENCE_DATE: string = '2026-12-29'

/** When the follow-ups already in the examples were noted. */
export const SPREADSHEET_DEMO_TIME_LABELS: Record<SupportedLocale, string> = {
  fr: `hier à 16${NBSP}h${NBSP}40`,
  en: 'yesterday at 16:40',
  es: 'ayer a las 16:40',
}

export const SPREADSHEET_APP_WORDINGS: Record<SupportedLocale, DibodevSpreadsheetAppWording> = {
  fr: SPREADSHEET_APP_WORDING_FR,
  en: SPREADSHEET_APP_WORDING_EN,
  es: SPREADSHEET_APP_WORDING_ES,
}

export const SPREADSHEET_DEMO_SECTION_WORDINGS: Record<SupportedLocale, DibodevSpreadsheetDemoSectionWording> = {
  fr: SPREADSHEET_DEMO_SECTION_WORDING_FR,
  en: SPREADSHEET_DEMO_SECTION_WORDING_EN,
  es: SPREADSHEET_DEMO_SECTION_WORDING_ES,
}
