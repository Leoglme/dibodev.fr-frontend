/**
 * Type definitions for the DibodevStarRating component props.
 * @type {DibodevStarRatingProps}
 * @property {number} rating - Number of stars shown.
 * @property {string} ratingLabel - Text read by screen readers in place of the stars, such as "Rating: 5 out of 5".
 * @property {number} starSize - Width and height of each star, in pixels.
 */
export type DibodevStarRatingProps = {
  rating: number
  ratingLabel: string
  starSize: number
}
