import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { POWER_APPS_COMPARISON_PAGE_EN } from '~/core/constants/powerAppsComparison/pageContent.en'
import { POWER_APPS_COMPARISON_PAGE_ES } from '~/core/constants/powerAppsComparison/pageContent.es'
import { POWER_APPS_COMPARISON_PAGE_FR } from '~/core/constants/powerAppsComparison/pageContent.fr'

/** Content of the Power Apps or custom web app comparison page, by language. */
export const POWER_APPS_COMPARISON_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: POWER_APPS_COMPARISON_PAGE_FR,
  en: POWER_APPS_COMPARISON_PAGE_EN,
  es: POWER_APPS_COMPARISON_PAGE_ES,
}
