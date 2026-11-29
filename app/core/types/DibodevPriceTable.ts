export type DibodevPriceTableRowLink = {
  label: string
  to: string
}

export type DibodevPriceTableRow = {
  name: string
  coverage: string
  price: string
  priceCondition: string
  link?: DibodevPriceTableRowLink
}

export type DibodevPriceTableProps = {
  nameColumnLabel: string
  coverageColumnLabel: string
  priceColumnLabel: string
  rows: DibodevPriceTableRow[]
}
