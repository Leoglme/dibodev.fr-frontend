import type { DibodevExternalProof } from '~/core/types/DibodevExternalProof'
import {
  FRANCE_NUM_ACTIVATOR_LOGO_SRC,
  FRANCE_NUM_PROFILE_URL,
  MALT_LOGO_SRC,
  MALT_PROFILE_URL,
} from '~/config/contact'
import { BRETAGNE_ECONOMIQUE_2026_ARTICLE } from '~/core/constants/pressArticles'

/** Proofs about Léo that a visitor can check on another site: the State's directory, the press and a client review. */
export const EXTERNAL_PROOFS: DibodevExternalProof[] = [
  {
    key: 'franceNum',
    kind: 'listing',
    siteName: 'France Num',
    href: FRANCE_NUM_PROFILE_URL,
    logoSrc: FRANCE_NUM_ACTIVATOR_LOGO_SRC,
    logoWidth: 400,
    logoHeight: 364,
    logoHeightClass: 'h-16',
    rating: 0,
  },
  {
    key: 'bretagneEconomique',
    kind: 'pressArticle',
    siteName: BRETAGNE_ECONOMIQUE_2026_ARTICLE.mediaName,
    href: BRETAGNE_ECONOMIQUE_2026_ARTICLE.url,
    logoSrc: BRETAGNE_ECONOMIQUE_2026_ARTICLE.mediaLogoSrc,
    logoWidth: 720,
    logoHeight: 290,
    logoHeightClass: 'h-12',
    rating: 0,
  },
  {
    key: 'maltReview',
    kind: 'clientReview',
    siteName: 'Malt',
    href: MALT_PROFILE_URL,
    logoSrc: MALT_LOGO_SRC,
    logoWidth: 96,
    logoHeight: 96,
    logoHeightClass: 'h-10',
    rating: 5,
  },
]
