import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const PAYMENT_REMINDER_LETTER_TEMPLATE_UPDATED_AT: string = '2026-11-29'

export const PAYMENT_REMINDER_LETTER_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-payment-reminder-letter'

/** Free unpaid invoice reminder letters (courteous reminder, firm reminder) and formal notice to pay, in French only. */
export const PAYMENT_REMINDER_LETTER_TEMPLATE_PDF_PATH: string =
  '/modeles/lettres-de-relance-facture-impayee-suivi-des-reglements.pdf'

/** Excel version: payment follow-up per invoice (days late, reminder level, next action), customers to chase sorted by delay, aged debt summary. */
export const PAYMENT_REMINDER_LETTER_TEMPLATE_XLSX_PATH: string =
  '/modeles/lettres-de-relance-facture-impayee-suivi-des-reglements.xlsx'

/** Word version: the same three letters as the PDF, editable. */
export const PAYMENT_REMINDER_LETTER_TEMPLATE_DOCX_PATH: string =
  '/modeles/lettres-de-relance-facture-impayee-suivi-des-reglements.docx'

/** Entreprendre.Service-Public, payment terms between businesses: late penalties due without a reminder, at least three times the legal rate, 40 € fixed recovery fee per invoice, fines for late payers (checked 7 August 2026). */
export const LATE_PAYMENT_PENALTIES_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F23211',
}

/** Entreprendre.Service-Public, amicable recovery: reminder and formal notice are two optional steps, settle a dispute first, no need for further reminders when the first one fails (checked 27 November 2024). */
export const AMICABLE_RECOVERY_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F38586',
}

/** Civil Code, art. 1344-1: a formal notice to pay a sum of money makes interest run at the legal rate, without proof of loss. */
export const FORMAL_NOTICE_INTEREST_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032035273',
}

/** Entreprendre.Service-Public, order for payment: any amount, no hearing, cerfa 12946 or 12948, served within 3 months since 1 September 2026, one month to object (checked 1 September 2026). */
export const PAYMENT_ORDER_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F38156',
}

/** Commercial Code, art. L110-4: obligations arising from trade are time-barred after five years (two years towards a consumer, Consumer Code, art. L218-2, read the same day). */
export const COMMERCIAL_LIMITATION_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000027725867',
}

/** Civil Code, art. 2240 to 2246: only the debtor's acknowledgment, a court claim or an enforcement measure interrupt the limitation period. */
export const LIMITATION_INTERRUPTION_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070721/LEGISCTA000019016790/',
}
