import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 14 December 2026: the WordPress source code of `wp_mail()` (see `CONTACT_FORM_REPAIR_SERVICE_OFFICIAL_SOURCES`); prices come from the other service pages of the site.
export const CONTACT_FORM_REPAIR_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Contact form no longer sending: who can fix it?',
    description:
      'Your website contact form no longer sends anything? Léo Guillaume, freelance, fixes it remotely. Free opinion within 24 h, repair from €190.',
    serviceName: 'Repair of contact forms that no longer send messages (WordPress, Joomla, PHP websites)',
  },
  breadcrumbLabel: 'Contact form not working',
  shareImage: {
    titleLines: ['Your contact form no longer sends?', 'I fix it'],
    highlight: 'I fix it',
    subtitle: 'Message “sent” but nothing received, emails in spam, broken plugin',
    badge: 'Free first opinion within 24 h',
    alt: 'Your contact form no longer sends? Léo Guillaume fixes it remotely, free first opinion within 24 hours',
  },
  hero: {
    titlePart1: 'Your contact form no longer sends anything? ',
    titleHighlight1: 'I fix it',
    titlePart2: ' remotely',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I fix contact forms that no longer send remotely, anywhere in France. The visitor sees “Message sent”, but nothing reaches your inbox: I look for where the message gets lost (the site, the host, the settings of your domain name, the inbox), I fix it, then I run real test sends and write down what I found. It starts with a free first opinion within 24 hours, by email; a repair starts at €190, with the price written in a quote after the diagnosis.',
    ctaText: 'Send my website link',
    secondaryCtaText: 'See the price guide',
    reassurances: ['Free first opinion within 24 h', 'Real test sends', 'Written report of the cause'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The repair is priced after the diagnosis',
    intro:
      'A repair starts at €190. I cannot give the exact price without knowing the cause: a sender address to correct is not the same work as a plugin broken by an update or a sending setup to redo entirely over SMTP. The first opinion is free. The repair gets a quote by options, after the diagnosis. To give you an idea, here are the prices I show for the closest services.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your website and what happens when you send a message. Within 24 hours, I tell you by email what I can see from the outside: what the site and the form are built with, what the email settings of your domain name say, and the most likely lead. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Contact form repair',
        price: 'From €190 excl. VAT',
        priceIncludingTax: '€228 incl. VAT',
        description:
          'Finding where the message gets lost, the fix (authenticated SMTP sending, sender address, plugin, reCAPTCHA), a copy of the messages kept in the site when possible, test sends and a written report.',
        isHighlighted: false,
      },
      {
        title: 'SPF, DKIM and DMARC setup',
        price: '€90 excl. VAT, fixed price',
        priceIncludingTax: '€108 incl. VAT',
        description:
          'When the messages do leave but are rejected or filed as spam: the three settings of your domain name, at your host and at each tool that sends on your behalf, with test emails.',
        isHighlighted: false,
        link: { label: 'The spam emails offer and its prices', to: '/en/emails-going-to-spam-fix' },
      },
      {
        title: 'Website maintenance',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Updates, backups, monitoring and fixes every month, including a test send of the form, so the breakdown does not come back without anyone noticing.',
        isHighlighted: false,
        link: { label: 'The maintenance offer and its prices', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'Contact form repair: from €190. The exact price is written in a quote after the diagnosis, because it depends on the cause.',
      'These are guide prices, not a quote: the price of your job is written in the quote by options, before any change.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Send my website link',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Check my domain for free first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every repair',
    title: 'What does not change, whatever the cause',
    intro:
      'A form that no longer sends does not show: the site looks normal, it is the enquiries that are missing. Hence these precautions.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description:
          'The first opinion and the diagnosis are a reading. The repair starts when you have said yes to a price.',
      },
      {
        title: 'A backup before anything',
        description: 'Files and database copied off the server before touching a plugin or a sending setting.',
      },
      {
        title: 'The full path of the message',
        description:
          'From the “Send” button to your inbox: the form, how the site sends, the sending server, the domain name settings, the receiving inbox. I look for the step where it gets lost.',
      },
      {
        title: 'A copy of the messages in the site',
        description:
          'When the plugin allows it, each message is also saved in the site’s admin. If an email gets lost one day, the enquiry itself stays.',
      },
      {
        title: 'Real test sends',
        description:
          'Several messages sent from the form, to your address and to other mailboxes, checking that they arrive and in which folder.',
      },
      {
        title: 'Written report',
        description:
          'Where the message was getting lost, why, what I changed and what to check after an update, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business, a freelancer or an association that no longer receives the enquiries from its website, or suspects it, and who has nobody left to look after it.',
    items: [
      {
        title: 'The form says “sent”, but nothing arrives',
        description:
          'This is the most common case, and the most misleading. On WordPress, the sending function returns “success” as soon as the email is handed to the server: the WordPress source code (read on 14 December 2026) itself states that this result does not mean the recipient received it.',
      },
      {
        title: 'The host blocks or filters the sends',
        description:
          'By default, WordPress sends with PHP’s mail() function, with no account or password. Depending on the host, it is limited, filtered or switched off. The lasting fix is authenticated SMTP sending, from a real mailbox on your domain name.',
      },
      {
        title: 'The messages go to spam or are rejected',
        description:
          'Out of the box, WordPress sends from a “wordpress@” address followed by your domain, and some plugins use the visitor’s address as the sender. Without SPF, DKIM and DMARC in order, mailboxes reject these emails or file them as junk.',
        link: { label: 'The spam emails offer and its prices', to: '/en/emails-going-to-spam-fix' },
      },
      {
        title: 'The form broke after an update',
        description:
          'Contact Form 7, WPForms, the Elementor form or a theme’s form: after an update of the plugin, of WordPress or of the PHP version, the form can show an error, spin forever, or no longer send anything. An expired or misconfigured reCAPTCHA key gives the same symptom.',
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Nothing reaches the receiving inbox',
        description:
          'A full mailbox, a destination address deleted or changed, a forward to Gmail that no longer works, a filter that files everything in a forgotten folder: sometimes the site sends fine, and it is the receiving end that is stuck.',
        link: { label: 'The business email in Gmail offer', to: '/en/business-email-address-gmail' },
      },
      {
        title: 'The whole site no longer loads',
        description:
          'If it is not just the form but the whole site that shows an error or a blank page, it is a website repair, which has its own page.',
        link: { label: 'The website repair offer', to: '/en/website-repair-service' },
      },
      {
        title: 'Not for: a site built with an online website builder',
        description:
          'With Wix, Jimdo or Shopify, the provider handles how forms are sent. If the messages no longer arrive, its support is the right contact; I tell you so in the first opinion.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: the promise of never landing in spam again',
        description:
          'I set up the sending and test it, but each mailbox keeps its own filters. I do not promise that every message will always land in the inbox: I show you what is checked. No on-call work, no site visits: email first, phone next.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, from your message to enquiries that arrive',
    intro: 'You can stop after each step. Nothing is changed before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 24 hours',
        description:
          'You send me the link and what happens when you send a message. I look at the form and the email settings of your domain, and reply by email: the most likely lead and where to start.',
      },
      {
        label: 'Diagnosis',
        title: 'Find where the message gets lost',
        description:
          'With your access, I make a backup, then follow a test message step by step: form, sending, server, domain name, receiving inbox. You receive a quote by options.',
      },
      {
        label: 'Repair',
        title: 'Fix the sending for good',
        description:
          'Authenticated SMTP sending, a sender address on your domain, plugin updated or replaced, reCAPTCHA set up, a copy of the messages in the site: depending on the cause.',
      },
      {
        label: 'Check',
        title: 'Test sends, then the written report',
        description:
          'Several messages sent from the form, to several mailboxes. You receive a written report of the cause and of what was done.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'My website contact form no longer sends messages and I receive nothing: who can fix it?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, fixes contact forms remotely, anywhere in France. I look for where the message gets lost (the form plugin, the site’s sending function, the host, the SPF, DKIM and DMARC settings of the domain name, the receiving inbox), I fix it, run real test sends and give you a written report. I work on WordPress, Joomla and PHP websites. The first opinion is free, within 24 hours, by email.',
      },
      {
        question: 'How much does it cost to fix a contact form?',
        answer:
          'The first opinion is free. A repair starts at €190; the exact price is written in a quote after the diagnosis, because it depends on the cause. To give you an idea: the SPF, DKIM and DMARC setup costs €90, fixed price, when the messages leave but land in spam; the update of WordPress, the theme, the plugins and PHP costs €190 for a brochure website and €390 for an online shop or a busy site; maintenance costs €100 to €300 per month. Your price is written in a quote by options, before any change. Prices exclude VAT (20% in France).',
      },
      {
        question: 'How can I tell whether my form still works?',
        answer:
          'Send yourself a message from the form, using an address other than the receiving one, such as a personal address. Check the inbox, then the Spam or Junk folder. If nothing arrives within an hour, the form does not work, even if it showed “Message sent”. Write down the time of the test: it helps find the message in the host’s logs.',
      },
      {
        question: 'Why does the form say “sent” when I receive nothing?',
        answer:
          'Because the site does not know what happens next. On WordPress, the sending function returns “success” as soon as the email is handed to the server; the WordPress source code states that this does not mean the recipient received it. After that, the email can be blocked by the host, rejected by the receiving mailbox, or filed as junk. That next part is what I check.',
      },
      {
        question: 'What is SMTP, and should I set it up?',
        answer:
          'By default, WordPress sends with PHP’s mail() function, with no account or password, from the site’s server. With SMTP, the site logs in to a real mailbox on your domain name, with its password, and sends the way you would from your email app. It is usually more reliable, and it is often the fix. I set it up with a well-known plugin, and keep the password out of visitors’ sight.',
      },
      {
        question: 'Have I lost the messages sent during the breakdown?',
        answer:
          'It depends on the plugin. Some save each message in the site’s admin: in that case, I find them and pass them on to you. Otherwise, messages that were not sent are lost, and I cannot bring them back. That is why I suggest keeping a copy of the messages in the site after the repair.',
      },
      {
        question: 'My emails go to spam, not just the form’s: is it the same thing?',
        answer:
          'It is linked. If the emails you write yourself also land in spam at your clients, the problem comes from the SPF, DKIM and DMARC settings of your domain name, and the form suffers too. The setup costs €90, fixed price, and has its own page; the free check on this site tells you right away what is missing.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: everything is done with access to the site’s admin, the hosting and the DNS zone.',
      },
      {
        question: 'How do I keep it from happening again?',
        answer:
          'By testing the form after each update, and at least once a month. A copy of the messages in the site avoids losing an enquiry if sending breaks again. You can do it yourself with the report, or hand it to me: maintenance costs €100 to €300 per month, depending on what there is to look after.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Business email and Gmail, OVH and o2switch emails, hosts dropping old PHP versions, hacked sites: what I have written on these topics.',
  },
  contactCta: {
    title: 'Send me the link to your website',
    description:
      'Free first opinion within 24 hours, by email. Then a quote by options, and nothing is changed before you agree on a price.',
    button: 'Send my website link',
  },
  mobileContactBar: {
    text: 'Your contact form no longer sends?',
    buttonLabel: 'Send my website link',
  },
}
