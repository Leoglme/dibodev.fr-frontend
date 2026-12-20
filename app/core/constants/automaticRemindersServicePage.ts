import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { AUTOMATIC_REMINDERS_SERVICE_PAGE_EN } from '~/core/constants/automaticRemindersService/pageContent.en'
import { AUTOMATIC_REMINDERS_SERVICE_PAGE_ES } from '~/core/constants/automaticRemindersService/pageContent.es'
import { AUTOMATIC_REMINDERS_SERVICE_PAGE_FR } from '~/core/constants/automaticRemindersService/pageContent.fr'

export const AUTOMATIC_REMINDERS_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: AUTOMATIC_REMINDERS_SERVICE_PAGE_FR,
  en: AUTOMATIC_REMINDERS_SERVICE_PAGE_EN,
  es: AUTOMATIC_REMINDERS_SERVICE_PAGE_ES,
}
