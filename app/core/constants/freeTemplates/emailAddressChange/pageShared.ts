import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the facts were last checked: move it when the files or the facts change. */
export const EMAIL_ADDRESS_CHANGE_TEMPLATE_UPDATED_AT: string = '2026-12-14'

export const EMAIL_ADDRESS_CHANGE_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-email-address-change'

/** Free messages announcing a new email address and checklist of accounts to update, in French only. */
export const EMAIL_ADDRESS_CHANGE_TEMPLATE_PDF_PATH: string =
  '/modeles/changement-adresse-mail-message-et-liste-des-comptes.pdf'

/** Excel version: accounts with a done/total counter, progress per family, messages assembled from the yellow cells. */
export const EMAIL_ADDRESS_CHANGE_TEMPLATE_XLSX_PATH: string =
  '/modeles/changement-adresse-mail-message-et-liste-des-comptes.xlsx'

/** Word version: the same two pages as the PDF, editable. */
export const EMAIL_ADDRESS_CHANGE_TEMPLATE_DOCX_PATH: string =
  '/modeles/changement-adresse-mail-message-et-liste-des-comptes.docx'

/** Service-Public, online change of address declaration: also reports a new email address to several bodies, with exceptions. */
export const CHANGE_OF_ADDRESS_DECLARATION_SOURCE: DibodevSourceReference = {
  name: 'Service-Public',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/R11193',
}

/** CNIL, advice to social sector professionals: put the recipients' addresses in blind copy when writing to several people. */
export const BLIND_COPY_ADVICE_SOURCE: DibodevSourceReference = {
  name: 'CNIL',
  url: 'https://www.cnil.fr/fr/professionnels-du-secteur-social-comment-mieux-proteger-les-donnees-de-vos-usagers-demarches-en-ligne',
}
