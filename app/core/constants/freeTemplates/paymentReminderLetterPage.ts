import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { PAYMENT_REMINDER_LETTER_TEMPLATE_CONTENT_EN } from '~/core/constants/freeTemplates/paymentReminderLetter/pageContent.en'
import { PAYMENT_REMINDER_LETTER_TEMPLATE_CONTENT_ES } from '~/core/constants/freeTemplates/paymentReminderLetter/pageContent.es'
import { PAYMENT_REMINDER_LETTER_TEMPLATE_CONTENT_FR } from '~/core/constants/freeTemplates/paymentReminderLetter/pageContent.fr'

/** Content of the unpaid invoice reminder letters and payment follow-up template page in each language (shared values in `paymentReminderLetter/pageShared.ts`). */
export const PAYMENT_REMINDER_LETTER_TEMPLATE_PAGES: Record<SupportedLocale, DibodevFreeTemplatePageContent> = {
  fr: PAYMENT_REMINDER_LETTER_TEMPLATE_CONTENT_FR,
  en: PAYMENT_REMINDER_LETTER_TEMPLATE_CONTENT_EN,
  es: PAYMENT_REMINDER_LETTER_TEMPLATE_CONTENT_ES,
}
