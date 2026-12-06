import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import { TIME_TRACKING_PAGE_CONTENT_EN } from '~/core/constants/tools/timeTrackingSoftware/pageContent.en'
import { TIME_TRACKING_PAGE_CONTENT_ES } from '~/core/constants/tools/timeTrackingSoftware/pageContent.es'
import { TIME_TRACKING_PAGE_CONTENT_FR } from '~/core/constants/tools/timeTrackingSoftware/pageContent.fr'

/** Content of the time tracking and scheduling software page in each language (shared values in `timeTrackingSoftware/pageShared.ts`). */
export const TIME_TRACKING_SOFTWARE_PAGES: Record<SupportedLocale, DibodevSoftwareToolPageContent> = {
  fr: TIME_TRACKING_PAGE_CONTENT_FR,
  en: TIME_TRACKING_PAGE_CONTENT_EN,
  es: TIME_TRACKING_PAGE_CONTENT_ES,
}
