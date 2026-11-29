import type { DibodevPriceTableRow } from '~/core/types/DibodevPriceTable'
import type { DibodevSectionTone } from '~/core/types/DibodevSectionTone'

export type DibodevPricedProduct = DibodevPriceTableRow

export type DibodevPriceListSectionProps = {
  anchorId: string
  eyebrow: string
  title: string
  intro: string
  productColumnLabel: string
  coverageColumnLabel: string
  priceColumnLabel: string
  products: DibodevPricedProduct[]
  tone: DibodevSectionTone
}
