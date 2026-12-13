import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Mail provider rules taken from the free checker, read on 27 October 2026 (see `EMAIL_DELIVERABILITY_SERVICE_OFFICIAL_SOURCES`); Google Workspace prices from the Gmail service page, read on 19 November 2026.
export const EMAIL_DELIVERABILITY_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Business emails going to spam: who fixes SPF, DKIM, DMARC?',
    description:
      'Your business emails land in spam? Léo Guillaume, freelance, fixes SPF, DKIM and DMARC remotely. Free first opinion, business email from €90.',
    serviceName: 'SPF, DKIM and DMARC setup for business emails that go to spam',
  },
  breadcrumbLabel: 'Emails going to spam: SPF, DKIM and DMARC',
  shareImage: {
    titleLines: ['Business emails in spam?', 'I fix SPF, DKIM, DMARC'],
    highlight: 'I fix SPF, DKIM, DMARC',
    subtitle: 'Mailbox, invoicing software, website form: everything you send',
    badge: 'Free first opinion within 48 h',
    alt: 'Your business emails go to spam? Léo Guillaume fixes SPF, DKIM and DMARC remotely, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Your business emails go to spam? ',
    titleHighlight1: 'I fix SPF, DKIM and DMARC',
    titlePart2: ' remotely',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I fix business email sending remotely, anywhere in France. When your quotes land in your customers’ spam folder, or are no longer received at all, I look at three settings of your domain name (SPF, DKIM and DMARC), I fix them at your host and in every software tool that sends in your name, then I send test emails. It starts with a free first opinion within 48 hours, by email; the setup is priced in a quote after the diagnosis, and a business email address is set up from €90.',
    ctaText: 'Send my domain name',
    secondaryCtaText: 'See the price guide',
    reassurances: ['Free first opinion within 48 h', 'Everything you send listed', 'Test emails before closing'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The setup is priced after the diagnosis',
    intro:
      'I cannot give the price of a setup without knowing what is in place: a domain with a single mailbox is not the same work as a domain where the mailbox, the invoicing software, the newsletter and the website form all send. The first opinion is free. The SPF, DKIM and DMARC setup gets a quote by options, after the diagnosis. To give you an idea, here are the prices I show for the closest services.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me your domain name. Within 48 hours, I tell you by email what I read in your DNS: your mailbox provider, what SPF, DKIM and DMARC say, what is missing and in which order to fix it. The online check on this site answers right away. No commitment.',
        isHighlighted: true,
        link: { label: 'Check my domain right now', to: '/en/tools/email-spam-check-spf-dkim-dmarc' },
      },
      {
        title: 'Keep your free Gmail',
        price: 'From €90',
        description:
          'I set up at your host the forwarding of your business address to your Gmail, I check that emails arrive and do not go to spam, and I show you where to write with your business address. No subscription.',
        isHighlighted: false,
        link: { label: 'The business email in Gmail offer', to: '/en/business-email-address-gmail' },
      },
      {
        title: 'Move to Google Workspace',
        price: 'From €190',
        description:
          'Your Gmail becomes a business account and you write with your business address. I verify your domain name, recreate your addresses, switch reception to Google, set up sender authentication and test. The Google subscription (€6.80 to €8.10 excl. VAT per month and per mailbox, prices read on 19 November 2026) is paid to Google, in your name.',
        isHighlighted: false,
        link: { label: 'The business email in Gmail offer', to: '/en/business-email-address-gmail' },
      },
    ],
    notes: [
      'SPF, DKIM and DMARC setup: priced in a quote, after the diagnosis, because the price depends on your host, on how many software tools send in your name and on what is already in place.',
      'These are guide prices, not a quote: the price of your job is written in the quote by options, before any change.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Send my domain name',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Check my domain for free first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every setup',
    title: 'What does not change, whatever your host',
    intro: 'A badly made DNS change can block all your emails at once. Hence these precautions.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description:
          'The first opinion and the diagnosis are a reading. The settings start when you have said yes to a price.',
      },
      {
        title: 'Everything you send listed',
        description:
          'The mailbox, the quoting and invoicing software, the newsletter, the website form: everything that sends in your name is listed before touching the SPF.',
      },
      {
        title: 'A single SPF that stays readable',
        description:
          'A single SPF record for the domain, with all your services, and under the limit of 10 DNS lookups set by RFC 7208. Beyond it, recipients ignore it.',
      },
      {
        title: 'DMARC tightened step by step',
        description:
          'First a p=none policy with a report address, to see without blocking anything. Then, after reading the reports, quarantine and then reject.',
      },
      {
        title: 'Sending tested',
        description:
          'Test emails to several mail services, checking that SPF, DKIM and DMARC show PASS in the message header.',
      },
      {
        title: 'Written report',
        description:
          'What was changed in your DNS and in each software tool, and what to do if you add one, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business, a freelancer or an association that sends its quotes, invoices and replies from an address on its own domain name.',
    items: [
      {
        title: 'Your quotes land in your customers’ spam',
        description:
          'Orange now requires SPF, DKIM and DMARC from every sender, whatever the volume (rules updated on 1 September 2026); laposte.net has asked for them since September 2025. A tradesperson writing to customers at @orange.fr is concerned from the first quote.',
        link: { label: 'Test whether my emails go to spam', to: '/en/tools/email-spam-check-spf-dkim-dmarc' },
      },
      {
        title: 'Your emails bounce with an error message',
        description:
          'Gmail returns error 5.7.26 to an email without SPF or DKIM, Orange returns codes 515 (DMARC), 519 (SPF) and 535 (DKIM), Outlook.com error 550 5.7.515. Each of these codes points to a specific setting.',
      },
      {
        title: 'Your website or software sends in your name',
        description:
          'The SPF set by the host only covers its own mailbox. The website form, the invoicing software or the newsletter that send in your name are not in it, and their emails fail.',
      },
      {
        title: 'You read your business address in Gmail',
        description:
          'According to Google, a free Gmail account will no longer be able to send with an address hosted elsewhere from January 2027. Forwarding or moving to Google Workspace have their own page.',
        link: { label: 'The business email in Gmail offer', to: '/en/business-email-address-gmail' },
      },
      {
        title: 'Webmasters and agencies',
        description:
          'You set up your clients’ addresses and their emails go to spam: you can send them to me for the technical part, and I deal with them directly.',
      },
      {
        title: 'Not for: a @gmail.com or @orange.fr address',
        description:
          'With a consumer mail service, the service itself manages SPF, DKIM and DMARC: you have access to none of these settings. An address on your own domain name, on the other hand, can be set up fully.',
      },
      {
        title: 'Not for: the promise of never landing in spam again',
        description:
          'SPF, DKIM and DMARC are only part of the filtering. The reputation of the sending IP address, the content of the messages and recipients’ complaints count too: I tell you what I see, with no guarantee I cannot keep.',
      },
      {
        title: 'Not for: on-site visits',
        description:
          'I do not come on site. Everything is done remotely, with access to your DNS zone, by email first, by phone next.',
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, from your message to emails that arrive',
    intro: 'You can stop after each step. Nothing is changed before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You send me your domain name. I read your DNS and reply by email: what is in place, what is missing, where to start.',
      },
      {
        label: 'List of senders',
        title: 'Everything that sends in your name',
        description:
          'Together, we list the mailbox and every software tool that sends in your name. You receive a quote by options.',
      },
      {
        label: 'Settings',
        title: 'SPF, DKIM, then DMARC',
        description:
          'A single SPF with all your services, DKIM switched on in each one and its key published, then DMARC at p=none with a report address, 48 hours after SPF and DKIM as Google asks.',
      },
      {
        label: 'Tests and next steps',
        title: 'Test emails, written report, then tightening',
        description:
          'Test emails, a written report, then, after a few weeks of clean reports, moving DMARC to quarantine and reject.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'My business emails go to my customers’ spam: who can set up SPF, DKIM and DMARC?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, does it remotely, anywhere in France. I read what is in place in your domain name’s DNS, list everything that sends in your name (mailbox, invoicing software, newsletter, website form), set up SPF, DKIM and DMARC at your host and in each software tool, then send test emails and give you a written report. The first opinion is free, within 48 hours, by email.',
      },
      {
        question: 'How much does it cost to set up SPF, DKIM and DMARC?',
        answer:
          'The first opinion is free. The setup is priced in a quote after the diagnosis, because the price depends on your host, on how many software tools send in your name and on the state of the existing SPF. To give you an idea, here are the prices I show for the closest services: from €90 to forward your business address to Gmail while checking that emails arrive and do not go to spam; from €190 to move to Google Workspace, with sender authentication set up, plus the subscription paid to Google. Your price is written in a quote by options, before any change. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'I send few emails: am I concerned?',
        answer:
          'Yes. The 5,000 messages a day threshold only exists at Google and Microsoft, and only applies to their own mailboxes. Orange requires SPF, DKIM and DMARC from every sender (rules updated on 1 September 2026), laposte.net since September 2025, iCloud with no threshold. And even at Gmail, an email without SPF or DKIM can be rejected with error 5.7.26 from the first send.',
      },
      {
        question: 'My host already set up the SPF: why do my emails go to spam?',
        answer:
          'Because SPF alone is no longer enough: Orange, laposte.net and iCloud also want DKIM and DMARC. And the SPF set by the host only covers its own mailbox: the quoting software, the newsletter or the website form that send in your name are not in it. Finally, authentication is only part of the filtering: IP reputation, content and complaints count too.',
      },
      {
        question: 'My emails are no longer received at all: what should I do?',
        answer:
          'Read the error message that comes back: 5.7.26 at Gmail, 515, 519 or 535 at Orange, 550 5.7.515 at Outlook.com. Each one points to a setting (DMARC, SPF or DKIM). Then run the free check on this site on your domain name: a broken SPF, a revoked DKIM key or a malformed DMARC explain a sudden change. Then send me the domain and the error message.',
      },
      {
        question: 'Is DMARC at p=none enough?',
        answer:
          'To be accepted, often yes: Gmail and Outlook.com accept p=none for bulk senders, and Orange asks for a DMARC without specifying the policy. But p=none stops nothing: a spoofed email gets through just like yours. It is the starting point, with a report address. After a few weeks without failures on your legitimate sending, we move to quarantine, then to reject.',
      },
      {
        question: 'Can you guarantee my emails will no longer go to spam?',
        answer:
          'No, and nobody can. SPF, DKIM and DMARC make your emails recognised as coming from you. Each mail service then also looks at the reputation of the sending IP address, the content and recipients’ complaints. What I check before closing is the setup: SPF, DKIM and DMARC show PASS in the header of the test emails, and the report shows it.',
      },
      {
        question: 'Do I have to give you my mailbox password?',
        answer:
          'No. I need access to your domain name’s DNS zone (at your host or where the domain is registered) and, for DKIM, to the admin area of each software tool that sends in your name. The steps on the Google side are done with you, step by step in writing. Access stays in your name.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: everything is set in your DNS zone and in your software tools.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Gmail and business addresses in January 2027, moving to Google Workspace, OVH and o2switch mail: what I have written on these topics.',
  },
  contactCta: {
    title: 'Send me your domain name',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options, and nothing is changed before you agree on a price.',
    button: 'Send my domain name',
  },
  mobileContactBar: {
    text: 'Your emails go to spam?',
    buttonLabel: 'Send my domain name',
  },
}
