import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevSoftwareEndOfLifeCalendarPageContent } from '~/core/types/DibodevSoftwareEndOfLifeCalendarPage'
import { SOFTWARE_END_OF_LIFE_CALENDAR_PAGE_CONTENT_EN } from '~/core/constants/softwareEndOfLifeCalendar/pageContent.en'
import { SOFTWARE_END_OF_LIFE_CALENDAR_PAGE_CONTENT_ES } from '~/core/constants/softwareEndOfLifeCalendar/pageContent.es'
import { SOFTWARE_END_OF_LIFE_CALENDAR_PAGE_CONTENT_FR } from '~/core/constants/softwareEndOfLifeCalendar/pageContent.fr'

/** Content of the software end-of-life calendar page in each language (shared values in `softwareEndOfLifeCalendar/pageShared.ts`). */
export const SOFTWARE_END_OF_LIFE_CALENDAR_PAGES: Record<SupportedLocale, DibodevSoftwareEndOfLifeCalendarPageContent> =
  {
    fr: SOFTWARE_END_OF_LIFE_CALENDAR_PAGE_CONTENT_FR,
    en: SOFTWARE_END_OF_LIFE_CALENDAR_PAGE_CONTENT_EN,
    es: SOFTWARE_END_OF_LIFE_CALENDAR_PAGE_CONTENT_ES,
  }
