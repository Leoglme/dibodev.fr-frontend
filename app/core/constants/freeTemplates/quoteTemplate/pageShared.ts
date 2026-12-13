import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const QUOTE_TEMPLATE_UPDATED_AT: string = '2026-12-13'

/** Nuxt route name of the quote template page (file `pages/tools/free-templates/quote-template.vue`). */
export const QUOTE_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-quote-template'

/** Free quote with a sector checklist of mandatory mentions and a follow-up box, in French only. */
export const QUOTE_TEMPLATE_PDF_PATH: string = '/modeles/modele-de-devis-suivi-des-devis.pdf'

/** Excel version: quote that adds itself up with VAT by rate and the amount paid on order, quote follow-up register, settings. */
export const QUOTE_TEMPLATE_XLSX_PATH: string = '/modeles/modele-de-devis-suivi-des-devis.xlsx'

/** Word version: the same two pages as the PDF, editable. */
export const QUOTE_TEMPLATE_DOCX_PATH: string = '/modeles/modele-de-devis-suivi-des-devis.docx'

/** Entreprendre.Service-Public, mandatory quote: sectors, mentions for each sector, "bon pour accord", deposit or "arrhes", fines of up to 3,000 € or 15,000 € (page checked 9 September 2022, read 13 December 2026). */
export const MANDATORY_QUOTE_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F31144',
}

/** DGCCRF practical sheet on quotes: an offer of contract binding on the business, minimum content, when it may be paid (written 20 January 2023, read 13 December 2026). */
export const QUOTE_PRACTICAL_SHEET_SOURCE: DibodevSourceReference = {
  name: 'economie.gouv.fr (DGCCRF)',
  url: 'https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/devis',
}

/** Entreprendre.Service-Public, commercial documents of a micro-business: VAT franchise mention and its CIBS wording, professional insurance on quotes (checked 8 December 2025, read 13 December 2026). */
export const MICRO_BUSINESS_DOCUMENTS_SOURCE: DibodevSourceReference = {
  name: 'Entreprendre.Service-Public.fr',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F36008',
}

/** Consumer Code, art. L214-1: unless agreed otherwise, sums paid in advance to a business by a consumer are "arrhes" (read 13 December 2026). */
export const CONSUMER_ADVANCE_PAYMENT_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032226990',
}

/** Consumer Code, art. L221-18: 14 days to withdraw from an off-premises or distance contract, from its conclusion for services (read 13 December 2026). */
export const OFF_PREMISES_WITHDRAWAL_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032226842',
}

/** Consumer Code, art. L221-3: the off-premises rules extend to a business of five employees or fewer when the contract is outside its main activity (read 13 December 2026). */
export const SMALL_BUSINESS_OFF_PREMISES_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032226882',
}

/** Commercial Code, art. L441-10: 30 days by default, 60 days after the invoice at most, penalties of at least three times the legal interest rate (read 13 December 2026). */
export const B2B_PAYMENT_TERMS_RULE_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038414392',
}

/** Commercial Code, art. D441-5: the fixed recovery fee for a late payment between businesses is 40 € (read 13 December 2026). */
export const RECOVERY_FEE_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043197457',
}
