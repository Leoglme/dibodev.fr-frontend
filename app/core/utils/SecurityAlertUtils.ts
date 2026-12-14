import type { DibodevSecurityAlertTopicKind } from '~/core/types/DibodevSecurityAlert'

const HOSTING_TOPIC_PREFIX: string = 'hosting:'

/** Reads what an e-mail alert topic is about, to pick its texts. */
export class SecurityAlertUtils {
  /**
   * Tells what a topic is about, whatever the hosting provider it names.
   * @param {string} topic - A topic: `security`, `gmail` or `hosting:<provider>`; a `?topic=` value is accepted as is.
   * @returns {DibodevSecurityAlertTopicKind | null} The kind of topic, or null for an unknown one.
   */
  static topicKindOf(topic: string): DibodevSecurityAlertTopicKind | null {
    if (topic === 'security' || topic === 'gmail') {
      return topic
    }
    return topic.startsWith(HOSTING_TOPIC_PREFIX) ? 'hosting' : null
  }
}
