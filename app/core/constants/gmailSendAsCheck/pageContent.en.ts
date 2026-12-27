import type { DibodevGmailSendAsCheckPageContent } from '~/core/types/DibodevGmailSendAsCheckPage'
import { GMAIL_HELP_PAGE_URLS } from '~/core/constants/gmailSendAsCheck/pageShared'

const THIRD_PARTY_CHANGES_URL: string = `${GMAIL_HELP_PAGE_URLS.thirdPartyChanges}?hl=en`
const THIRD_PARTY_CHANGES_SOURCE_NAME: string = 'Gmail Help, third-party email accounts'

// Gmail labels and Google quotes are the wording of the English help pages (?hl=en); the reading dates are in `pageShared.ts`.
export const GMAIL_SEND_AS_CHECK_PAGE_EN: DibodevGmailSendAsCheckPageContent = {
  meta: {
    title: 'Gmail 2027: “Send mail as” stays, free address check',
    description:
      'Google changed its mind: “Send mail as” stays in Gmail. Only POP3 fetching of another address stops in January 2027. Test your address for free.',
    inLanguage: 'en',
    schemaAbout: '“Send mail as” stays, “Check mail from other accounts” and Gmailify end in Gmail in January 2027',
  },
  breadcrumbLabel: 'Gmail, January 2027: is my address affected?',
  shareImage: {
    titleLines: ['Gmail 2027: is my', 'address affected?'],
    highlight: 'affected',
    subtitle: '“Send mail as” stays, mail fetching stops: free check',
    badge: 'Free check',
    alt: 'Gmail, January 2027: is my address affected? Free check by Dibodev',
  },
  hero: {
    titleBefore: '“Send mail as” stays in Gmail, mail fetching stops: is your address ',
    titleHighlight: 'affected',
    titleAfter: '?',
    reassurances: ['Free, no sign-up', 'Result in one minute', 'Google page re-read on 27 December 2026'],
    description:
      'Google has reversed its decision. On 14 December 2026, its help page still announced the end of the “Send mail as” setting for addresses hosted elsewhere. Since its update of 16 December 2026, it says the opposite: this setting stays. What stops in January 2027 is mail fetching: Gmail will no longer fetch the mail of another address (the “Check mail from other accounts” setting). This affects business addresses on your own domain name hosted with OVHcloud, o2switch, IONOS or another host, as well as Orange, Free or SFR addresses (French internet providers) and Outlook or Yahoo addresses, when Gmail fetches their mail. Enter your address: the tool reads where it is hosted, asks you three questions, and tells you what stops for you and what to do.',
    authorIntro: 'Tool built by',
    authorBio:
      'freelance developer near Rennes, France. My own business address is hosted with o2switch and read in a free Gmail: I tested the solutions on 19 November 2026. I set up email for small businesses remotely and I reply within 24 hours.',
  },
  checker: {
    addressLabel: 'Your business email address',
    addressPlaceholder: 'contact@mycompany.com',
    addressHint:
      'Only the domain name (what follows the @) is sent to the tool, never the first part of the address. The tool reads the public mail servers of that domain: no email is sent, no password is asked for. Only the domain and its result are kept, for statistics.',
    submit: 'Test my address',
    checking: 'Reading the domain…',
    questionsTitle: 'Three questions to finish',
    questionsIntro:
      'Where your address is hosted does not say how you use it. Answer what you know: “I don’t know” is an answer.',
    questions: {
      reading: {
        label: 'Where do you read the emails of this address?',
        hint: '',
        options: {
          inGmail: 'In Gmail, with my @gmail.com account',
          elsewhere: 'Elsewhere (webmail, Outlook, Thunderbird…)',
        },
      },
      sending: {
        label: 'When you write from Gmail, which address do your recipients see?',
        hint: 'It is the address on the “From” line of a new message.',
        options: {
          domainAddress: 'My @{domain} address',
          gmailAddress: 'My @gmail.com address',
          unknown: 'I don’t know',
        },
      },
      receiving: {
        label: 'In Gmail, is your address on the “Check mail from other accounts” line?',
        hint: 'On a computer: gear icon, “See all settings”, “Accounts and Import” tab.',
        options: {
          listed: 'Yes, it is there',
          notListed: 'No, the line is empty',
          unknown: 'I have not looked',
        },
      },
    },
    resultLabel: 'Your result',
    idleTitle: 'Enter your address to start',
    idleText:
      'The tool says where your mail is hosted, with Google or elsewhere, then, after three questions, what stops for you in January 2027: receiving in Gmail, or nothing. Sending with your address carries on.',
    loadingTitle: 'Reading the domain…',
    loadingText: 'I read the mail servers of this domain name. A few seconds.',
    errorTitles: {
      invalid: 'Address to correct',
      unreachable: 'Domain unreachable',
      rateLimited: 'Too many checks',
      failed: 'Check impossible',
    },
    errorTexts: {
      invalid: 'Enter an email address, like contact@mycompany.com, or a domain name: only what follows the @ is used.',
      unreachable: 'The servers of {domain} did not answer: try again in a moment.',
      rateLimited: 'You ran many checks in a short time. Try again in a few minutes.',
      failed: 'Something went wrong on my side. Try again in a moment, or send me your address.',
    },
    hostingTitle: 'Where your mail is',
    hostingLines: {
      gmailAddress: '{domain} is a Gmail address: it is hosted by Google.',
      googleHosted: 'The mail of {domain} is hosted with Google (Google Workspace).',
      consumerMailbox: '{domain} is a mailbox service hosted outside Google.',
      thirdParty: 'The mail of {domain} is hosted with {host}, not with Google.',
      noMailSetup: '{domain} has no mail server: this domain receives no email.',
      invalidDomain: '',
    },
    unknownHostName: 'a host the tool does not recognise (server {mxHost})',
    pendingTitle: 'Address hosted outside Google',
    pendingText:
      'It may be affected, depending on how its mail arrives in Gmail. Answer the three questions: the verdict shows here.',
    verdictTitles: {
      bothAffected: 'Affected: receiving stops, sending carries on',
      sendingAffected: 'Not affected: “Send mail as” stays',
      receivingAffected: 'Affected: receiving in Gmail stops',
      notAffected: 'Not affected, with your current settings',
      toCheck: 'To check in Gmail: one minute',
      notInGmail: 'Not affected: you do not use Gmail for this address',
      googleHosted: 'Not affected: address hosted with Google',
      gmailAddress: 'Not affected: it is a Gmail address',
      noMailSetup: 'No mail on this domain',
      invalidDomain: 'Domain not found',
    },
    verdictTexts: {
      bothAffected:
        'In January 2027, according to Google, Gmail will stop fetching the mail of your @{domain} address from {host}: the “Check mail from other accounts” setting stops. New emails will stay with {host}, without arriving in Gmail. Emails that have already arrived stay. Sending with @{domain} carries on: the “Send mail as” setting stays, according to the Google help page updated on 16 December 2026.',
      sendingAffected:
        'Good news: you can keep writing from Gmail with your @{domain} address. Google had announced the end of the “Send mail as” setting. Its help page, updated on 16 December 2026, now says it stays. And Gmail does not fetch your mail from {host}: if it arrives in Gmail, it is through forwarding, which carries on. Nothing to do.',
      receivingAffected:
        'In January 2027, according to Google, Gmail will stop fetching the mail of your @{domain} address from {host}: the “Check mail from other accounts” setting stops. New emails will stay with {host}, without arriving in Gmail. Emails that have already arrived stay. And if you want to write with your @{domain} address from Gmail, the “Send mail as” setting remains available.',
      notAffected:
        'Your address is not on the “Check mail from other accounts” line: if your @{domain} mail arrives in Gmail, it is through automatic forwarding set up with {host}, which Google does not touch. Nothing to do. And if one day you want to write to your customers with your @{domain} address from Gmail, the “Send mail as” setting remains available.',
      toCheck:
        'Your address is hosted with {host}: it is affected if Gmail fetches its mail. Open Gmail on a computer, the gear icon, “See all settings”, “Accounts and Import” tab, and read the “Check mail from other accounts” line.',
      notInGmail:
        'The January 2027 change only affects Gmail. If you read and send your @{domain} mail in the webmail of your host, in Outlook, Thunderbird or Apple Mail, nothing changes for you.',
      googleHosted:
        'The mail of {domain} is already with Google: Gmail does not have to fetch it from anywhere else, and the mail fetching that stops in January 2027 does not concern you. Google also writes that “Send as” remains supported for Google Workspace accounts. Nothing to do for {domain}.',
      gmailAddress:
        'Google says so: sending with another Gmail address remains possible. The January 2027 change affects the fetching of addresses hosted elsewhere. If you also have an address on your own domain name, test that one.',
      noMailSetup:
        'No address at @{domain} can receive email. Check what follows the @ in your business address and run the test again.',
      invalidDomain:
        'No server answers for {domain}: the name is misspelt, expired, or not registered yet. Check what follows the @ in your address.',
    },
    stepsTitle: 'What to do, in order',
    verdictSteps: {
      bothAffected: [
        'Before January: set up automatic forwarding with {host}, from your @{domain} address to your Gmail address, to keep receiving.',
        'Change nothing on the “Send mail as” line: you keep writing with @{domain} from Gmail.',
        'Send yourself a test email from another address, and look in the Gmail Spam folder too.',
      ],
      receivingAffected: [
        'Set up automatic forwarding with {host}, from your @{domain} address to your Gmail address: Google confirms that forwarding keeps working.',
        'Send yourself a test email from another address, and look in the Gmail Spam folder too.',
        'Keep access to the webmail of {host}: that is where the mail stays if forwarding stops one day.',
      ],
      toCheck: [
        '“Check mail from other accounts” line: if your @{domain} address is listed there, receiving stops in January 2027. If it is not there and your mail still arrives, it is forwarding: it carries on.',
        'Come back here and change your answer to the third question: the tool gives you the steps to follow.',
      ],
    },
    hostGuideTitle: 'The guide for your mail host',
    disclaimer:
      'The tool reads where the domain is hosted; it does not see the settings of your Gmail. The verdict rests on your answers and on the Google help page re-read on 27 December 2026. Google has not given a precise day.',
    idleCtaIntro:
      'Would you rather I had a look? Send me your address: I tell you within 24 hours what is affected and which solution suits you.',
    idleCtaLabel: 'Ask for free advice',
    ctaIntro:
      'I can handle it remotely: forwarding, domain name settings, the move to Google Workspace, sending tests. First advice free within 24 hours, and if a free setting is enough for you, I tell you so.',
    ctaLabel: 'Send my result',
  },
  mobileContactBar: {
    text: 'Need help with your address?',
    buttonLabel: 'Ask for free advice',
  },
  summary: {
    eyebrow: 'In short',
    text: 'Google has reversed its decision: its help page, updated on 16 December 2026, says that “Send as” stays available in Gmail for addresses hosted elsewhere. What stops in January 2027 is mail fetching: Gmail will no longer fetch the mail of another mailbox (“Check mail from other accounts”), and Gmailify stops. A business address hosted with OVHcloud, o2switch or IONOS and fetched by a free Gmail is therefore affected for receiving only. Automatic forwarding set up with the host is enough: you receive in Gmail and you keep replying there with your address.',
    dateLabel: 'Google help page re-read on 27 December 2026. Google gives no precise day.',
  },
  facts: {
    anchorId: 'what-stops',
    eyebrow: 'What Google says',
    title: 'What stops in Gmail in January 2027, and what stays',
    intro: 'Six facts, each read on 27 December 2026 on the Google help page, updated on 16 December 2026.',
    facts: [
      {
        contextLabel: 'Since 16 December 2026',
        title: '“Send mail as” stays for addresses hosted elsewhere',
        text: 'Google writes: “Gmail will no longer end support for the ‘Send as’ feature for non-Gmail addresses.” On 14 December 2026, the same page still announced the end of this setting. Google calls the feature “Send as”; in Gmail, the setting is named “Send mail as”, in the “Accounts and Import” tab.',
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Sending',
        title: 'Nothing to change if you already write with your address',
        text: '“If you currently send email from a different address in Gmail, you don’t need to take action for your existing setup.” Google adds that this includes “custom domains that use an external outgoing mail server (SMTP)”: that is the case of an address on your own domain name that sends through the server of its host.',
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'January 2027',
        title: '“Check mail from other accounts” (POP3 fetching) stops',
        text: 'Google writes: “Gmail on the web will no longer pull in emails from third-party accounts using POP.” So Gmail will no longer fetch the mail of another mailbox. Gmailify stops at the same time.',
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Since January 2026',
        title: 'New set-ups are already closed',
        text: 'According to Google’s timeline, new POP fetching and Gmailify set-ups have been closed since January 2026, and Google adds: “Existing setups continue to work while you switch to another option.” So fetching that works today works until it is removed, in January 2027.',
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Timeline',
        title: 'No precise day is announced',
        text: 'Google’s timeline has four stages: announcement in September 2025, new set-ups closed in January 2026, confirmation in December 2026 that “Send as” stays, then removal of Gmailify and POP fetching in January 2027. The page gives no day.',
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Solutions',
        title: 'Google recommends four options, including forwarding',
        text: 'To people who read another address in Gmail on a computer, Google recommends: the website or app of their email provider, a desktop mail app, the Gmail app on a phone, or automatic forwarding of mail to Gmail. And since “Send as” stays, you keep replying from Gmail with your address.',
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
    ],
    calloutEmphasizedIntro: 'What Google does not write.',
    calloutText:
      'Google gives no precise day in January 2027, and does not say whether all accounts will be cut off on the same day. I will correct this page if Google clarifies.',
  },
  unchanged: {
    anchorId: 'what-continues',
    eyebrow: 'What carries on',
    title: 'What does not change in January 2027',
    intro: 'Written by Google on the same help page, re-read on 27 December 2026.',
    items: [
      {
        title: '“Send mail as”, for all your addresses',
        description:
          'In Gmail on a computer and in the Gmail app, you keep writing with another Gmail address, an alias, or an address hosted elsewhere. Google lists “custom domains, including addresses set up with an external outgoing mail server (SMTP)”.',
      },
      {
        title: 'Automatic forwarding to Gmail',
        description:
          'Forwarding set up with your host keeps bringing your mail into Gmail. Google: “You can set up your third-party email provider to automatically forward incoming messages to your Gmail address.”',
      },
      {
        title: 'The Gmail app on your phone',
        description:
          'On Android, iPhone and iPad, you can still add the address of another provider as a separate account, read it and write with it. Only Gmailify features, such as Gmail’s spam protection, no longer apply to those accounts.',
      },
      {
        title: 'Emails that have already arrived',
        description:
          '“Any messages you’ve already imported from a third-party account into Gmail will stay in your inbox.”',
      },
      {
        title: 'Gmail in Outlook, Thunderbird or Apple Mail',
        description: 'If you read your Gmail address in an email program, Google says so: “nothing changes”.',
      },
      {
        title: 'POP fetching in the Gmail app for Android',
        description:
          'Google writes: “You can continue to check third-party email accounts using POP in the Gmail app for Android.” It is in Gmail on the web, the one in your browser, that fetching stops.',
      },
    ],
  },
  gmailSteps: {
    eyebrow: 'Check it yourself',
    title: 'How to check in Gmail in one minute',
    intro: 'On a computer, not on a phone: these settings are not in the app.',
    steps: [
      {
        label: 'Settings',
        title: 'Open the Gmail settings',
        description: 'In Gmail on a computer, click the gear icon at the top right, then “See all settings”.',
      },
      {
        label: 'Tab',
        title: 'Go to “Accounts and Import”',
        description: 'The tab is called “Accounts” on some accounts.',
      },
      {
        label: 'Sending',
        title: 'Read the “Send mail as” line',
        description:
          'If your business address is listed there, under your Gmail address, you write with it from Gmail. This setting stays: nothing to change on this line.',
      },
      {
        label: 'Receiving',
        title: 'Read the “Check mail from other accounts” line',
        description:
          'If your address is listed there, Gmail fetches your mail from the host: this receiving stops in January 2027. If the line is empty and your mail still arrives, it comes from forwarding, which carries on.',
      },
      {
        label: 'Result',
        title: 'Enter your answers in the test',
        description: 'The test at the top of this page then tells you what to do, and in which order.',
      },
    ],
  },
  solutions: {
    anchorId: 'solutions',
    eyebrow: 'The solutions',
    title: 'Five ways to keep receiving your mail, from free to €8.10 a month',
    intro:
      'What each one keeps, what it costs, and who it suits. Google’s prices for France, read on 19 November 2026.',
    solutionColumnLabel: 'Solution',
    coverageColumnLabel: 'What you keep',
    costColumnLabel: 'Cost',
    rows: [
      {
        name: 'Automatic forwarding to Gmail',
        coverage:
          'You still receive in Gmail, and you reply there with your business address thanks to “Send mail as”, which stays. It is the complete free solution.',
        price: '€0',
        priceCondition: 'Set up with the host, to do before January',
      },
      {
        name: 'The host’s webmail',
        coverage:
          'You read and you write with your business address on the website of your host. Nothing goes through Gmail, and nothing depends on Google.',
        price: '€0',
        priceCondition: 'Included in your hosting',
      },
      {
        name: 'Email program',
        coverage:
          'Thunderbird, Outlook or Apple Mail read and send with your business address. You leave the Gmail screen for this address.',
        price: '€0',
        priceCondition: 'Thunderbird and Apple Mail are free',
      },
      {
        name: 'Gmail app on your phone',
        coverage: 'Your address added as a separate account: reading and sending, on the phone only.',
        price: '€0',
        priceCondition: 'Android, iPhone and iPad',
      },
      {
        name: 'Google Workspace',
        coverage:
          'Your business address becomes a mailbox hosted by Google: same screen as Gmail, no forwarding to watch, and addresses for a team.',
        price: '€6.80 to €8.10 excl. VAT per month',
        priceCondition: 'Per mailbox: €6.80 with a one-year commitment, €8.10 without. 14-day trial',
      },
    ],
    calloutEmphasizedIntro: 'My opinion.',
    calloutText:
      'For one person, free forwarding is enough: you receive in Gmail and you keep writing there with your business address. Google Workspace is no longer a required step. It is a choice, useful if you want a mailbox hosted by Google, with no forwarding to watch, or addresses for a team, for €81.60 to €97.20 excl. VAT per year and per mailbox.',
  },
  hosts: {
    anchorId: 'hosts',
    eyebrow: 'With your host',
    title: 'Where to set up forwarding to Gmail, host by host',
    intro:
      'Forwarding is set up with whoever hosts the address, never in Gmail. Official pages of French hosts and internet providers, read on 19 November 2026; the labels are those of their French screens.',
    hostColumnLabel: 'Host',
    detailColumnLabel: 'Where to set it up',
    guideColumnLabel: 'Official page',
    rows: [
      {
        name: 'OVHcloud',
        detail:
          'Control panel, “Web Cloud”, “Emails”, “Redirections” tab, “Créer une redirection” (create a redirection) button, with the “Conserver une copie locale” (keep a local copy) box.',
        linkLabel: 'Redirections guide, OVHcloud (in French)',
        linkUrl:
          'https://docs.ovhcloud.com/fr/guides/web-cloud/email-and-collaborative-solutions/common-email-features/feature-redirections',
      },
      {
        name: 'o2switch',
        detail:
          'In cPanel, the “Redirecteurs” (forwarders) tool; a copy stays in the original mailbox. o2switch itself advises against forwarding to an outside address such as Gmail, because of the spam risk, and recommends an email program.',
        linkLabel: 'Email forwarders, o2switch (in French)',
        linkUrl: 'https://faq.o2switch.fr/cpanel/emails/redirecteur-email/',
      },
      {
        name: 'IONOS',
        detail:
          'Control panel, “Email” section, the address, “Redirection” line, “Ajouter une redirection” (add a redirection). The IONOS mailbox keeps the email and a copy goes to Gmail.',
        linkLabel: 'Set up a redirection, IONOS (in French)',
        linkUrl:
          'https://www.ionos.fr/assistance/email/mail-basic-setup-configuration-de-base-de-la-messagerie/configurer-une-redirection-de-mails/',
      },
      {
        name: 'Orange',
        detail:
          'In Mail Orange: settings, “généralités” (general), “transfert de mails” (mail forwarding), “Transférer tous les mails vers une autre boîte mail” (forward all mail to another mailbox).',
        linkLabel: 'Redirect your mail, Orange (in French)',
        linkUrl:
          'https://assistance.orange.fr/ordinateurs-peripheriques/installer-et-utiliser/l-utilisation-du-mail-et-services-associes/mail-orange/parametrer-la-boite-mail/mail-orange-rediriger-vos-emails-vers-une-autre-boite-mail_196861-741574',
      },
      {
        name: 'La Poste',
        detail:
          'No forwarding: the laposte.net help says that its mail service does not let you redirect your messages to another mailbox. What remains: its webmail, its app and the Gmail app on your phone.',
        linkLabel: 'laposte.net help (in French)',
        linkUrl:
          'https://aide.laposte.net/contents/comment-transferer-automatiquement-les-courriers-de-ma-boite-laposte-net-vers-une-autre-adresse-e-mail',
      },
      {
        name: 'Free',
        detail:
          'I did not find automatic forwarding in the official Free help. What remains: the Free webmail, an email program and the Gmail app on your phone.',
        linkLabel: 'Mail settings, Free (in French)',
        linkUrl: 'https://assistance.free.fr/articles/609',
      },
      {
        name: 'SFR',
        detail:
          'I did not find automatic forwarding in the official SFR help. What remains: SFR Mail, an email program and the Gmail app on your phone.',
        linkLabel: 'Set up your mail, SFR (in French)',
        linkUrl: 'https://assistance.sfr.fr/sfrmail-appli/sfrmail/configurer-messagerie-recevoir-email-sfr.html',
      },
    ],
    calloutEmphasizedIntro: 'Your host is not in the list?',
    calloutText:
      'The principle is the same everywhere: forwarding (“transfert”, “redirection” or “faire suivre” on French screens) is set up in the control panel of the host. The test at the top of the page also recognises Infomaniak, Gandi, Hostinger, LWS, Microsoft 365, Zoho and Proton.',
  },
  pitfalls: {
    anchorId: 'pitfalls',
    eyebrow: 'The pitfalls',
    title: 'Four pitfalls to avoid when you switch',
    intro: 'Met or checked on 19 November 2026, while making the move on a test account.',
    pitfallLabel: 'The common mistake',
    items: [
      {
        title: 'Your emails go to spam after the change',
        text: 'When an address changes sending server, the domain name must authorise it, with a line called SPF in its settings. Without it, my first email sent from Google Workspace landed in spam. Once the line was added, the next one arrived in the inbox.',
        pitfall: 'Testing one minute after the setting: you have to wait a few minutes for it to be read everywhere.',
      },
      {
        title: 'The other addresses of the domain',
        text: 'If you move to Google Workspace, all the mail of the domain goes to Google, which warns that you will need to include every email address already set up with your domain. Each existing address (contact@, quotes@, billing@) must be recreated before the switch, as a mailbox or as an alias.',
        pitfall:
          'Forgetting an address that is only used by the website forms or for invoices: its emails are lost without any error message.',
      },
      {
        title: 'Forwarding is not a mailbox',
        text: 'A forwarded email can be refused or filed as spam by Gmail. Google says so: “Forwarding email messages can affect email authentication.” Keep the mailbox with the host and its webmail close at hand.',
        pitfall: 'Deleting the mailbox with the host once forwarding is set up.',
      },
      {
        title: 'Tools that ask for your password',
        text: 'Extensions and services promise to fetch your mailbox in place of Gmail. My advice: be wary of those that ask for the password of your mailbox. None of the five solutions on this page needs it.',
        pitfall: 'Giving the password of your mailbox to an unknown service to save ten minutes.',
      },
    ],
  },
  experience: {
    eyebrow: 'First-hand',
    title: 'What I tested on 19 November 2026',
    emphasizedIntro: 'I am affected too.',
    text: 'My business address is hosted with o2switch and I read it in a free Gmail, with the two settings, only one of which stops in the end: mail fetching. On 19 November 2026, when Google was still announcing the end of both, I made the move to Google Workspace on a test Gmail account: the “Upgrade this account” option of Google Workspace (“Mettre à niveau ce compte” on the French sign-up page) kept the same mailbox, the same password and the 1,799 conversations, with the old address and the new one in the same mailbox. From the first screen to the one saying that Gmail is active, about 40 minutes, domain name settings included. What I did not check: going back.',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Gmail and your business address in 2027',
    questions: [
      {
        question: 'Is Gmail removing “Send mail as”?',
        answer:
          'No. On 14 December 2026, the Google help page still announced the end of this setting for addresses hosted elsewhere. Since its update of 16 December 2026, it says the opposite: “Gmail will no longer end support for the ‘Send as’ feature for non-Gmail addresses.” If you already write with your business address from Gmail, you have nothing to change.',
      },
      {
        question: 'On what date does Gmail stop “Send mail as” and fetching mail from other accounts?',
        answer:
          '“Send mail as” no longer stops: the Google help page, updated on 16 December 2026, says it stays. For fetching mail from other accounts, Google writes “In January 2027”, without giving a day, and does not say whether all accounts will be cut off on the same day. This page is updated if Google clarifies or moves the date.',
      },
      {
        question: 'Is Gmail ending POP3 in 2027?',
        answer:
          'Yes, for fetching: in January 2027, according to Google, Gmail on the web stops fetching by POP3 the mail of an address hosted elsewhere (the “Check mail from other accounts” setting). Reading your Gmail address in Outlook or Thunderbird does not change, and the Gmail app on a phone can still read another address, added as a separate account. Sending with “Send mail as” is not affected.',
      },
      {
        question: 'The end was announced for January 2026: why does my mail fetching still work?',
        answer:
          'Several articles had announced January 2026. According to Google’s timeline, re-read on 27 December 2026, January 2026 is when new set-ups were closed: “Existing setups continue to work while you switch to another option.” A fetch that is already set up therefore works until it is removed, in January 2027.',
      },
      {
        question: 'Is my business address at OVH, o2switch or IONOS affected?',
        answer:
          'Yes, if Gmail fetches its mail through the “Check mail from other accounts” setting: this receiving stops in January 2027. No, if its mail arrives in Gmail through forwarding, if you use it in the webmail of the host, in Outlook or Thunderbird, or if the mail of the domain is with Google Workspace. In every case, you can keep writing with it from Gmail: “Send mail as” stays.',
      },
      {
        question: 'Will I lose the emails already received in Gmail?',
        answer:
          'No. Google says so: “Any messages you’ve already imported from a third-party account into Gmail will stay in your inbox.” What stops is the arrival of new emails through “Check mail from other accounts”.',
      },
      {
        question: 'How do I keep receiving the mail of my business address in Gmail?',
        answer:
          'By setting up automatic forwarding with your host, from your business address to your Gmail address. It is one of the four options Google recommends. Keep the mailbox with the host: according to Google, a forwarded email can be filed as spam. Google also advises adding the original address to the “Send mail as” setting.',
      },
      {
        question: 'How do I keep sending with my business address from Gmail?',
        answer:
          'You have nothing to do: the “Send mail as” setting stays, including for an address on your own domain name that sends through the server of its host. Google Workspace (€6.80 to €8.10 excl. VAT per month and per mailbox, prices read on 19 November 2026) is no longer needed for that: it is a choice, if you want a mailbox hosted by Google.',
      },
      {
        question: 'Is the Gmail app on a phone affected?',
        answer:
          'Not for sending: “Send mail as” also stays in the Gmail mobile app. And Google writes that you can still add the address of another provider there as a separate account, read it and write with it. Only Gmailify features, such as Gmail’s spam protection, no longer apply to those accounts.',
      },
      {
        question: 'Is my Orange, Free, SFR or laposte.net address read in Gmail affected?',
        answer:
          'Yes, if Gmail fetches its mail through the “Check mail from other accounts” setting: this receiving stops in January 2027. Emails that have already arrived stay. For what comes next: automatic forwarding when the provider offers it (Orange does, laposte.net writes that it does not), its webmail, or the Gmail app on your phone. And you can still write with this address from Gmail.',
      },
      {
        question: 'What is Gmailify, and what changes?',
        answer:
          'Gmailify applies Gmail features (spam protection, categories, search) to a Yahoo, Outlook or other mailbox linked to Gmail. Google stops it at the same time as fetching mail from other accounts, in January 2027.',
      },
      {
        question: 'Is Gmail becoming a paid service in January 2027?',
        answer:
          'No. Free Gmail stays free: only “Check mail from other accounts” and Gmailify stop. “Send mail as” stays. Google Workspace (€6.80 excluding tax per month with a one-year commitment, the price read for France) is only one of the five solutions, and the other four are free.',
      },
      {
        question: 'How much does Google Workspace cost for a single address?',
        answer:
          'On Google’s price page for France, read on 19 November 2026: Business Starter at €6.80 excluding VAT per user per month with a one-year commitment, which is €81.60 excl. VAT per year. Without a commitment, I read €8.10 per month in the admin console, which is €97.20 excl. VAT per year. Free 14-day trial. One mailbox is enough for one person: the other addresses of the domain can be aliases of it.',
      },
      {
        question: 'Does moving to Google Workspace lose the old emails of the free Gmail?',
        answer:
          'No, in my test of 19 November 2026: with the “Upgrade this account” option (“Mettre à niveau ce compte” on the French sign-up page), the free Gmail account became a Google Workspace account while keeping the same mailbox, the same password and all the emails. The sign-in address becomes the one on the domain name, and Google Family, Google Fit and Google Nest are no longer available on this account. I did not check going back.',
      },
      {
        question: 'Can you do the set-up for me?',
        answer:
          'Yes, remotely: I look at what is in place with your host and in Gmail, I suggest the simplest solution, then I do the settings and the sending tests with you. The diagnosis is free, within 24 hours. Then from €90 to keep your free Gmail with forwarding, from €190 to upgrade it to Google Workspace, with the price given before I start. And if a free setting is enough for you, I tell you so.',
      },
    ],
  },
  relatedArticles: {
    title: 'The guides in this series',
    intro:
      'The step-by-step for each host, the troubleshooting if your emails already no longer go out, and the move to Google Workspace told step by step.',
  },
  nextTools: {
    eyebrow: 'Other checks',
    title: 'While you are here',
  },
  contactCta: {
    title: 'Send me your business address',
    description: 'I tell you within 24 hours what is affected and which solution suits you. First advice free.',
    button: 'Ask for free advice',
  },
}
