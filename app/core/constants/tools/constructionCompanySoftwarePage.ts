import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import { CONSTRUCTION_COMPANY_PAGE_CONTENT_EN } from '~/core/constants/tools/constructionCompanySoftware/pageContent.en'
import { CONSTRUCTION_COMPANY_PAGE_CONTENT_ES } from '~/core/constants/tools/constructionCompanySoftware/pageContent.es'
import { CONSTRUCTION_COMPANY_PAGE_CONTENT_FR } from '~/core/constants/tools/constructionCompanySoftware/pageContent.fr'

/** Content of the construction company software page in each language (shared values in `constructionCompanySoftware/pageShared.ts`). */
export const CONSTRUCTION_COMPANY_SOFTWARE_PAGES: Record<SupportedLocale, DibodevSoftwareToolPageContent> = {
  fr: CONSTRUCTION_COMPANY_PAGE_CONTENT_FR,
  en: CONSTRUCTION_COMPANY_PAGE_CONTENT_EN,
  es: CONSTRUCTION_COMPANY_PAGE_CONTENT_ES,
}
