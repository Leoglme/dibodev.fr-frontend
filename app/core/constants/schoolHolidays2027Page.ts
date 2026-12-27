import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevSchoolHolidays2027PageContent } from '~/core/types/DibodevSchoolHolidays2027Page'
import { SCHOOL_HOLIDAYS_2027_PAGE_CONTENT_EN } from '~/core/constants/schoolHolidays2027/pageContent.en'
import { SCHOOL_HOLIDAYS_2027_PAGE_CONTENT_ES } from '~/core/constants/schoolHolidays2027/pageContent.es'
import { SCHOOL_HOLIDAYS_2027_PAGE_CONTENT_FR } from '~/core/constants/schoolHolidays2027/pageContent.fr'

/** Content of the 2027 school holidays page in each language (dates in `schoolHolidays2027/pageShared.ts`). */
export const SCHOOL_HOLIDAYS_2027_PAGES: Record<SupportedLocale, DibodevSchoolHolidays2027PageContent> = {
  fr: SCHOOL_HOLIDAYS_2027_PAGE_CONTENT_FR,
  en: SCHOOL_HOLIDAYS_2027_PAGE_CONTENT_EN,
  es: SCHOOL_HOLIDAYS_2027_PAGE_CONTENT_ES,
}
