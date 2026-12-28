import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: Meta developer documentation and terms, public prices of Metricool, Hootsuite and Brandwatch (see `RESELLER_SOCIAL_MONITORING_SERVICE_OFFICIAL_SOURCES`); the prices come from the price monitoring, software integration and maintenance offers of the site.
export const RESELLER_SOCIAL_MONITORING_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui vérifie que nos revendeurs citent nos marques sur Instagram${NBSP}?`,
    description: `Léo Guillaume (Dibodev) crée l’outil qui relève chaque semaine les publications de vos revendeurs, de 5${NBSP}000 à 15${NBSP}000${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Développement d’outils sur mesure de suivi des publications des revendeurs d’une marque sur Instagram et Facebook',
  },
  breadcrumbLabel: 'Suivi des publications des revendeurs',
  shareImage: {
    titleLines: ['Vos revendeurs parlent-ils de vous ?', 'Un relevé chaque semaine'],
    highlight: 'Un relevé chaque semaine',
    subtitle: 'Instagram et Facebook, revendeur par revendeur, avec export Excel',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut vérifier chaque semaine que vos revendeurs parlent de vos marques sur Instagram et Facebook ? Léo Guillaume crée l’outil, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut vérifier que nos revendeurs parlent de nos marques ',
    titleHighlight1: 'sur Instagram et Facebook',
    titlePart2: `${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Je crée l’outil qui relève chaque semaine ce que vos revendeurs publient sur vos marques, par les accès officiels de Meta, et qui montre ceux qui n’ont rien publié. À distance, partout en France.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail. Un relevé simple commence à 2${NBSP}500${NBSP}€${NBSP}; un outil sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options.`,
    ctaText: 'Décrire mon réseau de revendeurs',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Les accès officiels de Meta, rien d’autre',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de votre liste de revendeurs',
    intro: `Je ne peux pas chiffrer ce relevé sans avoir vu votre liste${NBSP}: tout dépend du nombre de marques et de pays, des réseaux à suivre et de ce que vous voulez lire à la fin. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez la liste de vos revendeurs et le nom de vos marques. Sous 48${NBSP}h, je vous dis par e-mail ce qui peut se relever par la voie officielle, ce qui ne le peut pas, et si un logiciel du marché suffirait. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Relevé simple',
        price: `À partir de 2${NBSP}500${NBSP}€ HT`,
        description: `C’est le prix de départ d’une automatisation chez moi. Par exemple${NBSP}: une marque, une liste courte de comptes Instagram, et un fichier Excel rempli chaque semaine, sans tableau de bord.`,
        isHighlighted: false,
      },
      {
        title: 'Outil de suivi sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description:
          'C’est mon repère pour la plupart des outils métier sur mesure. Relevé par revendeur, par marque et par pays, historique, tableau de bord web, export Excel et récapitulatif par e-mail. Le prix est fixé dans le devis avant de commencer.',
        isHighlighted: false,
        link: { label: 'Les prix du marché du logiciel sur mesure', to: '/prix-logiciel-sur-mesure' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Hébergement, sauvegardes, mises à jour et corrections. Meta fait évoluer ses accès et vos revendeurs changent de compte${NBSP}: la maintenance sert aussi à ça. L’outil reste à vous, avec ou sans maintenance.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `L’accès aux Pages Facebook que vous ne gérez pas dépend d’une autorisation de Meta. Le devis en fait une option à part, que je ne commence pas tant que Meta n’a pas donné son accord.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre outil est écrit dans le devis par options, après avoir vu votre liste.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mon réseau de revendeurs',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord mon cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que fait l’outil',
    title: 'Ce que vous lisez chaque semaine, sans ouvrir une seule page',
    intro: 'La même vérification qu’à la main, mais faite pour tous les revendeurs, et toujours de la même façon.',
    items: [
      {
        title: 'Les publications qui citent vos marques',
        description: `L’outil lit le texte de chaque publication et cherche ce que vous avez choisi${NBSP}: le nom de votre compte, un mot-dièse, un nom de marque ou de gamme, avec ses variantes.`,
      },
      {
        title: 'Le nombre, la date et le lien',
        description:
          'Pour chaque revendeur, combien de publications dans la semaine, à quelle date, et un lien vers chacune pour aller la voir en un clic.',
      },
      {
        title: 'Les revendeurs qui n’ont rien publié',
        description: `C’est souvent la liste la plus utile. L’outil sépare ceux qui n’ont rien dit de vos marques de ceux dont le compte n’a pas pu être lu${NBSP}: les deux ne se confondent jamais.`,
      },
      {
        title: 'Un tableau de bord web',
        description:
          'Par revendeur, par marque, par pays et par période. L’historique se construit semaine après semaine, et vous voyez qui publie plus et qui s’arrête.',
      },
      {
        title: 'L’export Excel et le récapitulatif par e-mail',
        description:
          'Chaque semaine, un e-mail court arrive aux personnes choisies. Tout s’exporte en Excel pour préparer une réunion ou compléter un fichier existant.',
      },
      {
        title: 'Le code et les accès à votre nom',
        description:
          'L’application déclarée chez Meta est au nom de votre société, et le code est rangé dans un dépôt à votre nom. Vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une marque, un fabricant ou un distributeur qui vend par des dizaines de revendeurs et veut savoir lesquels parlent de ses produits.',
    items: [
      {
        title: 'Quelqu’un ouvre les pages une par une chaque semaine',
        description:
          'Une personne du marketing fait le tour des comptes Instagram et Facebook, note ce qu’elle voit dans un tableur, et recommence la semaine suivante. Quand elle est absente, personne ne le fait.',
      },
      {
        title: 'Des dizaines de revendeurs, plusieurs marques',
        description:
          'À la main, on vérifie les plus gros et on oublie les autres. L’outil suit toute la liste, et chaque publication est rangée sous la bonne marque.',
      },
      {
        title: 'Vous fournissez des visuels et vous voulez savoir s’ils servent',
        description:
          'Vous envoyez des photos, des textes et un mot-dièse pour chaque lancement. Le relevé montre quels revendeurs ont publié avec ce mot-dièse, et à quelle date.',
      },
      {
        title: 'Vos commerciaux préparent leurs rendez-vous',
        description:
          'Avant de voir un revendeur, le commercial ouvre sa fiche et lit ce qu’il a publié sur vos marques ces derniers mois. La discussion part de faits.',
      },
      {
        title: 'Vous relevez aussi les prix chez ces revendeurs',
        description:
          'C’est souvent la même liste et la même équipe. Les deux relevés peuvent partager la liste des revendeurs et le tableau de bord.',
        link: { label: 'L’offre de suivi des prix chez vos revendeurs', to: '/suivi-prix-concurrents' },
      },
      {
        title: 'Vos revendeurs n’ont pas vos visuels sous la main',
        description:
          'S’ils publient peu, c’est parfois qu’ils cherchent vos images dans de vieux e-mails. Un portail leur donne les bons visuels, toujours à jour.',
        link: { label: 'L’offre de portail pour vos revendeurs', to: '/portail-revendeurs-sur-mesure' },
      },
      {
        title: `Pas fait pour${NBSP}: suivre quelques comptes ou écouter tout le web`,
        description: `Pour comparer les chiffres de quelques comptes, Metricool suffit souvent${NBSP}: 5 profils de concurrents dans l’offre gratuite, jusqu’à 100 dans l’offre Starter, à partir de 16${NBSP}€ hors taxes par mois avec paiement à l’année. Pour savoir ce qui se dit de votre marque en général, Hootsuite inclut l’écoute des réseaux sociaux à partir de son offre Standard, à 99 dollars par utilisateur et par mois avec paiement à l’année, hors taxes${NBSP}; Brandwatch le propose sur devis. Prix lus sur leurs sites le 28${NBSP}décembre 2026. Si l’un d’eux répond à votre besoin, je vous le dis au premier avis.`,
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
    title: 'Six étapes, de votre liste au récapitulatif de la semaine',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez la liste des revendeurs, avec leurs comptes si vous les avez, et vos marques. Je vous réponds par e-mail${NBSP}: ce qui se relève, ce qui ne se relève pas, un ordre de prix.`,
      },
      {
        label: 'Règles du relevé',
        title: 'Ce qui compte comme une citation',
        description: `Noms de marques, mots-dièse, fautes courantes, mots à écarter${NBSP}: on écrit la liste ensemble. C’est elle qui décide si une publication est comptée.`,
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Instagram, Facebook, tableau de bord, e-mail de la semaine, autres pays${NBSP}: vous choisissez, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Accès Meta',
        title: 'Les autorisations, à votre nom',
        description:
          'Je prépare l’application et le dossier demandé par Meta, et votre société le dépose. Meta décide seule de sa réponse et de son délai. On commence donc par ce qui est déjà ouvert.',
      },
      {
        label: 'Construction',
        title: 'L’outil, comparé à votre relevé à la main',
        description:
          'Je construis l’outil par étapes. Pendant quelques semaines, on compare ses résultats à ceux de la personne qui faisait le tour des pages, et on corrige les écarts.',
      },
      {
        label: 'Mise en service',
        title: 'Le récapitulatif part tout seul',
        description: `L’e-mail de la semaine arrive aux bonnes personnes. Vous recevez un compte rendu écrit${NBSP}: comment ajouter un revendeur ou un mot-clé, et quoi regarder quand un compte n’est plus lu.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut vérifier chaque semaine que nos revendeurs parlent bien de nos marques sur Instagram et Facebook${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, crée l’outil qui fait cette vérification, à distance, partout en France. Chaque semaine, l’outil relève par les accès officiels de Meta les publications de vos revendeurs qui citent vos marques, avec leur nombre, leur date et leur lien, et la liste de ceux qui n’ont rien publié. Tout se lit dans un tableau de bord web, avec un export Excel et un récapitulatif par e-mail. Un relevé simple commence à 2${NBSP}500${NBSP}€, un outil sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ dans la plupart des cas, et la maintenance de 100 à 300${NBSP}€ par mois. Sur Instagram, les comptes doivent être professionnels${NBSP}; sur Facebook, il faut l’autorisation de Meta. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Comment savoir quels revendeurs ne publient jamais sur nos produits${NBSP}?`,
        answer: `Il faut lire toute la liste, chaque semaine, et garder l’historique${NBSP}: c’est ce que fait l’outil. Il affiche les revendeurs sans aucune publication sur vos marques depuis une semaine, un mois ou un trimestre. Il range à part ceux dont le compte n’est pas lisible, pour ne pas accuser un revendeur à tort. Une limite à connaître${NBSP}: l’outil lit les textes. Une photo de votre produit publiée sans vous nommer n’est pas comptée.`,
      },
      {
        question: `Est-ce autorisé par Meta de relever les publications de nos revendeurs${NBSP}?`,
        answer: `Oui par les accès officiels, non par un robot qui parcourt les pages. Les conditions de Meta interdisent de collecter des données par des moyens automatisés sans son autorisation préalable, et Facebook comme Instagram le rappellent dans leur fichier robots.txt. Je n’utilise donc que les accès prévus. Pour Instagram, la fonction Business Discovery donne les publications d’autres comptes professionnels. Pour Facebook, la fonction d’accès au contenu public des Pages donne les publications de Pages que vous ne gérez pas, après un examen de l’application et une vérification de votre entreprise par Meta. Pages de Meta lues le 28${NBSP}décembre 2026.`,
      },
      {
        question: `Qu’est-ce que l’outil ne peut pas voir${NBSP}?`,
        answer: `Les comptes Instagram personnels ou privés, et les comptes professionnels soumis à une limite d’âge${NBSP}: l’accès officiel ne les donne pas. Les stories non plus${NBSP}: elles ne font pas partie des publications que cet accès renvoie. Sur Facebook, l’accès porte sur les Pages, pas sur les profils personnels. Au premier avis, je regarde avec vous quels revendeurs sont dans ce cas. Ceux-là restent à vérifier à la main, et le tableau de bord le dit clairement. Règles lues dans la documentation de Meta le 28${NBSP}décembre 2026.`,
      },
      {
        question: `Que faire si Meta refuse l’accès aux Pages Facebook${NBSP}?`,
        answer: `Je ne peux pas promettre sa réponse. Il reste deux voies. La plus simple${NBSP}: demander aux revendeurs d’identifier votre marque dans leurs publications. L’accès de Meta permet à une marque de lire les publications où son propre compte Instagram professionnel est identifié, et celles où sa Page Facebook l’est${NBSP}; pour Facebook, la même autorisation peut être demandée. L’autre voie${NBSP}: un revendeur donne lui-même accès à son compte, ce qui demande son accord et, là aussi, un examen de l’application par Meta. En attendant, l’outil tourne sur Instagram et la partie Facebook reste une option du devis, pas commencée.`,
      },
      {
        question: `Faut-il un outil sur mesure ou un logiciel de veille des réseaux sociaux${NBSP}?`,
        answer: `Un logiciel du marché convient pour comparer les chiffres de quelques comptes, ou pour écouter ce qui se dit de votre marque en général. Metricool, Hootsuite et Brandwatch le font, et je cite leurs prix plus haut sur cette page. Le sur mesure se justifie quand la question part de votre liste${NBSP}: tous vos revendeurs, vos marques, vos pays, et surtout ceux qui n’ont rien publié, avec un export au format de votre fichier. Au premier avis, je vous dis lequel des deux vous convient, même si la réponse est «${NBSP}prenez un abonnement${NBSP}».`,
      },
      {
        question: `Combien ça coûte, et peut-on le relier à un logiciel que nous avons déjà${NBSP}?`,
        answer: `Un relevé simple commence à 2${NBSP}500${NBSP}€, et un outil complet coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ dans la plupart des cas. Si vous avez déjà un portail revendeurs ou un logiciel commercial, le relevé peut y être ajouté${NBSP}: un complément relié à un logiciel existant coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, payé une seule fois. La maintenance coûte ensuite de 100 à 300${NBSP}€ par mois. Le délai est écrit dans le devis, à côté du prix, sans compter le temps de réponse de Meta, qui ne dépend pas de moi.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Logiciel du marché ou sur mesure, prix d’un outil métier, quand quitter Excel, limites du no-code${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi votre liste de revendeurs',
    description: `Combien ils sont, quelles marques vous suivez, et comment vous vérifiez aujourd’hui. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mon réseau de revendeurs',
  },
  mobileContactBar: {
    text: `Des revendeurs à suivre sur Instagram${NBSP}?`,
    buttonLabel: 'Décrire mon réseau',
  },
}
