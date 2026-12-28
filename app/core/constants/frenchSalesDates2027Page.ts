import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFrenchSalesDates2027PageContent } from '~/core/types/DibodevFrenchSalesDates2027Page'
import { FRENCH_SALES_DATES_2027_PAGE_CONTENT_EN } from '~/core/constants/frenchSalesDates2027/pageContent.en'
import { FRENCH_SALES_DATES_2027_PAGE_CONTENT_ES } from '~/core/constants/frenchSalesDates2027/pageContent.es'
import { FRENCH_SALES_DATES_2027_PAGE_CONTENT_FR } from '~/core/constants/frenchSalesDates2027/pageContent.fr'

/** Content of the 2027 French sales page in each language (dates in `frenchSalesDates2027/pageShared.ts`). */
export const FRENCH_SALES_DATES_2027_PAGES: Record<SupportedLocale, DibodevFrenchSalesDates2027PageContent> = {
  fr: FRENCH_SALES_DATES_2027_PAGE_CONTENT_FR,
  en: FRENCH_SALES_DATES_2027_PAGE_CONTENT_EN,
  es: FRENCH_SALES_DATES_2027_PAGE_CONTENT_ES,
}
