import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  BLIND_COPY_ADVICE_SOURCE,
  CHANGE_OF_ADDRESS_DECLARATION_SOURCE,
  EMAIL_ADDRESS_CHANGE_TEMPLATE_DOCX_PATH,
  EMAIL_ADDRESS_CHANGE_TEMPLATE_PDF_PATH,
  EMAIL_ADDRESS_CHANGE_TEMPLATE_UPDATED_AT,
  EMAIL_ADDRESS_CHANGE_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/emailAddressChange/pageShared'
import { GMAIL_HELP_PAGE_URLS } from '~/core/constants/gmailSendAsCheck/pageShared'

export const EMAIL_ADDRESS_CHANGE_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Email address change: free French template (Word, PDF)',
    description:
      'Message telling your contacts your email address has changed, auto-reply text and checklist of accounts to update: free French template, Word, PDF, Excel.',
    inLanguage: 'en',
    schemaAbout:
      'French template of a message announcing a change of email address, an auto-reply text and a checklist of accounts to update',
  },
  breadcrumbLabel: 'Email address change',
  shareImage: {
    titleLines: ['Email address change', 'messages ready to copy'],
    highlight: 'Email address change',
    subtitle: 'Message to your contacts, auto-reply and checklist of accounts to update, in Word, PDF and Excel',
    badge: 'Free, no sign-up',
    icon: 'fileText',
    alt: 'Free French template for a change of email address: messages to tell your contacts, auto-reply and checklist of accounts to update in Word, PDF and Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Email address change',
    titleAfter: ': free French message template, Word, PDF and Excel (+ checklist of accounts to update)',
    reassurances: ['3 messages ready to copy', '38 accounts to tick, by family', 'No sign-up, no email'],
    aboutTitle: 'About the template',
    description:
      'People change email address for three reasons: they leave their internet provider and the address that came with it, they move to an address on their own domain name for their business, or the old one has become awkward (a teenage nickname, an inbox drowned in advertising). In all three cases two jobs remain: telling your contacts, and replacing the old address wherever it is used as a login. Page 1 of the template, written in French, gives the messages to send, page 2 the accounts to go through, and the Excel file counts what is left. This page gives the English wording of the messages further down.',
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. Before writing this page, on 14 December 2026, I re-read Google’s help page on Gmailify and POP access and the French Service-Public page on the change of address declaration.',
    updatedAt: EMAIL_ADDRESS_CHANGE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For freelancers, tradespeople and small businesses changing their business address, and for individuals leaving the address of their internet provider. Three files in French, no form to fill in: the Word file is there to copy and edit, the PDF prints so you can tick with a pen, the Excel file tracks the accounts and completes the messages.',
    files: [
      {
        label: 'Download the PDF template',
        href: EMAIL_ADDRESS_CHANGE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: EMAIL_ADDRESS_CHANGE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, counter calculated, in French',
      },
      {
        label: 'Download the Word version',
        href: EMAIL_ADDRESS_CHANGE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your situation. The checklist gives names of families and organisations, not the steps on each website, which change often. It is not legal advice.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'Three messages to copy, a checklist of accounts and, in the Excel file, a counter',
    intro:
      'The PDF and the Word file fit on two A4 pages: the messages on the front, the list of accounts on the back. In the messages, each item in square brackets is replaced by yours: [nouvelle adresse] (new address), [date], [nom de l’entreprise] (company name). The Excel file turns the list into a tracking table and fills in the messages from a few yellow cells.',
    documents: [
      {
        title: 'The messages to tell people',
        format: 'Page 1 of the PDF and the Word file, “Messages à copier” sheet of the Excel file',
        items: [
          'A “Vos repères” frame: old address, new address, date from which the new one is used, date until which the old one is read',
          'Message to your customers and suppliers, with its subject line: the new address, the date, the records to correct on their side (orders, invoices, reminders) and a sentence saying nothing else changes, bank details included',
          'Message to family and friends, shorter, which thinks of the groups and lists someone has added you to: club, school, family',
          'Auto-reply to set on the old address, in two versions: “your message reached me” while forwarding works, “please send it again” once the mailbox is no longer read',
          'A line to add to your signature for a few months: “Nouvelle adresse : …” (new address)',
          'The recommended order as five tick boxes, with the date of each step',
        ],
      },
      {
        title: 'The checklist of accounts to update',
        format: 'Page 2 of the PDF and the Word file, “Comptes à mettre à jour” sheet of the Excel file',
        items: [
          '38 lines in 8 families, each with its box and its “fait le” (done on) column',
          'First, identity and security: Apple, Google or Microsoft account, password manager, digital identity',
          'Public bodies, with the names used in France: impots.gouv.fr (tax), Ameli (health insurance), CAF or MSA (family benefits), France Travail (employment), Urssaf, pension fund, ANTS (driving licence and vehicle papers), town hall and school',
          'Bank and insurance, energy, phone and broadband, health, employer or customers, online shops, subscriptions and social networks',
          'For a business: email signature, business cards, quotes and invoices, website, Google business listing, directories, domain name and host, invoicing software',
          'Four free lines, the “accounts updated … out of …” counter and a box on how to find forgotten accounts',
        ],
      },
      {
        title: 'The tracking table',
        format: '“Comptes à mettre à jour” and “Par famille” sheets of the Excel file, with no equivalent in the PDF',
        items: [
          'One line per account: account or organisation, family, “old address replaced” (Oui, Non, Sans objet: yes, no, not applicable), date, note; 38 lines filled in and 22 free',
          'At the top, the “done / total” counter, what is left and the share already done; a line set to “Sans objet” leaves the total',
          'A warning on lines marked “Oui” with no date',
          '“Par famille” sheet: for each family, the accounts to do, done and left',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to use it',
    title: 'Changing email address in the right order, in four steps',
    intro:
      'The classic mistake is closing the old address too early: as long as an account is still tied to it, that is where the link to reset a password goes. The order below avoids it.',
    steps: [
      {
        label: 'Step 1',
        title: 'Keep the old address open and forward it',
        description:
          'Create the new address and leave the old one alone. On the old one, set up forwarding to the new address, then an auto-reply with version A of the template. Both settings live in your old mailbox and only work as long as that mailbox exists.',
      },
      {
        label: 'Step 2',
        title: 'Tell your contacts',
        description:
          'Send message 1 to your customers and suppliers and message 2 to family and friends, from the new address so that they can reply to it. When writing to several people at once, put their addresses in blind copy (Bcc). Add the “new address” line to your signature.',
      },
      {
        label: 'Step 3',
        title: 'Update the accounts, one by one',
        description:
          'Start with the “En premier” family: the accounts used to identify you or to recover a password. Then public bodies, the bank, and the rest. Tick and write the date; in the Excel file, choose “Oui” and the counter moves. Every message that still arrives through forwarding shows you an account you forgot.',
      },
      {
        label: 'Step 4',
        title: 'Close the old address after several months',
        description:
          'When nothing useful has arrived on the old address for several months, switch the auto-reply to version B, then close the mailbox. If it comes from an internet provider you are leaving, ask them before you cancel how long and on what terms it stays accessible.',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What you need to know',
    title: 'January 2027: if you were reading this address in Gmail',
    intro:
      'Many people read in Gmail an address hosted somewhere else. Google has announced the end of two features used for that: it is one of the reasons to change address, or to change setup. Two facts read on Google’s help page on 14 December 2026, then two pointers for telling everyone.',
    facts: [
      {
        contextLabel: 'Gmail, January 2027',
        title: 'End of Gmailify and of “Check mail from other accounts”',
        text: 'Google’s help page on the changes to Gmailify and POP in Gmail says Gmail is ending two features: Gmailify, and fetching another account’s mail over POP, “Check mail from other accounts”. They stop taking new users after the first quarter of 2026, and Google writes: “Existing users can still use the feature until January 2027.”',
        sourceName: 'Gmail Help',
        sourceUrl: `${GMAIL_HELP_PAGE_URLS.gmailifyAndPop}?hl=en`,
      },
      {
        contextLabel: 'Gmail, what remains',
        title: 'What Google offers instead',
        text: 'According to the same page, messages already synced stay in Gmail. For what comes next it names two routes: setting up automatic forwarding from the other mailbox to Gmail, or adding the other account in the Gmail mobile app, which connects to it over IMAP. For a work or school account, it points to the administrator and Google Workspace.',
        sourceName: 'Gmail Help',
        sourceUrl: `${GMAIL_HELP_PAGE_URLS.gmailifyAndPop}?hl=en`,
      },
      {
        contextLabel: 'In France, Service-Public',
        title: 'One declaration for several public bodies',
        text: 'In France, the online service “Déclaration de changement d’adresse” is first meant for people moving home, but its page says it can also report a change of email address and phone number. It lists the bodies that receive it, including the tax office, France Travail and pension funds, and says this does not apply to some of them, including the Caf, the MSA, the CPAM and EDF: there, the address is corrected in the online account. Other countries have their own services; the checklist is a reminder of families to go through.',
        sourceName: CHANGE_OF_ADDRESS_DECLARATION_SOURCE.name,
        sourceUrl: CHANGE_OF_ADDRESS_DECLARATION_SOURCE.url,
      },
      {
        contextLabel: 'Writing to several people',
        title: 'Addresses in blind copy',
        text: 'Telling your whole address book in one message shows everyone’s address to everyone else if they sit in “To” or “Cc”. In its advice to social sector professionals, the CNIL, the French data protection authority, recommends putting addresses in blind copy when writing to several people, so as not to reveal their names and addresses to the others. I do the same for any group message, and message 1 of the template says so.',
        sourceName: BLIND_COPY_ADVICE_SOURCE.name,
        sourceUrl: BLIND_COPY_ADVICE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Email address change: your questions',
    questions: [
      {
        question: 'Is the template really free?',
        answer:
          'Yes. The Word, PDF and Excel files download without sign-up or email address, and you can edit, print and reuse them as much as you want. The only trade-off: a “template by Dibodev” line in the footer, which you may remove.',
      },
      {
        question: 'How do I tell my contacts my email address has changed?',
        answer:
          'With a short message, sent from the new address, that says four things: the new address, the date from which to use it, until when the old one is read, and that nothing else changes. For a business message, add the records to correct on the recipient’s side (where invoices and orders are sent) and state that your bank details stay the same: a message announcing new contact details makes people careful, so remove the doubt.',
      },
      {
        question: 'Do you have the message in English?',
        answer:
          'The files are in French; here is the same business message in English. “Hello, from [date], [company name] is changing its email address. Please write to [new address] from now on and replace the old one in your contacts and in your records (orders, invoices, reminders). The old address, [old address], is still read until [date]: no message will be lost in the meantime. Nothing else changes: same phone number, same contacts, same bank details. Kind regards, [name].”',
      },
      {
        question: 'What auto-reply should I set on the old address?',
        answer:
          'While your messages are forwarded to the new address, say so: “Your message reached me, you do not need to send it again. From now on, please write to…”. Once the old mailbox is no longer read, change the text: “This address is no longer checked, please send your message again to…”. The template gives both versions in French. Avoid putting a personal mobile number in it: an auto-reply also goes to senders of advertising.',
      },
      {
        question: 'When should I change email address?',
        answer:
          'Three cases come up. You change internet provider and your address carries its name. You start or grow a business and move to an address on your own domain name, which no longer depends on a provider. Or the address has become awkward, because of its name or the advertising it receives. Since Google’s announcement about Gmail, there is a fourth: the address you were reading in Gmail through “Check mail from other accounts” will no longer arrive there that way.',
      },
      {
        question: 'How long should I keep the old address?',
        answer:
          'Several months, and a whole year if you can: some messages only come once a year, such as an insurance renewal notice or a domain name renewal. The right signal is not a date but silence: when nothing useful has come through forwarding for a long time, you can close it. If the address depends on a provider you are leaving, ask them before cancelling what happens to it.',
      },
      {
        question: 'Which accounts should I update first?',
        answer:
          'The ones that open the others: the Apple, Google or Microsoft account of your phone and computer, your password manager, your digital identity. Check both the sign-in address and the recovery address. Then come the bank and public bodies, then everything that sends invoices. For a business, do not forget the registrant contact of your domain name: renewal notices go to that address.',
      },
      {
        question: 'I was reading this address in Gmail: does January 2027 affect me?',
        answer:
          'If Gmail fetched the messages of your other mailbox with “Check mail from other accounts” or with Gmailify, yes: Google says existing users keep these features until January 2027. Automatic forwarding from the other mailbox to Gmail is one of the two routes Google names for what comes next. To find out where your address is hosted and what stops for you, take the test “Gmail, January 2027: is my address affected?”.',
      },
      {
        question: 'How does the Excel version work?',
        answer:
          'Three sheets, in French. “Comptes à mettre à jour”: one line per account, you choose Oui, Non or Sans objet, and the “done / total” counter is calculated. “Par famille” shows where you stand for public bodies, the bank, health and the others. “Messages à copier”: you fill in ten yellow cells (addresses, dates, name) and the three messages complete themselves, ready to paste into your mailbox.',
      },
    ],
  },
  excelLimits: {
    title: 'When a checklist is no longer enough?',
    description:
      'When the change affects a whole business, with several mailboxes, a domain name, a website and software that sends quotes and invoices, the mail, the domain and the sending have to be set up in the right order so that no message is lost. Describe your situation to me: I reply within 24 hours, and if a simple setting is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Gmail, January 2027: is my address affected?',
  },
}
