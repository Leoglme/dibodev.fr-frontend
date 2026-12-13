import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

// Rules read on 13 December 2026 on the official pages below (Légifrance refused automated reading that day):
// - https://www.service-public.gouv.fr/particuliers/vosdroits/F2045 (checked by Service-Public on 20 August 2026)
// - https://www.service-public.gouv.fr/particuliers/vosdroits/F2043 (checked by Service-Public on 21 May 2026)
// - https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/location-immobiliere-saisonniere
// - https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/acompte-arrhes-avoir (written on 21 November 2019)
// - https://www.economie.gouv.fr/entreprises/gerer-sa-fiscalite-et-ses-impots/autres-impots-et-taxes/taxe-de-sejour-quelles-sont-les-obligations-des-hebergeurs (written on 15 January 2026)

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const SEASONAL_RENTAL_AGREEMENT_TEMPLATE_UPDATED_AT: string = '2026-12-13'

export const SEASONAL_RENTAL_AGREEMENT_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-seasonal-rental-agreement'

/** Free seasonal rental contract and description of the premises with check-in and check-out report, in French only. */
export const SEASONAL_RENTAL_AGREEMENT_TEMPLATE_PDF_PATH: string =
  '/modeles/contrat-de-location-saisonniere-etat-descriptif.pdf'

/** Excel version: stay calculator (nights, tourist tax, balance, deposit to return) and register of stays. */
export const SEASONAL_RENTAL_AGREEMENT_TEMPLATE_XLSX_PATH: string =
  '/modeles/contrat-de-location-saisonniere-etat-descriptif.xlsx'

/** Word version: the same two pages as the PDF, editable. */
export const SEASONAL_RENTAL_AGREEMENT_TEMPLATE_DOCX_PATH: string =
  '/modeles/contrat-de-location-saisonniere-etat-descriptif.docx'

/** Service-Public, furnished tourist rental between individuals: written contract in two copies, contents, description, 90 days, deposits, deposit, check-in report. */
export const SEASONAL_RENTAL_RULES_SOURCE: DibodevSourceReference = {
  name: 'Service-Public.fr',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2045',
}

/** Service-Public, second home rented to holidaymakers: declaration at the town hall, registration number in every listing, fines, tourist tax collected by the host or the platform. */
export const FURNISHED_TOURIST_RENTAL_REGISTRATION_SOURCE: DibodevSourceReference = {
  name: 'Service-Public.fr',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2043',
}

/** DGCCRF, seasonal rental: Tourism Code art. L324-2 (written offer or contract, price and description of the premises), double the deposit if the lessor cancels. */
export const SEASONAL_RENTAL_WRITTEN_CONTRACT_SOURCE: DibodevSourceReference = {
  name: 'economie.gouv.fr (DGCCRF)',
  url: 'https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/location-immobiliere-saisonniere',
}

/** DGCCRF, down payment and deposit: without a stated qualification, sums paid in advance are arrhes; write it on the contract or the receipt. */
export const ADVANCE_PAYMENT_QUALIFICATION_SOURCE: DibodevSourceReference = {
  name: 'economie.gouv.fr (DGCCRF)',
  url: 'https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/acompte-arrhes-avoir',
}

/** Bercy Infos Entreprises, tourist tax: per-night tax shown apart on the invoice, minors exempt, rates on taxesejour.impots.gouv.fr. */
export const TOURIST_TAX_HOST_DUTIES_SOURCE: DibodevSourceReference = {
  name: 'economie.gouv.fr',
  url: 'https://www.economie.gouv.fr/entreprises/gerer-sa-fiscalite-et-ses-impots/autres-impots-et-taxes/taxe-de-sejour-quelles-sont-les-obligations-des-hebergeurs',
}
