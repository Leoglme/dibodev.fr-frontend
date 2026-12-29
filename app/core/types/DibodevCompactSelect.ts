import type { DibodevSelectOption } from '~/core/types/DibodevSelect'

/** Props of the compact select; `selectedValue` is compared as text, `accessibleLabel` is only for a select without a visible label. */
export type DibodevCompactSelectProps = {
  options: DibodevSelectOption[]
  selectedValue: string
  accessibleLabel: string
}
