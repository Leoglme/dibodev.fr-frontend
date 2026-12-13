import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import { RESTAURANT_PAGE_CONTENT_EN } from '~/core/constants/tools/restaurantSoftware/pageContent.en'
import { RESTAURANT_PAGE_CONTENT_ES } from '~/core/constants/tools/restaurantSoftware/pageContent.es'
import { RESTAURANT_PAGE_CONTENT_FR } from '~/core/constants/tools/restaurantSoftware/pageContent.fr'

/** Content of the restaurant software page in each language (shared values in `restaurantSoftware/pageShared.ts`). */
export const RESTAURANT_SOFTWARE_PAGES: Record<SupportedLocale, DibodevSoftwareToolPageContent> = {
  fr: RESTAURANT_PAGE_CONTENT_FR,
  en: RESTAURANT_PAGE_CONTENT_EN,
  es: RESTAURANT_PAGE_CONTENT_ES,
}
