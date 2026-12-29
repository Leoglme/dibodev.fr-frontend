import type { DibodevVbscriptMacroCheckPageContent } from '~/core/types/DibodevVbscriptMacroCheckPage'
import { NBSP } from '~/core/constants/typography'
import { VBA_PROJECTS_SOURCE, VBSCRIPT_FAQ_SOURCE } from '~/core/constants/vbscriptMacroCheck/pageShared'

export const VBSCRIPT_MACRO_CHECK_PAGE_FR: DibodevVbscriptMacroCheckPageContent = {
  meta: {
    title: `Fin de VBScript sur Windows${NBSP}11${NBSP}: testez vos macros Excel`,
    description: `Microsoft désactivera VBScript par défaut dans Windows${NBSP}11 en 2027. Déposez votre fichier Excel${NBSP}: l’outil gratuit montre les macros touchées et quoi faire.`,
    inLanguage: 'fr-FR',
    schemaAbout: `Dépendance des macros Excel à VBScript, désactivé par défaut avec la mise à jour 2027 de Windows${NBSP}11`,
  },
  breadcrumbLabel: 'Macros Excel et VBScript',
  applicationName: 'Test des macros Excel avant la fin de VBScript',
  shareImage: {
    titleLines: ['Vos macros Excel', 'dépendent-elles de VBScript ?'],
    highlight: 'VBScript ?',
    subtitle: 'Windows 11 le désactivera par défaut en 2027 : testez votre fichier',
    badge: 'Gratuit, le fichier reste chez vous',
    alt: 'Vos macros Excel dépendent-elles de VBScript ? Test gratuit dans le navigateur, sur dibodev.fr',
  },
  hero: {
    titleBefore: 'Vos macros Excel dépendent-elles de ',
    titleHighlight: 'VBScript',
    titleAfter: `${NBSP}?`,
    intro: `Microsoft prévoit de le désactiver par défaut dans la mise à jour 2027 de Windows${NBSP}11. Déposez votre fichier${NBSP}: l’outil montre les lignes concernées.`,
    reassurances: ['Gratuit, sans inscription', 'Votre fichier reste dans votre navigateur', 'Aucune macro lancée'],
    aboutTitle: 'À propos du test',
    description: `VBScript est un vieux langage de Windows que Microsoft retire en trois temps. VBA, le langage des macros d’Excel, n’est pas supprimé, mais une macro peut passer par VBScript sans que personne ne le sache${NBSP}: elle lance un petit fichier .vbs, ou elle emprunte ses expressions régulières, qui cherchent un motif dans un texte (une adresse e-mail, un code). L’outil lit le texte de vos macros, module par module, et cherche ces passages. Il ne lance rien et ne corrige rien${NBSP}: il vous dit où regarder.`,
    authorIntro: 'Outil préparé par',
    authorBio:
      'développeur freelance près de Rennes. Je remplace des fichiers Excel à macros par des applications web pour des TPE et des PME, à distance, partout en France.',
  },
  checker: {
    dropZoneTitle: 'Déposez votre fichier Excel',
    dropZoneText: 'Un classeur Excel, une macro complémentaire, un document Word ou un script.',
    dropZoneButton: 'Choisir un fichier',
    readingLabel: 'Lecture des macros…',
    formatsNote: `.xlsm, .xlam, .xlsb, .xls, .docm, .bas, .vbs…, 25${NBSP}Mo au plus`,
    privacyNote:
      'Lu par votre navigateur. Votre fichier n’est ni envoyé, ni enregistré, et ses macros ne sont pas lancées.',
    errors: {
      tooBig: `Ce fichier dépasse 25${NBSP}Mo. Enregistrez une copie sans les données, puis déposez-la${NBSP}: les macros suffisent.`,
      passwordProtected:
        'Ce fichier s’ouvre avec un mot de passe. Enregistrez une copie sans mot de passe, puis déposez-la.',
      unsupportedFile:
        'Ce fichier n’est pas lu ici. Dans l’éditeur VBA (Alt + F11), copiez le code du module, puis collez-le plus bas.',
      browserTooOld:
        'Votre navigateur est trop ancien pour ouvrir ce fichier. Mettez-le à jour, ou collez le code de la macro plus bas.',
      unreadable:
        'Votre navigateur n’arrive pas à ouvrir ce fichier. Fermez-le dans Excel, ou copiez-le sur votre bureau, puis déposez-le à nouveau.',
      empty: 'Il n’y a rien à lire ici. Déposez un autre fichier, ou collez le code d’une macro.',
    },
    pastedCodeLabel: 'Ou collez le code d’une macro',
    pastedCodePlaceholder: 'Sub Relances() …',
    pastedCodeButton: 'Tester ce code',
    pastedCodeModuleName: 'Code collé',
    ownCodeLabel: 'Le code que vous avez collé',
    exampleLabel: 'Exemple, sur un fichier inventé',
    ownFileTemplate: `Votre fichier${NBSP}: {name}`,
    backToExampleButton: 'Effacer',
    report: {
      verdicts: {
        stops: {
          title: 'Des macros s’arrêteront sans VBScript',
          text: `Elles lancent un script, ou VBScript lui-même. Sur un PC passé à la version 2027 de Windows${NBSP}11, il faudra réactiver VBScript à la main, ou réécrire ces lignes.`,
        },
        toCheck: {
          title: 'Des lignes à vérifier à la main',
          text: 'Elles passent peut-être par VBScript. Le texte de la macro ne suffit pas à le dire.',
        },
        dependsOnOffice: {
          title: 'Tout dépend de votre version d’Office',
          text: `Ces macros utilisent les expressions régulières de VBScript, qui cherchent un motif dans un texte. Avec Microsoft${NBSP}365 en version${NBSP}2508 ou plus récente, elles marcheront encore. Avec une version plus ancienne, elles s’arrêteront.`,
        },
        clear: {
          title: 'Aucune trace de VBScript',
          text: 'Rien, dans le texte de ces macros, ne passe par VBScript. Sa désactivation ne devrait pas les arrêter.',
        },
      },
      noMacro: { title: 'Aucune macro dans ce fichier', text: 'La fin de VBScript ne change rien pour lui.' },
      impactLabels: { stops: 'S’arrête', toCheck: 'À vérifier', dependsOnOffice: 'Selon Office' },
      usages: {
        scriptFile: {
          title: 'Un script .vbs est utilisé',
          advice: 'À réécrire en VBA dans le classeur, ou en PowerShell.',
        },
        scriptMention: {
          title: 'Un fichier .vbs est cité',
          advice: `Cette ligne ne le lance pas. Cherchez ce qui l’ouvre${NBSP}: une autre macro, un raccourci, une tâche de Windows. Lui s’arrêtera.`,
        },
        namedEngine: {
          title: 'VBScript est appelé par son nom',
          advice: 'La partie confiée à VBScript est à réécrire en VBA.',
        },
        scriptHost: {
          title: 'wscript ou cscript est lancé',
          advice: `Regardez quel fichier il ouvre${NBSP}: un .vbs s’arrêtera, un .js n’est pas concerné.`,
        },
        scriptControl: {
          title: 'Un objet ScriptControl est créé',
          advice: `Regardez sa propriété Language${NBSP}: réglée sur VBScript, elle ne marchera plus.`,
        },
        scriptComponent: {
          title: 'Un fichier .wsf, .wsc ou .hta est utilisé',
          advice: `Ouvrez-le avec le Bloc-notes${NBSP}: s’il est écrit en VBScript, il s’arrêtera.`,
        },
        regExpObject: {
          title: 'Les expressions régulières de VBScript',
          advice: `Dans Excel, Fichier > Compte donne votre version${NBSP}: à partir de la 2508, ces lignes marchent sans VBScript.`,
        },
        regExpReference: {
          title: `La référence «${NBSP}VBScript Regular Expressions${NBSP}» est cochée`,
          advice: `Même règle${NBSP}: à partir de la version${NBSP}2508 d’Office, le projet marche encore. Avant, il s’arrête.`,
        },
        excel4Macros: {
          title: 'Des macros Excel 4, plus anciennes que VBA',
          advice:
            'L’outil ne lit pas leurs formules. Dans Excel, ouvrez les feuilles de macros, parfois masquées, et cherchez .vbs ou wscript.',
        },
      },
      placeTemplate: '{module}, ligne {line}',
      wholeProjectLabel: 'Tout le fichier',
      hiddenPlacesTemplate: 'Et {count} autres lignes du même genre.',
      unaffectedObjectsTemplate: `Vu aussi, et pas concerné${NBSP}: {objects}.`,
      readSummaryTemplate: `Modules lus${NBSP}: {modules}. Lignes de code${NBSP}: {lines}.`,
      limitNote:
        'L’outil lit le texte des macros. Il ne voit pas un nom de script construit morceau par morceau, ni les autres fichiers que la macro ouvre.',
    },
    contactPrompt: {
      title: `Et si ce fichier devenait une application${NBSP}?`,
      text: `Sans macro ni VBScript, ouverte à toute l’équipe dans un navigateur. Décrivez-moi ce qu’il fait${NBSP}: premier avis gratuit sous 48${NBSP}h.`,
      button: 'Décrire mon fichier',
    },
  },
  exampleProject: {
    referencePaths: [],
    hasExcel4Macros: false,
    modules: [
      {
        name: 'Relances',
        code: `Option Explicit

Sub EnvoyerRelances()
    Dim feuille As Worksheet
    Set feuille = ThisWorkbook.Worksheets("Factures")
    feuille.Calculate

    Shell "wscript.exe ""C:\\Outils\\envoyer_relances.vbs""", vbHide
    MsgBox "Relances envoyées"
End Sub`,
      },
      {
        name: 'Controles',
        code: `Option Explicit

Function EstUnEmail(texte As String) As Boolean
    Dim motif As Object
    Set motif = CreateObject("VBScript.RegExp")
    motif.Pattern = "^[^@ ]+@[^@ ]+\\.[a-z]+$"
    EstUnEmail = motif.Test(texte)
End Function`,
      },
      {
        name: 'Archivage',
        code: `Option Explicit

Sub ArchiverExports()
    Dim fichiers As Object
    Set fichiers = CreateObject("Scripting.FileSystemObject")
    fichiers.MoveFile "C:\\Exports\\*.csv", "C:\\Exports\\Archives\\"
End Sub`,
      },
    ],
  },
  effects: {
    anchorId: 'ce-qui-s-arrete',
    eyebrow: 'Ce qui change',
    title: 'Ce qui s’arrête, ce qui reste',
    intro: `D’après les pages de Microsoft, lues le 29${NBSP}décembre 2026.`,
    rowHeadingLabel: 'Dans la macro',
    columnLabels: ['Une fois VBScript désactivé', 'Quoi faire'],
    rows: [
      {
        label: 'Un fichier .vbs lancé par Shell ou wscript',
        cells: [{ text: 'S’arrête.' }, { text: 'Réécrire le script en VBA, ou en PowerShell.' }],
      },
      {
        label: 'CreateObject("VBScript.RegExp")',
        cells: [
          { text: `Marche avec Microsoft${NBSP}365 à partir de la version${NBSP}2508. S’arrête avant.` },
          { text: 'Mettre Office à jour.' },
        ],
      },
      {
        label: `La référence «${NBSP}Microsoft VBScript Regular Expressions${NBSP}»`,
        cells: [
          { text: 'Même règle, selon la version d’Office.' },
          { text: 'Mettre Office à jour. Dans une nouvelle macro, New RegExp suffit, sans référence.' },
        ],
      },
      {
        label: 'ScriptControl, fichiers .wsf, .wsc ou .hta',
        cells: [
          { text: 'S’arrête si le script est écrit en VBScript.', note: 'Microsoft ne cite pas ces cas.' },
          { text: 'Ouvrir le script et regarder son langage.' },
        ],
      },
      {
        label: 'FileSystemObject et Dictionary',
        cells: [
          { text: 'Rien ne change.', note: `Réponse de Microsoft, 15${NBSP}septembre 2025.` },
          { text: 'Rien à faire.' },
        ],
      },
      {
        label: 'WScript.Shell et WScript.Network',
        cells: [
          { text: 'Rien ne change.', note: `Microsoft ne retire qu’un fichier${NBSP}: vbscript.dll.` },
          { text: 'Rien à faire.' },
        ],
      },
      {
        label: 'Le reste du code VBA',
        cells: [{ text: 'Continue de marcher.' }, { text: 'Rien à faire.' }],
      },
    ],
  },
  timeline: {
    anchorId: 'calendrier',
    eyebrow: 'Le calendrier de Microsoft',
    title: 'VBScript s’en va en trois temps',
    intro: `Un PC n’est touché que le jour où il passe à une version de Windows sortie en 2027 ou après.`,
    facts: [
      {
        contextLabel: `Depuis le 1er${NBSP}octobre 2024`,
        title: 'Encore là, activé par défaut',
        text: `Depuis Windows${NBSP}11 version${NBSP}24H2, VBScript est une fonctionnalité facultative, déjà installée. Rien ne change pour vos macros.`,
        sourceName: VBSCRIPT_FAQ_SOURCE.name,
        sourceUrl: VBSCRIPT_FAQ_SOURCE.url,
      },
      {
        contextLabel: 'Prévu en 2027',
        title: 'Désactivé par défaut',
        text: `Avec la mise à jour annuelle de Windows${NBSP}11 prévue en 2027, et Windows Server${NBSP}2028. VBScript reste disponible, mais il faut le réactiver soi-même.`,
        sourceName: VBSCRIPT_FAQ_SOURCE.name,
        sourceUrl: VBSCRIPT_FAQ_SOURCE.url,
      },
      {
        contextLabel: 'Versions sorties après 2027',
        title: 'Retiré de Windows',
        text: 'VBScript n’y est plus du tout. Les macros qui en dépendent s’arrêtent, sans retour possible.',
        sourceName: VBSCRIPT_FAQ_SOURCE.name,
        sourceUrl: VBSCRIPT_FAQ_SOURCE.url,
      },
      {
        contextLabel: `Microsoft${NBSP}365, version${NBSP}2508`,
        title: 'Les expressions régulières passent dans VBA',
        text: 'Office contient maintenant sa propre version de RegExp. Les macros qui l’utilisent n’ont plus besoin de VBScript, si Office est à jour.',
        sourceName: VBA_PROJECTS_SOURCE.name,
        sourceUrl: VBA_PROJECTS_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: `Le conseil de Microsoft${NBSP}:`,
    calloutText:
      'avoir fini avant la deuxième étape, donc avant la mise à jour de 2027. Réactiver VBScript ne fait que gagner du temps.',
  },
  method: {
    eyebrow: 'Quoi faire',
    title: 'Quatre étapes, dans l’ordre',
    intro: '',
    steps: [
      {
        label: 'Repérer',
        title: 'Testez chaque fichier à macros',
        description:
          'Classeurs partagés, macros complémentaires, modèles Word, petits scripts .vbs posés sur un serveur. Notez qui s’en sert.',
      },
      {
        label: 'Mettre à jour',
        title: 'Passez Office en version 2508 ou plus',
        description: `Dans Excel, Fichier > Compte affiche la version. Pour les expressions régulières, il n’y a souvent rien d’autre à faire.`,
      },
      {
        label: 'Réécrire',
        title: 'Remplacez les scripts .vbs',
        description:
          'Leur contenu tient souvent en quelques lignes de VBA, ou de PowerShell pour les tâches de Windows.',
      },
      {
        label: 'Essayer',
        title: 'Coupez VBScript sur un PC de test',
        description: `Paramètres > Système > Fonctionnalités facultatives${NBSP}: retirez VBScript, puis lancez vos macros une par une.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'VBScript, VBA et vos fichiers',
    questions: [
      {
        question: `Les macros Excel vont-elles disparaître avec VBScript${NBSP}?`,
        answer: `Non. VBScript et VBA sont deux langages différents. Microsoft retire VBScript de Windows${NBSP}; VBA, celui des macros d’Excel, reste dans Office. Seules les macros qui passent par VBScript sont touchées${NBSP}: celles qui lancent un fichier .vbs, et celles qui utilisent ses expressions régulières avec une version d’Office trop ancienne.`,
      },
      {
        question: `Quand VBScript sera-t-il désactivé sur mon PC${NBSP}?`,
        answer: `Le jour où votre PC passera à la version annuelle de Windows${NBSP}11 prévue en 2027, ou à une version plus récente. D’après Microsoft (page du 11${NBSP}décembre 2026), les versions sorties entre 2024 et 2026 gardent VBScript activé jusqu’à la fin de leur propre support. Aucun jour précis n’est annoncé.`,
      },
      {
        question: `Comment réactiver VBScript sur Windows${NBSP}11${NBSP}?`,
        answer: `Dans Paramètres > Système > Fonctionnalités facultatives, cliquez sur Afficher les fonctionnalités, cherchez VBScript, puis ajoutez-le. En PowerShell, ouvert en administrateur${NBSP}: Add-WindowsCapability -Online -Name 'VBSCRIPT~~~~'. Cela marchera tant que Microsoft n’aura pas retiré VBScript de Windows.`,
      },
      {
        question: `Comment voir ce qui utilise VBScript sur un PC${NBSP}?`,
        answer: `Windows${NBSP}11 le note depuis la version${NBSP}24H2. Ouvrez l’Observateur d’événements, puis Journaux Windows > Application, et filtrez sur la source VBScriptDeprecationAlert, événement${NBSP}4096. Le message donne le programme en cause. Une liste vide ne prouve rien${NBSP}: Microsoft prévient que des alertes répétées sont masquées et que les anciennes s’effacent.`,
      },
      {
        question: `Et avec Office${NBSP}2019, 2021 ou 2024${NBSP}?`,
        answer: `Microsoft ne parle que de Microsoft${NBSP}365, à partir de la version${NBSP}2508. Pour une version d’Office achetée une seule fois, le plus sûr est d’essayer${NBSP}: désactivez VBScript sur un PC de test, puis lancez la macro.`,
      },
      {
        question: `Mon fichier est-il envoyé quelque part${NBSP}?`,
        answer: `Non. Votre navigateur le lit sur votre appareil. La page n’envoie ni le fichier, ni son nom, ni une ligne de code. Les statistiques du site retiennent le verdict, le nombre de modules lus et de cas différents trouvés, si vous avez déposé un fichier ou collé du code et, quand un fichier n’est pas lu, pourquoi.`,
      },
      {
        question: `Quels fichiers l’outil sait-il lire${NBSP}?`,
        answer: `Les fichiers Office à macros, anciens et récents (.xlsm, .xlam, .xlsb, .xls, .docm, .doc, .pptm…), les modules exportés (.bas, .cls, .frm) et les scripts .vbs, jusqu’à 25${NBSP}Mo. Une base Access ne se lit pas ici${NBSP}: ouvrez l’éditeur VBA avec Alt + F11, copiez le code, puis collez-le dans la page.`,
      },
      {
        question: `Et si plus personne ne sait modifier ces macros${NBSP}?`,
        answer: `C’est souvent le moment de remplacer le fichier. Dibodev peut en faire une application web, règles comprises, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils, payés une seule fois. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
    ],
  },
  contactCta: {
    title: `Un fichier à macros dont tout dépend${NBSP}?`,
    description: `Dites-moi ce qu’il fait et combien de personnes s’en servent. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options.`,
    button: 'Décrire mon fichier',
    serviceLinkLabel: 'Comment je remplace un fichier Excel',
  },
  mobileBar: {
    text: `Un fichier à macros à remplacer${NBSP}?`,
    button: 'Décrire mon fichier',
  },
}
