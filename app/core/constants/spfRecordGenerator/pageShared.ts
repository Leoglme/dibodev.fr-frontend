import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'
import type { DibodevSpfAllQualifier, DibodevSpfProvider, DibodevSpfProviderKind } from '~/core/types/DibodevSpfRecord'
import { EMAIL_DELIVERABILITY_SOURCES } from '~/core/constants/emailDeliverabilityCheck/pageShared'

/** Day the providers' help pages, RFC 7208, RFC 7489 and the Google sender guidelines were last read: move it at each re-read. */
export const SPF_RECORD_GENERATOR_PAGE_UPDATED_AT: string = '2026-12-13'

export const SPF_RECORD_GENERATOR_ROUTE_NAME: string = 'tools-spf-record-generator'

export const SPF_RECORD_GENERATOR_ANCHOR_ID: string = 'generateur'

export const SPF_RECORD_GENERATOR_TRACKING_LOCATION: string = 'spf_record_generator'

export const SPF_ALL_QUALIFIERS: DibodevSpfAllQualifier[] = ['softfail', 'fail']

/** Ending selected when the page opens: `~all`, as Google, OVHcloud, IONOS and Mailjet write it in their examples. */
export const DEFAULT_SPF_ALL_QUALIFIER: DibodevSpfAllQualifier = 'softfail'

export const SPF_PROVIDER_KINDS: DibodevSpfProviderKind[] = ['mailbox', 'sendingService']

export const SPF_RECORD_HOST: string = '@'

export const DMARC_RECORD_HOST: string = '_dmarc'

/** Providers offered, each with the value of its official help read on 13 December 2026; left out without a fixed official value: HubSpot (per account), Shopify, Pennylane, Orange, Free. */
export const SPF_PROVIDERS: DibodevSpfProvider[] = [
  /** Google Workspace help "Set up SPF", updated 10 December 2026: "v=spf1 include:_spf.google.com ~all". */
  {
    key: 'googleWorkspace',
    name: 'Google Workspace',
    kind: 'mailbox',
    spfMechanism: 'include:_spf.google.com',
    sourceUrl: 'https://knowledge.workspace.google.com/admin/security/set-up-spf',
  },
  /** Microsoft Learn "Set up SPF", updated 5 December 2026: "include:spf.protection.outlook.com" for Microsoft 365. */
  {
    key: 'microsoft365',
    name: 'Microsoft 365',
    kind: 'mailbox',
    spfMechanism: 'include:spf.protection.outlook.com',
    sourceUrl: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-spf-configure',
  },
  /** OVHcloud guide "Ajouter un enregistrement SPF", updated 18 November 2026: "v=spf1 include:mx.ovh.com ~all" (MX Plan, E-mail Pro, Hosted Exchange; Private Exchange uses its own IPs). */
  {
    key: 'ovh',
    name: 'OVHcloud',
    kind: 'mailbox',
    spfMechanism: 'include:mx.ovh.com',
    sourceUrl: 'https://docs.ovhcloud.com/fr/guides/web-cloud/domains/dns-zone-spf',
  },
  /** IONOS France help on SPF: "v=spf1 include:_spf-eu.ionos.com ~all", only needed when the DNS is hosted outside IONOS. */
  {
    key: 'ionos',
    name: 'IONOS',
    kind: 'mailbox',
    spfMechanism: 'include:_spf-eu.ionos.com',
    sourceUrl:
      'https://www.ionos.fr/assistance/domaines/configurer-les-serveurs-de-messagerie-et-les-enregistrements-associes/eviter-lenvoi-de-courrier-indesirable-spam-grace-a-un-enregistrement-spf/',
  },
  /** o2switch FAQ "Délivrabilité SPF DKIM", updated 9 December 2026: the only SPF to use is "include:spf.jabatus.fr". */
  {
    key: 'o2switch',
    name: 'o2switch',
    kind: 'mailbox',
    spfMechanism: 'include:spf.jabatus.fr',
    sourceUrl: 'https://faq.o2switch.fr/cpanel/emails/delivrabilite-spf-dkim/',
  },
  /** Gandi documentation on anti-spoofing tools: "v=spf1 include:_mailcust.gandi.net ?all" for Gandi mailboxes. */
  {
    key: 'gandi',
    name: 'Gandi',
    kind: 'mailbox',
    spfMechanism: 'include:_mailcust.gandi.net',
    sourceUrl: 'https://docs.gandi.net/fr/gandimail/operations_courantes/activer_outils_antispoofing.html',
  },
  /** LWS tutorial "Configurer SPF, DKIM et DMARC", 21 September 2025: "v=spf1 include:_spf.lws.fr -all". */
  {
    key: 'lws',
    name: 'LWS',
    kind: 'mailbox',
    spfMechanism: 'include:_spf.lws.fr',
    sourceUrl: 'https://tutoriels.lws.fr/e-mail/configurer-spf-dkim-dmarc',
  },
  /** Infomaniak FAQ 2199, 9 December 2026: "v=spf1 include:spf.infomaniak.ch -all". */
  {
    key: 'infomaniak',
    name: 'Infomaniak',
    kind: 'mailbox',
    spfMechanism: 'include:spf.infomaniak.ch',
    sourceUrl: 'https://www.infomaniak.com/fr/support/faq/2199/gerer-les-enregistrements-spf',
  },
  /** Proton support "Anti-spoofing for custom domains": "include:_spf.protonmail.ch". */
  {
    key: 'proton',
    name: 'Proton Mail',
    kind: 'mailbox',
    spfMechanism: 'include:_spf.protonmail.ch',
    sourceUrl: 'https://proton.me/support/anti-spoofing-custom-domain',
  },
  /** Zoho Mail help "SPF", updated 6 October 2026: "v=spf1 include:zoho.com ~all"; no other value given for the zoho.eu data centre. */
  {
    key: 'zoho',
    name: 'Zoho Mail',
    kind: 'mailbox',
    spfMechanism: 'include:zoho.com',
    sourceUrl: 'https://www.zoho.com/mail/help/adminconsole/spf-configuration.html',
  },
  /** Hostinger support "Set up a domain for Hostinger Email manually": "v=spf1 include:_spf.mail.hostinger.com ~all". */
  {
    key: 'hostinger',
    name: 'Hostinger',
    kind: 'mailbox',
    spfMechanism: 'include:_spf.mail.hostinger.com',
    sourceUrl: 'https://www.hostinger.com/support/8671319-set-up-a-domain-for-hostinger-email-manually/',
  },
  /** Mailjet Help Center "Authenticating Domains with SPF and DKIM": "v=spf1 include:spf.mailjet.com ~all". */
  {
    key: 'mailjet',
    name: 'Mailjet',
    kind: 'sendingService',
    spfMechanism: 'include:spf.mailjet.com',
    sourceUrl: 'https://documentation.mailjet.com/hc/en-us/articles/360049641733',
  },
  /** Twilio SendGrid "How to set up domain authentication": "v=spf1 include:sendgrid.net ~all" when automated security is off; with it on (default), a CNAME handles SPF. */
  {
    key: 'sendgrid',
    name: 'Twilio SendGrid',
    kind: 'sendingService',
    spfMechanism: 'include:sendgrid.net',
    sourceUrl: 'https://www.twilio.com/docs/sendgrid/ui/account-and-settings/how-to-set-up-domain-authentication',
  },
  /** Brevo help "Authenticate your domain with Brevo": "The SPF and MX records are not required to authenticate a domain", only for a dedicated IP. */
  {
    key: 'brevo',
    name: 'Brevo (ex-Sendinblue)',
    kind: 'sendingService',
    spfMechanism: null,
    sourceUrl: 'https://help.brevo.com/hc/en-us/articles/12163873383186',
  },
  /** Mailchimp help "Set up email domain authentication": asks for two CNAME records (DKIM) and one TXT record (DMARC), no SPF entry. */
  {
    key: 'mailchimp',
    name: 'Mailchimp',
    kind: 'sendingService',
    spfMechanism: null,
    sourceUrl: 'https://mailchimp.com/help/set-up-email-domain-authentication/',
  },
]

/** RFC 7208 (SPF), re-read on 13 December 2026: sections 2.6, 3.2, 3.3, 4.6.4 and 5.5. */
export const SPF_RFC_SOURCE: DibodevSourceReference = {
  name: 'RFC 7208 (rfc-editor.org)',
  url: EMAIL_DELIVERABILITY_SOURCES.rfc7208,
}

/** RFC 7489 (DMARC), re-read on 13 December 2026: sections 6.1, 6.3 and 7.1; the page marks it obsoleted by RFC 9989, 9990 and 9991, not read here. */
export const DMARC_RFC_SOURCE: DibodevSourceReference = {
  name: 'RFC 7489 (rfc-editor.org)',
  url: EMAIL_DELIVERABILITY_SOURCES.rfc7489,
}

/** Google "Email sender guidelines", re-read on 13 December 2026: SPF or DKIM for all senders, SPF, DKIM and DMARC (p=none accepted) above 5,000 messages a day. */
export const GOOGLE_SENDER_GUIDELINES_SOURCE: DibodevSourceReference = {
  name: 'Google (support.google.com)',
  url: EMAIL_DELIVERABILITY_SOURCES.googleSenderGuidelines,
}

/** Google "Email sender guidelines FAQ", re-read on 13 December 2026: enforcement ramped up from November 2025. */
export const GOOGLE_SENDER_FAQ_SOURCE: DibodevSourceReference = {
  name: 'Google (support.google.com)',
  url: EMAIL_DELIVERABILITY_SOURCES.googleSenderFaq,
}
