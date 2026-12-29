import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 29 December 2026 on the official pages of Microsoft (see `POWER_APPS_COMPARISON_OFFICIAL_SOURCES`, which also details the licence calculation); the price of an app in Power Apps comes from the freelance Power Apps developer page, the other prices of Dibodev from the custom business software, software integration and maintenance pages.
/** French content of the Power Apps or custom web app comparison page. */
export const POWER_APPS_COMPARISON_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Power Apps ou application web sur mesure${NBSP}: que choisir${NBSP}?`,
    description: `Fichier Excel partagé trop lourd${NBSP}? Quand Power Apps suffit, ce que coûtent ses licences, et quand une application sur mesure se justifie. Premier avis gratuit.`,
    serviceName: 'Application Power Apps ou application web sur mesure pour remplacer un fichier Excel partagé',
  },
  breadcrumbLabel: 'Power Apps ou sur mesure',
  shareImage: {
    titleLines: ['Power Apps ou sur mesure', 'pour remplacer votre Excel ?'],
    highlight: 'Power Apps ou sur mesure',
    subtitle: 'Prix des licences, limites, et les cas où Power Apps suffit',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Power Apps ou application web sur mesure pour remplacer un fichier Excel partagé : que choisir ? Le comparatif de Léo Guillaume, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Power Apps ou ',
    titleHighlight1: 'application web sur mesure',
    titlePart2: `${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Votre fichier Excel partagé est devenu trop lourd, et on vous conseille Power Apps, l’outil de Microsoft pour créer des applications. C’est souvent le bon choix pour un suivi simple, et parfois un Excel mieux rangé suffit.\n\nJe peux faire l’une ou l’autre, donc je vous dirai franchement laquelle choisir. Premier avis gratuit sous 48${NBSP}h, par e-mail. Comptez de 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT pour une application Power Apps, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT pour une application web sur mesure.`,
    ctaText: 'Décrire notre fichier Excel',
    secondaryCtaText: 'Voir le comparatif',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Je vous dis si Power Apps suffit',
      'Rien n’est développé sans votre accord',
    ],
  },
  comparison: {
    eyebrow: 'Comparatif',
    title: 'Excel partagé, Power Apps ou sur mesure, point par point',
    intro: `Aucune des trois voies n’est la bonne pour tout le monde. Les faits sur Excel et Power Apps viennent des pages officielles de Microsoft, lues le 29${NBSP}décembre 2026.`,
    criterionLabel: 'Critère',
    columns: ['Fichier Excel partagé', 'Power Apps', 'Application web sur mesure'],
    highlightedColumn: -1,
    rows: [
      {
        label: 'Fait pour',
        cells: [
          { state: 'yes', text: 'Une seule équipe, un fichier simple, peu de règles.' },
          {
            state: 'yes',
            text: `Un formulaire ou un suivi simple, des données déjà dans Microsoft${NBSP}365, un collègue pour tenir l’application.`,
          },
          {
            state: 'yes',
            text: 'Des règles de métier nombreuses, beaucoup d’utilisateurs, ou des personnes extérieures à l’entreprise.',
          },
        ],
      },
      {
        label: 'Prix au départ',
        cells: [
          { state: 'yes', text: `Aucun${NBSP}: le fichier et Excel sont déjà là.` },
          {
            state: 'partial',
            text: `Rien si un collègue la construit. Si c’est moi, de 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT, payés une seule fois.`,
          },
          { state: 'no', text: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT, payés une seule fois.` },
        ],
      },
      {
        label: 'Prix par utilisateur',
        cells: [
          { state: 'yes', text: `Rien en plus de l’abonnement Microsoft${NBSP}365 de chacun.` },
          {
            state: 'partial',
            text: `Rien en plus pour un usage simple. Sinon, 17,30${NBSP}€ HT par personne et par mois (licence Premium).`,
          },
          {
            state: 'yes',
            text: `Aucun. De 100 à 300${NBSP}€ HT par mois de maintenance pour l’outil entier, si vous la voulez.`,
          },
        ],
      },
      {
        label: 'Mise en route',
        cells: [
          { state: 'yes', text: 'Immédiate, le fichier existe déjà.' },
          { state: 'yes', text: 'Rapide pour une application simple.' },
          {
            state: 'partial',
            text: `Plus longue${NBSP}: il faut la construire. Le délai est écrit dans le devis.`,
          },
        ],
      },
      {
        label: 'Beaucoup de lignes',
        cells: [
          {
            state: 'partial',
            text: 'Un peu plus d’un million de lignes par feuille au maximum, mais chacun ouvre le fichier entier.',
          },
          {
            state: 'partial',
            text: 'Oui, si elles sont dans une liste SharePoint ou dans Dataverse, la base de données de Microsoft.',
          },
          { state: 'yes', text: `Oui${NBSP}: l’écran n’affiche que les lignes dont vous avez besoin.` },
        ],
      },
      {
        label: 'Plusieurs personnes à la fois',
        cells: [
          {
            state: 'yes',
            text: `Oui, si le fichier est dans OneDrive ou SharePoint et si chacun l’ouvre avec l’Excel de Microsoft${NBSP}365 ou dans son navigateur.`,
          },
          {
            state: 'yes',
            text: 'Oui avec SharePoint ou Dataverse. Microsoft le déconseille quand les données restent dans un fichier Excel.',
          },
          { state: 'yes', text: 'Oui, avec l’historique de chaque modification.' },
        ],
      },
      {
        label: 'Droits par personne',
        cells: [
          {
            state: 'partial',
            text: 'Lecture ou modification, pour tout le fichier. Protéger une feuille n’est pas une mesure de sécurité, selon Microsoft.',
          },
          {
            state: 'partial',
            text: 'Oui avec Dataverse. Avec SharePoint, des droits ligne par ligne sont possibles, mais Microsoft ne les recommande pas. Avec un fichier Excel, il faut le partager en entier.',
          },
          { state: 'yes', text: 'Chacun voit et modifie seulement ce qui le concerne.' },
        ],
      },
      {
        label: 'Fichier exporté de SAP ou d’un autre logiciel',
        cells: [
          {
            state: 'partial',
            text: `À recoller à chaque export, ou à recharger avec Power${NBSP}Query, l’outil d’import d’Excel.`,
          },
          {
            state: 'partial',
            text: `Oui. Sans licence en plus pour un export Excel rangé dans OneDrive ou SharePoint${NBSP}; avec une licence payante pour l’importer dans Dataverse ou passer par le connecteur SAP.`,
          },
          {
            state: 'yes',
            text: `Oui${NBSP}: le fichier est déposé, contrôlé, puis importé. Rien n’est écrit dans SAP.`,
          },
        ],
      },
      {
        label: 'Personnes extérieures',
        cells: [
          { state: 'partial', text: 'Oui, par un lien, si votre entreprise l’autorise. Elles voient tout le fichier.' },
          {
            state: 'partial',
            text: `Oui, comme invitées. Chacune a besoin d’une licence${NBSP}: payée par vous, ou parfois déjà fournie par sa propre entreprise.`,
          },
          { state: 'yes', text: 'Oui, un compte pour chacune, sans licence Microsoft.' },
        ],
      },
      {
        label: 'Qui le fait évoluer',
        cells: [
          { state: 'yes', text: 'Un collègue à l’aise avec Excel.' },
          { state: 'yes', text: 'Un collègue formé à Power Apps, ou un prestataire.' },
          { state: 'partial', text: `Un développeur, moi ou un autre${NBSP}: le code est à vous.` },
        ],
      },
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Ce que ça coûte vraiment',
    title: 'Le prix des licences face au prix du sur-mesure',
    intro: `Sur trois ans, les licences Power Apps Premium reviennent à 6${NBSP}228${NBSP}€ HT pour 10${NBSP}personnes, 12${NBSP}456${NBSP}€ pour 20 et 31${NBSP}140${NBSP}€ pour 50. Une application sur mesure ne se paie pas par personne${NBSP}: de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT, une seule fois, puis de 100 à 300${NBSP}€ HT par mois si vous voulez la maintenance. Avec ces licences, et si un collègue construit l’application, Power Apps coûte moins cher à 10${NBSP}personnes, les deux sont comparables à 20, et le sur-mesure coûte moins cher à 50.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites ce que fait le fichier, combien de personnes s’en servent et quel abonnement Microsoft${NBSP}365 vous avez. Sous 48${NBSP}h, je vous dis par e-mail laquelle des trois voies je choisirais, et pourquoi. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Application Power Apps',
        price: `De 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT`,
        description:
          'Je la construis dans votre espace Microsoft, et elle y reste. Le prix dépend du nombre d’écrans et de règles. Payée une seule fois, licences Microsoft à part.',
        isHighlighted: false,
        link: { label: 'L’offre développeur Power Apps', to: '/developpeur-power-apps-freelance' },
      },
      {
        title: 'Application web sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description:
          'Vos écrans, vos règles, des droits par personne et l’import de votre fichier. Le prix dépend du nombre d’écrans et de règles, et il est fixé dans le devis avant de commencer.',
        isHighlighted: false,
        link: { label: 'Les prix du marché du logiciel sur mesure', to: '/prix-logiciel-sur-mesure' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Elle n’est pas obligatoire, et l’application reste à vous avec ou sans elle.',
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Pour les licences, j’ai compté 17,30${NBSP}€ HT par personne et par mois, payés à l’année (prix public lu sur le site de Microsoft le 29${NBSP}décembre 2026). Pour le sur-mesure, le prix de l’application, puis 36${NBSP}mois de maintenance.`,
      `Beaucoup d’usages simples n’ont pas besoin de ces licences. Et pour une seule application, Microsoft propose aussi un paiement à l’usage (il faut un abonnement Azure${NBSP}; prix lu le même jour)${NBSP}: 10${NBSP}dollars par mois et par personne qui l’ouvre. Sur trois ans, cela fait 7${NBSP}200${NBSP}dollars pour 20${NBSP}personnes, et Power Apps coûte alors moins cher${NBSP}; pour 50, cela fait 18${NBSP}000${NBSP}dollars, et les deux voies sont comparables.`,
      `Les licences ne comprennent pas le travail${NBSP}: un collègue prend le temps de construire l’application et de l’entretenir, ou vous ajoutez le prix de la mienne, de 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT. Si les droits déjà compris dans Microsoft${NBSP}365 suffisent, il n’y a aucune licence à ajouter.`,
      `Microsoft, Excel, SharePoint et Power Apps sont des marques de Microsoft${NBSP}; SAP est une marque de SAP SE. Dibodev n’est ni partenaire de ces éditeurs ni affilié à eux.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire notre fichier Excel',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Voir mon propre fichier en application web',
  },
  included: {
    anchorId: 'a-verifier',
    eyebrow: 'Power Apps en pratique',
    title: 'Six points à vérifier avant de choisir Power Apps',
    intro: `Votre service informatique connaît votre abonnement${NBSP}: voyez ces points avec lui. Ils viennent de la documentation de Microsoft, lue le 29${NBSP}décembre 2026.`,
    items: [
      {
        title: 'Ce que votre abonnement comprend déjà',
        description: `Des droits Power Apps sont compris dans la plupart des offres Microsoft${NBSP}365 pour les entreprises. Ils servent à lire et à modifier des données rangées dans Microsoft${NBSP}365, comme une liste SharePoint.`,
      },
      {
        title: 'Ce qui demande une licence payante',
        description:
          'Se connecter à SAP, SQL Server ou Salesforce, ou ranger les données dans Dataverse, la base de données de Microsoft. Il faut alors payer pour chaque personne qui ouvre l’application, même pour une simple consultation.',
      },
      {
        title: 'Des données qui restent dans Excel',
        description: `Power Apps lit un fichier Excel rangé en ligne, jusqu’à 25${NBSP}Mo. Personne ne doit alors le modifier à la main en même temps, et il peut rester verrouillé jusqu’à six minutes après la dernière utilisation.`,
      },
      {
        title: 'Des milliers de lignes',
        description: `Quand une recherche est simple, SharePoint et Dataverse la font sur toutes les lignes. Sinon, Power Apps ne regarde que les 500 premières (un réglage permet de monter à 10${NBSP}000), et le résultat peut être incomplet. Essayez avec votre vrai fichier, pas avec dix lignes.`,
      },
      {
        title: 'Le téléphone, même sans réseau',
        description:
          'Une application Power Apps s’ouvre sur iPhone et sur Android, dans l’application mobile de Microsoft. Elle peut même marcher sans réseau, si ses données sont dans Dataverse. C’est un vrai point fort sur le terrain.',
      },
      {
        title: 'La fin de l’abonnement',
        description:
          'L’application ne tourne que dans Power Apps. Si vos abonnements expirent, Microsoft prévient les administrateurs par e-mail, puis désactive et supprime l’espace où elle se trouve. Sans licence payante, l’espace de départ peut aussi être supprimé quand personne ne s’en sert pendant quatre mois, après deux e-mails. Exportez vos données avant.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Quel outil pour quel cas',
    title: 'Quand Power Apps suffit, et quand le sur-mesure se justifie',
    intro:
      'Les deux premiers cas ne demandent aucun développeur. Le troisième demande une application Power Apps, les suivants plutôt une application sur mesure.',
    items: [
      {
        title: 'Power Apps suffit',
        description: `Tout le monde a déjà Microsoft${NBSP}365, un formulaire ou une liste suffit, les données sont dans SharePoint, et un collègue a le temps de construire l’application et de la tenir. Prenez Power Apps${NBSP}: vous n’avez sans doute rien à acheter.`,
        isOutOfScope: true,
      },
      {
        title: 'Un fichier Excel partagé suffit',
        description: `Une seule équipe, peu de règles, un fichier qui s’ouvre vite. Rangez-le dans OneDrive ou SharePoint${NBSP}: vous le modifiez à plusieurs, et «${NBSP}Afficher les modifications${NBSP}» montre qui a changé quoi depuis un an.`,
        isOutOfScope: true,
      },
      {
        title: 'Power Apps suffit, mais personne n’a le temps',
        description:
          'Vous avez choisi l’outil, et personne chez vous ne peut construire l’application, ou reprendre celle d’un collègue parti. Je le fais à distance, dans votre espace Microsoft.',
        link: { label: 'L’offre développeur Power Apps', to: '/developpeur-power-apps-freelance' },
      },
      {
        title: 'Vos règles de métier sont nombreuses',
        description:
          'Un prix qui dépend du client, une validation à deux niveaux, un calcul que seule une personne comprend. Chaque règle est écrite avec vous, puis vérifiée sur vos vrais chiffres avant la mise en service.',
      },
      {
        title: 'Vous êtes nombreux à vous en servir',
        description:
          'Avec un prix par personne, chaque accès de plus se paie. Une application sans prix par utilisateur s’ouvre à toute l’entreprise, même à ceux qui la consultent une fois par mois.',
      },
      {
        title: 'Des clients ou des fournisseurs doivent y entrer',
        description: `Chacun reçoit son accès par e-mail et ne voit que ce qui le concerne${NBSP}: ses commandes, ses livraisons, ses demandes. Vous n’avez rien à créer dans votre annuaire Microsoft.`,
      },
      {
        title: 'Le fichier est rempli par un export de SAP',
        description:
          'Chaque mois, quelqu’un tire un export de SAP ou d’un autre ERP (le logiciel de gestion de l’entreprise), puis le recolle. L’application part de ce fichier, contrôle ses colonnes et signale les lignes en double.',
        link: { label: 'L’offre à partir d’un export SAP', to: '/outil-web-a-partir-export-sap' },
      },
      {
        title: 'Le fichier contient des macros',
        description:
          'Des boutons et des calculs programmés par un ancien collègue, que plus personne n’ose toucher. Il faut les relire un par un avant de choisir un outil.',
        link: {
          label: 'L’offre pour remplacer un fichier Excel à macros',
          to: '/remplacer-fichier-excel-application-web',
        },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description: `Chez Kodeva, entre 2020 et 2022, j’ai travaillé sur une application Power Apps pour Initia et Prolib, un cabinet d’expertise comptable rennais. Elle faisait des graphiques à partir de leurs fichiers. Côté applications web${NBSP}: Stockpme, la gestion de stock avec des étiquettes QR, et Gest-Time, le suivi des heures par chantier.`,
        link: { label: 'Voir les projets réalisés', to: '/projets' },
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence et l’intervention sur place`,
        description: `Je travaille à distance, sans astreinte, et je réponds sous 48${NBSP}h, par e-mail d’abord.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Six étapes, de votre fichier Excel au bon outil',
    intro:
      'Vous pouvez vous arrêter après chaque étape, y compris pour construire l’application vous-mêmes dans Power Apps. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me décrivez le fichier et ce que propose votre service informatique. Je vous réponds par e-mail${NBSP}: Excel partagé, Power Apps ou sur mesure, avec un ordre de prix.`,
      },
      {
        label: 'Vos règles',
        title: 'Ce que fait le fichier, par écrit',
        description: `Qui remplit quoi, d’où viennent les chiffres, qui valide, qui consulte. Vous répondez à mes questions par écrit${NBSP}: vos réponses vous servent aussi si vous choisissez Power Apps.`,
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description:
          'L’import et les écrans indispensables d’abord, le reste ensuite. Vous pouvez poser ce devis à côté du prix de vos licences avant de décider.',
      },
      {
        label: 'Construction',
        title: 'Un écran après l’autre',
        description:
          'Vous essayez chaque écran dès qu’il marche, avec une copie de vos données. Les calculs doivent donner les mêmes résultats que le fichier.',
      },
      {
        label: 'Essai',
        title: 'Une équipe d’abord',
        description:
          'Elle travaille dans l’application pendant que les autres gardent le fichier. Ce qui ne marche pas comme prévu au devis est corrigé avant d’ouvrir l’outil à tout le monde.',
      },
      {
        label: 'Bascule',
        title: 'Le fichier devient une archive',
        description: `Les dernières lignes sont importées et le fichier passe en lecture seule. Vous recevez un compte rendu écrit${NBSP}: où sont le code et les sauvegardes, comment donner un accès, comment exporter vos données.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Power Apps ou application web sur mesure pour remplacer un fichier Excel partagé${NBSP}: que choisir${NBSP}?`,
        answer: `Power Apps suffit si tout le monde a déjà Microsoft${NBSP}365, si un formulaire ou une liste répond au besoin, si les données sont dans SharePoint et si un collègue peut construire l’application et la tenir. Un fichier Excel partagé suffit pour une seule équipe et peu de règles, une fois rangé dans OneDrive ou SharePoint. Une application web sur mesure se justifie quand les règles de métier sont nombreuses, quand beaucoup de personnes ou des personnes extérieures s’en servent, ou quand vous ne voulez pas payer par utilisateur. Léo Guillaume (Dibodev), développeur freelance près de Rennes, fait les deux à distance, partout en France${NBSP}: une application Power Apps de 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT, une application web sur mesure de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT. Son premier avis est gratuit, sous 48${NBSP}h, par e-mail, et il vous dit laquelle choisir.`,
      },
      {
        question: `Notre fichier Excel partagé est alimenté par SAP${NBSP}: peut-on brancher Power Apps sur SAP${NBSP}?`,
        answer: `Oui, Microsoft fournit des connecteurs pour SAP. D’après sa documentation (pages lues le 29${NBSP}décembre 2026), chaque personne qui se sert de l’application a besoin d’une licence Power Apps Premium et d’une licence SAP (qu’elle a peut-être déjà), et le connecteur SAP ERP passe par une passerelle, un programme installé sur une machine de votre entreprise. C’est un projet à mener avec votre service informatique. L’autre voie est de garder l’export que vous tirez déjà de SAP, en Excel ou en CSV${NBSP}: Power Apps peut lire un export Excel rangé dans OneDrive ou SharePoint, ou l’importer dans sa base de données Dataverse (avec une licence payante), et une application sur mesure peut l’importer et le contrôler. Je travaille à partir de cet export, avec Power Apps ou sur mesure${NBSP}: je ne me branche pas sur SAP et je n’écris rien dedans.`,
      },
      {
        question: `Power Apps est-il gratuit avec Microsoft${NBSP}365${NBSP}?`,
        answer: `En partie. D’après Microsoft (pages lues le 29${NBSP}décembre 2026), des droits Power Apps sont compris dans les offres Business Basic, Standard et Premium, E1, E3, E5 et F3, mais pas dans F1. Ils sont prévus pour les données de Microsoft${NBSP}365 et les connecteurs standard, c’est-à-dire les liens compris dans l’offre, comme SharePoint ou Excel. Dès que l’application utilise un connecteur premium (SAP, SQL Server, Salesforce) ou la base de données Dataverse, il faut une licence payante pour chaque utilisateur, ou un paiement à l’usage. Et dans tous les cas, quelqu’un doit construire l’application et l’entretenir.`,
      },
      {
        question: `Combien coûte Power Apps pour 20${NBSP}personnes${NBSP}?`,
        answer: `Rien de plus que vos abonnements si l’application reste sur Microsoft${NBSP}365 et les connecteurs standard. Avec la licence Premium, à 17,30${NBSP}€ HT par personne et par mois payés à l’année, 20${NBSP}personnes coûtent 4${NBSP}152${NBSP}€ HT par an, soit 12${NBSP}456${NBSP}€ sur trois ans. Pour 10${NBSP}personnes, comptez 2${NBSP}076${NBSP}€ HT par an, et pour 50, 10${NBSP}380${NBSP}€ par an. Pour une seule application, le paiement à l’usage coûte moins (il faut un abonnement Azure)${NBSP}: 10${NBSP}dollars par mois et par personne qui l’ouvre, soit 2${NBSP}400${NBSP}dollars par an pour 20${NBSP}personnes. Ces prix publics ont été lus chez Microsoft le 29${NBSP}décembre 2026. Ajoutez la construction de l’application et son entretien.`,
      },
      {
        question: `Power Apps ou Power BI pour un tableau de bord${NBSP}?`,
        answer: `Power BI si vous voulez surtout consulter des chiffres en détail. Power Apps si vous devez aussi en saisir, ou si quelques graphiques simples suffisent. Power BI est l’outil d’analyse de Microsoft. Power Apps sert à créer une application${NBSP}: on y saisit des données, on les corrige, on les valide, avec des graphiques simples à côté. Les deux se combinent${NBSP}: des graphiques Power BI peuvent s’afficher dans une application Power Apps. Côté prix (site de Microsoft lu le 29${NBSP}décembre 2026), une licence Power BI Pro coûte 12,10${NBSP}€ HT par personne et par mois, payés à l’année, et chaque lecteur a le plus souvent besoin de la sienne. Si vous ne voulez pas payer par personne, un tableau de bord sur mesure branché sur un ou deux logiciels coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT, une seule fois.`,
      },
      {
        question: `Peut-on commencer avec Power Apps et passer au sur-mesure plus tard${NBSP}?`,
        answer: `Oui, et c’est parfois la bonne méthode${NBSP}: une première version simple montre ce dont l’équipe se sert vraiment. Vos données se récupèrent${NBSP}: elles sont dans SharePoint ou dans Excel, et une table Dataverse s’exporte en fichier CSV. L’application, elle, reste dans Power Apps${NBSP}: elle s’exporte d’un environnement Power Apps à un autre, d’après Microsoft (page lue le 29${NBSP}décembre 2026). Il faut donc la reconstruire, mais les écrans et les règles sont déjà choisis.`,
      },
      {
        question: `À qui appartient l’application, avec Power Apps ou sur mesure${NBSP}?`,
        answer: `Avec Power Apps, l’application est dans l’espace Microsoft de votre entreprise et ne fonctionne que là, tant que vous gardez les abonnements. Désignez un copropriétaire, qui pourra la modifier si son créateur s’en va. Avec une application sur mesure de Dibodev, le code est dans un dépôt à votre nom, l’hébergement et les données aussi. Vous pouvez changer de développeur, moi compris, et il vous reste l’hébergement à payer.`,
      },
      {
        question: `Qui entretient l’application une fois en place${NBSP}?`,
        answer: `Avec Power Apps, Microsoft s’occupe de la plateforme. L’application, elle, demande quelqu’un chez vous, ou moi${NBSP}: corriger une formule, ajouter un champ, donner un accès. Si c’est un collègue, prévoyez une deuxième personne capable de le faire. Avec une application sur mesure, c’est le travail d’un développeur. Ma maintenance coûte de 100 à 300${NBSP}€ HT par mois${NBSP}: hébergement, sauvegardes, mises à jour et corrections. Elle n’est pas obligatoire, et un autre développeur peut prendre la suite, puisque le code est à vous.`,
      },
      {
        question: `Combien coûte une application web sur mesure pour remplacer un fichier Excel partagé${NBSP}?`,
        answer: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT pour la plupart des outils, payés une seule fois, puis de 100 à 300${NBSP}€ HT par mois de maintenance si vous la voulez. Le prix dépend du nombre d’écrans, de règles et de fichiers à importer, sans prix par personne. Quand Power Apps suffit, une application Power Apps coûte de 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT, licences à part. Le premier avis est gratuit, sous 48${NBSP}h, puis vous recevez un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix. TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement à distance, partout en France${NBSP}: par e-mail d’abord, par téléphone ensuite. Pour le premier avis, une copie du fichier sans les données sensibles suffit${NBSP}: les titres des colonnes, les formules et quelques lignes inventées. Ensuite, vous essayez chaque écran en ligne dès qu’il marche. Je suis installé près de Rennes, et je n’interviens ni sur place ni en urgence.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Limites des outils sans code, logiciel du marché ou sur mesure, prix d’un outil métier${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre fichier Excel',
    description: `Ce qu’il fait, combien de personnes s’en servent et d’où viennent ses données. Premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}: Excel partagé, Power Apps ou sur mesure, et pourquoi.`,
    button: 'Décrire notre fichier',
  },
  mobileContactBar: {
    text: `Power Apps ou sur mesure${NBSP}?`,
    buttonLabel: 'Demander un avis',
  },
}
