import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { WEB_AGENCY_PARTNER_SERVICE_PAGE_EN } from '~/core/constants/webAgencyPartnerService/pageContent.en'
import { WEB_AGENCY_PARTNER_SERVICE_PAGE_ES } from '~/core/constants/webAgencyPartnerService/pageContent.es'
import { WEB_AGENCY_PARTNER_SERVICE_PAGE_FR } from '~/core/constants/webAgencyPartnerService/pageContent.fr'

/** Content of the page for webmasters and web agencies by locale. */
export const WEB_AGENCY_PARTNER_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: WEB_AGENCY_PARTNER_SERVICE_PAGE_FR,
  en: WEB_AGENCY_PARTNER_SERVICE_PAGE_EN,
  es: WEB_AGENCY_PARTNER_SERVICE_PAGE_ES,
}
