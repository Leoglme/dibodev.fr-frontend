import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { EMAIL_DELIVERABILITY_SERVICE_PAGE_EN } from '~/core/constants/emailDeliverabilityService/pageContent.en'
import { EMAIL_DELIVERABILITY_SERVICE_PAGE_ES } from '~/core/constants/emailDeliverabilityService/pageContent.es'
import { EMAIL_DELIVERABILITY_SERVICE_PAGE_FR } from '~/core/constants/emailDeliverabilityService/pageContent.fr'

export const EMAIL_DELIVERABILITY_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: EMAIL_DELIVERABILITY_SERVICE_PAGE_FR,
  en: EMAIL_DELIVERABILITY_SERVICE_PAGE_EN,
  es: EMAIL_DELIVERABILITY_SERVICE_PAGE_ES,
}
