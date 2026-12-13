/** Ending of the generated SPF record: `softfail` writes `~all` (mail from an unlisted server is suspicious), `fail` writes `-all` (it is not authorized). */
export type DibodevSpfAllQualifier = 'softfail' | 'fail'

/** Mailbox hosts and sending services offered by the generator, each backed by its official help page. */
export type DibodevSpfProviderKey =
  | 'googleWorkspace'
  | 'microsoft365'
  | 'ovh'
  | 'ionos'
  | 'o2switch'
  | 'gandi'
  | 'lws'
  | 'infomaniak'
  | 'proton'
  | 'zoho'
  | 'hostinger'
  | 'mailjet'
  | 'sendgrid'
  | 'brevo'
  | 'mailchimp'

/** `mailbox` hosts the inbox the visitor writes from, `sendingService` sends newsletters, invoices or notifications in their name. */
export type DibodevSpfProviderKind = 'mailbox' | 'sendingService'

/** One provider of the generator; `spfMechanism` is `null` when its official help says no SPF entry is needed. */
export type DibodevSpfProvider = {
  key: DibodevSpfProviderKey
  name: string
  kind: DibodevSpfProviderKind
  spfMechanism: string | null
  sourceUrl: string
}

export type DibodevSpfRecordInput = {
  providerMechanisms: string[]
  customEntriesText: string
  allQualifier: DibodevSpfAllQualifier
}

export type DibodevSpfCustomEntries = {
  mechanisms: string[]
  invalidEntries: string[]
}

/** The SPF record written by the generator; `dnsLookupCount` leaves out the lookups made inside each include. */
export type DibodevSpfRecordResult = {
  record: string
  mechanisms: string[]
  hasMechanisms: boolean
  dnsLookupCount: number
  exceedsDnsLookupLimit: boolean
  exceedsTxtStringLength: boolean
  invalidCustomEntries: string[]
}

/** The starting DMARC record written by the generator, always with `p=none`, without `rua` when the address typed is not valid. */
export type DibodevDmarcRecordResult = {
  record: string
  hasReportAddress: boolean
  isReportAddressValid: boolean
}

export type DibodevSpfGeneratedRecordKind = 'spf' | 'dmarc'

export type DibodevSpfCopyStatus = 'idle' | 'copied' | 'failed'
