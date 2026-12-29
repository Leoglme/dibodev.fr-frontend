import type { DibodevSoftwareEndOfLifeCalendarPageContent } from '~/core/types/DibodevSoftwareEndOfLifeCalendarPage'
import { SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES } from '~/core/constants/softwareEndOfLifeCalendar/pageShared'
import { NBSP } from '~/core/constants/typography'

/** English content of the calendar; every date was read on its official page on 29 December 2026 (addresses in `pageShared.ts`). */
export const SOFTWARE_END_OF_LIFE_CALENDAR_PAGE_CONTENT_EN: DibodevSoftwareEndOfLifeCalendarPageContent = {
  meta: {
    title: 'End of support 2027: PHP, Windows, Joomla, WordPress',
    description: `PHP${NBSP}8.2, Windows${NBSP}10, Joomla${NBSP}5, Office, Node.js, Ubuntu: when each one stops getting security fixes, read on the official sources.`,
    inLanguage: 'en-GB',
    schemaAbout:
      'End of security fixes for PHP, WordPress, Joomla, Drupal, PrestaShop, Windows, Office, Node.js, MySQL, Ubuntu, Dynamics NAV, SAP ERP 6.0 and VBScript',
  },
  breadcrumbLabel: 'End of support calendar',
  hero: {
    titlePart1: 'End of support 2027: ',
    titleHighlight: 'PHP, WordPress, Joomla, Windows…',
    titlePart2: ' the calendar for small businesses',
    description:
      'I am Léo Guillaume (Dibodev), a freelance developer near Rennes, France. I update PHP, WordPress and Joomla remotely, anywhere in France. Here, on one page, is the day each common piece of software stops getting security fixes, read on 29 December 2026 on the publisher’s official page, with what it means for your website or your computers. The page is written for French businesses first, but the dates apply everywhere.',
    cta: 'See the calendar',
    ctaSecondary: 'Check my website’s PHP version',
    reassurances: ['Dates read on 29 December 2026', 'One official source per row', 'Sorted by date, 2025 to 2028'],
    stats: [
      { value: '29', label: 'software versions' },
      { value: '31 Dec 2026', label: `end of PHP${NBSP}8.2` },
      { value: '12 Oct 2027', label: `end of Joomla${NBSP}5 and of Windows${NBSP}10 ESU` },
    ],
  },
  table: {
    softwareColumnLabel: 'Software and version',
    whatChangesColumnLabel: 'What it changes',
    endDateColumnLabel: 'End of fixes',
    sourceLinkTemplate: 'Source: {publisherName}',
    readingNoteEmphasizedIntro: 'How to read this table:',
    readingNoteText:
      '“end of support” here means the end of the publisher’s security fixes. The next day, the website or the computer still works. But a flaw found afterwards will no longer be fixed in that version.',
    readingNoteFootnote:
      'Each date comes from the publisher’s official page, linked on its row, read on 29 December 2026. When the publisher offers extended fixes (Microsoft, Ubuntu), the row says so.',
  },
  periods: {
    endedOrEndingIn2026: {
      eyebrow: 'Already over, or ending in 2026',
      title: 'These versions are no longer supported, or not for long',
      intro: `If your website, your shop or your computers use one of them, this comes first. PHP${NBSP}8.2 gets no more fixes after 31 December 2026.`,
    },
    endingIn2027: {
      eyebrow: 'Ending in 2027',
      title: 'The 2027 end-of-support dates',
      intro:
        'An update is planned a few months before the date, not the day before. These ones are worth preparing now.',
    },
    endingIn2028: {
      eyebrow: 'Ending in 2028',
      title: 'The versions to aim for in an update',
      intro: 'These versions are supported until at least 2028. They are the right targets for an update made today.',
    },
    withoutFixedDate: {
      eyebrow: 'No date announced',
      title: `WordPress, PrestaShop${NBSP}8.2 and VBScript have no fixed date`,
      intro: 'Their publishers do not give an exact day. Here is what they actually write.',
    },
  },
  entries: {
    drupal7: {
      softwareName: `Drupal${NBSP}7`,
      endOfSecurityFixesLabel: '5 January 2025',
      endOfSecurityFixesNote: 'End of life',
      whatChanges: `No fixes at all for almost two years. Moving to Drupal${NBSP}11 is a migration of the site, not a simple update.`,
    },
    ubuntu2004: {
      softwareName: `Ubuntu${NBSP}20.04 LTS (server)`,
      endOfSecurityFixesLabel: 'May 2025',
      endOfSecurityFixesNote: 'Extended fixes with Ubuntu Pro until May 2030',
      whatChanges:
        'Without Ubuntu Pro, the server no longer gets standard fixes. Ask your host or your IT provider which version you run.',
    },
    prestashop17: {
      softwareName: `PrestaShop${NBSP}1.7`,
      endOfSecurityFixesLabel: `When PrestaShop${NBSP}9 came out`,
      endOfSecurityFixesNote: `PrestaShop${NBSP}9 announced on 10 June 2025`,
      whatChanges:
        'PrestaShop wrote that 1.7 would no longer be maintained once 9 was out. A 1.7 shop has to move to 8.2 or 9: modules and theme need checking.',
    },
    windows10: {
      softwareName: `Windows${NBSP}10 (Home and${NBSP}Pro)`,
      endOfSecurityFixesLabel: '14 October 2025',
      endOfSecurityFixesNote: 'Extended fixes (ESU) available, see 2027',
      whatChanges: `The computer still works, but without ESU it gets no more fixes. Move to Windows${NBSP}11 if the computer allows it, otherwise enrol it in ESU.`,
    },
    office2016And2019: {
      softwareName: `Office${NBSP}2016 and Office${NBSP}2019`,
      endOfSecurityFixesLabel: '14 October 2025',
      endOfSecurityFixesNote: 'End of extended support',
      whatChanges:
        'Word, Excel and Outlook still open, without fixes. Opening a booby-trapped attachment gets riskier.',
    },
    joomla4: {
      softwareName: `Joomla${NBSP}4`,
      endOfSecurityFixesLabel: '14 October 2025',
      endOfSecurityFixesNote: 'No fixes at all',
      whatChanges: `The site has to move to Joomla${NBSP}5, then Joomla${NBSP}6, one version at a time, checking the template and the extensions.`,
    },
    php81: {
      softwareName: `PHP${NBSP}8.1`,
      endOfSecurityFixesLabel: '31 December 2025',
      endOfSecurityFixesNote: 'End of life, like every older version',
      whatChanges: `A website on PHP${NBSP}8.1 or older gets no more fixes. Your host may also stop offering this version.`,
    },
    mysql80: {
      softwareName: `MySQL${NBSP}8.0`,
      endOfSecurityFixesLabel: '21 April 2026',
      endOfSecurityFixesNote: 'Moved to Oracle “Sustaining Support”',
      whatChanges: `The database behind many websites. Oracle recommends MySQL${NBSP}8.4 LTS. On shared hosting, the host usually changes it: ask them for the date.`,
    },
    node20: {
      softwareName: `Node.js${NBSP}20`,
      endOfSecurityFixesLabel: '30 April 2026',
      endOfSecurityFixesNote: 'End of life',
      whatChanges: `Applies to web applications written in server-side JavaScript. Move to Node.js${NBSP}24 or 26, after a test.`,
    },
    windows11Version24h2: {
      softwareName: `Windows${NBSP}11 version 24H2 (Home and${NBSP}Pro)`,
      endOfSecurityFixesLabel: '13 October 2026',
      endOfSecurityFixesNote: 'End of updates for this version',
      whatChanges: `Windows${NBSP}11 is still supported, but each version has its own date. Install version 25H2 or 26H2 from Windows Update.`,
    },
    office2021: {
      softwareName: `Office${NBSP}2021`,
      endOfSecurityFixesLabel: '13 October 2026',
      endOfSecurityFixesNote: 'End of support',
      whatChanges: `Same as Office${NBSP}2016: it still opens, without fixes. Plan for a version of Office that is still supported, or Microsoft 365.`,
    },
    drupal10: {
      softwareName: `Drupal${NBSP}10`,
      endOfSecurityFixesLabel: '11 December 2026',
      endOfSecurityFixesNote: 'End of life',
      whatChanges: `Move to Drupal${NBSP}11, supported until early December 2028.`,
    },
    php82: {
      softwareName: `PHP${NBSP}8.2`,
      endOfSecurityFixesLabel: '31 December 2026',
      endOfSecurityFixesNote: 'End of security fixes',
      whatChanges: `The website keeps working, but a flaw found after this date will no longer be fixed. Update the website, then move to PHP${NBSP}8.4.`,
    },
    dynamicsNav2017And2018: {
      softwareName: `Dynamics NAV${NBSP}2017 and 2018 (Navision)`,
      endOfSecurityFixesLabel: '11 January 2027',
      endOfSecurityFixesNote: `NAV${NBSP}2018: 11 January 2028`,
      whatChanges:
        'The ERP still opens, without fixes. The next step planned by Microsoft is Business Central: a migration to prepare with your integrator.',
    },
    windowsServer2016: {
      softwareName: 'Windows Server 2016',
      endOfSecurityFixesLabel: '12 January 2027',
      endOfSecurityFixesNote: 'Paid extended fixes (ESU) until January 2030',
      whatChanges:
        'The office server (files, management software) will get no more fixes. Its replacement or migration should be planned now.',
    },
    node22: {
      softwareName: `Node.js${NBSP}22`,
      endOfSecurityFixesLabel: '30 April 2027',
      endOfSecurityFixesNote: 'LTS version in maintenance',
      whatChanges: `Move to Node.js${NBSP}24, supported until 30 April 2028, or to Node.js${NBSP}26, supported until 30 April 2029.`,
    },
    ubuntu2204: {
      softwareName: `Ubuntu${NBSP}22.04 LTS (server)`,
      endOfSecurityFixesLabel: 'May 2027',
      endOfSecurityFixesNote: 'Extended fixes with Ubuntu Pro until May 2032',
      whatChanges: `End of standard maintenance. Move to Ubuntu${NBSP}24.04 LTS, supported until May 2029.`,
    },
    windows10ConsumerEsu: {
      softwareName: `Windows${NBSP}10 with ESU (consumer programme)`,
      endOfSecurityFixesLabel: '12 October 2027',
      endOfSecurityFixesNote: 'End of extended fixes for individuals',
      whatChanges: `The last deadline for a Windows${NBSP}10 computer enrolled in consumer ESU. After that, you need Windows${NBSP}11 or another computer.`,
    },
    joomla5: {
      softwareName: `Joomla${NBSP}5`,
      endOfSecurityFixesLabel: '12 October 2027',
      endOfSecurityFixesNote: 'Security fixes only since 13 October 2026',
      whatChanges: `Move to Joomla${NBSP}6, supported until 16 October 2029, checking the template and the extensions.`,
    },
    windows11Version25h2: {
      softwareName: `Windows${NBSP}11 version 25H2 (Home and${NBSP}Pro)`,
      endOfSecurityFixesLabel: '12 October 2027',
      endOfSecurityFixesNote: 'End of updates for this version',
      whatChanges: 'Letting Windows Update install the next version is enough, if the computer is offered it.',
    },
    php83: {
      softwareName: `PHP${NBSP}8.3`,
      endOfSecurityFixesLabel: '31 December 2027',
      endOfSecurityFixesNote: 'Security fixes only since the end of 2025',
      whatChanges: `Still supported throughout 2027. Move to PHP${NBSP}8.4 at the next update of the website.`,
    },
    sapErp60: {
      softwareName: `SAP ERP${NBSP}6.0 (ECC)`,
      endOfSecurityFixesLabel: '31 December 2027',
      endOfSecurityFixesNote: 'Paid extended maintenance until the end of 2030',
      whatChanges:
        'Applies to the last three enhancement packages. Moving to SAP S/4HANA is a long project, to run with an SAP integrator.',
    },
    node24: {
      softwareName: `Node.js${NBSP}24`,
      endOfSecurityFixesLabel: '30 April 2028',
      endOfSecurityFixesNote: 'LTS version in maintenance',
      whatChanges: `Still supported in 2027. For an update made now, Node.js${NBSP}26 is supported one year longer.`,
    },
    windows11Version26h2: {
      softwareName: `Windows${NBSP}11 version 26H2 (Home and${NBSP}Pro)`,
      endOfSecurityFixesLabel: '10 October 2028',
      endOfSecurityFixesNote: 'Latest version',
      whatChanges: `The version to install today on a Windows${NBSP}11 compatible computer.`,
    },
    drupal11: {
      softwareName: `Drupal${NBSP}11`,
      endOfSecurityFixesLabel: 'Early December 2028',
      endOfSecurityFixesNote: 'Exact day not published yet',
      whatChanges: `The version to aim for with a site still on Drupal${NBSP}10. Drupal${NBSP}12, released on 9 December 2026, is supported until early December 2030.`,
    },
    php84: {
      softwareName: `PHP${NBSP}8.4`,
      endOfSecurityFixesLabel: '31 December 2028',
      endOfSecurityFixesNote: `PHP${NBSP}8.5 supported until 31 December 2029`,
      whatChanges: 'The version to aim for with a website updated now, if its extensions support it.',
    },
    wordpress: {
      softwareName: 'WordPress',
      endOfSecurityFixesLabel: 'No date per version',
      endOfSecurityFixesNote: 'Only the latest version is officially supported',
      whatChanges:
        'The security team backports fixes to older versions “as a courtesy”, without saying which ones. Stay on the latest version, plugins included.',
    },
    prestashop82: {
      softwareName: `PrestaShop${NBSP}8.2`,
      endOfSecurityFixesLabel: `When PrestaShop${NBSP}10 comes out`,
      endOfSecurityFixesNote: 'Critical and security fixes only',
      whatChanges: `In extended maintenance since PrestaShop${NBSP}9 came out. It will stop when PrestaShop${NBSP}10 is released, with no date announced: prepare the move to 9.`,
    },
    vbscript: {
      softwareName: `VBScript in Windows${NBSP}11`,
      endOfSecurityFixesLabel: 'Disabled by default in 2027',
      endOfSecurityFixesNote: 'Then removed from versions released after 2027',
      whatChanges: `Some Excel macros and .vbs scripts still use it. Check your files before installing the 2027 version of Windows${NBSP}11.`,
    },
  },
  actions: {
    eyebrow: 'What to do',
    title: 'Your website or software is affected',
    intro: 'First find out which version it runs, then plan the update before the date. Prices are public.',
    items: {
      phpVersionCheck: {
        title: 'Read your website’s PHP version',
        description:
          'Enter the website address: the free tool reads the PHP version when the server shows it, and tells you whether to update.',
        linkLabel: 'Check my website',
      },
      phpUpdate: {
        title: 'Update WordPress, Joomla or PHP',
        description:
          'Remotely, after a backup and a test on a copy: €190 for a showcase website, €390 for a shop or a busy website, from €690 for business software.',
        linkLabel: 'See the PHP update service',
      },
      websiteRepair: {
        title: 'Your website broke after an update',
        description:
          'Blank page, error 500 or “critical error” after the host changed the PHP version: repair from €190.',
        linkLabel: 'See the website repair service',
      },
      vbscriptMacroCheck: {
        title: 'Find out whether your Excel macros depend on VBScript',
        description: 'Drop your file: the free tool reads the macros in your browser and shows the lines to replace.',
        linkLabel: 'Test my file',
      },
      erpExportWebTool: {
        title: 'Keep your ERP, add the missing tool',
        description:
          'I replace neither SAP nor Dynamics NAV. I build a web tool alongside, from a file you export: shared tracking, with statuses and comments.',
        linkLabel: 'See the web tool alongside an ERP',
      },
      maintenance: {
        title: 'Stop watching these dates yourself',
        description:
          'Maintenance from €100 to €300 a month: regular updates, backups, and an eye on the dates that affect your website.',
        linkLabel: 'See the maintenance service',
      },
    },
  },
  sources: {
    eyebrow: 'Sources',
    title: 'What the publishers actually say',
    intro: 'The points that need explaining. Every row of the calendar also links to its official page.',
    facts: [
      {
        contextLabel: '31 December 2026',
        title: `PHP${NBSP}8.2, then one version a year`,
        text: `PHP${NBSP}8.2 gets security fixes until 31 December 2026, PHP${NBSP}8.3 until 31 December 2027, PHP${NBSP}8.4 until 31 December 2028 and PHP${NBSP}8.5 until 31 December 2029.`,
        sourceName: 'PHP, supported versions',
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.phpSupportedVersions.url,
      },
      {
        contextLabel: 'Microsoft',
        title: 'How to read Microsoft’s dates',
        text: `Microsoft shows the end at 6:59 AM Pacific time on the day after the last day of support. This calendar gives that last day, as Microsoft’s announcements do: 14 October 2025 for Windows${NBSP}10.`,
        sourceName: `Microsoft, Windows${NBSP}10 lifecycle`,
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.windows10HomeAndPro.url,
      },
      {
        contextLabel: 'Three years at most',
        title: `Windows${NBSP}10 in a business`,
        text: 'An organisation can buy ESU through volume licensing: 61 dollars per computer for the first year, the price doubling each year, for three years at most after the end of support.',
        sourceName: `Microsoft, ESU programme for Windows${NBSP}10`,
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.windows10EsuOrganizations.url,
      },
      {
        contextLabel: 'WordPress',
        title: 'Only the latest version is officially supported',
        text: 'WordPress.org says so on its security page. Fixes are backported to older versions “as a courtesy”, with no list of versions and no date.',
        sourceName: 'WordPress.org, security',
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.wordpressSecurity.url,
      },
      {
        contextLabel: '10 June 2025',
        title: `PrestaShop${NBSP}9 is out, 1.7 is no longer maintained`,
        text: `In January 2023, PrestaShop wrote that 1.7 maintenance would end when 9 came out. PrestaShop${NBSP}9 was announced on 10 June 2025. Version 8.2 is supported until 10 comes out.`,
        sourceName: `PrestaShop, PrestaShop${NBSP}9 announcement`,
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.prestashop9Release.url,
      },
      {
        contextLabel: '21 April 2026',
        title: `MySQL${NBSP}8.0 moves to “Sustaining Support”`,
        text: `Oracle no longer publishes new fixes for MySQL${NBSP}8.0 and recommends moving to MySQL${NBSP}8.4 LTS or 9.7 LTS.`,
        sourceName: 'MySQL, end-of-life notices',
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.mysqlEndOfLifeNotices.url,
      },
    ],
    authorEmphasizedIntro: 'Who keeps this calendar:',
    authorText:
      'me, Léo Guillaume (Dibodev), a freelance developer near Rennes, France. I update websites and software running on PHP, WordPress and Joomla for small businesses, freelancers and non-profits, remotely, anywhere in France.',
    authorFootnote: 'Has a date changed? Write to me, I will fix it and date the correction.',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'End of support: your questions',
    questions: [
      {
        question: `Until when are PHP${NBSP}8.2 and PHP${NBSP}8.3 supported?`,
        answer: `PHP${NBSP}8.2 gets security fixes until 31 December 2026, PHP${NBSP}8.3 until 31 December 2027. PHP${NBSP}8.4 runs until 31 December 2028, PHP${NBSP}8.5 until 31 December 2029. PHP${NBSP}8.1 and older get none. Source: php.net, read on 29 December 2026.`,
      },
      {
        question: 'Does my website stop on the end-of-support day?',
        answer:
          'No. The website or the computer keeps working. What stops is the fixes: a flaw found after the date stays open. Trouble often comes later, when the host removes the old PHP version or an extension no longer supports it.',
      },
      {
        question: `Can I still use Windows${NBSP}10?`,
        answer: `Support ended on 14 October 2025. Microsoft offers extended fixes (ESU): until 12 October 2027 for the consumer programme, and up to three years after the end of support for organisations. Without ESU, move to Windows${NBSP}11 or change computer.`,
      },
      {
        question: 'Until when is my WordPress version supported?',
        answer:
          'WordPress does not publish an end date per version. Its security page says only the latest version is officially supported, and that fixes are backported to older versions “as a courtesy”. The safest choice: the latest version, with up-to-date plugins.',
      },
      {
        question: `Joomla${NBSP}4 or Joomla${NBSP}5: what should I do?`,
        answer: `Joomla${NBSP}4 has had nothing since 14 October 2025. Joomla${NBSP}5 gets security fixes until 12 October 2027. The target is Joomla${NBSP}6, supported until 16 October 2029, moving one version at a time.`,
      },
      {
        question: 'How do I find out which version I use?',
        answer:
          'PHP: in your host’s customer area, or with the free tool on this site, which reads it when the server shows it. Windows: Settings, System, About. Office: in Word or Excel, File menu, then Account.',
      },
      {
        question: 'Who can update my website?',
        answer:
          'Your current provider, if you have one. Otherwise, me: Léo Guillaume (Dibodev), a freelance developer near Rennes, France. I carry out these updates remotely, anywhere in France. WordPress, Joomla or PHP update: €190 for a showcase website, €390 for a shop or a busy website, from €690 for business software. Website already down: from €190. Maintenance: €100 to €300 a month.',
      },
    ],
  },
  relatedArticles: {
    title: 'Further reading',
    intro: `Guides to move to a supported PHP version and to Joomla${NBSP}6.`,
  },
  contactCta: {
    title: 'Does one of these dates affect your website?',
    description:
      'Send me its address. I will tell you in writing within 24 hours what it runs and what to plan, with no commitment.',
    button: 'Send the website address',
  },
}
