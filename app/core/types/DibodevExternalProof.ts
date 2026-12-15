export type DibodevExternalProofKind = 'listing' | 'pressArticle' | 'clientReview'

/**
 * A proof about Léo that a visitor can check on another site, shown with the logo of that site.
 * @type {DibodevExternalProof}
 * @property {string} key - Key of its texts (i18n `externalProofs.<key>.*`).
 * @property {DibodevExternalProofKind} kind - What the proof is: it sets the PostHog event and whether the author of a review is shown.
 * @property {string} siteName - Name of the site, sent to PostHog with the click.
 * @property {string} href - Address of the page that shows the proof.
 * @property {string} logoSrc - Path of the logo file of the site.
 * @property {number} logoWidth - Width of the logo file, in pixels.
 * @property {number} logoHeight - Height of the logo file, in pixels.
 * @property {string} logoHeightClass - Full Tailwind height class of the logo, tuned so the logos look the same size.
 * @property {number} rating - Stars out of five shown beside the logo of a client review (0 otherwise).
 */
export type DibodevExternalProof = {
  key: string
  kind: DibodevExternalProofKind
  siteName: string
  href: string
  logoSrc: string
  logoWidth: number
  logoHeight: number
  logoHeightClass: string
  rating: number
}
