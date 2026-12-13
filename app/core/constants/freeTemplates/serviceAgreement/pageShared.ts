import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const SERVICE_AGREEMENT_TEMPLATE_UPDATED_AT: string = '2026-12-13'

/** Nuxt route name of the service agreement template page (file `pages/tools/free-templates/service-agreement.vue`). */
export const SERVICE_AGREEMENT_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-service-agreement'

/** Free service agreement in 15 clauses with signatures, in French only. */
export const SERVICE_AGREEMENT_TEMPLATE_PDF_PATH: string = '/modeles/contrat-de-prestation-de-services-modele.pdf'

/** Word version: the same two pages as the PDF, editable clause by clause. */
export const SERVICE_AGREEMENT_TEMPLATE_DOCX_PATH: string = '/modeles/contrat-de-prestation-de-services-modele.docx'

/** Civil Code, art. 1103: lawfully formed contracts have the force of law between those who made them (read 13 December 2026). */
export const CONTRACT_BINDING_FORCE_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032040777',
}

/** Civil Code, art. 1165: in a service contract with no price agreed before performance, the provider may set it and must justify it if disputed (read 13 December 2026). */
export const SERVICE_PRICE_SETTING_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000036829839',
}

/** Civil Code, art. 1231-5: the judge may, even of his own motion, reduce or increase an agreed penalty that is manifestly excessive or derisory (read 13 December 2026). */
export const PENALTY_CLAUSE_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032010131',
}

/** Labour Code, art. L8221-6: registered self-employed people are presumed not to be employees, unless they work in permanent legal subordination (read 13 December 2026). */
export const SELF_EMPLOYED_PRESUMPTION_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044056617',
}
