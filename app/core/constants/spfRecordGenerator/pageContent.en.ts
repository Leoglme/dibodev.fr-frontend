import type { DibodevSpfRecordGeneratorPageContent } from '~/core/types/DibodevSpfRecordGeneratorPage'
import {
  DMARC_RFC_SOURCE,
  GOOGLE_SENDER_FAQ_SOURCE,
  GOOGLE_SENDER_GUIDELINES_SOURCE,
  SPF_RFC_SOURCE,
} from '~/core/constants/spfRecordGenerator/pageShared'
import { NBSP } from '~/core/constants/typography'

/** English content of the SPF and DMARC generator page. */
export const SPF_RECORD_GENERATOR_PAGE_EN: DibodevSpfRecordGeneratorPageContent = {
  meta: {
    title: 'Free SPF and DMARC record generator: TXT ready to copy',
    description:
      'Tick your mailbox and your sending tools: the generator writes your SPF record, counts its DNS lookups (limit of 10) and adds a starting DMARC record.',
    inLanguage: 'en-GB',
    schemaAbout: 'SPF and DMARC records of a domain name, 10 DNS lookup limit',
  },
  breadcrumbLabel: 'SPF and DMARC generator',
  applicationName: 'SPF and DMARC record generator',
  shareImage: {
    titleLines: ['Free SPF and', 'DMARC generator'],
    highlight: 'SPF',
    subtitle: 'Tick your mailbox and your sending tools, get the TXT record ready to paste at your host',
    badge: 'Free, no sign-up',
    alt: 'Free SPF and DMARC generator: TXT record ready to copy, DNS lookups counted, on dibodev.fr',
  },
  hero: {
    titleBefore: 'Free ',
    titleHighlight: 'SPF and DMARC',
    titleAfter: ' record generator',
    intro:
      'Tick everything that sends email in your name: this tool by Léo Guillaume, developer at Dibodev, writes your SPF record and a starting DMARC record, ready to paste at your domain host.',
    reassurances: ['Values taken from official help pages', '10 DNS lookup limit counted', 'Nothing sent or stored'],
    aboutTitle: 'About the generator',
    description:
      'SPF is a TXT record on your domain name that lists the servers allowed to send email with your address. You need exactly one, covering your mailbox and every tool that writes in your name (newsletters, invoices, online shop). The generator uses the value each provider gives in its official help, adds your IP addresses, counts the DNS lookups receivers will have to make (10 at most under RFC 7208) and also writes a DMARC record in monitoring mode (p=none), the first step Google asks of bulk senders.',
    authorIntro: 'Generator built by',
    authorBio:
      'freelance developer near Rennes, France. I set up email sending for the websites, online shops and business software I deliver to small companies. For this generator, on 13 December 2026 I re-read the official help of each provider, RFC 7208 and RFC 7489, and Google’s sender requirements.',
  },
  generator: {
    providerGroupTitles: {
      mailbox: 'Your mailbox',
      sendingService: 'Your sending tools',
    },
    providerGroupHints: {
      mailbox: 'The inbox you write from with the address on your own domain.',
      sendingService: 'Newsletters, invoice emails, online shop or software emails sent with your address.',
    },
    providerNotes: {
      ovh: 'MX Plan, Email Pro and Hosted Exchange. Private Exchange: its IP addresses, in the free field.',
      ionos: 'Already in place if your domain’s DNS is managed at IONOS.',
      zoho: 'Value from Zoho’s help. If your Zoho console shows another one, put it in the free field.',
      sendgrid: 'Only when automated security is off; otherwise SendGrid handles SPF through a CNAME.',
      brevo: 'Brevo asks for no SPF entry, except with a dedicated IP: set up its code, DKIM and DMARC.',
      mailchimp: 'Mailchimp asks for two CNAME records (DKIM) and a DMARC record, no SPF entry.',
    },
    noSpfEntryLabel: 'Nothing to add to SPF',
    customEntriesLabel: 'Other server or tool (optional)',
    customEntriesPlaceholder: '203.0.113.10\ninclude:spf.example.com',
    customEntriesHint:
      'An IP address (your website’s server, software installed on your premises) or an include: given by another tool, one per line. You can also paste your current SPF record: the leading v=spf1 and the ending (~all, -all) are skipped.',
    invalidCustomEntriesTemplate:
      'Left out, format not recognised: {entries}. The ptr and redirect terms are not accepted.',
    allQualifierLabel: 'End of the record',
    allQualifierLabels: {
      softfail: '~all (recommended)',
      fail: '-all (strict)',
    },
    allQualifierHints: {
      softfail:
        'Email from an unlisted server is treated as suspicious ("softfail", RFC 7208). The right choice to start with: a forgotten tool does not get your emails blocked.',
      fail: 'Email from an unlisted server is declared not authorised ("fail") and may be rejected. Only choose it once you are sure everything that sends in your name is listed.',
    },
    reportAddressLabel: 'Address that receives DMARC reports (optional)',
    reportAddressPlaceholder: 'dmarc@your-company.com',
    reportAddressHint:
      'Mail providers send reports there about the emails received in your name. A dedicated address keeps them out of your inbox. If it is on another domain, that domain must authorise it (RFC 7489, section 7.1).',
    invalidReportAddressText: 'This address does not look complete: the DMARC record is written without reports.',
    clearButton: 'Clear all',
    spfResultLabel: 'Your SPF record',
    dmarcResultLabel: 'Your starting DMARC record',
    recordTypeLabel: 'Type',
    recordHostLabel: 'Name / host',
    spfHostHint: '(or leave empty)',
    recordValueLabel: 'Value',
    emptySpfText: 'Tick your mailbox and your tools, or type an IP address: your SPF record appears here.',
    dnsLookupCountTemplate: `Top-level DNS lookups: {count}${NBSP}of${NBSP}{limit}`,
    dnsLookupNestedNote:
      'Each include may trigger more lookups at the provider (Infomaniak states 4 for its own). Once the record is live, the check tool counts the real total.',
    dnsLookupLimitWarningTemplate:
      'More than {limit} DNS lookups ({count}): receivers return a permanent error and your SPF no longer counts. Remove the tools you no longer use, or replace an include with the server’s IP addresses.',
    txtStringLengthWarning:
      'Over 255 characters: if your host refuses the line, split it into two quoted strings within the same record (RFC 7208, section 3.3).',
    onlyNoSpfEntryProvidersText:
      'The tools you ticked need no SPF entry. Tick your mailbox as well to write the SPF record of your own emails.',
    dmarcWithoutReportsNote:
      'Without a report address the record is valid, but you will not know who sends in your name. Add an address in the form.',
    copySpfButton: 'Copy the SPF record',
    copyDmarcButton: 'Copy the DMARC record',
    copiedStatus: 'Copied.',
    copyFailedStatus: 'Could not copy: select the text by hand.',
    checkLinkText: 'Once the records are published (allow a few hours):',
    checkLinkLabel: 'check my domain with the email spam check',
    privacyNote: 'Everything runs in your browser: nothing you type is sent or stored.',
  },
  method: {
    eyebrow: 'Where to paste them',
    title: 'Four steps, from the DNS zone to the check',
    intro:
      'Both records go wherever your domain’s DNS is managed: usually the company that sold you the domain (OVHcloud, IONOS, o2switch, Gandi, LWS…), sometimes Cloudflare.',
    steps: [
      {
        label: 'DNS zone',
        title: 'Open the domain’s DNS zone',
        description:
          'In your host’s customer area, look for "DNS zone", "DNS" or "DNS records". Check whether a TXT record starting with v=spf1 already exists.',
      },
      {
        label: 'SPF',
        title: 'Edit or create the SPF record',
        description:
          'If there is one already, replace its value instead of adding a second line: two SPF records mean an error. Otherwise create a TXT record named @ (or empty) with the copied value.',
      },
      {
        label: 'DMARC',
        title: 'Add the DMARC record',
        description: 'Create a TXT record named _dmarc with the copied value, then save the zone.',
      },
      {
        label: 'Check',
        title: 'Check a few hours later',
        description:
          'DNS takes a few hours to update. Then test your domain with the “Do my emails land in spam?” tool: it reads your SPF and DMARC records back from public DNS.',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'The rules',
    title: 'What the RFCs and Google say',
    intro: 'Re-read on 13 December 2026 on rfc-editor.org and support.google.com.',
    facts: [
      {
        contextLabel: 'RFC 7208, section 4.6.4',
        title: '10 DNS lookups at most',
        text: 'include, a, mx, ptr, exists and redirect each cost one DNS lookup, including those hidden inside each include. Above 10, the result is a permanent error ("permerror"). ip4, ip6 and all do not count.',
        sourceName: SPF_RFC_SOURCE.name,
        sourceUrl: SPF_RFC_SOURCE.url,
      },
      {
        contextLabel: 'RFC 7208, section 3.2',
        title: 'One SPF record per domain',
        text: 'A domain must not publish several v=spf1 records. With two, the receiver returns a permanent error, as if there were none: everything goes into a single line.',
        sourceName: SPF_RFC_SOURCE.name,
        sourceUrl: SPF_RFC_SOURCE.url,
      },
      {
        contextLabel: 'RFC 7208, sections 2.6.4 and 2.6.5',
        title: '-all or ~all',
        text: '-all ("fail") states that an unlisted server is not authorised. ~all ("softfail") only says it probably is not: the email is accepted but looked at more closely.',
        sourceName: SPF_RFC_SOURCE.name,
        sourceUrl: SPF_RFC_SOURCE.url,
      },
      {
        contextLabel: 'RFC 7489, sections 6.1 and 6.3',
        title: 'DMARC, one record under _dmarc',
        text: 'The policy is published as a TXT record under _dmarc.your-domain. It starts with v=DMARC1, carries p= (none, quarantine or reject) and, to receive reports, rua=mailto:. The RFC page states it is now replaced by RFC 9989 to 9991.',
        sourceName: DMARC_RFC_SOURCE.name,
        sourceUrl: DMARC_RFC_SOURCE.url,
      },
      {
        contextLabel: 'Google, since February 2024',
        title: 'What Gmail requires',
        text: 'Every sender to Gmail needs SPF or DKIM. Above 5,000 emails a day: SPF and DKIM, plus DMARC, p=none being enough, aligned with the sending address.',
        sourceName: GOOGLE_SENDER_GUIDELINES_SOURCE.name,
        sourceUrl: GOOGLE_SENDER_GUIDELINES_SOURCE.url,
      },
      {
        contextLabel: 'Google, since November 2025',
        title: 'Stricter rejections',
        text: 'Google has enforced these rules more strictly since November 2025: an email that breaks them may be delayed or rejected, and without DMARC the sender loses access to Google’s delivery support.',
        sourceName: GOOGLE_SENDER_FAQ_SOURCE.name,
        sourceUrl: GOOGLE_SENDER_FAQ_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'SPF is not enough:',
    calloutText:
      'turn on DKIM too, in your mailbox and in each sending tool. The generator cannot write it for you, because each provider creates its own key.',
  },
  providers: {
    anchorId: 'providers',
    eyebrow: 'The values',
    title: 'Each provider’s include and its source',
    intro:
      'Each value comes from the provider’s official help, read on 13 December 2026. A provider without an official value is not offered: HubSpot, for example, gives a value specific to each account, to copy into the free field.',
    nameColumnLabel: 'Provider',
    detailColumnLabel: 'What it asks for in SPF',
    linkColumnLabel: 'Source',
    linkLabel: 'Official help',
    details: {
      googleWorkspace: 'include:_spf.google.com, with ~all in Google’s example.',
      microsoft365: 'include:spf.protection.outlook.com for Microsoft 365 mailboxes.',
      ovh: 'include:mx.ovh.com for MX Plan, Email Pro and Hosted Exchange; Private Exchange uses its IP addresses.',
      ionos: 'include:_spf-eu.ionos.com, only needed when the domain’s DNS is managed outside IONOS.',
      o2switch: 'include:spf.jabatus.fr, the only value to use according to o2switch’s FAQ.',
      gandi: 'include:_mailcust.gandi.net for Gandi mailboxes.',
      lws: 'include:_spf.lws.fr, from LWS’s SPF, DKIM and DMARC tutorial.',
      infomaniak: 'include:spf.infomaniak.ch, set automatically with an Infomaniak Mail service.',
      proton: 'include:_spf.protonmail.ch, to add to the existing SPF record.',
      zoho: 'include:zoho.com (or include:one.zoho.com if you use several Zoho services).',
      hostinger: 'include:_spf.mail.hostinger.com for Hostinger Email mailboxes.',
      mailjet: 'include:spf.mailjet.com, merged with your other includes into a single line.',
      sendgrid: 'include:sendgrid.net when automated security is off, otherwise a CNAME takes care of it.',
      brevo: 'No SPF entry, except with a dedicated IP: a Brevo code, DKIM and DMARC are enough.',
      mailchimp: 'No SPF entry asked, only two CNAME records for DKIM and a DMARC record.',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'SPF and DMARC, in plain words',
    questions: [
      {
        question: 'What is an SPF record?',
        answer:
          'A TXT record on your domain name that starts with v=spf1, lists the servers allowed to send email with your address and ends with ~all or -all. The receiver reads it to know whether the server talking to it may write in your name.',
      },
      {
        question: 'Why only one SPF record per domain?',
        answer:
          'Because RFC 7208 (section 3.2) says so. With two v=spf1 records the receiver returns a permanent error and your SPF no longer counts at all. When a new tool gives you its include, add it to the existing line, or tick everything here and replace the old line with the new one.',
      },
      {
        question: '~all or -all: which one should I choose?',
        answer:
          'Start with ~all. An email from a forgotten server will be treated as suspicious but not necessarily rejected. Move to -all once DMARC reports show that everything sending in your name is listed.',
      },
      {
        question: 'Why start DMARC at p=none?',
        answer:
          'p=none blocks nothing: it only asks mail providers to send you reports. It is the level Google accepts from bulk senders. After a few weeks of clean reports, you move to p=quarantine and then p=reject so that nobody else can send in your name.',
      },
      {
        question: 'What if I go over 10 DNS lookups?',
        answer:
          'First remove the tools you no longer use. If a tool sends from a fixed server, its IP address (ip4:) costs no lookup. Some tools, such as Brevo or Mailchimp, need no SPF entry at all and cost nothing.',
      },
      {
        question: 'My tool is not in the list: what do I do?',
        answer:
          'Search for "SPF" in its help, or in its domain authentication settings: it gives an include or an IP address. Copy it into the free field. HubSpot, for example, shows an include specific to your account in its settings.',
      },
      {
        question: 'Can you set up SPF, DKIM and DMARC for me?',
        answer:
          'Yes. I am Léo Guillaume, a freelance developer (Dibodev): I list everything that sends in your name, set up SPF, DKIM and DMARC at your host and in each tool, then send test emails. The setup costs €90, fixed price, and I give a free first opinion within 24 hours.',
      },
    ],
  },
  contactCta: {
    title: 'Are your emails still landing in spam?',
    description:
      'Send me your domain and the tools that send in your name: free first opinion within 24 hours, SPF, DKIM and DMARC setup at €90, fixed price.',
    button: 'Ask for a first opinion',
    checkToolLabel: 'Check my domain',
  },
  mobileBar: {
    text: 'SPF, DKIM and DMARC set up for €90',
    button: 'Ask',
  },
}
