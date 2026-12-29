import type { DibodevSpreadsheetAppPreviewPageContent } from '~/core/types/DibodevSpreadsheetAppPreviewPage'
import {
  APPIZY_SOURCE,
  APPSHEET_PRICING_SOURCE,
  EXCEL_COAUTHORING_SOURCE,
  POWER_APPS_PRICING_SOURCE,
} from '~/core/constants/spreadsheetAppPreview/pageShared'
import { NBSP } from '~/core/constants/typography'

export const SPREADSHEET_APP_PREVIEW_PAGE_FR: DibodevSpreadsheetAppPreviewPageContent = {
  meta: {
    title: `Transformer un Excel en application web${NBSP}: l’aperçu gratuit`,
    description: `Déposez un fichier Excel ou CSV${NBSP}: il s’ouvre en outil d’équipe, avec statuts, retards et vue par personne. Le fichier reste dans votre navigateur.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Transformer un fichier Excel ou CSV en application web d’équipe',
  },
  breadcrumbLabel: 'Excel en application web',
  applicationName: 'Aperçu d’un fichier Excel en application web',
  shareImage: {
    titleLines: ['Votre fichier Excel', 'en application web'],
    highlight: 'en application web',
    subtitle: 'Déposez-le et voyez le résultat : statuts, retards, vue par personne',
    badge: 'Gratuit, le fichier reste chez vous',
    alt: 'Transformer un fichier Excel en application web : aperçu gratuit dans le navigateur, sur dibodev.fr',
  },
  hero: {
    titleBefore: 'Transformer un fichier Excel ',
    titleHighlight: 'en application web',
    titleAfter: `${NBSP}: l’aperçu`,
    intro: `Déposez votre fichier${NBSP}: il s’ouvre en outil d’équipe, avec un statut par ligne, les retards en tête et une vue par personne.`,
    reassurances: ['Gratuit, sans inscription', 'Votre fichier reste dans votre navigateur', 'Excel et CSV'],
    aboutTitle: 'À propos de l’aperçu',
    description: `Un fichier Excel partagé finit souvent de la même façon${NBSP}: plusieurs versions, un filtre qui gêne le voisin, et personne ne sait qui a traité quoi. L’aperçu montre ce que devient la même liste dans une application${NBSP}: chaque ligne a un statut, un commentaire et un historique, chacun peut n’afficher que les siennes, et le fichier suivant se dépose sans perdre le suivi. C’est un aperçu, pas une conversion${NBSP}: les formules et les macros ne sont pas reprises, et rien n’est gardé quand vous fermez la page.`,
    authorIntro: 'Outil préparé par',
    authorBio:
      'développeur freelance près de Rennes. Je remplace des fichiers Excel par des applications web pour des TPE et des PME, à distance, partout en France.',
  },
  preview: {
    dropZoneTitle: 'Déposez votre fichier Excel ou CSV',
    dropZoneText: `Une liste avec une ligne de titres${NBSP}: commandes, relances, interventions, tâches…`,
    dropZoneButton: 'Choisir un fichier',
    nextFileTitle: 'Déposez le fichier suivant',
    nextFileText: 'La même liste, mise à jour. Vos statuts et vos commentaires restent sur leurs lignes.',
    nextFileButton: 'Choisir le fichier suivant',
    readingLabel: 'Lecture du fichier…',
    formatsNote: `.xlsx, .xlsm, .csv ou .txt, 15${NBSP}Mo au plus`,
    privacyNote: 'Lu par votre navigateur. Votre fichier n’est ni envoyé, ni enregistré.',
    errors: {
      tooBig: `Ce fichier dépasse 15${NBSP}Mo. Enregistrez une copie qui ne garde que la feuille utile, puis déposez-la.`,
      legacyExcel: `C’est l’ancien format d’Excel (.xls). Enregistrez une copie au format «${NBSP}Classeur Excel (.xlsx)${NBSP}», puis déposez-la.`,
      passwordProtected:
        'Ce fichier s’ouvre avec un mot de passe. Enregistrez une copie sans mot de passe, puis déposez-la.',
      unsupportedFile:
        'Ce format n’est pas lu ici (.xlsb, .ods, PDF…). Enregistrez le tableau en .xlsx ou en CSV, puis déposez-le.',
      browserTooOld:
        'Votre navigateur est trop ancien pour ouvrir un fichier .xlsx. Mettez-le à jour, ou enregistrez le tableau en CSV.',
      unreadable:
        'Votre navigateur n’arrive pas à ouvrir ce fichier. Fermez-le dans Excel, ou copiez-le sur votre bureau, puis déposez-le à nouveau.',
      empty:
        'Je ne trouve pas de tableau dans ce fichier. Il faut une ligne de titres et au moins une ligne en dessous.',
    },
    exampleLabel: 'Exemple, avec des données inventées',
    ownFileLabel: 'Votre fichier, ouvert en application',
    backToExampleButton: 'Fermer mon fichier',
    nextFileNoticeTemplate: `Fichier suivant lu. Lignes retrouvées avec leur suivi${NBSP}: {kept}. Nouvelles${NBSP}: {added}. Disparues${NBSP}: {removed}.`,
    otherListNotice: `Ce fichier n’a pas les mêmes colonnes, ou aucune ligne en commun${NBSP}: c’est une nouvelle liste, et le suivi repart de zéro.`,
    truncatedNoteTemplate: `L’aperçu s’arrête aux {count} premières lignes du fichier.`,
    columnSettings: {
      title: 'Les colonnes',
      text: 'L’outil a deviné à quoi sert chaque colonne. Corrigez si besoin.',
      sheetLabel: 'Feuille',
      roleLabels: {
        title: 'Titre de la ligne',
        subtitle: 'Sous le titre',
        person: 'Personne qui suit la ligne',
        category: 'Filtre',
        date: 'Date à surveiller',
      },
      noColumnLabel: 'Aucune',
      deadlineLabel: `C’est une échéance${NBSP}: signaler les retards`,
    },
    contactPrompt: {
      title: 'L’ouvrir à toute l’équipe',
      text: `Ici, vous êtes seul et rien n’est gardé. Pour la même chose avec des comptes, des droits et des données enregistrées, décrivez-moi le fichier${NBSP}: premier avis gratuit sous 48${NBSP}h.`,
      button: 'Décrire mon fichier',
    },
  },
  method: {
    eyebrow: 'Mode d’emploi',
    title: 'Quatre étapes, une minute',
    intro: '',
    steps: [
      {
        label: 'Fichier',
        title: 'Enregistrez en .xlsx ou en CSV',
        description:
          'Une feuille avec une ligne de titres. Un export d’ERP convient aussi, même avec un titre et une date au-dessus du tableau.',
      },
      {
        label: 'Dépôt',
        title: 'Déposez-le dans la page',
        description:
          'Votre navigateur le lit sur place. Les feuilles masquées sont laissées de côté, et vous choisissez celle à ouvrir.',
      },
      {
        label: 'Colonnes',
        title: 'Vérifiez les colonnes',
        description:
          'L’outil repère la personne, l’échéance et le libellé d’après les titres. Vous changez ce qu’il a mal deviné.',
      },
      {
        label: 'Suite',
        title: 'Déposez le fichier suivant',
        description: `Les lignes se retrouvent par leur numéro (commande, facture, dossier)${NBSP}: les nouvelles s’ajoutent, les statuts restent en place.`,
      },
    ],
  },
  comparison: {
    eyebrow: 'Ce que l’aperçu ne fait pas',
    title: 'Fichier partagé, aperçu, vraie application',
    intro: 'L’aperçu sert à décider, pas à travailler.',
    criterionLabel: 'Ce qu’il vous faut',
    columns: ['Excel partagé', 'Cet aperçu', 'Application livrée'],
    rows: [
      {
        label: 'Travailler à plusieurs',
        cells: [
          { state: 'partial', text: `Avec Microsoft${NBSP}365 et un fichier dans OneDrive ou SharePoint` },
          { state: 'no', text: 'Vous seul, dans votre navigateur' },
          { state: 'yes', text: 'Un compte par personne, sur ordinateur et sur téléphone' },
        ],
      },
      {
        label: 'Ne voir que ses lignes',
        cells: [
          { state: 'partial', text: 'Un filtre à poser soi-même' },
          { state: 'partial', text: 'Une vue par personne, sans compte' },
          { state: 'yes', text: 'Des droits par personne ou par équipe' },
        ],
      },
      {
        label: 'Savoir qui a changé quoi',
        cells: [
          { state: 'partial', text: `Avec Microsoft${NBSP}365, un volet montre les dernières modifications` },
          { state: 'partial', text: 'Par ligne, le temps de la visite' },
          { state: 'yes', text: 'Par ligne, gardé dans la durée' },
        ],
      },
      {
        label: 'Reprendre l’export suivant',
        cells: [
          { state: 'no', text: 'À recopier ou à rapprocher à la main' },
          { state: 'yes', text: 'Le suivi reste sur ses lignes' },
          { state: 'yes', text: 'Le suivi reste, et l’import est contrôlé' },
        ],
      },
      {
        label: 'Garder les calculs et les macros',
        cells: [
          { state: 'yes', text: 'C’est son métier' },
          { state: 'no', text: 'Les résultats oui, les formules et les macros non' },
          { state: 'yes', text: 'Vos règles réécrites, puis vérifiées sur vos chiffres' },
        ],
      },
      {
        label: 'Conserver les données',
        cells: [
          { state: 'yes', text: 'Dans le fichier' },
          { state: 'no', text: 'Rien n’est gardé' },
          { state: 'yes', text: 'Sur un serveur en France ou en Europe, avec des sauvegardes' },
        ],
      },
    ],
  },
  alternatives: {
    anchorId: 'sans-developpeur',
    eyebrow: 'Sans développeur',
    title: 'Quatre façons de le faire vous-même',
    intro: `Si votre besoin est simple, commencez par là. Pages officielles lues le 29${NBSP}décembre 2026.`,
    facts: [
      {
        contextLabel: `Avec un abonnement Microsoft${NBSP}365`,
        title: 'Le fichier partagé, bien rangé',
        text: 'Un classeur rangé dans OneDrive ou SharePoint en ligne se modifie à plusieurs en même temps. Pour une petite équipe et un seul tableau, c’est souvent assez.',
        sourceName: EXCEL_COAUTHORING_SOURCE.name,
        sourceUrl: EXCEL_COAUTHORING_SOURCE.url,
      },
      {
        contextLabel: `17,30${NBSP}€ HT par utilisateur et par mois`,
        title: 'Microsoft Power Apps',
        text: `Crée une application sans code à partir d’un fichier Excel ou CSV. C’est le prix de la licence Premium, payée à l’année. La plupart des abonnements Microsoft${NBSP}365 pour les entreprises comprennent déjà un usage simple.`,
        sourceName: POWER_APPS_PRICING_SOURCE.name,
        sourceUrl: POWER_APPS_PRICING_SOURCE.url,
      },
      {
        contextLabel: `De 5 à 20${NBSP}$ par utilisateur et par mois`,
        title: 'Google AppSheet',
        text: `Crée une application à partir d’une feuille de calcul. Les essais sont gratuits jusqu’à 10 utilisateurs, et la formule à 10${NBSP}$ est comprise dans la plupart des abonnements Google Workspace payants.`,
        sourceName: APPSHEET_PRICING_SOURCE.name,
        sourceUrl: APPSHEET_PRICING_SOURCE.url,
      },
      {
        contextLabel: 'Gratuit pour commencer',
        title: 'Appizy',
        text: 'Convertit une feuille de calcul en calculateur en ligne, à partager ou à intégrer dans un site. Pratique quand le fichier calcule, moins quand il suit une liste.',
        sourceName: APPIZY_SOURCE.name,
        sourceUrl: APPIZY_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: `Quand le sur-mesure vaut son prix${NBSP}:`,
    calloutText:
      'plusieurs équipes avec des droits différents, des règles enfouies dans des macros, un export d’ERP à reprendre chaque jour, ou un abonnement par utilisateur qui grimpe avec l’équipe.',
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de déposer votre fichier',
    questions: [
      {
        question: `Mon fichier est-il envoyé quelque part${NBSP}?`,
        answer: `Non. Votre navigateur l’ouvre sur votre appareil, et la page n’envoie ni le fichier, ni son nom, ni une seule de ses cellules. Les statistiques du site retiennent le type de fichier (Excel ou CSV), le nombre de feuilles, de lignes et de colonnes, si une colonne de personnes ou une échéance a été trouvée et, quand un fichier n’est pas lu, pourquoi. Quand vous fermez la page, tout disparaît.`,
      },
      {
        question: `Peut-on convertir automatiquement un fichier Excel en application${NBSP}?`,
        answer: `En partie. Power Apps et AppSheet créent une première application à partir d’un tableau, et un convertisseur comme Appizy publie un calculateur en ligne. Mais aucun ne connaît vos règles${NBSP}: qui a le droit de valider, quand une ligne est en retard, à quoi sert une macro. C’est ce travail-là qui fait une application dont une équipe se sert vraiment.`,
      },
      {
        question: `Que deviennent les formules et les macros${NBSP}?`,
        answer: `L’aperçu reprend le résultat des formules, pas les formules, et il n’exécute aucune macro. Dans une application sur mesure, chaque règle est lue, réécrite, puis vérifiée sur vos chiffres. Si votre fichier contient des macros, un autre outil gratuit de ce site vous dit lesquelles dépendent de VBScript, que Windows${NBSP}11 va désactiver par défaut.`,
      },
      {
        question: `Et si mon fichier vient de SAP, de Sage ou d’EBP${NBSP}?`,
        answer: `S’il s’enregistre en .xlsx, en CSV ou en texte, il s’ouvre ici comme les autres. C’est le cas où ce genre d’outil sert le plus${NBSP}: l’export du lendemain se dépose par-dessus, et le suivi de l’équipe reste. Dibodev peut créer cet outil à côté de l’ERP, à partir de ses exports, sans rien y modifier.`,
      },
      {
        question: `Peut-on en faire une application mobile${NBSP}?`,
        answer: `Une application web s’ouvre déjà sur un téléphone, dans le navigateur, et s’ajoute à l’écran d’accueil. Essayez l’aperçu depuis le vôtre. Une application publiée sur l’App Store et Google Play est un autre projet, utile surtout pour travailler sans réseau.`,
      },
      {
        question: `Quels fichiers sont lus${NBSP}?`,
        answer: `Les classeurs .xlsx et .xlsm, et les fichiers .csv ou .txt séparés par des points-virgules, des virgules, des tabulations ou des barres verticales, jusqu’à 15${NBSP}Mo et 5${NBSP}000 lignes. Les lignes de total sont laissées de côté. Un ancien fichier .xls, un .xlsb ou un .ods s’enregistre d’abord en .xlsx, depuis Excel ou LibreOffice.`,
      },
      {
        question: `Combien coûte la vraie application${NBSP}?`,
        answer: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ pour une seule liste partagée à partir d’un export, comme dans cet aperçu. De 5${NBSP}000 à 15${NBSP}000${NBSP}€ quand il y a plusieurs écrans, des règles de calcul ou des macros à reprendre. C’est payé une seule fois, sur un devis par options. La maintenance, si vous la souhaitez, va de 100 à 300${NBSP}€ par mois. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
    ],
  },
  contactCta: {
    title: 'Décrivez-moi votre fichier',
    description: `Ce qu’il suit, combien de personnes l’ouvrent, ce qui coince. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options.`,
    button: 'Décrire mon fichier',
    serviceLinkLabel: 'Comment je remplace un fichier Excel',
  },
  mobileBar: {
    text: `Un fichier Excel partagé qui coince${NBSP}?`,
    button: 'Décrire mon fichier',
  },
}
