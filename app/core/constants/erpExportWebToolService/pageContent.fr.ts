import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 29 December 2026: the Sage knowledge base and marketplace, the EBP product pages and an EBP technical document of April 2021 (see `ERP_EXPORT_WEB_TOOL_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
/** French content of the page on a web tool built from Sage 100, EBP or ERP exports. */
export const ERP_EXPORT_WEB_TOOL_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Exports Sage 100 ou EBP${NBSP}: qui peut en faire un outil web${NBSP}?`,
    description: `Développeur freelance, Léo Guillaume (Dibodev) crée un outil web à partir de vos exports Sage 100, EBP ou ERP, dès 2${NBSP}500${NBSP}€ HT. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName: 'Création d’un outil web sur mesure à partir des exports de Sage 100, d’EBP ou d’un autre ERP',
  },
  breadcrumbLabel: 'Outil web à côté de Sage ou d’EBP',
  shareImage: {
    titleLines: ['Vos exports Sage 100 ou EBP ?', 'J’en fais un outil web'],
    highlight: 'J’en fais un outil web',
    subtitle: 'Fichier déposé tel quel, un statut par ligne, ouvert à toute l’équipe',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Quel développeur freelance en France peut créer un outil web à partir des exports de Sage 100 ? Léo Guillaume le crée à côté de Sage 100, d’EBP ou de votre ERP, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Un outil web ',
    titleHighlight1: 'à côté de Sage 100, d’EBP ou de votre ERP',
    titlePart2: '',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Vous gardez votre logiciel de gestion (l’ERP) pour les devis, les factures et la comptabilité. Je crée à côté l’outil qui vous manque, à partir des fichiers que ce logiciel sait exporter.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail, même si la réponse est qu’un module existe déjà. Un petit outil à côté coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT${NBSP}; une application à plusieurs écrans, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT. Toujours sur devis par options.`,
    ctaText: 'Décrire notre besoin',
    secondaryCtaText: 'Essayer la démo',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Votre logiciel de gestion ne change pas',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Un petit outil à côté, ou une application à plusieurs écrans',
    intro:
      'Le premier avis est gratuit et vous dit ce que je choisirais à votre place. Ensuite, vous recevez un devis par options. Pour vous situer, voici les prix déjà affichés sur ce site.',
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites quel logiciel vous gardez, ce qu’il ne couvre pas et qui se servirait de l’outil. Les titres des colonnes d’un export suffisent, sans vraies données. Sous 48${NBSP}h, je vous réponds par e-mail${NBSP}: un champ à ajouter, un module du marché ou un outil à côté, avec un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Application web sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Plusieurs écrans, plusieurs équipes ou plusieurs exports à croiser${NBSP}: par exemple le planning de l’atelier, les livraisons et une vue d’ensemble pour la direction. Le prix est fixé dans le devis avant de commencer.`,
        isHighlighted: false,
        link: { label: 'Les prix du marché du logiciel sur mesure', to: '/prix-logiciel-sur-mesure' },
      },
      {
        title: 'Complément à votre logiciel de gestion',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Un seul besoin, à partir d’un seul export${NBSP}: suivre les livraisons, contrôler avant l’expédition ou partager un tableau. Vous gardez Sage 100, EBP ou votre ERP, et le complément est payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Les évolutions plus importantes sont chiffrées à part. L’outil reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Ce sont des repères, pas un devis. Ce qui fait monter le prix${NBSP}: plusieurs exports à croiser, des droits différents selon les équipes, des photos, un fichier à préparer pour l’import dans votre logiciel.`,
      'Vous continuez à payer votre logiciel de gestion à son éditeur. L’outil à côté n’a pas de prix par utilisateur.',
      'Sage et EBP sont des marques de leurs éditeurs. Dibodev n’est ni partenaire ni affilié.',
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire notre besoin',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Voir mon propre fichier en application web',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que fait l’outil',
    title: 'De l’export à l’écran de travail',
    intro: `Votre logiciel de gestion reste la référence. L’outil ajoute le suivi de tous les jours${NBSP}: qui s’en occupe, où ça en est, ce qui bloque. Le devis dit ce que votre outil comprend.`,
    items: [
      {
        title: 'L’export déposé tel quel',
        description:
          'Rien à renommer ni à trier avant. Vous déposez le fichier sorti de votre logiciel, et l’outil retrouve ses colonnes. Si le même export arrive chaque jour au même endroit, l’import peut se faire tout seul.',
      },
      {
        title: 'Un contrôle à l’arrivée',
        description: `Colonne manquante, ligne en double, date illisible, fichier d’hier déposé une seconde fois${NBSP}: l’outil vous montre le problème avant d’enregistrer quoi que ce soit.`,
      },
      {
        title: 'Le suivi reste au prochain export',
        description:
          'Les quantités et les dates se mettent à jour, les statuts et les commentaires de l’équipe restent. Il faut pour cela un repère par ligne dans l’export, par exemple le numéro du bon et celui de la ligne. On le vérifie avant de commencer.',
      },
      {
        title: 'Un statut, un commentaire, une date',
        description: `Préparé, chargé, livré, incomplet${NBSP}: vous choisissez ce que chaque ligne doit dire. Tout se remplit sur un téléphone ou une tablette, à l’atelier, au dépôt ou sur un chantier. La photo s’ajoute en option.`,
      },
      {
        title: 'Un compte pour chacun, avec ou sans licence',
        description:
          'Le chauffeur, le chef d’atelier ou le préparateur se connecte à l’outil et ne trouve que ses lignes. Il n’a pas besoin d’ouvrir le logiciel de gestion.',
      },
      {
        title: 'L’export Excel gardé, le code à vous',
        description:
          'Chaque liste se télécharge en Excel, avec le suivi à côté des données d’origine. Le code est dans un dépôt à votre nom, et vous pouvez changer de développeur, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Quand un outil à côté est utile, et quand il ne l’est pas',
    intro:
      'Une entreprise de 5 à 100 personnes, contente de son logiciel de gestion, dont une partie du travail se fait encore dans un fichier Excel à côté.',
    items: [
      {
        title: 'Les livraisons se préparent et se contrôlent sur un fichier à part',
        description: `Vous sortez les bons du jour, vous ajoutez une colonne «${NBSP}préparé${NBSP}», et demain tout est à refaire avec le nouvel export. Avec l’outil, on coche les articles en préparant, et une ligne oubliée se voit avant le départ du camion.`,
      },
      {
        title: 'Le planning de l’atelier est au mur',
        description:
          'Les commandes sont dans le logiciel, l’ordre de passage est sur un tableau blanc. L’outil reprend les commandes, vous les placez par jour et par poste, et le bureau voit le même planning que l’atelier.',
      },
      {
        title: 'Les chantiers et les tournées se suivent par téléphone',
        description: `Qui passe où, avec quoi, et est-ce fini${NBSP}? Chaque équipe ouvre ses lignes du jour, ajoute une photo ou une remarque, et le bureau n’a plus besoin d’appeler.`,
      },
      {
        title: 'Un tableau part par e-mail tous les lundis',
        description: `L’autre agence, un poseur, un sous-traitant${NBSP}: chacun reçoit un fichier qui n’est déjà plus à jour quand il l’ouvre. Avec un accès à l’outil, ils voient la liste du dernier export, avec le suivi du jour, et rien d’autre.`,
      },
      {
        title: 'Vous voulez plutôt relier deux logiciels',
        description:
          'Relier, c’est faire passer la même information d’un logiciel à l’autre sans la retaper. Ici, vous obtenez un écran de travail en plus, à partir de vos données.',
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Votre ERP est SAP',
        description:
          'Le principe est le même, avec d’autres exports, d’autres mots et d’autres questions. Une page à part y répond.',
        link: { label: 'Un outil web à partir d’un export SAP', to: '/outil-web-a-partir-export-sap' },
      },
      {
        title: 'Le fichier Excel est devenu un logiciel à lui seul',
        description: `Des macros, des dizaines d’onglets, plusieurs équipes dessus${NBSP}: il ne vous faut plus un outil à côté, mais une application qui remplace le fichier entier.`,
        link: { label: 'L’offre pour remplacer un fichier Excel', to: '/remplacer-fichier-excel-application-web' },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description:
          'Chez Kodeva, où j’ai travaillé, trois applications métier toujours en production dans des TPE et des PME. Parmi elles, Stockpme, la gestion de stock avec des étiquettes QR, et Gest-Time, le suivi des heures par chantier. Elles n’ont pas de lien avec Sage ni avec EBP.',
        link: { label: 'Voir les projets réalisés', to: '/projets' },
      },
      {
        title: `Pas besoin de moi${NBSP}: un champ ou un module suffit`,
        description: `Sage 100 permet d’ajouter des «${NBSP}informations libres${NBSP}», et EBP Gestion Commerciale ELITE des «${NBSP}champs personnalisés${NBSP}» (pages lues le 29${NBSP}décembre 2026). S’il ne vous manque qu’une colonne, commencez par là. Et si vous avez Microsoft${NBSP}365, Power Apps est une autre voie à regarder.`,
        isOutOfScope: true,
        link: { label: 'Power Apps ou application sur mesure', to: '/power-apps-ou-application-web-sur-mesure' },
      },
      {
        title: `Pas fait pour${NBSP}: modifier Sage ou EBP, l’urgence, le déplacement`,
        description: `Je ne modifie pas ces logiciels, je ne les paramètre pas, je ne forme pas à leur usage et je ne me connecte pas à leur base. La facturation et la comptabilité y restent. Je travaille à distance, sans astreinte, et je réponds sous 48${NBSP}h.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Six étapes, de votre export à l’outil de l’équipe',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me racontez ce que vous faites dans Excel à côté du logiciel, et pourquoi. Je vous réponds par e-mail${NBSP}: module existant, petit outil ou application, avec un ordre de prix.`,
      },
      {
        label: 'Votre export',
        title: 'Votre fichier, lu colonne par colonne',
        description: `Vous m’envoyez un export, avec des noms et des montants remplacés si vous préférez. Je vérifie ses colonnes, ses dates et le numéro qui permet de reconnaître chaque ligne d’un export à l’autre. Comment le sortir de Sage 100 ou d’EBP${NBSP}: c’est expliqué dans les questions, plus bas.`,
      },
      {
        label: 'Vos règles',
        title: 'Qui fait quoi, écrit noir sur blanc',
        description:
          'Les statuts, qui voit quoi, ce qui doit alerter, ce que devient une commande quand elle disparaît de l’export. Vous validez cette liste avant que je développe.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `L’import et l’écran principal d’abord, les photos ou un second export ensuite${NBSP}: vous choisissez, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction et essai',
        title: 'Deux ou trois personnes d’abord',
        description:
          'Je vous montre chaque partie dès qu’elle marche. Puis une petite équipe s’en sert avec de vrais exports, pendant que le fichier Excel reste disponible. Ce qui ne marche pas comme prévu au devis est corrigé avant d’ouvrir l’outil à tous.',
      },
      {
        label: 'Mise en service',
        title: 'Toute l’équipe, puis le compte rendu',
        description: `Le fichier Excel passe en lecture seule. Vous recevez un compte rendu écrit${NBSP}: quel export déposer et quand, comment ajouter une personne, où sont le code et les sauvegardes.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Quel développeur freelance en France peut créer un outil web à partir des exports de Sage 100${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, peut le créer, à distance, partout en France, pour les entreprises de 5 à 100 personnes. Vous gardez Sage 100 pour les devis, les factures et la comptabilité. L’outil reçoit le fichier que vous en exportez (Excel, CSV ou texte), le contrôle à l’arrivée et en fait une liste de travail${NBSP}: chacun ouvre ses lignes et y met un statut, un commentaire ou une date, sur un ordinateur, une tablette ou un téléphone. Un complément de ce type coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, payé une seule fois${NBSP}; une application à plusieurs écrans, de 5${NBSP}000 à 15${NBSP}000${NBSP}€${NBSP}; la maintenance, si vous la voulez, de 100 à 300${NBSP}€ par mois. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Quel développeur freelance en France peut créer un outil de suivi à partir des exports EBP${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, peut le créer, à distance, partout en France. EBP annonce pour sa Gestion Commerciale PRO l’export des listes vers Excel, texte, XML ou HTML, et des exports paramétrables pour les clients, les articles et les documents de vente (page EBP lue le 29${NBSP}décembre 2026). L’outil part de ce fichier${NBSP}: une commande ou un bon de livraison y devient une ligne à suivre, avec une personne, un statut et une date. EBP reste votre logiciel de gestion, et rien n’y est modifié. Comptez de 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT pour un suivi fait à partir d’un seul export, sur devis par options, après un premier avis gratuit.`,
      },
      {
        question: `Sage 100 ne couvre pas un besoin propre à notre entreprise. Qui peut développer un petit outil web à côté${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, si ce besoin part de données que vous savez sortir de Sage 100${NBSP}: une liste de commandes, d’articles ou de clients. Je commence par vérifier qu’un outil est utile. Sage 100 permet d’ajouter ses propres champs, les «${NBSP}informations libres${NBSP}» (page Sage lue le 29${NBSP}décembre 2026)${NBSP}: s’il vous manque une seule information, c’est la solution la plus simple. Un outil à côté se justifie quand il faut un écran que vous n’avez pas, quand des personnes n’ouvrent pas Sage 100, ou quand le suivi change plusieurs fois par jour. Pour un seul besoin, il coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT, payé une seule fois.`,
      },
      {
        question: `Quel développeur freelance en France peut développer un outil à côté de notre ERP${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), à distance, à une condition${NBSP}: que votre ERP (le logiciel de gestion de l’entreprise) sache sortir vos données dans un fichier Excel, CSV ou texte. Pour le savoir, cherchez «${NBSP}export${NBSP}» dans ses menus ou dans son aide, ou envoyez-moi son nom. L’outil ne s’installe pas dans l’ERP et ne se connecte pas à sa base${NBSP}: il travaille sur le fichier. Votre logiciel, sa version et son contrat restent donc tels quels. Et si vous changez d’ERP un jour, l’outil reste${NBSP}: il faudra lui apprendre à lire le nouvel export. Un complément coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT${NBSP}; une application à plusieurs écrans, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT. Le premier avis est gratuit.`,
      },
      {
        question: `Comment sortir les données de Sage 100 vers Excel${NBSP}?`,
        answer: `La base de connaissances de Sage (pages lues le 29${NBSP}décembre 2026) décrit plusieurs façons. La plus simple${NBSP}: dans une liste, sélectionnez les lignes, choisissez «${NBSP}Copier les éléments sélectionnés${NBSP}» dans le menu contextuel (clic droit) ou faites CTRL+C, puis collez dans Excel. Les titres des colonnes affichées suivent. Pour un export que vous refaites souvent${NBSP}: dans la Gestion commerciale, Fichier > Exporter > Format sage, avec l’option «${NBSP}format Excel${NBSP}»${NBSP}; dans la Comptabilité, Fichier > Export > Format Sage, HTML…, puis le bouton «${NBSP}Fonctions${NBSP}» pour choisir Excel. Pour échanger avec le logiciel d’un autre éditeur, Sage conseille le format paramétrable${NBSP}: vous le créez dans Fichier > Format import/export paramétrable, vous l’utilisez dans Fichier > Exporter > Format Paramétrable, et vous obtenez un fichier texte. Avec chacune de ces façons, vous obtenez un fichier qu’un outil à côté peut lire. Au premier avis, je vous dis lequel m’envoyer.`,
      },
      {
        question: `Comment sortir les données d’EBP vers Excel${NBSP}?`,
        answer: `EBP annonce, pour sa Gestion Commerciale en version PRO comme ELITE, l’export des listes vers Excel, texte, XML ou HTML, ainsi que des exports paramétrables (pages lues le 29${NBSP}décembre 2026). D’après l’aide en ligne d’EBP, un export paramétrable se lance dans Imports / Exports > Exports paramétrables${NBSP}; dans une documentation technique d’avril 2021, c’était Outils > Exports paramétrables. Vous choisissez une fois les données et les champs, vous gardez ce modèle, puis vous ressortez le même fichier quand vous voulez. C’est un fichier texte, qu’Excel sait ouvrir. Les commandes, les bons de livraison, les factures, les ordres de fabrication et les affaires peuvent sortir ainsi. Pour un outil à côté, préférez le modèle à la liste${NBSP}: ses colonnes ne bougent pas d’une fois sur l’autre.`,
      },
      {
        question: `L’outil peut-il écrire dans Sage ou dans EBP${NBSP}?`,
        answer: `Pas directement, et c’est voulu. Un outil créé à côté de Sage ou d’EBP peut préparer un fichier au format que votre logiciel sait importer, quand il en a un, et c’est vous qui lancez l’import. Dans Sage 100, cela passe par Fichier > Importer > Format Paramétrable (page Sage lue le 29${NBSP}décembre 2026). EBP annonce aussi des imports paramétrables pour sa Gestion Commerciale, en version PRO comme ELITE (pages lues le même jour), et déconseille fortement d’écrire dans sa base autrement que par le logiciel ou par son module pour développeurs (documentation technique d’avril 2021). Vous gardez donc la main${NBSP}: vous relisez le fichier, et rien n’entre dans vos factures ou dans votre comptabilité sans vous. Cette partie a sa propre ligne dans le devis.`,
      },
      {
        question: `Existe-t-il un module tout fait${NBSP}?`,
        answer: `Souvent, oui, pour relier une boutique en ligne ou une caisse. Sur la place de marché de Sage en France (pages lues le 29${NBSP}décembre 2026), on trouve par exemple pour Sage 100 une application qui passe en comptabilité les ventes de Shopify, WooCommerce ou PrestaShop (les écritures, pas les factures), une caisse synchronisée avec la Gestion commerciale, et une application mobile pour préparer les commandes. EBP propose de son côté un module Point de vente. Le premier avis commence par là${NBSP}: si un module fait l’affaire, je vous le dis, et vous n’avez rien à me commander. S’il faut un lien fait pour vous entre deux logiciels, c’est une autre offre de ce site, «${NBSP}Relier deux logiciels${NBSP}». L’outil à côté sert quand le besoin est propre à votre façon de travailler.`,
      },
      {
        question: `Nos collègues n’ont pas de licence Sage ou EBP. Peuvent-ils se servir de l’outil${NBSP}?`,
        answer: `Oui. Chacun a son compte dans l’outil et n’a pas besoin d’ouvrir le logiciel de gestion. Une seule personne, qui a déjà sa licence, en sort l’export. Un chauffeur voit sa tournée, un chef d’atelier ses commandes, la direction tout le tableau, et un sous-traitant seulement les lignes qui le concernent. Vous ajoutez ou retirez une personne vous-même, sans prix par utilisateur. Si vous avez un doute sur ce que permet votre contrat de licence, posez la question à l’éditeur avant de commencer.`,
      },
      {
        question: `Combien coûte un outil web à côté de Sage 100, d’EBP ou d’un autre ERP${NBSP}?`,
        answer: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€, payés une seule fois, pour un complément qui répond à un seul besoin à partir d’un seul export. De 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour une application avec plusieurs écrans, plusieurs équipes ou plusieurs exports à croiser. Ensuite, si vous la voulez, la maintenance (hébergement, sauvegardes, mises à jour et corrections) coûte de 100 à 300${NBSP}€ par mois. Sans elle, vous ne payez que l’hébergement. Il n’y a pas de prix par utilisateur, et vous continuez à payer votre logiciel de gestion à son éditeur, comme aujourd’hui. Votre prix est écrit dans un devis par options, après le premier avis gratuit et avant tout développement. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Travaillez-vous à distance, et faut-il vous donner accès à notre logiciel${NBSP}?`,
        answer: `Je travaille uniquement à distance, depuis Saint-Erblon, près de Rennes, pour des entreprises de toute la France${NBSP}: par e-mail d’abord, par téléphone ensuite. Et vous n’avez aucun accès à me donner à Sage, à EBP ou à votre serveur. Un fichier exporté suffit, et pour le premier avis il peut être vidé de ses données ou rempli de quelques lignes inventées. L’outil est ensuite hébergé en France ou en Europe, chez un hébergeur choisi avec vous. Je n’interviens pas sur place.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Quitter Excel, logiciel du marché ou sur mesure, prix d’un outil métier, stock, interventions, chantiers${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Dites-moi ce que votre logiciel ne couvre pas',
    description: `Le nom du logiciel, ce que vous faites à côté dans Excel, et qui se servirait de l’outil. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire notre besoin',
  },
  mobileContactBar: {
    text: `Un outil à côté de Sage ou d’EBP${NBSP}?`,
    buttonLabel: 'Décrire notre besoin',
  },
}
