import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { CONTACT_FORM_REPAIR_SERVICE_PAGE_EN } from '~/core/constants/contactFormRepairService/pageContent.en'
import { CONTACT_FORM_REPAIR_SERVICE_PAGE_ES } from '~/core/constants/contactFormRepairService/pageContent.es'
import { CONTACT_FORM_REPAIR_SERVICE_PAGE_FR } from '~/core/constants/contactFormRepairService/pageContent.fr'

export const CONTACT_FORM_REPAIR_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: CONTACT_FORM_REPAIR_SERVICE_PAGE_FR,
  en: CONTACT_FORM_REPAIR_SERVICE_PAGE_EN,
  es: CONTACT_FORM_REPAIR_SERVICE_PAGE_ES,
}
