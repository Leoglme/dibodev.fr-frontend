import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import { LODGING_PAGE_CONTENT_EN } from '~/core/constants/tools/lodgingSoftware/pageContent.en'
import { LODGING_PAGE_CONTENT_ES } from '~/core/constants/tools/lodgingSoftware/pageContent.es'
import { LODGING_PAGE_CONTENT_FR } from '~/core/constants/tools/lodgingSoftware/pageContent.fr'

/** Content of the holiday rental, guest room and small hotel software page in each language (shared values in `lodgingSoftware/pageShared.ts`). */
export const LODGING_SOFTWARE_PAGES: Record<SupportedLocale, DibodevSoftwareToolPageContent> = {
  fr: LODGING_PAGE_CONTENT_FR,
  en: LODGING_PAGE_CONTENT_EN,
  es: LODGING_PAGE_CONTENT_ES,
}
