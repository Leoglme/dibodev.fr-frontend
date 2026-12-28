import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { DESKTOP_SOFTWARE_SERVICE_PAGE_EN } from '~/core/constants/desktopSoftwareService/pageContent.en'
import { DESKTOP_SOFTWARE_SERVICE_PAGE_ES } from '~/core/constants/desktopSoftwareService/pageContent.es'
import { DESKTOP_SOFTWARE_SERVICE_PAGE_FR } from '~/core/constants/desktopSoftwareService/pageContent.fr'

export const DESKTOP_SOFTWARE_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: DESKTOP_SOFTWARE_SERVICE_PAGE_FR,
  en: DESKTOP_SOFTWARE_SERVICE_PAGE_EN,
  es: DESKTOP_SOFTWARE_SERVICE_PAGE_ES,
}
