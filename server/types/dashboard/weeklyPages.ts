/** Kind of a page put online after a weekly point, as the dashboard names it. */
export type WeeklyCreatedPageKind = 'article' | 'tool' | 'template' | 'project' | 'page'

/** One page of content/data/weekly-pages.json: its French address and its English and Spanish ones. */
export type WeeklyCreatedPage = {
  url: string
  title: string
  kind: WeeklyCreatedPageKind
  publishedAt: string
  alternateUrls: string[]
}

export type WeeklyCreatedPagesFile = {
  updatedAt: string
  points: Record<string, WeeklyCreatedPage[]>
}

/** Google figures of one created page since it went online, its three language versions added up. */
export type WeeklyCreatedPagePerformance = {
  url: string
  title: string
  kind: WeeklyCreatedPageKind
  publishedAt: string
  impressions: number
  clicks: number
  position: number | null
}

export type WeeklyCreatedPagesResponse = {
  gscConnected: boolean
  pages: WeeklyCreatedPagePerformance[]
}
