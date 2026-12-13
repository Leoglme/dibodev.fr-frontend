import type {
  DibodevDmarcRecordResult,
  DibodevSpfAllQualifier,
  DibodevSpfCustomEntries,
  DibodevSpfRecordInput,
  DibodevSpfRecordResult,
} from '~/core/types/DibodevSpfRecord'

/** RFC 7208, section 4.6.4: at most 10 mechanisms or modifiers that query the DNS. */
export const MAXIMUM_SPF_DNS_LOOKUP_COUNT: number = 10

const MAXIMUM_TXT_STRING_LENGTH: number = 255

const DNS_LOOKUP_MECHANISM_NAMES: string[] = ['include', 'a', 'mx', 'ptr', 'exists']

const ACCEPTED_DOMAIN_MECHANISM_NAMES: string[] = ['include', 'exists']

const SPF_VERSION_TERM: string = 'v=spf1'

const DMARC_STARTING_RECORD: string = 'v=DMARC1; p=none'

const ALL_TERMS: Record<DibodevSpfAllQualifier, string> = {
  softfail: '~all',
  fail: '-all',
}

const ENTRY_SEPARATOR_REGEX: RegExp = /[\s,;]+/

const ALL_TERM_REGEX: RegExp = /^[+~?-]?all$/

const QUALIFIER_PREFIX_REGEX: RegExp = /^[+~?-]/

const DOMAIN_REGEX: RegExp = /^(?=.{1,253}$)(?:[a-z0-9_](?:[a-z0-9_-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/

const IPV4_REGEX: RegExp =
  /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\/(?:3[0-2]|[12]?\d))?$/

const IPV6_REGEX: RegExp = /^(?=.*:.*:)[0-9a-f:.]{2,45}(?:\/(?:12[0-8]|1[01]\d|[1-9]?\d))?$/

const HOST_MECHANISM_REGEX: RegExp = /^(a|mx)(?::([^/\s]+))?(\/\d{1,3})?$/

const EMAIL_ADDRESS_REGEX: RegExp = /^[^\s@;,]+@[^\s@;,]+\.[a-z]{2,63}$/i

/** Writes an SPF record from the providers ticked and the free field, counts its DNS lookups, and writes a starting DMARC record. */
export class SpfRecordUtils {
  /**
   * Turns one entry of the free field into an SPF mechanism: an IP address, a domain to include, or a mechanism written in full
   * (`a`, `mx:example.com`, `a/24`); `ptr` (RFC 7208, section 5.5: do not use) and `redirect` (ignored next to `all`) are refused.
   * @param {string} entry - One entry, already trimmed.
   * @returns {string | null} The mechanism ("ip4:203.0.113.10", "include:spf.example.com"), or null when the entry cannot be read.
   */
  public static normalizeCustomEntry(entry: string): string | null {
    const lowerCaseEntry: string = entry.toLowerCase().replace(/^\+/, '')

    if (QUALIFIER_PREFIX_REGEX.test(lowerCaseEntry)) {
      return null
    }
    if (IPV4_REGEX.test(lowerCaseEntry)) {
      return `ip4:${lowerCaseEntry}`
    }
    if (lowerCaseEntry.startsWith('ip4:')) {
      return IPV4_REGEX.test(lowerCaseEntry.slice(4)) ? lowerCaseEntry : null
    }
    if (lowerCaseEntry.startsWith('ip6:')) {
      return IPV6_REGEX.test(lowerCaseEntry.slice(4)) ? lowerCaseEntry : null
    }
    if (IPV6_REGEX.test(lowerCaseEntry)) {
      return `ip6:${lowerCaseEntry}`
    }

    const hostMechanismMatch: RegExpMatchArray | null = lowerCaseEntry.match(HOST_MECHANISM_REGEX)

    if (hostMechanismMatch) {
      const hostDomain: string | undefined = hostMechanismMatch[2]

      return hostDomain === undefined || DOMAIN_REGEX.test(hostDomain) ? lowerCaseEntry : null
    }

    const separatorIndex: number = lowerCaseEntry.indexOf(':')

    if (separatorIndex !== -1) {
      const mechanismName: string = lowerCaseEntry.slice(0, separatorIndex)
      const mechanismValue: string = lowerCaseEntry.slice(separatorIndex + 1)

      if (!ACCEPTED_DOMAIN_MECHANISM_NAMES.includes(mechanismName) || mechanismValue === '') {
        return null
      }
      return mechanismName === 'exists' || DOMAIN_REGEX.test(mechanismValue) ? lowerCaseEntry : null
    }

    return DOMAIN_REGEX.test(lowerCaseEntry) ? `include:${lowerCaseEntry}` : null
  }

  /**
   * Reads the free field: one entry per line, space or comma; "v=spf1" and the "all" ending of a pasted record are skipped.
   * @param {string} text - The free field.
   * @returns {DibodevSpfCustomEntries} The mechanisms read, and the entries left out.
   */
  public static parseCustomEntries(text: string): DibodevSpfCustomEntries {
    const mechanisms: string[] = []
    const invalidEntries: string[] = []
    const entries: string[] = text.split(ENTRY_SEPARATOR_REGEX).filter((entry: string): boolean => entry !== '')

    entries.forEach((entry: string): void => {
      const lowerCaseEntry: string = entry.toLowerCase()

      if (lowerCaseEntry === SPF_VERSION_TERM || ALL_TERM_REGEX.test(lowerCaseEntry)) {
        return
      }

      const mechanism: string | null = SpfRecordUtils.normalizeCustomEntry(entry)

      if (mechanism === null) {
        invalidEntries.push(entry)
        return
      }
      mechanisms.push(mechanism)
    })

    return { mechanisms, invalidEntries }
  }

  /**
   * Counts the terms of a record that cost a DNS lookup (RFC 7208, section 4.6.4), without the lookups made inside each include.
   * @param {string[]} terms - The terms of the record, without "v=spf1" or with it.
   * @returns {number} The number of lookups.
   */
  public static countDnsLookups(terms: string[]): number {
    return terms.filter((term: string): boolean => {
      const unqualifiedTerm: string = term.toLowerCase().replace(QUALIFIER_PREFIX_REGEX, '')

      if (unqualifiedTerm.startsWith('redirect=')) {
        return true
      }

      const mechanismName: string = unqualifiedTerm.split(/[:/]/)[0] ?? ''

      return DNS_LOOKUP_MECHANISM_NAMES.includes(mechanismName)
    }).length
  }

  /**
   * Writes the single SPF record: "v=spf1", the providers' mechanisms, the free field, then "~all" or "-all"; duplicates are kept once.
   * @param {DibodevSpfRecordInput} input - Providers' mechanisms, free field and ending.
   * @returns {DibodevSpfRecordResult} The record, its DNS lookup count and its warnings.
   */
  public static buildSpfRecord(input: DibodevSpfRecordInput): DibodevSpfRecordResult {
    const customEntries: DibodevSpfCustomEntries = SpfRecordUtils.parseCustomEntries(input.customEntriesText)
    const lowerCaseMechanisms: string[] = [...input.providerMechanisms, ...customEntries.mechanisms].map(
      (mechanism: string): string => mechanism.toLowerCase(),
    )
    const mechanisms: string[] = Array.from(new Set(lowerCaseMechanisms))
    const hasMechanisms: boolean = mechanisms.length > 0
    const record: string = hasMechanisms
      ? [SPF_VERSION_TERM, ...mechanisms, ALL_TERMS[input.allQualifier]].join(' ')
      : ''
    const dnsLookupCount: number = SpfRecordUtils.countDnsLookups(mechanisms)

    return {
      record,
      mechanisms,
      hasMechanisms,
      dnsLookupCount,
      exceedsDnsLookupLimit: dnsLookupCount > MAXIMUM_SPF_DNS_LOOKUP_COUNT,
      exceedsTxtStringLength: record.length > MAXIMUM_TXT_STRING_LENGTH,
      invalidCustomEntries: customEntries.invalidEntries,
    }
  }

  /**
   * Says whether a text reads as an email address.
   * @param {string} text - The text, already trimmed.
   * @returns {boolean} True for "dmarc@example.com".
   */
  public static isEmailAddress(text: string): boolean {
    return EMAIL_ADDRESS_REGEX.test(text)
  }

  /**
   * Writes the starting DMARC record: observation only (p=none), with the address that receives the aggregate reports when it is valid.
   * @param {string} reportAddress - The address typed, possibly empty.
   * @returns {DibodevDmarcRecordResult} The record and the state of the address.
   */
  public static buildDmarcRecord(reportAddress: string): DibodevDmarcRecordResult {
    const trimmedAddress: string = reportAddress.trim()
    const hasReportAddress: boolean = trimmedAddress !== ''
    const isReportAddressValid: boolean = hasReportAddress && SpfRecordUtils.isEmailAddress(trimmedAddress)

    return {
      record: isReportAddressValid
        ? `${DMARC_STARTING_RECORD}; rua=mailto:${trimmedAddress.toLowerCase()}`
        : DMARC_STARTING_RECORD,
      hasReportAddress,
      isReportAddressValid,
    }
  }
}
