import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevWeekNumbers2027PageContent } from '~/core/types/DibodevWeekNumbers2027Page'
import { WEEK_NUMBERS_2027_PAGE_CONTENT_EN } from '~/core/constants/weekNumbers2027/pageContent.en'
import { WEEK_NUMBERS_2027_PAGE_CONTENT_ES } from '~/core/constants/weekNumbers2027/pageContent.es'
import { WEEK_NUMBERS_2027_PAGE_CONTENT_FR } from '~/core/constants/weekNumbers2027/pageContent.fr'

/** Content of the 2027 week numbers page in each language (weeks in `weekNumbers2027/pageShared.ts`). */
export const WEEK_NUMBERS_2027_PAGES: Record<SupportedLocale, DibodevWeekNumbers2027PageContent> = {
  fr: WEEK_NUMBERS_2027_PAGE_CONTENT_FR,
  en: WEEK_NUMBERS_2027_PAGE_CONTENT_EN,
  es: WEEK_NUMBERS_2027_PAGE_CONTENT_ES,
}
