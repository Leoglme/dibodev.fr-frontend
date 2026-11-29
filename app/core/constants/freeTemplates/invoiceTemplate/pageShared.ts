import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const INVOICE_TEMPLATE_UPDATED_AT: string = '2026-11-29'

export const INVOICE_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-invoice-template'

/** Free invoice with every mandatory mention and deposit invoice with a checklist, in French only. */
export const INVOICE_TEMPLATE_PDF_PATH: string = '/modeles/modele-de-facture-facture-d-acompte.pdf'

/** Excel version: invoice that adds itself up with a VAT rate per line, numbered invoice register, summary by month. */
export const INVOICE_TEMPLATE_XLSX_PATH: string = '/modeles/modele-de-facture-facture-d-acompte.xlsx'

/** Word version: the same two pages as the PDF, editable. */
export const INVOICE_TEMPLATE_DOCX_PATH: string = '/modeles/modele-de-facture-facture-d-acompte.docx'

/** General Tax Code, annex II, art. 242 nonies A, 7° and 10°: unique number in a chronological and continuous sequence, separate series when justified, date the deposit was paid (read 29 November 2026). */
export const INVOICE_NUMBERING_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000027356476',
}

/** General Tax Code, art. 289, I-1-c: an invoice for deposits paid before the supply between taxable persons; article repealed on 1 January 2027 by order 2025-1247 (read 29 November 2026). */
export const DEPOSIT_INVOICE_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048827413',
}

/** Entreprendre.Service-Public, payment terms between businesses: penalties of at least three times the legal interest rate, due without reminder, 40 € fixed recovery fee per late invoice (checked 7 August 2026). */
export const LATE_PAYMENT_PENALTIES_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F23211',
}

/** Entreprendre.Service-Public, commercial documents of a micro-business: "EI" mention, VAT franchise mention and its new CIBS reference tolerated until 31 December 2027 (checked 8 December 2025). */
export const MICRO_BUSINESS_INVOICE_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F36008',
}

/** Entreprendre.Service-Public, e-invoicing calendar: every business receives since 1 September 2026, small and medium businesses issue from 1 September 2027 (published 2 September 2026). */
export const E_INVOICING_CALENDAR_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/actualites/A18953',
}
