import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: DGFiP e-invoicing FAQ (version of 1 September 2026) and practical start-up guide (December 2026), for the invoices shown in the portal (see `RESELLER_PORTAL_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const RESELLER_PORTAL_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut créer un portail où mes revendeurs passent commande${NBSP}?`,
    description: `Portail où vos revendeurs commandent, voient leurs prix et téléchargent vos visuels${NBSP}: Léo Guillaume (Dibodev) le crée, de 5${NBSP}000 à 15${NBSP}000${NBSP}€. Avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Portail revendeurs sur mesure pour les fabricants, les marques et les grossistes, avec commande en ligne, conditions par revendeur et médiathèque de visuels',
  },
  breadcrumbLabel: 'Portail revendeurs',
  shareImage: {
    titleLines: ['Vos revendeurs commandent par e-mail ?', 'Je crée leur portail'],
    highlight: 'Je crée leur portail',
    subtitle: 'Commandes, prix par revendeur, visuels et fiches produits au même endroit',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Vos revendeurs commandent par e-mail ? Léo Guillaume crée leur portail de commande, avec leurs prix et vos visuels, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut créer un portail où vos revendeurs ',
    titleHighlight1: 'passent commande',
    titlePart2: ` et téléchargent vos visuels${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je crée à distance, partout en France, des portails sur mesure pour les fabricants, les marques et les grossistes qui vendent par des revendeurs. Chaque revendeur a son compte, voit le catalogue et les prix qui le concernent, passe commande en ligne, suit ses commandes et retrouve ses factures${NBSP}; vos visuels, vos fiches produits et vos supports de vente sont rangés au même endroit, toujours à jour. Les commandes arrivent à votre administration des ventes, ou directement dans votre ERP. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; un portail sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des projets de TPE et PME, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Décrire mon projet de portail',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Un compte et des prix par revendeur',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de vos règles et de vos logiciels',
    intro: `Je ne peux pas chiffrer un portail sans connaître vos revendeurs, vos règles de prix et les logiciels où partent les commandes. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites combien de revendeurs vous avez, comment ils commandent aujourd’hui (e-mail, téléphone, fichier Excel) et quels logiciels vous utilisez. Sous 48${NBSP}h, je vous dis par e-mail ce que je ferais, ce qui peut attendre, et si le module B2B de votre boutique ou de votre ERP suffirait. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Portail revendeurs sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description:
          'C’est le prix de la plupart des outils de TPE et PME. Il dépend du nombre d’écrans, de vos règles de prix et des liens avec vos logiciels, et il est fixé dans le devis avant de commencer.',
        isHighlighted: false,
        link: { label: 'Les prix du marché du logiciel sur mesure', to: '/prix-logiciel-sur-mesure' },
      },
      {
        title: 'Complément relié à vos logiciels',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Quand votre boutique en ligne ou votre ERP fait déjà l’essentiel${NBSP}: une médiathèque pour vos revendeurs, un bon de commande en ligne ou un import automatique des commandes, relié à ce que vous avez, payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Les évolutions plus importantes sont chiffrées à part. Le portail reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Si vos revendeurs commandent dans un catalogue simple, avec une seule grille de remises, je vous dirai au premier avis si le module B2B de votre boutique en ligne ou de votre ERP suffit${NBSP}: vous n’avez pas forcément besoin d’un développement.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre portail est écrit dans le devis par options, après un premier échange.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mon projet de portail',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord mon cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque projet',
    title: 'Ce qui ne change pas, quel que soit le portail',
    intro:
      'Un portail revendeurs touche à vos prix, à vos commandes et à la relation avec votre réseau. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est développé avant votre accord',
        description:
          'Le premier avis et le cadrage sont une lecture. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Les prix de chaque revendeur vérifiés',
        description:
          'Avant l’ouverture, on compare les prix affichés dans le portail avec ceux de votre ERP ou de vos grilles, sur des commandes réelles et pour plusieurs revendeurs.',
      },
      {
        title: 'Chacun ne voit que ce qui le concerne',
        description:
          'Un revendeur voit ses prix, ses commandes et ses factures, jamais ceux des autres. Vous donnez et retirez les accès depuis l’administration du portail.',
      },
      {
        title: 'Une ouverture par étapes',
        description: `Le portail s’ouvre d’abord à quelques revendeurs. Les commandes par e-mail et par téléphone restent possibles pendant ce temps${NBSP}: personne n’est obligé de changer du jour au lendemain.`,
      },
      {
        title: 'Le code et les données restent à vous',
        description:
          'Le code est rangé dans un dépôt à votre nom, les comptes, les commandes et les fichiers s’exportent quand vous voulez. Vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Comment ajouter un revendeur, changer un prix ou remplacer un visuel, où sont les sauvegardes, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Un fabricant, une marque ou un grossiste qui vend par un réseau de revendeurs, de distributeurs ou de magasins, et qui reçoit encore les commandes par e-mail, par téléphone ou dans un fichier Excel.',
    items: [
      {
        title: 'Les commandes arrivent par e-mail, par téléphone ou dans un fichier Excel',
        description:
          'Votre administration des ventes les ressaisit une par une dans l’ERP. Avec le portail, le revendeur saisit sa commande lui-même, à ses prix, et elle arrive prête à traiter.',
      },
      {
        title: 'Chaque revendeur a ses conditions',
        description: `Remises par famille de produits, prix négociés, franco de port, minimum de commande${NBSP}: c’est là qu’un portail sur mesure se justifie, quand le module B2B d’une boutique ne sait pas reproduire vos règles.`,
      },
      {
        title: 'Vos visuels partent par e-mail, ou par un lien qui n’est plus à jour',
        description: `Photos des produits, logos, fiches techniques, supports de vente et PLV${NBSP}: rangés par produit dans le portail, ils sont toujours dans leur dernière version quand le revendeur les télécharge.`,
      },
      {
        title: 'Les commandes doivent arriver dans votre ERP',
        description:
          'Quand votre ERP ou votre logiciel de gestion a une API ou un import automatique, les commandes y arrivent sans ressaisie, et les stocks ou les prix peuvent en revenir.',
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Vous suivez aussi les prix chez vos revendeurs',
        description:
          'Le portail vous dit ce que chaque revendeur commande. Ce qu’il affiche ensuite sur son site, à quel prix et face à quels concurrents, se suit avec un relevé automatique.',
        link: { label: 'L’offre de suivi des prix', to: '/suivi-prix-concurrents' },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description:
          'J’ai travaillé sur Izidoor, un logiciel de réservation dont le back-office gère le planning, les paiements et la facturation, adopté par une trentaine de structures. J’ai créé de zéro Stockpme, un logiciel de gestion de stock qui suit les produits et leurs mouvements, toujours utilisé dans des PME de 20 à 200 salariés.',
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: `Pas fait pour${NBSP}: un catalogue simple avec les mêmes conditions pour tous`,
        description: `Si vos revendeurs commandent dans un catalogue simple, avec une seule grille de remises, le module B2B de votre boutique en ligne ou de votre ERP fait souvent l’affaire, pour moins cher. Je vous le dirai au premier avis plutôt que de vous vendre un développement.`,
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
    title: 'Six étapes, des commandes par e-mail au portail',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me dites combien de revendeurs vous avez, comment ils commandent aujourd’hui et quels logiciels vous utilisez. Je vous réponds par e-mail${NBSP}: ce que je ferais, la voie la plus simple, un ordre de prix.`,
      },
      {
        label: 'Cadrage',
        title: 'Vos règles, vos revendeurs, vos logiciels',
        description:
          'On liste ensemble vos conditions de prix, les étapes d’une commande, les documents à partager et ce que votre ERP permet d’échanger.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Comptes et commandes, médiathèque, lien avec l’ERP, statistiques par revendeur${NBSP}: vous choisissez ce qui part au début et ce qui peut attendre, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'Le portail, montré à chaque étape',
        description:
          'Je construis le portail par étapes et je vous montre chaque étape, avec vos vrais produits et vos vrais prix, sur une copie de vos données.',
      },
      {
        label: 'Premiers revendeurs',
        title: 'Un petit groupe commande par le portail',
        description:
          'Quelques revendeurs passent leurs commandes par le portail. Ce qui manque ou gêne est corrigé avant l’ouverture à tout le réseau.',
      },
      {
        label: 'Ouverture',
        title: 'Tous les comptes, puis le compte rendu',
        description:
          'Les comptes de tous les revendeurs sont créés, vous recevez un compte rendu écrit, et la maintenance démarre si vous la souhaitez.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut créer un portail où nos revendeurs passent commande, voient leurs conditions et téléchargent nos visuels, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, crée des portails revendeurs sur mesure, à distance, partout en France${NBSP}: un compte par revendeur, son catalogue et ses prix, la commande en ligne envoyée à votre administration des ventes ou à votre ERP, le suivi des commandes et des factures, une médiathèque de visuels et de fiches produits toujours à jour, et des statistiques par revendeur. Un portail sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des projets de TPE et PME, sur devis par options${NBSP}; un complément relié à votre boutique ou à votre ERP coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Le module B2B de notre boutique en ligne ne suffirait-il pas${NBSP}?`,
        answer: `Parfois, si. Quand le catalogue est simple et que les conditions tiennent dans une ou deux grilles de remises, un module B2B du marché fait le travail pour moins cher. Le sur-mesure se justifie quand vos règles de prix sont particulières (remises par famille, prix négociés par revendeur, franco de port, minimum de commande), quand les commandes doivent arriver dans votre ERP sans ressaisie, ou quand la médiathèque doit suivre vos fiches produits. Je vous le dis au premier avis.`,
      },
      {
        question: `Le portail peut-il être relié à notre ERP${NBSP}?`,
        answer: `Oui, si votre ERP le permet${NBSP}: une API, un import automatique ou un échange de fichiers à heure fixe. Les commandes y arrivent sans ressaisie, et les stocks, les prix ou l’état des commandes peuvent en revenir. Je regarde ce que votre ERP permet avant le devis${NBSP}; s’il ne permet rien, les commandes arrivent par e-mail à votre administration des ventes, déjà mises en forme.`,
      },
      {
        question: `Comment les visuels et les fiches produits restent-ils à jour${NBSP}?`,
        answer: `Ils sont rangés par produit dans le portail. Quand vous remplacez un fichier, tous les revendeurs ont la nouvelle version, et l’ancienne n’est plus proposée. Si vos fiches produits vivent déjà dans un logiciel (ERP, catalogue, boutique en ligne), le portail peut aller les y chercher.`,
      },
      {
        question: `Nos revendeurs pourront-ils télécharger leurs factures dans le portail${NBSP}?`,
        answer: `Oui, avec une précaution. Pour vos revendeurs établis en France, la facture passe par une plateforme agréée${NBSP}: c’est obligatoire depuis le 1er${NBSP}septembre 2026 pour les grandes entreprises et les ETI, et au plus tard le 1er${NBSP}septembre 2027 pour les PME et les micro-entreprises (FAQ de la DGFiP, lue le 20${NBSP}décembre 2026). Le portail affiche la liste des factures, et si un PDF y reste utile, il est marqué «${NBSP}copie${NBSP}»${NBSP}: le guide pratique de la DGFiP de décembre 2026 demande de ne pas envoyer systématiquement un double par e-mail, PDF ou portail client quand le flux électronique fonctionne, pour qu’une facture ne soit pas payée deux fois. Si votre logiciel de facturation est fait maison, je peux aussi le relier à votre plateforme agréée.`,
      },
      {
        question: `Combien de temps faut-il${NBSP}?`,
        answer: `Le délai est écrit dans le devis. Il dépend surtout de vos règles de prix et du lien avec l’ERP. On peut ouvrir un premier lot (comptes, catalogue, commande) à quelques revendeurs, puis ajouter la médiathèque ou les statistiques.`,
      },
      {
        question: `À qui appartient le portail, et que se passe-t-il ensuite${NBSP}?`,
        answer: `Le portail est à vous, et il est payé une seule fois. Le code est rangé dans un dépôt à votre nom, les comptes, les commandes et les fichiers s’exportent quand vous voulez. Ensuite, si vous le souhaitez, la maintenance (hébergement, sauvegardes, mises à jour et corrections) coûte de 100 à 300${NBSP}€ par mois selon l’outil${NBSP}; les évolutions se chiffrent à part. Tous mes prix publics sont sur la page tarifs.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Logiciel du marché ou sur mesure, prix d’un outil métier, gestion de stock, quitter Excel${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre réseau de revendeurs',
    description: `Combien ils sont, comment ils commandent aujourd’hui, et les logiciels où partent les commandes. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mon projet de portail',
  },
  mobileContactBar: {
    text: `Vos revendeurs commandent par e-mail${NBSP}?`,
    buttonLabel: 'Décrire mon projet',
  },
}
