import type {
  DibodevGmailSendAsAnswers,
  DibodevGmailSendAsHosting,
  DibodevGmailSendAsOutcome,
} from '~/core/types/DibodevGmailSendAsCheck'

/** Decides what the end of Gmail's POP fetch ("Check mail from other accounts") changes for an address, from its hosting and three answers. */
export class GmailSendAsUtils {
  /**
   * Keeps what follows the last @ of what the visitor typed, so the mailbox name never leaves the page.
   * @param {string} input - An e-mail address or a domain.
   * @returns {string} The domain part, trimmed and lowercase.
   */
  static extractDomain(input: string): string {
    const trimmed: string = input.trim().toLowerCase()
    const atIndex: number = trimmed.lastIndexOf('@')

    return atIndex === -1 ? trimmed : trimmed.slice(atIndex + 1)
  }

  /**
   * Whether the verdict depends on how the visitor uses Gmail: only an address hosted outside Google can lose the POP fetch.
   * @param {DibodevGmailSendAsHosting} hosting - Where the mail of the domain is hosted.
   * @returns {boolean} True when the three questions must be asked.
   */
  static needsAnswers(hosting: DibodevGmailSendAsHosting): boolean {
    return hosting === 'thirdParty' || hosting === 'consumerMailbox'
  }

  /**
   * Decides the verdict: an address hosted by Google or absent needs no answer; for the others, only the answer about receiving decides whether something stops.
   * @param {DibodevGmailSendAsHosting} hosting - Where the mail of the domain is hosted.
   * @param {DibodevGmailSendAsAnswers} answers - The answers given so far.
   * @returns {DibodevGmailSendAsOutcome | null} The verdict, or null while an answer it depends on is missing.
   */
  static decideOutcome(
    hosting: DibodevGmailSendAsHosting,
    answers: DibodevGmailSendAsAnswers,
  ): DibodevGmailSendAsOutcome | null {
    if (hosting !== 'thirdParty' && hosting !== 'consumerMailbox') {
      return { verdict: hosting }
    }
    if (answers.reading === 'elsewhere') {
      return { verdict: 'notInGmail' }
    }
    if (answers.reading === null || answers.sending === null || answers.receiving === null) {
      return null
    }
    if (answers.receiving === 'unknown') {
      return { verdict: 'toCheck' }
    }
    const isSendingWithDomainAddress: boolean = answers.sending === 'domainAddress'

    if (answers.receiving === 'listed') {
      return { verdict: isSendingWithDomainAddress ? 'bothAffected' : 'receivingAffected' }
    }
    return { verdict: isSendingWithDomainAddress ? 'sendingAffected' : 'notAffected' }
  }
}
