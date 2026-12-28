import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { VENUE_BOOKING_TOOL_SERVICE_PAGE_EN } from '~/core/constants/venueBookingToolService/pageContent.en'
import { VENUE_BOOKING_TOOL_SERVICE_PAGE_ES } from '~/core/constants/venueBookingToolService/pageContent.es'
import { VENUE_BOOKING_TOOL_SERVICE_PAGE_FR } from '~/core/constants/venueBookingToolService/pageContent.fr'

export const VENUE_BOOKING_TOOL_SERVICE_PAGES: Record<SupportedLocale, DibodevUpdateServicePageContent> = {
  fr: VENUE_BOOKING_TOOL_SERVICE_PAGE_FR,
  en: VENUE_BOOKING_TOOL_SERVICE_PAGE_EN,
  es: VENUE_BOOKING_TOOL_SERVICE_PAGE_ES,
}
