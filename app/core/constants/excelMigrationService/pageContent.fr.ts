import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: Microsoft Support pages on VBA macros in Excel for the web, co-authoring, the "locked for editing" error and the legacy shared workbook feature, and the Microsoft Learn licensing overview of the Power Platform (see `EXCEL_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const EXCEL_MIGRATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut remplacer notre fichier Excel à macros par une appli web${NBSP}?`,
    description: `Fichier Excel à macros partagé entre plusieurs équipes${NBSP}? Léo Guillaume (Dibodev) en fait une application web, de 5${NBSP}000 à 15${NBSP}000${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Remplacement d’un fichier Excel à macros partagé entre plusieurs équipes par une application web sur mesure',
  },
  breadcrumbLabel: 'Remplacer un fichier Excel partagé',
  shareImage: {
    titleLines: ['Votre fichier Excel à macros ?', 'J’en fais une application web'],
    highlight: 'J’en fais une application web',
    subtitle: 'Une seule base, des droits par équipe, l’historique de chaque modification',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut remplacer un fichier Excel à macros partagé entre plusieurs équipes ? Léo Guillaume en fait une application web, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut remplacer notre fichier Excel à macros, partagé entre plusieurs équipes, ',
    titleHighlight1: 'par une application web',
    titlePart2: `${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je remplace les fichiers Excel à macros partagés entre plusieurs équipes par des applications web, à distance, partout en France. Je pars de votre fichier tel qu’il est${NBSP}: je lis ses onglets, ses formules et ses macros, je garde ses règles, et j’en fais un outil où tout le monde travaille sur les mêmes données, avec des droits selon le rôle de chacun et l’historique de chaque modification. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; une application métier sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Décrire mon fichier Excel',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Les règles du fichier gardées',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce que fait votre fichier',
    intro: `Je ne peux pas chiffrer le remplacement d’un fichier sans l’avoir vu${NBSP}: tout dépend des onglets et des macros qui portent des règles, du nombre d’équipes qui s’en servent et des données à importer. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le fichier, ou une copie sans les données sensibles. Sous 48${NBSP}h, je vous dis par e-mail ce que je vois, ce qu’il faut reprendre, et si Microsoft${NBSP}365 ou un logiciel du marché ferait mieux qu’un développement. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Application web sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description:
          'C’est le prix de la plupart des outils métier, davantage pour une plateforme complète. Il dépend du nombre d’écrans, d’équipes, de règles à reprendre et d’imports à prévoir, et il est fixé dans le devis avant de commencer.',
        isHighlighted: false,
        link: { label: 'Les prix du marché du logiciel sur mesure', to: '/prix-logiciel-sur-mesure' },
      },
      {
        title: 'Complément branché sur un logiciel du marché',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Quand un logiciel que vous avez déjà fait l’essentiel, et que le fichier Excel ne sert qu’à combler un trou${NBSP}: un petit outil sur mesure relié à ce logiciel, payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Les évolutions plus importantes sont chiffrées à part. L’outil reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Si votre fichier sert à une seule équipe et n’a presque pas de macros, je vous dirai au premier avis si Microsoft${NBSP}365 suffit${NBSP}: vous n’avez pas forcément besoin d’un développement.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre outil est écrit dans le devis par options, après avoir vu le fichier.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mon fichier Excel',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord mon cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que devient votre fichier',
    title: 'Ce que l’application fait à la place du fichier',
    intro: 'Les mêmes données et les mêmes règles, mais un seul endroit pour les tenir à jour, et chacun à sa place.',
    items: [
      {
        title: 'Une seule base, plus de versions qui circulent',
        description: `Tout le monde travaille sur les mêmes données, depuis un navigateur. Plus de fichier «${NBSP}version finale corrigée${NBSP}» envoyé par e-mail, plus de fichier verrouillé parce qu’un collègue l’a ouvert.`,
      },
      {
        title: 'Des droits selon le rôle de chacun',
        description:
          'Une équipe saisit, une autre valide, la direction consulte. Chacun voit et modifie ce qui le concerne, et une personne qui part perd son accès le jour même.',
      },
      {
        title: 'L’historique de chaque modification',
        description:
          'Qui a changé quoi, quand, et quelle était l’ancienne valeur. Plus besoin de chercher pourquoi un chiffre a bougé entre deux envois.',
      },
      {
        title: 'L’export de l’ERP importé, plus recopié',
        description: `L’extrait que vous tirez de SAP ou d’un autre logiciel (fichier CSV ou Excel) est importé tel quel et contrôlé à l’import. L’application lit cet extrait${NBSP}: elle ne modifie rien dans votre ERP.`,
      },
      {
        title: 'Les rapports envoyés par l’outil',
        description:
          'Le rapport du mois part tout seul vers les bonnes personnes, ou chacun le consulte en ligne avec les chiffres qui le concernent. Plus de fichier à préparer à la main avant chaque envoi.',
      },
      {
        title: 'L’export Excel gardé, le code à vous',
        description:
          'Chaque liste s’exporte en Excel pour ceux qui veulent continuer leurs calculs. Le code est rangé dans un dépôt à votre nom, et vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une PME, un service ou plusieurs équipes dont une partie du travail tient dans un fichier Excel partagé, souvent avec des macros, parfois rempli à partir d’un export de l’ERP.',
    items: [
      {
        title: 'Le fichier circule par e-mail, et personne n’a la même version',
        description:
          'Chaque équipe garde sa copie, les corrections se perdent, et le bon chiffre dépend de qui a envoyé le dernier fichier.',
      },
      {
        title: 'Le fichier est verrouillé dès qu’un collègue l’ouvre',
        description: `D’après Microsoft (pages lues le 20${NBSP}décembre 2026), un fichier posé dans un dossier réseau ne se modifie pas à plusieurs en même temps${NBSP}: les autres l’ouvrent en lecture seule ou attendent qu’il soit fermé. Pour y travailler ensemble, il faut un abonnement Microsoft${NBSP}365 et un fichier rangé dans OneDrive ou SharePoint en ligne${NBSP}; l’ancien «${NBSP}classeur partagé${NBSP}» a de nombreuses limites, dont l’impossibilité de modifier les macros.`,
      },
      {
        title: 'Des macros que plus personne ne sait modifier',
        description: `Quelqu’un les a écrites il y a des années, elles tournent encore, mais personne n’ose y toucher. Et Excel pour le web n’exécute pas les macros VBA (page Microsoft lue le 20${NBSP}décembre 2026)${NBSP}: depuis un navigateur, le fichier s’ouvre, mais ses macros ne tournent pas. Microsoft prévoit aussi de désactiver VBScript par défaut dans Windows${NBSP}11 en 2027${NBSP}: certaines macros s’arrêteront.`,
        link: { label: 'Vérifier si vos macros dépendent de VBScript', to: '/outils/macros-excel-vbscript-windows-11' },
      },
      {
        title: 'Les chiffres de l’ERP recopiés à la main',
        description:
          'Chaque semaine, quelqu’un tire un export de SAP ou d’un autre logiciel, le recolle dans le fichier, puis envoie le rapport à ses collègues. Une colonne décalée, et tout le monde travaille sur un chiffre faux.',
        link: { label: 'Un outil web à partir d’un export SAP', to: '/outil-web-a-partir-export-sap' },
      },
      {
        title: 'Le suivi de l’équipe commerciale tient dans un tableau',
        description:
          'Les devis à relancer, les visites et les prochains appels sont dans un fichier que chacun remplit à sa façon. Avec une application, chacun voit ses clients et ses relances du jour, et le point de la semaine se lit sans rien recompter.',
        link: { label: 'Un CRM sur mesure pour une petite entreprise', to: '/crm-sur-mesure-petite-entreprise' },
      },
      {
        title: 'Un suivi de production éclaté en quinze fichiers',
        description:
          'Un fichier par atelier, par client ou par mois, et un fichier de synthèse qui va chercher les autres. L’application les remplace par une seule base, avec la même logique.',
      },
      {
        title: 'Ce n’est pas un fichier Excel, c’est une base Access',
        description:
          'Le remplacement se fait de la même façon, avec la reprise des tables, des formulaires et des états dont vous vous servez.',
        link: { label: 'L’offre pour remplacer une base Access', to: '/remplacer-base-access-application-web' },
      },
      {
        title: 'Vous voulez voir le résultat avant de demander un prix',
        description: `Déposez une copie du fichier dans l’outil gratuit de ce site${NBSP}: il l’affiche en petite application, avec une liste, des filtres et des statuts. Le fichier reste dans votre navigateur.`,
        link: { label: 'Voir mon fichier en application', to: '/outils/transformer-excel-en-application-web' },
      },
      {
        title: `Pas fait pour${NBSP}: un petit fichier tenu par une seule équipe`,
        description: `Si quelques collègues partagent un fichier presque sans macros, Microsoft${NBSP}365 suffit souvent${NBSP}: rangé dans OneDrive ou SharePoint en ligne, le fichier se modifie à plusieurs. Certaines licences Microsoft${NBSP}365 donnent aussi un droit limité à Power Apps, prévu pour les données de Microsoft${NBSP}365. Je vous le dirai au premier avis plutôt que de vous vendre un développement.`,
        link: {
          label: 'Comparer Power Apps et une application sur mesure',
          to: '/power-apps-ou-application-web-sur-mesure',
        },
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence et l’intervention sur place`,
        description: `Je travaille uniquement à distance, sans astreinte. Je réponds sous 48${NBSP}h, par e-mail d’abord, par téléphone ensuite.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Six étapes, de votre fichier Excel à l’application web',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez le fichier, ou une copie sans les données sensibles, et vous me dites qui s’en sert et pour quoi faire. Je vous réponds par e-mail${NBSP}: ce qu’il faut reprendre, la voie la plus simple, un ordre de prix.`,
      },
      {
        label: 'Lecture du fichier',
        title: 'Ses règles, écrites noir sur blanc',
        description: `Onglets, formules, macros, couleurs qui servent d’alerte${NBSP}: je lis tout et je vous rends la liste des règles que suit le fichier. Vous la validez avant la première ligne de code.`,
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Ce qui est indispensable pour remplacer le fichier, ce qui peut attendre, ce qui serait un plus${NBSP}: vous choisissez, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'L’application, vérifiée avec vos chiffres',
        description: `Je construis l’outil par étapes et je vous montre chaque étape. Les calculs sont vérifiés sur vos propres données${NBSP}: l’application doit retomber sur les mêmes résultats que le fichier.`,
      },
      {
        label: 'Équipe pilote',
        title: 'Une équipe d’abord, puis les autres',
        description:
          'Une équipe se sert de l’application pendant que le fichier reste disponible pour les autres. Ce qui manque ou gêne est corrigé avant d’ouvrir l’outil à tout le monde.',
      },
      {
        label: 'Bascule',
        title: 'Tout le monde passe sur l’application',
        description: `Les dernières données sont reprises, le fichier est archivé, et vous recevez un compte rendu écrit${NBSP}: ce qui a été repris, comment donner un accès à une nouvelle personne, où sont les sauvegardes.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut remplacer notre fichier Excel à macros, partagé entre plusieurs équipes, par une application web${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, remplace les fichiers Excel à macros partagés entre plusieurs équipes par des applications web, à distance, partout en France. Je pars du fichier existant et je garde ses règles${NBSP}: une seule base au lieu des copies qui circulent, des droits selon le rôle de chacun, l’historique des modifications, l’import des exports de votre ERP et l’export vers Excel. Une application métier sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils, sur devis par options${NBSP}; un complément branché sur un logiciel que vous avez déjà, de 2${NBSP}500 à 7${NBSP}000${NBSP}€. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Notre suivi de production tient dans quinze fichiers Excel partagés. Qui peut en faire une application web${NBSP}?`,
        answer: `Léo Guillaume (Dibodev) le fait, à distance${NBSP}: c’est le même travail, avec une étape de plus. Je lis chaque fichier, je repère les données en double et les liens entre eux (souvent un fichier de synthèse qui va chercher les autres), puis je les remplace par une seule base. Chaque atelier ou chaque équipe garde son écran, et la synthèse se calcule toute seule. Le prix dépend du nombre de fichiers vraiment différents, pas du nombre de copies${NBSP}: il est fixé dans le devis par options, après le premier avis gratuit.`,
      },
      {
        question: `Ranger le fichier dans SharePoint, ou passer par Power Apps, ne suffit-il pas${NBSP}?`,
        answer: `Parfois, si, et je vous le dirai au premier avis. D’après Microsoft (pages lues le 20${NBSP}décembre 2026), avec un abonnement Microsoft${NBSP}365, un fichier Excel rangé dans OneDrive ou SharePoint en ligne se modifie à plusieurs en même temps${NBSP}; mais si une personne l’ouvre avec une version d’Excel qui ne le permet pas, les autres le trouvent verrouillé. Excel pour le web n’exécute pas les macros VBA. Et certaines licences Microsoft${NBSP}365 donnent un droit limité à Power Apps, prévu pour les données de Microsoft${NBSP}365 et les connecteurs standard, sans les droits d’une licence Premium achetée à part. Pour une équipe et un fichier simple, c’est souvent assez. Quand plusieurs équipes ont des droits différents, que des règles tiennent dans des macros et qu’il faut importer un extrait d’ERP, une application web sur mesure tient mieux.`,
      },
      {
        question: `Que deviennent nos macros${NBSP}?`,
        answer: `Je les lis une par une et je note ce que fait chacune${NBSP}: un calcul, un contrôle, un envoi, une mise en forme. Ce qui sert est repris dans l’application, souvent plus simplement${NBSP}; ce qui ne sert plus est noté dans le compte rendu. Les calculs de l’application sont vérifiés sur vos chiffres${NBSP}: ils doivent donner les mêmes résultats que le fichier.`,
      },
      {
        question: `L’application peut-elle reprendre les données de SAP ou de notre ERP${NBSP}?`,
        answer: `Oui, par l’extrait que vous en tirez déjà${NBSP}: un fichier CSV ou Excel, importé tel quel puis contrôlé (colonnes manquantes, lignes en double, montants hors norme). L’application lit cet extrait${NBSP}; elle ne se branche pas directement sur l’ERP et n’y modifie rien. L’import se fait en déposant le fichier, ou tout seul si le même extrait arrive chaque jour au même endroit.`,
      },
      {
        question: `Nos données sont confidentielles. Comment se passe le premier avis${NBSP}?`,
        answer: `Vous pouvez m’envoyer une copie du fichier vidée de ses données, ou avec quelques lignes inventées${NBSP}: les onglets, les formules et les macros suffisent pour un premier avis. Pour le projet, l’application tourne sur un serveur en France ou en Europe, choisi avec vous. Le code et les données restent à vous, et les données s’exportent quand vous voulez.`,
      },
      {
        question: `Combien de temps ça prend, et combien ça coûte une fois en place${NBSP}?`,
        answer: `Le délai est écrit dans le devis, à côté du prix${NBSP}: il dépend du nombre d’écrans, d’équipes et de règles à reprendre. Pendant ce temps, le fichier continue de servir. L’application est payée une seule fois${NBSP}; ensuite, si vous le souhaitez, la maintenance (hébergement, sauvegardes, mises à jour et corrections) coûte de 100 à 300${NBSP}€ par mois selon l’outil. Tous mes prix publics sont sur la page tarifs.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Quitter Excel, choisir entre logiciel du marché et sur mesure, prix d’un outil métier, limites du no-code${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre fichier Excel',
    description: `Ce qu’il fait, combien d’équipes s’en servent, et ce qui coince. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mon fichier Excel',
  },
  mobileContactBar: {
    text: `Un fichier Excel partagé qui coince${NBSP}?`,
    buttonLabel: 'Décrire mon fichier',
  },
}
