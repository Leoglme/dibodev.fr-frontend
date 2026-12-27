import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevPublicHolidays2027PageContent } from '~/core/types/DibodevPublicHolidays2027Page'
import { PUBLIC_HOLIDAYS_2027_PAGE_CONTENT_EN } from '~/core/constants/publicHolidays2027/pageContent.en'
import { PUBLIC_HOLIDAYS_2027_PAGE_CONTENT_ES } from '~/core/constants/publicHolidays2027/pageContent.es'
import { PUBLIC_HOLIDAYS_2027_PAGE_CONTENT_FR } from '~/core/constants/publicHolidays2027/pageContent.fr'

/** Content of the 2027 public holidays page in each language (dates in `publicHolidays2027/pageShared.ts`). */
export const PUBLIC_HOLIDAYS_2027_PAGES: Record<SupportedLocale, DibodevPublicHolidays2027PageContent> = {
  fr: PUBLIC_HOLIDAYS_2027_PAGE_CONTENT_FR,
  en: PUBLIC_HOLIDAYS_2027_PAGE_CONTENT_EN,
  es: PUBLIC_HOLIDAYS_2027_PAGE_CONTENT_ES,
}
