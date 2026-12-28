import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: the CNIL pages on passwords, authentication, access rights and logging, the impots.gouv.fr FAQ and the DGFiP practical guide on electronic invoicing (see `CUSTOMER_PORTAL_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance offers of the site.
export const CUSTOMER_PORTAL_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut créer un espace client avec commandes et factures${NBSP}?`,
    description: `Un espace client où vos clients suivent leurs commandes et leurs factures${NBSP}: Léo Guillaume (Dibodev) le crée dès 2${NBSP}500${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Création d’un espace client en ligne sur mesure, relié au logiciel de l’entreprise, avec le suivi des commandes, les factures et les documents à télécharger et des messages',
  },
  breadcrumbLabel: 'Espace client en ligne',
  shareImage: {
    titleLines: ['Vos clients suivent', 'leurs commandes en ligne'],
    highlight: 'leurs commandes en ligne',
    subtitle: 'Un compte par client, factures et documents à télécharger, messages',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut créer un espace client en ligne où mes clients suivent leurs commandes et téléchargent leurs factures ? Léo Guillaume le crée, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut créer un espace client en ligne où mes clients ',
    titleHighlight1: 'suivent leurs commandes et téléchargent leurs factures',
    titlePart2: `, et combien ça coûte${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je crée des espaces clients en ligne sur mesure, à distance, partout en France. Chaque client a son compte${NBSP}: il y suit ses commandes, lues dans le logiciel que vous utilisez déjà, télécharge ses factures et ses documents, et vous écrit à propos d’une commande précise. Chacun ne voit que ce qui le concerne, les accès suivent les recommandations de la CNIL, et les données restent à vous. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; un complément relié à votre logiciel coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, un espace client sur mesure de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Décrire mon espace client',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Relié au logiciel que vous avez déjà',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce que vos clients doivent y trouver',
    intro: `Je ne peux pas chiffrer un espace client sans savoir où sont vos commandes et vos factures aujourd’hui, combien de clients auront un compte et ce qu’ils doivent pouvoir y faire. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites avec quel logiciel vous gérez les commandes et les factures, combien de clients auraient un compte, et ce qu’ils vous demandent le plus souvent. Sous 48${NBSP}h, je vous dis par e-mail ce que votre logiciel permet de lire, ce qu’il faudrait construire, et un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Complément relié à votre logiciel',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Votre logiciel de gestion reste en place${NBSP}: l’espace client lit ses commandes et ses factures, par son API ou par un export automatique, et les montre à chaque client. Payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Espace client sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand l’espace client fait plus que montrer${NBSP}: messages par commande, documents déposés par vos clients, demandes à valider, plusieurs logiciels à relier. C’est le prix de la plupart des outils métier, davantage pour une plateforme complète.`,
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour de sécurité et corrections, et le branchement adapté si votre logiciel change son API ou son export. L’espace client reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Certains logiciels de gestion ou de facturation proposent déjà un espace client${NBSP}: si le vôtre montre ce dont vos clients ont besoin, je vous le dirai au premier avis, et vous n’aurez pas besoin d’un développement.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre espace client est écrit dans le devis par options, après le premier échange.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mon espace client',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord mon cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que trouvent vos clients',
    title: 'Un compte par client, et tout ce qui le concerne',
    intro:
      'Les commandes et les factures restent faites dans votre logiciel. L’espace client les lit et les montre au bon client, et à lui seul.',
    items: [
      {
        title: 'Un compte par client, un identifiant par personne',
        description: `Chez un client professionnel, l’acheteur, le service comptable et la direction ont chacun leur identifiant, jamais un compte partagé, comme le recommande la CNIL. Vous choisissez qui voit quoi${NBSP}: les commandes pour l’un, les factures pour l’autre.`,
      },
      {
        title: 'Les commandes suivies sans appeler',
        description:
          'L’état de chaque commande (reçue, en préparation, expédiée, livrée) est lu dans votre logiciel, par son API ou par un export automatique. Le client le voit à toute heure, sans appeler votre équipe.',
      },
      {
        title: 'Factures et documents à télécharger',
        description: `Factures, avoirs, bons de livraison, certificats, fiches techniques, contrats${NBSP}: chaque client retrouve les siens, classés par commande, sans vous les redemander.`,
      },
      {
        title: 'Des messages rattachés à la commande',
        description:
          'Le client pose sa question depuis la commande concernée, votre équipe répond depuis le même écran, et l’échange reste visible pour les deux. Un e-mail prévient de chaque nouveau message.',
      },
      {
        title: 'Des accès protégés',
        description: `Mots de passe jamais stockés en clair, accès bloqué un moment après plusieurs essais ratés, double authentification pour votre équipe, journal des connexions et des téléchargements dont vos clients sont informés${NBSP}: j’applique les recommandations de la CNIL.`,
      },
      {
        title: 'Les données et le code à vous',
        description:
          'L’espace client tourne sur un serveur en France ou en Europe, choisi avec vous. Le code est rangé dans un dépôt à votre nom, les données s’exportent quand vous voulez, et vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une TPE ou une PME qui vend à des professionnels ou à des particuliers, gère ses commandes dans un logiciel de gestion, et reçoit chaque jour les mêmes questions par téléphone ou par e-mail.',
    items: [
      {
        title: `«${NBSP}Où en est ma commande${NBSP}?${NBSP}», dix fois par jour`,
        description:
          'Chaque appel oblige à ouvrir le logiciel, à chercher la commande et à rappeler. Le client trouve la réponse seul, et votre équipe ne répond plus qu’aux vraies questions.',
      },
      {
        title: 'Les factures renvoyées encore et encore',
        description: `Le service comptable d’un client a perdu la facture de mars${NBSP}; quelqu’un la cherche et la renvoie. Dans l’espace client, il la télécharge lui-même.`,
      },
      {
        title: 'Des documents à transmettre avec chaque commande',
        description: `Certificats de conformité, fiches techniques, procès-verbaux, plans ou photos${NBSP}: ils sont rangés avec la commande au lieu de partir en pièce jointe, et on les retrouve des mois plus tard.`,
      },
      {
        title: 'Des informations éparpillées dans plusieurs logiciels',
        description: `Les commandes dans l’un, les factures dans l’autre, les documents dans un dossier partagé${NBSP}: l’espace client les réunit pour chaque client, sans rien ressaisir.`,
      },
      {
        title: 'Vos clients sont des revendeurs qui commandent chez vous',
        description: `Quand vos clients passent commande en ligne avec leurs propres prix et téléchargent vos visuels, c’est un portail revendeurs${NBSP}: la même base, avec le catalogue et la commande en ligne en plus.`,
        link: { label: 'L’offre portail revendeurs', to: '/portail-revendeurs-sur-mesure' },
      },
      {
        title: `Pas fait pour${NBSP}: un besoin que votre logiciel couvre déjà`,
        description:
          'Certains logiciels de gestion ou de facturation ont déjà un espace client, parfois en option. S’il montre ce dont vos clients ont besoin, je vous le dirai au premier avis plutôt que de vous vendre un développement.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: les clients d’une boutique en ligne`,
        description: `Si vos clients commandent sur votre boutique en ligne, son espace «${NBSP}Mon compte${NBSP}» montre en général déjà leurs commandes, et souvent leurs factures. Un espace client sur mesure se justifie quand les commandes passent par votre équipe et votre logiciel de gestion.`,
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
    title: 'Quatre étapes, du téléphone à l’espace client',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me dites avec quel logiciel vous gérez les commandes et les factures, combien de clients auraient un compte et ce qu’ils vous demandent le plus. Je vous réponds par e-mail${NBSP}: ce que votre logiciel permet de lire, ce qu’il faudrait construire, un ordre de prix.`,
      },
      {
        label: 'Devis par options',
        title: 'Chaque écran a son prix',
        description: `Le suivi des commandes, les factures, les documents, les messages, les droits par personne${NBSP}: vous choisissez ce qui sert à vos clients, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'Essayé par quelques clients',
        description:
          'Je construis l’espace client sur une copie de vos données et je vous montre chaque étape. Puis quelques clients de confiance l’essaient avec leurs vraies commandes, et ce qui gêne est corrigé avant d’ouvrir à tous.',
      },
      {
        label: 'Ouverture',
        title: 'Les invitations, puis le compte rendu',
        description: `Chaque client reçoit son invitation par e-mail et choisit son mot de passe. Vous recevez un compte rendu écrit${NBSP}: ce qui est relié, comment ouvrir ou fermer un compte, où sont les sauvegardes.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut créer un espace client en ligne où mes clients suivent leurs commandes et téléchargent leurs factures, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, crée des espaces clients en ligne sur mesure, à distance, partout en France. Chaque client a son compte, avec un identifiant par personne${NBSP}: il y suit ses commandes, lues dans votre logiciel de gestion, télécharge ses factures et ses documents, et vous écrit à propos d’une commande. Un complément relié à votre logiciel coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, un espace client sur mesure de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `L’espace client peut-il lire les commandes dans notre logiciel de gestion${NBSP}?`,
        answer: `Oui, si le logiciel le permet${NBSP}: par son API quand il en a une, sinon par un export automatique (fichier CSV ou Excel) repris à intervalles réguliers. L’espace client lit ces données${NBSP}; il ne modifie rien dans votre logiciel sans que vous l’ayez décidé. Je vérifie ce que votre logiciel permet au premier avis, avant tout devis, et si l’éditeur change son API ou son export, la maintenance adapte le branchement.`,
      },
      {
        question: `Peut-on mettre nos factures dans l’espace client avec la facture électronique${NBSP}?`,
        answer: `Oui, en respectant une règle. D’après la FAQ de la DGFiP (version du 1er${NBSP}septembre 2026, lue le 20${NBSP}décembre 2026), la facture adressée à un client professionnel établi en France passe par une plateforme agréée, au plus tard le 1er${NBSP}septembre 2027 pour les PME et les micro-entreprises, et un simple PDF envoyé par voie électronique n’est pas une facture électronique au sens de la réforme. L’espace client ne remplace donc pas ce circuit${NBSP}: il montre la liste des factures et, si un PDF y reste utile, une copie marquée «${NBSP}copie${NBSP}» ou «${NBSP}duplicata${NBSP}», sans en faire un envoi systématique, comme le demande le guide pratique de la DGFiP de décembre 2026. Pour vos clients particuliers ou établis à l’étranger, la même FAQ indique que vous pouvez continuer à leur adresser la facture par le canal de votre choix${NBSP}: l’espace client en est un.`,
      },
      {
        question: `Comment protéger les données de nos clients dans un espace client${NBSP}?`,
        answer: `J’applique les recommandations de la CNIL (lues le 20${NBSP}décembre 2026). Chaque personne a son propre identifiant, les mots de passe ne sont jamais stockés en clair et l’accès se bloque un moment après plusieurs essais ratés. La CNIL conseille de privilégier l’authentification à plusieurs facteurs quand on se connecte depuis l’extérieur${NBSP}: je la mets sur les comptes de votre équipe et je la propose à vos clients. Une personne qui n’est plus habilitée perd son accès, et les droits sont revus au moins une fois par an. Les connexions et les téléchargements sont notés dans un journal, gardé entre six mois et un an comme le recommande la CNIL.`,
      },
      {
        question: `À qui appartiennent l’espace client et les données de nos clients${NBSP}?`,
        answer: `À vous. L’espace client tourne sur un serveur en France ou en Europe, choisi avec vous, le code est rangé dans un dépôt à votre nom, et les données s’exportent quand vous voulez. Vous pouvez changer de développeur quand vous voulez, moi compris${NBSP}: le compte rendu écrit dit où tout se trouve.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, puis par téléphone ou en visio si besoin. Je n’interviens pas sur place${NBSP}: pour un espace client, tout se fait sur une copie de vos données, avec des accès créés à votre nom.`,
      },
      {
        question: `Avez-vous déjà construit des outils que les clients utilisent eux-mêmes${NBSP}?`,
        answer: `Oui. J’ai travaillé sur Izidoor, un logiciel de réservation adopté par une trentaine de structures${NBSP}: chacune a un module intégré à son site, où ses clients réservent et paient en ligne, et le back-office gère le planning, les paiements et la facturation. J’ai aussi conçu Driving School pendant ma formation à Epitech, une application d’auto-école où chaque élève a son compte et voit son planning et ses heures de conduite restantes.`,
      },
      {
        question: `Combien de temps ça prend, et combien ça coûte une fois en place${NBSP}?`,
        answer: `Le délai est écrit dans le devis, à côté du prix${NBSP}: il dépend surtout de ce que votre logiciel permet de lire et du nombre d’écrans. Pendant ce temps, vos clients continuent de vous appeler comme aujourd’hui. L’espace client est payé une seule fois${NBSP}; ensuite, si vous le souhaitez, la maintenance (hébergement, sauvegardes, mises à jour de sécurité et corrections) coûte de 100 à 300${NBSP}€ par mois selon l’outil. Tous mes prix publics sont sur la page tarifs.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Logiciel du marché ou sur mesure, prix d’un outil métier, réservation en ligne, facture électronique, sécurité d’une base de données${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre espace client',
    description: `Où sont vos commandes et vos factures aujourd’hui, combien de clients auraient un compte, et ce qu’ils vous demandent le plus souvent. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mon espace client',
  },
  mobileContactBar: {
    text: `Vos clients appellent pour leurs commandes${NBSP}?`,
    buttonLabel: 'Décrire mon projet',
  },
}
