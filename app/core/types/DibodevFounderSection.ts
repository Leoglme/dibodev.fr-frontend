import type { DibodevAboutKeyFact } from '~/core/types/DibodevAboutPage'

/**
 * Type definitions for the DibodevFounderSection component props.
 * @type {DibodevFounderSectionProps}
 * @property {string} eyebrow - Short line above the title.
 * @property {string} title - Title of the section, with Léo's name.
 * @property {DibodevAboutKeyFact[]} facts - Key facts listed under the description, each with its line icon.
 */
export type DibodevFounderSectionProps = {
  eyebrow: string
  title: string
  facts: DibodevAboutKeyFact[]
}
