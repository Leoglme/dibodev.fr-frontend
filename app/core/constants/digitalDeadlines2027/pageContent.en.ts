import type { DibodevDigitalDeadlines2027PageContent } from '~/core/types/DibodevDigitalDeadlines2027Page'
import { DIGITAL_DEADLINES_2027_SOURCES } from '~/core/constants/digitalDeadlines2027/pageShared'
import { NBSP } from '~/core/constants/typography'

/** English content of the 2027 digital deadlines page; official pages read on 28 December 2026 (addresses in `pageShared.ts`). */
export const DIGITAL_DEADLINES_2027_PAGE_CONTENT_EN: DibodevDigitalDeadlines2027PageContent = {
  meta: {
    title: 'What to plan in 2027 for a small business website and software',
    description: `End of PHP${NBSP}8.2, Gmail in January, French e-invoicing in September, Joomla${NBSP}5 in October: the 13 dates of 2027, what to do and what it costs.`,
    inLanguage: 'en-GB',
    schemaAbout: 'Digital deadlines of 2027 for the website and software of a small business in France',
  },
  breadcrumbLabel: 'Digital deadlines 2027',
  hero: {
    titlePart1: 'Website and software: ',
    titleHighlight: 'what changes',
    titlePart2: ' in 2027',
    description: `Thirteen dates to know in 2027. The three main ones: PHP${NBSP}8.2 gets no more fixes from 1${NBSP}January, Gmail changes in January, and e-invoicing becomes mandatory for small businesses in France in September.\n\nThis page is for business owners who are not IT people. For each date: does it affect you, what to do, and at what price.`,
    cta: 'See the dates',
    ctaSecondary: 'See the prices',
    reassurances: [`Dates checked on 28${NBSP}December 2026`, 'Official sources', 'Public prices'],
    stats: [
      { value: '13', label: 'deadlines to know' },
      { value: `1${NBSP}January`, label: `PHP${NBSP}8.2 no longer fixed` },
      { value: `1${NBSP}September`, label: 'electronic invoices to issue' },
    ],
  },
  deadlines: {
    php82: {
      name: `End of PHP${NBSP}8.2`,
      dateNote: `No more fixes from 1${NBSP}January 2027`,
      change:
        'PHP is the language that runs WordPress, Joomla, PrestaShop and a lot of online software. Version 8.2 gets no more security fixes.',
      audience: `Websites and software on PHP${NBSP}8.2 or older.`,
      selfCheck: 'The version is shown in your hosting provider’s customer area.',
      action: `Make a backup, update the website on a copy, then move to PHP${NBSP}8.4.`,
      provider: 'The person who looks after your website, or Dibodev.',
      price: '€190 for a showcase site, €390 for a shop or a heavy site, from €690 for business software',
    },
    gmailMailFetching: {
      name: 'Gmail stops fetching mail from other mailboxes',
      dateNote: 'Google gives no exact day',
      change:
        'The “Check mail from other accounts” setting stops in Gmail on a computer. Gmailify stops too. “Send mail as” stays: you can still write with your business address.',
      audience: 'People who use this setting to read, in Gmail, an address hosted elsewhere.',
      selfCheck: 'In Gmail on a computer: see all settings, “Accounts and Import” tab.',
      action: 'Create an automatic forward to Gmail at the provider that hosts the address, then send a test email.',
      provider: 'You, your hosting provider, or Dibodev for an address on your own domain name.',
      price: 'From €90 for the forwarding, from €190 to move to Google Workspace',
    },
    windowsServer2016: {
      name: 'End of Windows Server 2016',
      dateNote: 'Paid fixes available until January 2030',
      change: 'This system runs office servers, which hold files or management software. It gets no more free fixes.',
      audience: 'Businesses with a server on their premises, installed several years ago.',
      selfCheck: 'Ask your IT provider which version you have.',
      action: 'Plan to replace or migrate the server, or buy Microsoft’s extended fixes.',
      provider: 'Your IT provider. Dibodev does not handle office servers.',
      price: '',
    },
    microsoft365PasswordSending: {
      name: `Microsoft${NBSP}365 blocks sending mail with a simple password`,
      dateNote: 'Towards the end of the month, then gradually',
      change: `A website, a program or a scanner that sends mail through a Microsoft${NBSP}365 mailbox with only an address and a password will be refused.`,
      audience: `Those whose website, software or copier sends mail through Microsoft${NBSP}365.`,
      selfCheck: `Your Microsoft${NBSP}365 administrator has a report listing the mailboxes affected.`,
      action: `Move to Microsoft’s modern sign-in or to another sending service. An exemption can be requested until 31${NBSP}March 2027.`,
      provider: `The person who manages your Microsoft${NBSP}365. For your website’s form, Dibodev.`,
      price: 'Contact form repair: from €190',
    },
    securityCertificates: {
      name: 'Security certificates limited to 100 days',
      dateNote: 'For certificates issued from that day on',
      change:
        'The certificate is what makes the https address possible. Its maximum life drops from 200 to 100 days, so it has to be renewed more often.',
      audience: 'Websites whose certificate is bought and installed by hand.',
      selfCheck: 'Ask your hosting provider whether renewal is automatic. If it is, there is nothing to do.',
      action: 'Ask for a certificate that renews automatically.',
      provider: 'Your hosting provider, or the person who looks after your website.',
      price: '',
    },
    microsoft365EwsConnection: {
      name: `Microsoft${NBSP}365 closes its old EWS connection`,
      dateNote: 'Shutdown started in October 2026',
      change: `EWS lets another program read your Microsoft${NBSP}365 mail, contacts or calendar. This connection is cut for good.`,
      audience: `Those who linked a program (customers, appointments, backup) to Microsoft${NBSP}365.`,
      selfCheck: 'Ask the software publisher: “do you still use EWS?”',
      action: 'Install the version of the software that uses the new connection, called Microsoft Graph.',
      provider: 'The software publisher or your IT provider.',
      price: '',
    },
    node22: {
      name: `End of Node.js${NBSP}22`,
      dateNote: '',
      change: 'Node.js runs custom-made web applications. Version 22 gets no more fixes.',
      audience: 'Those with an application built for them with Node.js.',
      selfCheck: 'Ask your developer which version it uses.',
      action: `Move to Node.js${NBSP}24 or 26, after a test.`,
      provider: 'The developer of the application. If they are gone, Dibodev can look after it.',
      price: 'Free first opinion, then maintenance at €100 to €300 per month',
    },
    ubuntu2204: {
      name: `End of Ubuntu${NBSP}22.04`,
      dateNote: 'The publisher only gives the month',
      change:
        'Ubuntu is the system of many web servers. Version 22.04 gets no more standard fixes. They continue until May 2032 with an Ubuntu Pro subscription.',
      audience: 'Those who rent their own server. On shared hosting, the hosting provider takes care of it.',
      selfCheck: 'Ask the person who manages the server which version it runs.',
      action: `Move to Ubuntu${NBSP}24.04, supported until May 2029.`,
      provider: 'The person or company that manages your server.',
      price: '',
    },
    eInvoicing: {
      name: 'French e-invoicing: issuing becomes mandatory',
      dateNote: `Receiving has been mandatory since 1${NBSP}September 2026`,
      change:
        'Between businesses, a PDF sent by email will no longer be enough. The invoice will go through a platform accredited by the French state.',
      audience: 'SMEs and micro-enterprises, for their invoices to other businesses in France.',
      selfCheck: 'The free test on this site tells you whether it applies to you, and when.',
      action:
        'Check that your invoicing software is accredited or connected to an accredited platform. If not, choose another one.',
      provider: 'Your software publisher. For custom-made software, Dibodev.',
      price: 'Custom software connected to a platform: €2,500 to €7,000',
    },
    joomla5: {
      name: `End of Joomla${NBSP}5`,
      dateNote: '',
      change: `Joomla is a tool for building and managing a website. Version 5 gets no more security fixes. Joomla${NBSP}4 already gets none.`,
      audience: `Websites built with Joomla${NBSP}5 or older.`,
      selfCheck: 'The version is shown in the website’s admin area.',
      action: `Move to Joomla${NBSP}6, supported until 16${NBSP}October 2029, checking the template and the extensions.`,
      provider: 'The person who looks after your website, or Dibodev.',
      price: '€190 for a simple version upgrade, €390 if the template or extensions need rework',
    },
    windows10ConsumerEsu: {
      name: `End of extended fixes for Windows${NBSP}10`,
      dateNote: 'Consumer programme',
      change: `Windows${NBSP}10 has not been supported since 14${NBSP}October 2025. Computers enrolled in the extended fixes programme will stop getting them.`,
      audience: `Those who kept a Windows${NBSP}10 computer enrolled in this programme.`,
      selfCheck: 'On the computer: Settings, System, About.',
      action: `Move the computer to Windows${NBSP}11 if it is compatible, otherwise replace it.`,
      provider: 'Your IT provider or your computer shop.',
      price: '',
    },
    windows11Version25h2: {
      name: `End of Windows${NBSP}11 version 25H2`,
      dateNote: 'Home and Pro editions',
      change: `Windows${NBSP}11 is still supported, but each version has its own end date. Version 25H2 gets no more updates.`,
      audience: `Windows${NBSP}11 computers still on version 25H2.`,
      selfCheck: 'On the computer: Settings, System, About.',
      action: 'Let Windows Update install the next version.',
      provider: 'You, or your IT provider.',
      price: '',
    },
    php83: {
      name: `End of PHP${NBSP}8.3`,
      dateNote: 'Still fixed throughout 2027',
      change: 'Version 8.3 of PHP gets no more security fixes after this date.',
      audience: `Websites and software on PHP${NBSP}8.3.`,
      selfCheck: 'The version is shown in your hosting provider’s customer area.',
      action: `Move to PHP${NBSP}8.4 at the next update of the website.`,
      provider: 'The person who looks after your website, or Dibodev.',
      price: `Same prices as for PHP${NBSP}8.2`,
    },
  },
  calendar: {
    eyebrow: 'The calendar',
    title: 'The 13 digital deadlines of 2027',
    intro: `In date order. The first one falls on the last day of 2026 and takes effect on 1${NBSP}January 2027.`,
    nameColumnLabel: 'Deadline',
    dateColumnLabel: 'Date',
    changeColumnLabel: 'What changes',
    audienceColumnLabel: 'Who is affected',
    dateTemplate: `{date}${NBSP}{year}`,
    startCallout: {
      emphasizedIntro: 'Where to start:',
      text: `1.${NBSP}Gmail, because your new mail will stop arriving there if you use this setting. 2.${NBSP}Your website’s PHP version, because PHP${NBSP}8.2 is no longer fixed from 1${NBSP}January. 3.${NBSP}Your invoicing software, because it is a legal obligation and changing software takes time.`,
      footnote: `Joomla${NBSP}5 comes right after: you have until October.`,
    },
  },
  actions: {
    eyebrow: 'What to do',
    title: 'The step to take for each deadline',
    intro: 'The price is shown when Dibodev has a service for it. Otherwise, you know who to ask.',
    nameColumnLabel: 'Deadline',
    actionColumnLabel: 'What to do',
    providerColumnLabel: 'Who can do it, and at what price (excl. VAT)',
    undatedCallout: {
      emphasizedIntro: 'What about WordPress or PrestaShop?',
      text: `WordPress publishes no end date per version: only the latest one is officially supported, so keep it up to date. For PrestaShop${NBSP}8.2, fixes will stop when PrestaShop${NBSP}10 is released. The end is announced, the date is not set.`,
      footnote:
        'Other software, with dates up to 2028, is in the end-of-support calendar linked at the bottom of the page.',
    },
  },
  services: {
    eyebrow: 'Services and prices',
    title: 'What Dibodev can do for you',
    intro:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I work remotely, all over France. The first opinion is free, and the price is announced before any work starts. Prices exclude VAT (20% in France).',
    items: {
      phpUpdate: {
        title: 'Update PHP',
        description:
          '€190 for a showcase site, €390 for a shop or a heavy site, from €690 for business software. With a backup and a test on a copy.',
        linkLabel: 'See the PHP update',
      },
      gmailBusinessEmail: {
        title: 'Keep your business address in Gmail',
        description:
          'For an address on your own domain name: forwarding to Gmail from €90, or a move to Google Workspace from €190.',
        linkLabel: 'See the Gmail offer',
      },
      joomlaUpdate: {
        title: `Move to Joomla${NBSP}6`,
        description:
          '€190 for a simple version upgrade, €390 if the template or extensions need rework. The website keeps its look.',
        linkLabel: 'See the Joomla update',
      },
      eInvoicingSoftwareAdaptation: {
        title: 'Adapt in-house invoicing software',
        description: '€2,500 to €7,000 to connect your custom software to the accredited platform you have chosen.',
        linkLabel: 'See the adaptation',
      },
      websiteRepair: {
        title: 'Repair a broken website',
        description: 'Blank page or error message after a change at the hosting provider: repair from €190.',
        linkLabel: 'See the repair service',
      },
      maintenance: {
        title: 'Stop tracking these dates yourself',
        description: 'Maintenance at €100 to €300 per month: updates, backups, monitoring and fixes.',
        linkLabel: 'See the maintenance',
      },
    },
  },
  freeTools: {
    eyebrow: 'Free tools',
    title: 'Check where you stand in one minute',
    pillsTitle: 'Also useful',
  },
  sources: {
    eyebrow: 'Sources',
    title: 'What the official pages say',
    intro: 'The main deadlines, each with its page. The French government pages are in French.',
    facts: [
      {
        contextLabel: `31${NBSP}December 2026`,
        title: `PHP${NBSP}8.2, then PHP${NBSP}8.3 a year later`,
        text: `PHP${NBSP}8.2 gets security fixes until 31${NBSP}December 2026, PHP${NBSP}8.3 until 31${NBSP}December 2027 and PHP${NBSP}8.4 until 31${NBSP}December 2028.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.php.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.php.url,
      },
      {
        contextLabel: 'January 2027',
        title: 'Gmail stops fetching, not sending',
        text: `Google removes Gmailify and the fetching of other mailboxes in Gmail on a computer. Since its update of 16${NBSP}December 2026, the page says that “Send mail as” remains available.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.gmail.name,
        sourceUrl: `${DIGITAL_DEADLINES_2027_SOURCES.gmail.url}?hl=en`,
      },
      {
        contextLabel: 'Late January 2027',
        title: 'Sending with a simple password',
        text: `Microsoft announces a slow, gradual block. An exemption exists until 31${NBSP}March 2027, for 50 mailboxes at most.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.microsoftPasswordSending.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.microsoftPasswordSending.url,
      },
      {
        contextLabel: `15${NBSP}March 2027`,
        title: 'Certificates of 100 days at most',
        text: `The rule applies to certificates issued from that date. The limit will drop to 47 days on 15${NBSP}March 2029.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.certificates.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.certificates.url,
      },
      {
        contextLabel: `1${NBSP}April 2027`,
        title: 'The EWS connection is cut',
        text: `Microsoft writes that EWS will be fully and permanently disabled in Exchange Online, the mail service of Microsoft${NBSP}365.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.microsoftEws.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.microsoftEws.url,
      },
      {
        contextLabel: `1${NBSP}September 2027`,
        title: 'E-invoicing for small businesses in France',
        text: `Issuing becomes mandatory for SMEs and micro-enterprises. Receiving has been mandatory for every business concerned since 1${NBSP}September 2026.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.eInvoicing.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.eInvoicing.url,
      },
      {
        contextLabel: `12${NBSP}October 2027`,
        title: `Joomla${NBSP}5`,
        text: `Joomla${NBSP}5 has only received security fixes since 13${NBSP}October 2026, and they stop on 12${NBSP}October 2027.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.joomla.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.joomla.url,
      },
      {
        contextLabel: 'From January 2027',
        title: 'E-invoicing: penalties are not automatic',
        text: `According to the French tax administration’s guide, updated in December 2026, penalties will not be automatic from 1${NBSP}January 2027. The administration will tell apart the businesses that act from those that have done nothing.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.eInvoicingFines.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.eInvoicingFines.url,
      },
    ],
    author: {
      emphasizedIntro: 'Who keeps this page:',
      text: 'Léo Guillaume (Dibodev), freelance developer near Rennes, France. I update websites and software for small businesses, remotely, all over France.',
      footnote: `Dates and sources checked on 28${NBSP}December 2026.`,
    },
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: '2027 deadlines: your questions',
    questions: [
      {
        question: 'What should I plan in 2027 for my small business website and software?',
        answer: `Three things first. In January, check whether you read in Gmail an address hosted elsewhere, because Gmail will stop fetching that mail. Right now, update a website still on PHP${NBSP}8.2, which gets no more fixes after 31${NBSP}December 2026. Before 1${NBSP}September 2027, if your business is in France, have software that issues electronic invoices. After that, a Joomla${NBSP}5 website should move to Joomla${NBSP}6 before 12${NBSP}October 2027.`,
      },
      {
        question: `Will my website stop working on 1${NBSP}January 2027?`,
        answer: `No. A website on PHP${NBSP}8.2 keeps working. What stops is the fixes: a flaw found after 31${NBSP}December 2026 will no longer be repaired in that version. The website can break later, if the hosting provider removes the old version before the site is ready.`,
      },
      {
        question: 'How do I find my website’s PHP version?',
        answer:
          'PHP is the language that runs the website at your hosting provider. Its version is shown in the provider’s customer area. In WordPress, it is also under Tools, Site Health, Info tab, Server section. You can also send me the website’s address: I reply in writing, free of charge.',
      },
      {
        question: 'Does e-invoicing apply to me in September 2027?',
        answer: `Very likely, if your business is in France and invoices other businesses. From 1${NBSP}September 2027, SMEs and micro-enterprises must issue those invoices through an accredited platform. Receiving has been mandatory since 1${NBSP}September 2026. There are special cases, such as some associations or health professions: the free test on this site gives you your answer.`,
      },
      {
        question: 'Will Gmail stop working with my business address in 2027?',
        answer: `No. According to Google’s help page, updated on 16${NBSP}December 2026, you can still write from Gmail with your business address. What stops in January 2027 is the setting that lets Gmail fetch mail from another mailbox. The solution is an automatic forward, created at the provider that hosts your address.`,
      },
      {
        question: 'What happens if I do nothing?',
        answer:
          'It depends on the deadline. For PHP, Joomla or Windows, everything keeps working, but flaws are no longer fixed. For Gmail, new mail stays at your hosting provider and no longer reaches Gmail. For French e-invoicing, the law provides for a fine of €50 per invoice, up to €15,000 per year. The administration writes that in 2027 penalties will not be automatic for a business that acts.',
      },
      {
        question: 'How much do these updates cost?',
        answer: `At Dibodev, a PHP update costs €190 for a showcase site and €390 for a shop or a heavy site. Moving to Joomla${NBSP}6 costs €190 or €390. Setting up a business address in Gmail starts at €90. If your invoicing software is already connected to an accredited platform, you do not need me. The first opinion is free.`,
      },
      {
        question: 'Who can take care of it?',
        answer:
          'The person who already looks after your website or your IT, if you have one. Otherwise, Léo Guillaume (Dibodev), a freelance developer near Rennes, working remotely all over France. PHP or Joomla update: €190 or €390. Business address in Gmail: from €90. Broken website: from €190. Maintenance: €100 to €300 per month. For computers and office servers, ask your IT provider.',
      },
    ],
  },
  contactCta: {
    title: 'Does one of these dates affect you?',
    description:
      'Send me your website’s address, or the name of your software. I tell you in writing what to plan for in 2027, and at what price. The first opinion is free.',
    button: 'Ask for a free opinion',
  },
}
