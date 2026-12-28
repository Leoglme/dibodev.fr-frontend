import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevDigitalDeadlines2027PageContent } from '~/core/types/DibodevDigitalDeadlines2027Page'
import { DIGITAL_DEADLINES_2027_PAGE_CONTENT_EN } from '~/core/constants/digitalDeadlines2027/pageContent.en'
import { DIGITAL_DEADLINES_2027_PAGE_CONTENT_ES } from '~/core/constants/digitalDeadlines2027/pageContent.es'
import { DIGITAL_DEADLINES_2027_PAGE_CONTENT_FR } from '~/core/constants/digitalDeadlines2027/pageContent.fr'

/** Content of the 2027 digital deadlines page in each language (dates in `digitalDeadlines2027/pageShared.ts`). */
export const DIGITAL_DEADLINES_2027_PAGES: Record<SupportedLocale, DibodevDigitalDeadlines2027PageContent> = {
  fr: DIGITAL_DEADLINES_2027_PAGE_CONTENT_FR,
  en: DIGITAL_DEADLINES_2027_PAGE_CONTENT_EN,
  es: DIGITAL_DEADLINES_2027_PAGE_CONTENT_ES,
}
