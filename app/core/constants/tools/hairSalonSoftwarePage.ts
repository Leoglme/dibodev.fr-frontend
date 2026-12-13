import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import { HAIR_SALON_PAGE_CONTENT_EN } from '~/core/constants/tools/hairSalonSoftware/pageContent.en'
import { HAIR_SALON_PAGE_CONTENT_ES } from '~/core/constants/tools/hairSalonSoftware/pageContent.es'
import { HAIR_SALON_PAGE_CONTENT_FR } from '~/core/constants/tools/hairSalonSoftware/pageContent.fr'

/** Content of the hair salon and beauty institute software page in each language (shared values in `hairSalonSoftware/pageShared.ts`). */
export const HAIR_SALON_SOFTWARE_PAGES: Record<SupportedLocale, DibodevSoftwareToolPageContent> = {
  fr: HAIR_SALON_PAGE_CONTENT_FR,
  en: HAIR_SALON_PAGE_CONTENT_EN,
  es: HAIR_SALON_PAGE_CONTENT_ES,
}
