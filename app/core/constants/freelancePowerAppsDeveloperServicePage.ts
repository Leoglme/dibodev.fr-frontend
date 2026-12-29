import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGE_EN } from '~/core/constants/freelancePowerAppsDeveloperService/pageContent.en'
import { FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGE_ES } from '~/core/constants/freelancePowerAppsDeveloperService/pageContent.es'
import { FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGE_FR } from '~/core/constants/freelancePowerAppsDeveloperService/pageContent.fr'

/** Content of the freelance Power Apps developer service page, by language. */
export const FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGE_FR,
  en: FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGE_EN,
  es: FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGE_ES,
}
