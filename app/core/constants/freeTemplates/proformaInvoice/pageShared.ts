import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const PROFORMA_INVOICE_TEMPLATE_UPDATED_AT: string = '2026-12-06'

export const PROFORMA_INVOICE_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-proforma-invoice'

/** Free pro forma invoice and its export version, with a quote / pro forma / invoice comparison, in French only. */
export const PROFORMA_INVOICE_TEMPLATE_PDF_PATH: string = '/modeles/facture-proforma-modele.pdf'

/** Excel version: pro forma that adds itself up with a VAT rate per line, register of pro formas sent with the invoice that followed, settings. */
export const PROFORMA_INVOICE_TEMPLATE_XLSX_PATH: string = '/modeles/facture-proforma-modele.xlsx'

/** Word version: the same two pages as the PDF, editable. */
export const PROFORMA_INVOICE_TEMPLATE_DOCX_PATH: string = '/modeles/facture-proforma-modele.docx'

/** French customs glossary: an invoice "for form's sake", kept out of company accounts and matching no payment (read on 6 December 2026). */
export const PROFORMA_INVOICE_DEFINITION_SOURCE: DibodevSourceReference = {
  name: 'douane.gouv.fr',
  url: 'https://www.douane.gouv.fr/lexique/facture-pro-forma',
}

/** French customs, transaction value: at clearance a pro forma is not a commercial invoice and the final invoice replaces it later (read on 6 December 2026). */
export const CUSTOMS_COMMERCIAL_INVOICE_SOURCE: DibodevSourceReference = {
  name: 'douane.gouv.fr',
  url: 'https://www.douane.gouv.fr/fiche/la-vente-retenir-pour-la-determination-de-la-valeur-transactionnelle',
}

/** French customs, Incoterms® 2020: 11 ICC rules, 7 for any mode of transport and 4 for sea, each followed by a named place (read on 6 December 2026). */
export const INCOTERMS_SOURCE: DibodevSourceReference = {
  name: 'douane.gouv.fr',
  url: 'https://www.douane.gouv.fr/les-nouvelles-regles-incotermsr-2020-et-la-valeur-en-douane',
}

/** BOFiP, call-off stock and sale through an intermediary in another EU country: pro forma when the goods leave, final invoice on sale (published 8 July 2026). */
export const CALL_OFF_STOCK_PROFORMA_SOURCE: DibodevSourceReference = {
  name: 'BOFiP-Impôts',
  url: 'https://bofip.impots.gouv.fr/bofip/543-PGP.html/identifiant=BOI-TVA-CHAMP-10-10-40-10-20260708',
}

/** Service-Public, works at home: the quote is a contract offer, binding once signed "bon pour travaux" or "bon pour accord" (checked 16 October 2026). */
export const QUOTE_OFFER_SOURCE: DibodevSourceReference = {
  name: 'Service-Public',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2533',
}
