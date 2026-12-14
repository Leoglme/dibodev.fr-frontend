import type { DibodevCalloutTone } from '~/core/types/DibodevCallout'
import type { DibodevToolTeaserContent } from '~/core/types/DibodevToolTeaser'

/** `emphasizedIntro` and `text` replace the default texts about the trade tests when the list shows other pages. */
export type DibodevToolTeaserListProps = {
  teasers: DibodevToolTeaserContent[]
  emphasizedIntro: string
  text: string
  trackingLocation: string
  tone: DibodevCalloutTone
}
