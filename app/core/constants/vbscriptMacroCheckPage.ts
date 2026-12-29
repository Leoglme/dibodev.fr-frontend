import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevVbscriptMacroCheckPageContent } from '~/core/types/DibodevVbscriptMacroCheckPage'
import { VBSCRIPT_MACRO_CHECK_PAGE_EN } from '~/core/constants/vbscriptMacroCheck/pageContent.en'
import { VBSCRIPT_MACRO_CHECK_PAGE_ES } from '~/core/constants/vbscriptMacroCheck/pageContent.es'
import { VBSCRIPT_MACRO_CHECK_PAGE_FR } from '~/core/constants/vbscriptMacroCheck/pageContent.fr'

export const VBSCRIPT_MACRO_CHECK_PAGES: Record<SupportedLocale, DibodevVbscriptMacroCheckPageContent> = {
  fr: VBSCRIPT_MACRO_CHECK_PAGE_FR,
  en: VBSCRIPT_MACRO_CHECK_PAGE_EN,
  es: VBSCRIPT_MACRO_CHECK_PAGE_ES,
}
