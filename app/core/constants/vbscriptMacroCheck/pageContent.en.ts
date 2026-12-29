import type { DibodevVbscriptMacroCheckPageContent } from '~/core/types/DibodevVbscriptMacroCheckPage'
import { VBA_PROJECTS_SOURCE, VBSCRIPT_FAQ_SOURCE } from '~/core/constants/vbscriptMacroCheck/pageShared'

export const VBSCRIPT_MACRO_CHECK_PAGE_EN: DibodevVbscriptMacroCheckPageContent = {
  meta: {
    title: 'VBScript deprecation: check your Excel macros (free)',
    description:
      'Microsoft will turn VBScript off by default in Windows 11 in 2027. Drop in your Excel file: this free tool shows the macros affected and what to do.',
    inLanguage: 'en-GB',
    schemaAbout: 'Excel macros that rely on VBScript, turned off by default in the 2027 update of Windows 11',
  },
  breadcrumbLabel: 'Excel macros and VBScript',
  applicationName: 'Excel macro check before the end of VBScript',
  shareImage: {
    titleLines: ['Do your Excel macros', 'rely on VBScript?'],
    highlight: 'VBScript?',
    subtitle: 'Windows 11 will turn it off by default in 2027: check your file',
    badge: 'Free, the file stays with you',
    alt: 'Do your Excel macros rely on VBScript? Free check in the browser, on dibodev.fr',
  },
  hero: {
    titleBefore: 'Do your Excel macros rely on ',
    titleHighlight: 'VBScript',
    titleAfter: '?',
    intro:
      'Microsoft plans to turn it off by default in the 2027 update of Windows 11. Drop in your file: the tool shows the lines affected.',
    reassurances: ['Free, no sign-up', 'Your file stays in your browser', 'No macro is run'],
    aboutTitle: 'About the check',
    description:
      'VBScript is an old Windows language that Microsoft is retiring in three phases. VBA, the language of Excel macros, is not going away, but a macro can go through VBScript without anyone knowing: it starts a small .vbs file, or it borrows its regular expressions, which look for a pattern in a text (an e-mail address, a code). The tool reads the text of your macros, module by module, and looks for those lines. It runs nothing and fixes nothing: it tells you where to look.',
    authorIntro: 'Tool built by',
    authorBio:
      'freelance developer near Rennes, France. I replace Excel files full of macros with web apps for small and medium-sized businesses, remotely.',
  },
  checker: {
    dropZoneTitle: 'Drop in your Excel file',
    dropZoneText: 'An Excel workbook, an add-in, a Word document or a script.',
    dropZoneButton: 'Choose a file',
    readingLabel: 'Reading the macros…',
    formatsNote: '.xlsm, .xlam, .xlsb, .xls, .docm, .bas, .vbs…, 25 MB at most',
    privacyNote: 'Read by your browser. Your file is neither sent nor saved, and its macros are not run.',
    errors: {
      tooBig: 'This file is over 25 MB. Save a copy without the data, then drop it in: the macros are enough.',
      passwordProtected: 'This file opens with a password. Save a copy without a password, then drop it in.',
      unsupportedFile:
        'This file cannot be read here. In the VBA editor (Alt + F11), copy the code of the module, then paste it below.',
      browserTooOld: 'Your browser is too old to open this file. Update it, or paste the code of the macro below.',
      unreadable:
        'Your browser cannot open this file. Close it in Excel, or copy it to your desktop, then drop it in again.',
      empty: 'There is nothing to read here. Drop in another file, or paste the code of a macro.',
    },
    pastedCodeLabel: 'Or paste the code of a macro',
    pastedCodePlaceholder: 'Sub Reminders() …',
    pastedCodeButton: 'Check this code',
    pastedCodeModuleName: 'Pasted code',
    ownCodeLabel: 'The code you pasted',
    exampleLabel: 'Example, on an invented file',
    ownFileTemplate: 'Your file: {name}',
    backToExampleButton: 'Clear',
    report: {
      verdicts: {
        stops: {
          title: 'Some macros will stop without VBScript',
          text: 'They start a script, or VBScript itself. On a PC moved to the 2027 version of Windows 11, you will have to turn VBScript back on by hand, or rewrite these lines.',
        },
        toCheck: {
          title: 'Some lines to check by hand',
          text: 'They may go through VBScript. The text of the macro is not enough to tell.',
        },
        dependsOnOffice: {
          title: 'It depends on your version of Office',
          text: 'These macros use the regular expressions of VBScript, which look for a pattern in a text. With Microsoft 365 version 2508 or later, they will still work. With an older version, they will stop.',
        },
        clear: {
          title: 'No trace of VBScript',
          text: 'Nothing in the text of these macros goes through VBScript. Turning it off should not stop them.',
        },
      },
      noMacro: { title: 'No macro in this file', text: 'The end of VBScript changes nothing for it.' },
      impactLabels: { stops: 'Stops', toCheck: 'To check', dependsOnOffice: 'Depends on Office' },
      usages: {
        scriptFile: {
          title: 'A .vbs script is used',
          advice: 'Rewrite it in VBA inside the workbook, or in PowerShell.',
        },
        scriptMention: {
          title: 'A .vbs file is mentioned',
          advice:
            'This line does not start it. Look for what opens it: another macro, a shortcut, a Windows task. That one will stop.',
        },
        namedEngine: {
          title: 'VBScript is called by name',
          advice: 'The part handed to VBScript has to be rewritten in VBA.',
        },
        scriptHost: {
          title: 'wscript or cscript is started',
          advice: 'Look at the file it opens: a .vbs will stop, a .js is not affected.',
        },
        scriptControl: {
          title: 'A ScriptControl object is created',
          advice: 'Look at its Language property: set to VBScript, it will no longer work.',
        },
        scriptComponent: {
          title: 'A .wsf, .wsc or .hta file is used',
          advice: 'Open it in Notepad: if it is written in VBScript, it will stop.',
        },
        regExpObject: {
          title: 'The regular expressions of VBScript',
          advice: 'In Excel, File > Account shows your version: from 2508 on, these lines work without VBScript.',
        },
        regExpReference: {
          title: 'The “VBScript Regular Expressions” reference is ticked',
          advice: 'Same rule: from version 2508 of Office on, the project still works. Before that, it stops.',
        },
        excel4Macros: {
          title: 'Excel 4 macros, older than VBA',
          advice:
            'The tool does not read their formulas. In Excel, open the macro sheets, sometimes hidden, and look for .vbs or wscript.',
        },
      },
      placeTemplate: '{module}, line {line}',
      wholeProjectLabel: 'The whole file',
      hiddenPlacesTemplate: 'And {count} more lines like these.',
      unaffectedObjectsTemplate: 'Also seen, and not affected: {objects}.',
      readSummaryTemplate: 'Modules read: {modules}. Lines of code: {lines}.',
      limitNote:
        'The tool reads the text of the macros. It cannot see a script name built piece by piece, nor the other files the macro opens.',
    },
    contactPrompt: {
      title: 'What if this file became an app?',
      text: 'No macro, no VBScript, open to the whole team in a browser. Tell me what it does: free first opinion within 48 hours.',
      button: 'Describe my file',
    },
  },
  exampleProject: {
    referencePaths: [],
    hasExcel4Macros: false,
    modules: [
      {
        name: 'Reminders',
        code: `Option Explicit

Sub SendReminders()
    Dim sheet As Worksheet
    Set sheet = ThisWorkbook.Worksheets("Invoices")
    sheet.Calculate

    Shell "wscript.exe ""C:\\Tools\\send_reminders.vbs""", vbHide
    MsgBox "Reminders sent"
End Sub`,
      },
      {
        name: 'Checks',
        code: `Option Explicit

Function IsAnEmail(text As String) As Boolean
    Dim pattern As Object
    Set pattern = CreateObject("VBScript.RegExp")
    pattern.Pattern = "^[^@ ]+@[^@ ]+\\.[a-z]+$"
    IsAnEmail = pattern.Test(text)
End Function`,
      },
      {
        name: 'Archive',
        code: `Option Explicit

Sub ArchiveExports()
    Dim files As Object
    Set files = CreateObject("Scripting.FileSystemObject")
    files.MoveFile "C:\\Exports\\*.csv", "C:\\Exports\\Archive\\"
End Sub`,
      },
    ],
  },
  effects: {
    anchorId: 'what-stops',
    eyebrow: 'What changes',
    title: 'What stops, what stays',
    intro: 'From the pages of Microsoft, read on 29 December 2026.',
    rowHeadingLabel: 'In the macro',
    columnLabels: ['Once VBScript is off', 'What to do'],
    rows: [
      {
        label: 'A .vbs file started by Shell or wscript',
        cells: [{ text: 'Stops.' }, { text: 'Rewrite the script in VBA, or in PowerShell.' }],
      },
      {
        label: 'CreateObject("VBScript.RegExp")',
        cells: [
          { text: 'Works with Microsoft 365 from version 2508 on. Stops before that.' },
          { text: 'Update Office.' },
        ],
      },
      {
        label: 'The “Microsoft VBScript Regular Expressions” reference',
        cells: [
          { text: 'Same rule, depending on the version of Office.' },
          { text: 'Update Office. In a new macro, New RegExp is enough, with no reference.' },
        ],
      },
      {
        label: 'ScriptControl, .wsf, .wsc or .hta files',
        cells: [
          { text: 'Stops if the script is written in VBScript.', note: 'Microsoft does not mention these cases.' },
          { text: 'Open the script and look at its language.' },
        ],
      },
      {
        label: 'FileSystemObject and Dictionary',
        cells: [
          { text: 'Nothing changes.', note: 'Answer from Microsoft, 15 September 2025.' },
          { text: 'Nothing to do.' },
        ],
      },
      {
        label: 'WScript.Shell and WScript.Network',
        cells: [
          { text: 'Nothing changes.', note: 'Microsoft is removing a single file: vbscript.dll.' },
          { text: 'Nothing to do.' },
        ],
      },
      {
        label: 'The rest of the VBA code',
        cells: [{ text: 'Keeps working.' }, { text: 'Nothing to do.' }],
      },
    ],
  },
  timeline: {
    anchorId: 'timeline',
    eyebrow: 'The Microsoft timeline',
    title: 'VBScript is leaving in three phases',
    intro: 'A PC is only affected on the day it moves to a version of Windows released in 2027 or later.',
    facts: [
      {
        contextLabel: 'Since 1 October 2024',
        title: 'Still there, on by default',
        text: 'Since Windows 11 version 24H2, VBScript is an optional feature, already installed. Nothing changes for your macros.',
        sourceName: VBSCRIPT_FAQ_SOURCE.name,
        sourceUrl: VBSCRIPT_FAQ_SOURCE.url,
      },
      {
        contextLabel: 'Planned for 2027',
        title: 'Off by default',
        text: 'With the annual update of Windows 11 planned for 2027, and Windows Server 2028. VBScript is still available, but you have to turn it back on yourself.',
        sourceName: VBSCRIPT_FAQ_SOURCE.name,
        sourceUrl: VBSCRIPT_FAQ_SOURCE.url,
      },
      {
        contextLabel: 'Versions released after 2027',
        title: 'Removed from Windows',
        text: 'VBScript is gone for good. The macros that rely on it stop, with no way back.',
        sourceName: VBSCRIPT_FAQ_SOURCE.name,
        sourceUrl: VBSCRIPT_FAQ_SOURCE.url,
      },
      {
        contextLabel: 'Microsoft 365, version 2508',
        title: 'Regular expressions move into VBA',
        text: 'Office now has its own version of RegExp. The macros that use it no longer need VBScript, as long as Office is up to date.',
        sourceName: VBA_PROJECTS_SOURCE.name,
        sourceUrl: VBA_PROJECTS_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'Microsoft’s advice:',
    calloutText:
      'be done by the second phase, so before the 2027 update. Turning VBScript back on only buys some time.',
  },
  method: {
    eyebrow: 'What to do',
    title: 'Four steps, in this order',
    intro: '',
    steps: [
      {
        label: 'Find',
        title: 'Check every file with macros',
        description:
          'Shared workbooks, add-ins, Word templates, small .vbs scripts left on a server. Write down who uses them.',
      },
      {
        label: 'Update',
        title: 'Move Office to version 2508 or later',
        description:
          'In Excel, File > Account shows the version. For regular expressions, there is often nothing else to do.',
      },
      {
        label: 'Rewrite',
        title: 'Replace the .vbs scripts',
        description: 'Their content often fits in a few lines of VBA, or of PowerShell for Windows tasks.',
      },
      {
        label: 'Try',
        title: 'Turn VBScript off on a test PC',
        description: 'Settings > System > Optional features: remove VBScript, then run your macros one by one.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'VBScript, VBA and your files',
    questions: [
      {
        question: 'Will Excel macros disappear along with VBScript?',
        answer:
          'No. VBScript and VBA are two different languages. Microsoft is removing VBScript from Windows; VBA, the language of Excel macros, stays in Office. Only the macros that go through VBScript are affected: those that start a .vbs file, and those that use its regular expressions with a version of Office that is too old.',
      },
      {
        question: 'When will VBScript be turned off on my PC?',
        answer:
          'On the day your PC moves to the annual version of Windows 11 planned for 2027, or to a later one. According to Microsoft (page of 11 December 2026), the versions released between 2024 and 2026 keep VBScript on until the end of their own support. No exact day has been announced.',
      },
      {
        question: 'How do I turn VBScript back on in Windows 11?',
        answer:
          "In Settings > System > Optional features, click View features, search for VBScript, then add it. In PowerShell, opened as an administrator: Add-WindowsCapability -Online -Name 'VBSCRIPT~~~~'. This will work as long as Microsoft has not removed VBScript from Windows.",
      },
      {
        question: 'How do I see what uses VBScript on a PC?',
        answer:
          'Windows 11 has logged it since version 24H2. Open Event Viewer, then Windows Logs > Application, and filter on the source VBScriptDeprecationAlert, event 4096. The message names the program. An empty list proves nothing: Microsoft warns that repeated alerts are hidden and that older ones get cleared.',
      },
      {
        question: 'What about Office 2019, 2021 or 2024?',
        answer:
          'Microsoft only mentions Microsoft 365, from version 2508 on. For a version of Office bought once, the safest way is to try: turn VBScript off on a test PC, then run the macro.',
      },
      {
        question: 'Is my file sent anywhere?',
        answer:
          'No. Your browser reads it on your device. The page sends neither the file, nor its name, nor a single line of code. The statistics of the site keep the verdict, the number of modules read and of different cases found, whether you dropped in a file or pasted code and, when a file cannot be read, why.',
      },
      {
        question: 'Which files can the tool read?',
        answer:
          'Office files with macros, old and new (.xlsm, .xlam, .xlsb, .xls, .docm, .doc, .pptm…), exported modules (.bas, .cls, .frm) and .vbs scripts, up to 25 MB. An Access database cannot be read here: open the VBA editor with Alt + F11, copy the code, then paste it into the page.',
      },
      {
        question: 'What if nobody knows how to change these macros any more?',
        answer:
          'That is often the time to replace the file. Dibodev can turn it into a web app, rules included: €5,000 to €15,000 for most tools, paid once. The first opinion is free, within 48 hours, by e-mail. Prices exclude VAT (20% in France).',
      },
    ],
  },
  contactCta: {
    title: 'A file with macros that everything depends on?',
    description:
      'Tell me what it does and how many people use it. Free first opinion within 48 hours, by e-mail, then a quote with options.',
    button: 'Describe my file',
    serviceLinkLabel: 'How I replace an Excel file',
  },
  mobileBar: {
    text: 'A file with macros to replace?',
    button: 'Describe my file',
  },
}
