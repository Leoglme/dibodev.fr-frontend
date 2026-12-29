import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: Microsoft "Access specifications", "Access Services in SharePoint Roadmap" and lifecycle pages (see `ACCESS_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const ACCESS_MIGRATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Remplacer une base Access par une appli web${NBSP}: qui, quel prix${NBSP}?`,
    description: `Vieille base Access ou Excel à macros${NBSP}? Léo Guillaume, freelance, la remplace par une application web de 5${NBSP}000 à 15${NBSP}000${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Remplacement d’une base Microsoft Access ou d’un fichier Excel à macros par une application web sur mesure',
  },
  breadcrumbLabel: 'Remplacer une base Access',
  shareImage: {
    titleLines: ['Votre entreprise tourne sur Access ?', 'Je la passe sur le web'],
    highlight: 'Je la passe sur le web',
    subtitle: 'Données, formulaires et états repris, accès depuis un navigateur',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Votre entreprise tourne sur une base Access ? Léo Guillaume la remplace par une application web, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Votre entreprise tourne sur une vieille base Access${NBSP}? `,
    titleHighlight1: 'Je la remplace',
    titlePart2: ' par une application web',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je remplace les bases Access et les gros fichiers Excel à macros par des applications web, à distance, partout en France. Je reprends vos tables et vos données, les formulaires et les états dont vous vous servez vraiment, j’ajoute des droits par personne et des sauvegardes automatiques, et l’outil s’ouvre depuis un navigateur, au bureau comme en déplacement. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; une application métier sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils de TPE et PME, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Décrire ma base Access',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Vos données reprises et testées',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce que fait votre base',
    intro: `Je ne peux pas chiffrer le remplacement d’une base sans l’avoir vue${NBSP}: tout dépend du nombre de tables, de formulaires, d’états et de personnes qui s’en servent. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le fichier, ou quelques captures d’écran des tables, des formulaires et des états. Sous 48${NBSP}h, je vous dis par e-mail ce que je vois, ce qu’il faut reprendre, et si un logiciel du marché ferait mieux qu’un développement. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Application web sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `C’est le prix de la plupart des outils de TPE et PME. Il dépend du nombre d’écrans, d’utilisateurs et de liens avec vos autres logiciels, et il est fixé dans le devis avant de commencer.`,
        isHighlighted: false,
        link: { label: 'Les prix du marché du logiciel sur mesure', to: '/prix-logiciel-sur-mesure' },
      },
      {
        title: 'Complément branché sur un logiciel du marché',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Quand un logiciel du marché fait l’essentiel de ce que faisait la base, et qu’il reste un trou à combler${NBSP}: un petit outil sur mesure relié à ce logiciel, payé une seule fois.`,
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
      `Si votre base fait quelque chose de très courant (factures, stock, planning, fichier clients), je vous dirai au premier avis si un logiciel du marché suffit${NBSP}: vous n’avez pas forcément besoin d’un développement.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre outil est écrit dans le devis par options, après avoir vu la base.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire ma base Access',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord mon cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque projet',
    title: 'Ce qui ne change pas, quelle que soit la base',
    intro:
      'Remplacer une base Access, c’est toucher aux données sur lesquelles l’entreprise tourne depuis des années. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est développé avant votre accord',
        description:
          'Le premier avis et l’inventaire sont une lecture. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Vos données reprises, puis vérifiées',
        description:
          'La reprise des données est d’abord faite sur une copie de la base. On compare les chiffres avant et après, table par table, avant de toucher à quoi que ce soit d’autre.',
      },
      {
        title: 'On trie avant de reprendre',
        description: `Une base de quinze ans contient des formulaires et des états que plus personne n’ouvre. On garde ceux qui servent${NBSP}: ça coûte moins cher et l’outil reste simple.`,
      },
      {
        title: 'L’ancien et le nouveau en parallèle',
        description:
          'Pendant une période définie ensemble, la base Access reste disponible. Vous basculez quand l’équipe est à l’aise avec le nouvel outil.',
      },
      {
        title: 'Le code et les données restent à vous',
        description: `Le code est rangé dans un dépôt à votre nom, les données s’exportent quand vous voulez, les exports Excel sont gardés. Vous pouvez changer de développeur quand vous voulez, moi compris.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Ce qui a été repris, ce qui a été laissé de côté et pourquoi, où sont les sauvegardes et comment donner un accès à une nouvelle personne, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une TPE ou une PME qui fait tourner une partie de son activité sur une base Access, ou sur un fichier Excel à macros devenu trop gros.',
    items: [
      {
        title: 'La base a été faite il y a quinze ans par quelqu’un qui est parti',
        description:
          'Un salarié débrouillard l’a construite, elle marche, mais plus personne ne sait la modifier. Chaque nouveau besoin finit dans un fichier Excel à côté.',
      },
      {
        title: 'Un seul poste, ou un fichier sur le réseau',
        description: `La base s’ouvre sur un ordinateur du bureau, ou depuis un dossier partagé. Quand plusieurs personnes l’ouvrent en même temps, elle ralentit ou se corrompt. Et depuis chez soi, un chantier ou un téléphone, on n’y accède pas.`,
      },
      {
        title: 'Un fichier Excel à macros qui fait office de logiciel',
        description:
          'Des onglets par année, des macros que personne n’ose toucher, un fichier envoyé par e-mail d’une personne à l’autre. Le remplacement se fait de la même façon.',
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Access existe toujours, mais votre version peut ne plus être suivie',
        description: `Access est toujours vendu et suivi dans Microsoft${NBSP}365 (pages Microsoft lues le 14${NBSP}décembre 2026). En revanche, si votre Access a été installé avec Office${NBSP}2016 ou Office${NBSP}2019, ces versions ne reçoivent plus de correctifs depuis le 14${NBSP}octobre 2025.`,
        link: { label: 'Le calendrier des fins de support', to: '/calendrier-fin-de-support-logiciels' },
      },
      {
        title: 'Vous voulez aussi un tableau de bord',
        description:
          'Une fois les données dans une vraie application, les chiffres de l’activité peuvent s’afficher au même endroit que ceux de vos autres logiciels.',
        link: { label: 'L’offre tableau de bord sur mesure', to: '/tableau-de-bord-sur-mesure' },
      },
      {
        title: `Pas fait pour${NBSP}: une base utilisée par une seule personne`,
        description: `Si une seule personne s’en sert, sur un seul poste, avec peu de données et sans besoin d’y accéder à distance, Access fait très bien le travail. Je vous le dirai au premier avis plutôt que de vous vendre un développement.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: un besoin couvert par un logiciel du marché`,
        description: `Facturation, comptabilité, paie${NBSP}: un logiciel du marché fait souvent mieux qu’un outil sur mesure, et pour moins cher. Si c’est le cas, je vous le dis et je vous aide à reprendre vos données dedans.`,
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
    title: 'Six étapes, de votre base Access à l’application web',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez le fichier ou des captures d’écran, et vous me dites qui s’en sert et pour quoi faire. Je vous réponds par e-mail${NBSP}: ce qu’il faut reprendre, la voie la plus simple, un ordre de prix.`,
      },
      {
        label: 'Inventaire',
        title: 'Ce qui sert, ce qui ne sert plus',
        description:
          'Tables, formulaires, états, macros et requêtes passés en revue avec vous. On note ceux qui servent chaque semaine et ceux que personne n’ouvre plus.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Ce qui est indispensable pour remplacer la base, ce qui peut attendre, ce qui serait un plus${NBSP}: vous choisissez, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'L’application, puis la reprise sur une copie',
        description:
          'Je construis l’outil par étapes et je vous montre chaque étape. Les données sont reprises d’abord à partir d’une copie de la base, et les chiffres sont comparés avec l’original.',
      },
      {
        label: 'En parallèle',
        title: 'L’ancien et le nouveau tournent ensemble',
        description:
          'Votre équipe utilise le nouvel outil pendant que la base Access reste disponible. Ce qui manque ou gêne est corrigé avant la bascule.',
      },
      {
        label: 'Bascule',
        title: 'Une dernière reprise, puis le compte rendu',
        description:
          'Les dernières données sont reprises, l’ancienne base est archivée, et vous recevez un compte rendu écrit de ce qui a été fait.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Notre entreprise tourne sur une vieille base Access (ou un gros fichier Excel avec macros)${NBSP}: qui peut la remplacer par une application web, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, remplace les bases Access et les fichiers Excel à macros par des applications web, à distance, partout en France. Je reprends les tables et les données, les formulaires et les états les plus utilisés, j’ajoute des droits par personne et des sauvegardes automatiques, et l’outil s’ouvre depuis un navigateur. Une application métier sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils de TPE et PME, sur devis par options. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Peut-on transformer une base Access en application web${NBSP}?`,
        answer: `Oui, mais pas en un clic. Les tables et les données se reprennent. Les formulaires et les états, eux, ne se convertissent pas${NBSP}: je refais ceux dont vous vous servez. Microsoft a aussi un outil qui exporte les données d’Access vers Dataverse (page lue le 29${NBSP}décembre 2026)${NBSP}: vous continuez à les ouvrir dans Access, et les écrans web se créent ensuite avec Power Apps, sous licence.`,
      },
      {
        question: `Microsoft Access est-il abandonné${NBSP}?`,
        answer: `Non. Access fait toujours partie de Microsoft${NBSP}365, et sa page «${NBSP}Access specifications${NBSP}» (lue le 14${NBSP}décembre 2026) couvre Access pour Microsoft${NBSP}365, 2024, 2021, 2019 et 2016. Ce que Microsoft a arrêté, ce sont les applications web Access hébergées dans SharePoint Online${NBSP}: plus de nouvelles applications depuis juin 2017, les dernières fermées en avril 2018. Les bases Access de bureau (.accdb) n’ont pas été touchées. Si vous remplacez votre base, c’est pour l’accès à distance, le travail à plusieurs et la maintenance, pas parce qu’Access disparaît.`,
      },
      {
        question: `Quelles sont les limites d’une base Access${NBSP}?`,
        answer: `D’après Microsoft (page «${NBSP}Access specifications${NBSP}», lue le 14${NBSP}décembre 2026), une base Access est limitée à 2${NBSP}Go, moins la place des objets système, et à 255 utilisateurs simultanés. Ce sont des limites théoriques. Dans une petite entreprise, ce qui gêne en général arrive bien avant${NBSP}: l’accès depuis l’extérieur du bureau, le partage d’un fichier sur le réseau, et le fait que plus personne ne sait modifier la base.`,
      },
      {
        question: `Faut-il reprendre tous les formulaires et tous les états${NBSP}?`,
        answer: `Non, et c’est souvent là qu’on économise. On fait l’inventaire ensemble et on garde ceux qui servent vraiment. Les autres sont notés dans le compte rendu${NBSP}: si quelqu’un en a besoin plus tard, on les ajoute.`,
      },
      {
        question: `Et nos exports vers Excel${NBSP}?`,
        answer:
          'Ils sont gardés. Une application web peut sortir les mêmes listes en fichier Excel, pour votre comptable ou pour vos propres calculs.',
      },
      {
        question: `Que devient l’ancienne base pendant le projet${NBSP}?`,
        answer: `Elle continue de servir. Je travaille sur une copie, et pendant une période définie ensemble, l’ancien et le nouvel outil tournent en parallèle. La bascule a lieu quand l’équipe est prête, avec une dernière reprise des données.`,
      },
      {
        question: `Un logiciel du marché ne ferait-il pas l’affaire${NBSP}?`,
        answer: `Parfois, si. Pour la facturation, la comptabilité ou la paie, un logiciel du marché est souvent le bon choix. Une application sur mesure se justifie quand votre base fait quelque chose de propre à votre métier. Je vous le dis au premier avis, et si un logiciel du marché fait l’essentiel, un complément branché dessus coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Pour le premier avis, le fichier ou quelques captures d’écran suffisent.`,
      },
      {
        question: `Combien coûte l’outil une fois en place${NBSP}?`,
        answer: `L’application est payée une seule fois. Ensuite, si vous le souhaitez, la maintenance (hébergement, sauvegardes, mises à jour et corrections) coûte de 100 à 300${NBSP}€ par mois selon l’outil. Tous mes prix publics sont sur la page tarifs.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Quitter Excel, choisir entre logiciel du marché et sur mesure, prix d’un outil métier, limites du no-code${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre base Access',
    description: `Ce qu’elle fait, combien de personnes s’en servent, et ce qui vous gêne. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire ma base Access',
  },
  mobileContactBar: {
    text: `Votre entreprise tourne sur Access${NBSP}?`,
    buttonLabel: 'Décrire ma base',
  },
}
