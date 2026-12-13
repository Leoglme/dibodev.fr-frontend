import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { SEASONAL_RENTAL_AGREEMENT_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/seasonalRentalAgreement/pageContent.en'
import { SEASONAL_RENTAL_AGREEMENT_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/seasonalRentalAgreement/pageContent.es'
import { SEASONAL_RENTAL_AGREEMENT_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/seasonalRentalAgreement/pageContent.fr'

/** Content of the seasonal rental agreement template page in each language (shared values in `seasonalRentalAgreement/pageShared.ts`). */
export const SEASONAL_RENTAL_AGREEMENT_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_CONTENT_FR,
  en: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_CONTENT_EN,
  es: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_CONTENT_ES,
}
