import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/** Day the template and the rules were last checked: move it when the files or the facts change. */
export const STOCK_ISSUE_SLIP_TEMPLATE_UPDATED_AT: string = '2026-11-29'

export const STOCK_ISSUE_SLIP_TEMPLATE_ROUTE_NAME: string = 'tools-free-templates-stock-issue-slip'

/** Free stock issue slip and equipment sign-out slip with return, in French only. */
export const STOCK_ISSUE_SLIP_TEMPLATE_PDF_PATH: string = '/modeles/bon-de-sortie-stock-materiel.pdf'

/** Excel version: printable slip filled from the log, issue log, stock status updated from the log, equipment on loan. */
export const STOCK_ISSUE_SLIP_TEMPLATE_XLSX_PATH: string = '/modeles/bon-de-sortie-stock-materiel.xlsx'

/** Word version: the same two pages as the PDF, editable. */
export const STOCK_ISSUE_SLIP_TEMPLATE_DOCX_PATH: string = '/modeles/bon-de-sortie-stock-materiel.docx'

/** Civil Code, art. 1880 to 1887, loan for use: the borrower takes reasonable care of the thing and is not liable for wear caused by the agreed use alone. */
export const LOAN_FOR_USE_BORROWER_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070721/LEGISCTA000006150309/',
}

/** Labour Code, art. L1331-2: fines and other financial penalties are forbidden, any contrary clause is void. */
export const FINANCIAL_PENALTY_BAN_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006901446',
}

/** Labour Code, art. L3251-1 to L3251-4: no deduction from wages for supplies, except tools, materials in the employee's care and sums advanced to buy them. */
export const WAGE_DEDUCTION_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006178031',
}
