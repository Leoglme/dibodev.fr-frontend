import type { DibodevSectionTone } from '~/core/types/DibodevSectionTone'

/** `note` is a smaller line under the main text of the cell. */
export type DibodevDataTableCell = {
  text: string
  note?: string
}

/** One row: its heading, then one cell per column in column order; `isTotal` puts the row in bold on a tinted background. */
export type DibodevDataTableRow = {
  label: string
  cells: DibodevDataTableCell[]
  isTotal?: boolean
}

export type DibodevDataTableSectionProps = {
  anchorId: string
  eyebrow: string
  title: string
  intro: string
  rowHeadingLabel: string
  columnLabels: string[]
  rows: DibodevDataTableRow[]
  tone: DibodevSectionTone
}
