import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: Tauri documentation, Apple and Microsoft pages on signed installers (see `DESKTOP_SOFTWARE_SERVICE_OFFICIAL_SOURCES`); the prices come from the pricing, custom business software, mobile app and maintenance pages of the site.
export const DESKTOP_SOFTWARE_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Logiciel sur mesure Windows et Mac, hors ligne${NBSP}: qui, quel prix${NBSP}?`,
    description: `Léo Guillaume (Dibodev) crée votre logiciel Windows et Mac, utilisable sans internet, de 5${NBSP}000 à 15${NBSP}000${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Création d’un logiciel sur mesure pour Windows et Mac, installable et utilisable sans connexion internet, avec version web et mobile possible à partir du même code',
  },
  breadcrumbLabel: 'Logiciel Windows et Mac',
  shareImage: {
    titleLines: ['Votre logiciel sur mesure', 'pour Windows et Mac'],
    highlight: 'pour Windows et Mac',
    subtitle: 'Installé sur vos postes, utilisable sans connexion internet',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut créer un logiciel sur mesure pour Windows et Mac, qui fonctionne sans connexion internet ? Léo Guillaume le crée, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Logiciel sur mesure ',
    titleHighlight1: 'pour Windows et Mac',
    titlePart2: '',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je crée des logiciels qui s’installent sur vos postes et marchent aussi sans internet. Le même code peut ensuite donner une version web, iPhone et Android.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail. Un logiciel sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options.`,
    ctaText: 'Décrire mon logiciel',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Un seul code pour Windows et Mac',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce que le logiciel doit faire',
    intro:
      'Un petit outil installé sur un seul poste, ce n’est pas le même travail qu’un logiciel partagé par toute l’équipe, avec des données à synchroniser. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.',
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites ce que le logiciel doit faire, sur quels postes, et où il n’y a pas de réseau. Sous 48${NBSP}h, je vous dis par e-mail s’il faut vraiment un logiciel installé ou si une application web suffit, avec un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Logiciel Windows et Mac sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description:
          'C’est le prix de la plupart des outils de TPE et PME. Il dépend du nombre d’écrans, des personnes qui s’en servent, de la synchronisation et des liens avec vos autres logiciels. Il est fixé dans le devis avant de commencer.',
        isHighlighted: false,
        link: { label: 'Les prix du marché du logiciel sur mesure', to: '/prix-logiciel-sur-mesure' },
      },
      {
        title: 'Petit outil ou automatisation',
        price: `À partir de 2${NBSP}500${NBSP}€ HT`,
        description: `Une seule tâche, bien délimitée${NBSP}: lire des fichiers, préparer un document, remplir un tableau. L’outil peut grandir plus tard, écran par écran, sans repartir de zéro.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Mises à jour, corrections, et selon l’outil hébergement et sauvegardes. Les évolutions plus importantes sont chiffrées à part. Le logiciel reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `S’il vous faut aussi une application mobile, le repère affiché sur ce site est à partir de 3${NBSP}500${NBSP}€. Quand elle partage le code du logiciel, elle a sa propre ligne dans le devis. Un complément branché sur un logiciel que vous gardez coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€.`,
      `La signature, qui prouve à Windows et au Mac d’où vient le logiciel, se paie à part, directement à Apple et à Microsoft ou à un vendeur de certificats. Les montants officiels sont dans les questions fréquentes.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre logiciel est écrit dans le devis par options.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mon logiciel',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord mon cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que ça change pour vous',
    title: 'Un logiciel installé, sans être coincé sur un seul type d’ordinateur',
    intro: 'Vous ne prenez que ce qui vous sert. Chaque partie a sa ligne et son prix dans le devis.',
    items: [
      {
        title: 'Une icône, comme les autres logiciels',
        description:
          'Vous lancez un fichier d’installation, une icône apparaît, vous ouvrez le logiciel. Votre équipe n’a ni adresse web ni onglet à retrouver.',
      },
      {
        title: 'Il marche quand internet ne marche pas',
        description: `Atelier au fond du bâtiment, entrepôt, chantier, box en panne${NBSP}: ce qu’il faut pour travailler est rangé sur le poste. On continue à saisir, à chercher et à imprimer.`,
      },
      {
        title: 'Vos données où vous le décidez',
        description: `Seulement sur le poste, ou partagées entre plusieurs${NBSP}: chacun travaille alors sur sa copie, et les changements partent dès que le réseau revient. On écrit ensemble la règle quand deux personnes ont modifié la même fiche.`,
      },
      {
        title: 'Des mises à jour sans passer sur chaque poste',
        description:
          'Une fois connecté, le logiciel peut chercher sa nouvelle version et l’installer. Pour un poste qui n’a jamais internet, le nouveau fichier d’installation s’apporte sur une clé USB.',
      },
      {
        title: 'Un seul code, plusieurs appareils',
        description: `J’utilise Tauri, un outil qui permet de partir du même code pour Windows, Mac, iPhone et Android, et de garder une version web. Vous commencez par les postes du bureau, et le téléphone vient plus tard, sans tout réécrire.`,
      },
      {
        title: 'Le code et les accès à vous',
        description:
          'Le code est rangé dans un dépôt à votre nom, et les comptes Apple et Microsoft sont ouverts à votre nom. Vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise ou un atelier qui a une vraie raison d’installer un logiciel sur ses postes, ou qui veut que son outil en ligne s’installe aussi.',
    items: [
      {
        title: 'Un atelier, un entrepôt ou un chantier sans réseau',
        description:
          'Le poste est loin de la box, ou le réseau coupe au mauvais moment. Les fiches, le stock et les bons restent disponibles, et le bureau reçoit la suite quand la connexion revient.',
      },
      {
        title: 'Des données qui doivent rester sur place',
        description:
          'Plans, recettes, dossiers clients que vous ne voulez pas mettre en ligne. Le logiciel les garde sur votre poste. Il faut alors une sauvegarde sur un autre disque, et je la prévois avec vous dès le départ.',
      },
      {
        title: 'Votre outil en ligne devrait aussi s’installer',
        description:
          'Vous avez déjà une application web et vos clients ou votre équipe demandent un vrai logiciel. Selon la façon dont elle est faite, une grande partie du code peut resservir. Je le regarde avant de vous donner un prix.',
        link: { label: 'Reprendre une application existante', to: '/reprise-site-internet-application' },
      },
      {
        title: 'Un fichier Excel qui fait office de logiciel',
        description:
          'Des onglets partout, des macros que personne n’ose toucher, une copie différente sur chaque poste. Je reprends vos données et vos calculs dans un outil fait pour ça, en ligne ou installé.',
        link: { label: 'Remplacer un fichier Excel', to: '/remplacer-fichier-excel-application-web' },
      },
      {
        title: 'Une base Access que plus personne ne sait modifier',
        description:
          'Elle marche encore, sur un seul poste du bureau. Si vous devez garder un logiciel installé, ou l’ouvrir aussi sur un Mac, on peut la remplacer sans passer au tout en ligne.',
        link: { label: 'Remplacer une base Access', to: '/remplacer-base-access-application-web' },
      },
      {
        title: 'Une équipe au bureau et une autre sur le terrain',
        description:
          'Le bureau travaille sur ordinateur, les autres sur téléphone ou tablette. Avec le même code, tout le monde a le même outil, et une correction faite une fois vaut pour tous.',
        link: { label: 'L’offre application mobile', to: '/application-mobile-entreprise' },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description: `DevLeadHunter, mon logiciel de prospection, a une application de bureau faite avec Tauri. GoupixDex, mon logiciel pour revendre des cartes Pokémon, existe en version web, mobile et ordinateur. J’ai aussi écrit un prototype de client Reddit avec Tauri, Rust et Vue, sur une seule base de code.`,
        link: { label: 'La fiche du prototype Reddit', to: '/project/reddit-tauri-app' },
      },
      {
        title: `Pas fait pour${NBSP}: un besoin qu’une application web couvre`,
        description: `Si vos postes ont toujours internet et que vos données peuvent être en ligne, prenez une application web${NBSP}: rien à installer, une seule version à jour, et on l’ouvre de partout. Je vous le dirai au premier avis.`,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: remplacer votre logiciel de caisse`,
        description:
          'Pour encaisser, gardez un logiciel de caisse du marché. Je peux construire l’outil installé à côté, sur le même poste, pour le stock, les commandes ou les fiches clients.',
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
    title: 'Six étapes, de votre message au logiciel installé',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me décrivez votre travail, vos postes et ce qui coince. Je vous réponds par e-mail${NBSP}: application web, logiciel installé ou les deux, avec un ordre de prix.`,
      },
      {
        label: 'Vos postes',
        title: 'Ce qui doit marcher sans internet',
        description:
          'On liste les ordinateurs et leur version de Windows ou de macOS, les écrans utiles, ce qui doit marcher sans réseau, et où sont rangées les données. Vous validez cette liste.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Le logiciel de départ, la synchronisation, la version web ou mobile${NBSP}: vous choisissez ce qui se fait maintenant et ce qui peut attendre.`,
      },
      {
        label: 'Construction',
        title: 'Une partie après l’autre',
        description:
          'Je vous envoie une version d’essai à installer dès qu’une partie marche. Vous l’essayez sur vos vrais postes, avec de vrais cas.',
      },
      {
        label: 'Essai sans réseau',
        title: 'On coupe internet, exprès',
        description:
          'Vous travaillez une partie de la journée sans connexion, puis on la rétablit. On vérifie ensemble que rien n’est perdu et que rien n’est en double.',
      },
      {
        label: 'Installation',
        title: 'Tous les postes, et un compte rendu',
        description: `Vous recevez les fichiers d’installation et un compte rendu écrit${NBSP}: comment installer un nouveau poste, comment se font les mises à jour, où sont les données et les sauvegardes.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut créer un logiciel sur mesure pour Windows et Mac, qui fonctionne aussi sans connexion internet, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, crée des logiciels sur mesure pour Windows et Mac, à distance, partout en France. Ils s’installent sur vos postes, fonctionnent sans connexion et peuvent synchroniser les données quand le réseau revient. Avec Tauri, le même code peut aussi donner une version web, iPhone et Android. Un logiciel sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils de TPE et PME, un petit outil à partir de 2${NBSP}500${NBSP}€, et la maintenance de 100 à 300${NBSP}€ par mois si vous la voulez. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail.`,
      },
      {
        question: `Logiciel installé ou application web${NBSP}: que choisir${NBSP}?`,
        answer: `Souvent, une application web suffit${NBSP}: elle s’ouvre dans le navigateur, il n’y a rien à installer et tout le monde a la même version. Un logiciel installé se justifie quand le travail doit continuer sans internet, quand les données doivent rester sur le poste, ou quand l’outil doit lire les fichiers et utiliser le matériel de l’ordinateur. On peut aussi commencer par le web et ajouter la version installée plus tard. Je vous dis ce que je choisirais dès le premier avis.`,
      },
      {
        question: `Faut-il payer deux fois, une fois pour Windows et une fois pour Mac${NBSP}?`,
        answer: `Non, le logiciel n’est pas développé deux fois. D’après le site de Tauri (lu le 28${NBSP}décembre 2026), une même base de code donne une application pour Windows, macOS, Linux, Android et iOS. Il reste un travail propre à chaque système${NBSP}: préparer l’installeur, le signer, l’essayer sur de vrais appareils. Il est écrit dans le devis, et si vous n’avez que des postes Windows, on ne fait que Windows.`,
      },
      {
        question: `Que se passe-t-il quand la connexion revient${NBSP}?`,
        answer: `Si les données sont partagées, le logiciel envoie ce qui a été saisi et reçoit ce que les autres ont changé. Le point à régler à l’avance, c’est la même fiche modifiée à deux endroits${NBSP}: garder la dernière version, ou demander à quelqu’un de choisir. Si vos données restent sur un seul poste, il n’y a rien à synchroniser, seulement une sauvegarde à prévoir.`,
      },
      {
        question: `Comment se font les mises à jour${NBSP}?`,
        answer: `Sur Windows et Mac, le logiciel peut vérifier s’il existe une nouvelle version, la télécharger et l’installer. Tauri fournit cette fonction, et elle contrôle la signature de chaque mise à jour pour refuser un fichier qui ne vient pas de la bonne source (documentation lue le 28${NBSP}décembre 2026). Elle n’existe pas pour iPhone et Android, où les mises à jour passent par les boutiques. Un poste jamais connecté se met à jour avec un fichier d’installation.`,
      },
      {
        question: `Pourquoi Windows ou le Mac affiche-t-il un avertissement à l’installation${NBSP}?`,
        answer: `Parce qu’ils vérifient d’où vient le logiciel. Côté Mac, Apple demande un certificat de développeur et un contrôle du logiciel par ses services quand il est distribué hors de l’App Store${NBSP}; son programme pour développeurs coûte 99 dollars américains par an. Côté Windows, Microsoft indique environ 9,99 dollars par mois pour son service de signature, ouvert aux organisations de l’Union européenne, ou de 150 à 300 dollars par an pour un certificat classique. Même signé, un logiciel tout neuf peut encore afficher un avertissement sur Windows, avec le nom de l’éditeur, le temps d’être connu. Pages officielles lues le 28${NBSP}décembre 2026.`,
      },
      {
        question: `Le logiciel sera-t-il lourd à installer${NBSP}?`,
        answer: `En général non. Tauri se sert du moteur d’affichage déjà présent dans l’ordinateur, et son site annonce moins de 600${NBSP}Ko pour une application minimale (page lue le 28${NBSP}décembre 2026). La vôtre pèsera plus, selon ce qu’elle contient. Si un poste Windows n’a ni internet ni ce moteur, on peut l’ajouter dans l’installeur, qui pèse alors environ 127${NBSP}Mo de plus.`,
      },
      {
        question: `Peut-on commencer petit et ajouter le téléphone plus tard${NBSP}?`,
        answer: `Oui, c’est même ce que je conseille. On commence par la tâche qui vous coûte le plus de temps, sur un poste. Ensuite viennent d’autres écrans, d’autres postes, puis une version web ou mobile. Le code de départ sert toujours, et chaque ajout a son prix avant d’être fait. Les écrans doivent seulement être adaptés à la taille du téléphone.`,
      },
      {
        question: `Notre vieux logiciel ne s’ouvre plus sur nos nouveaux ordinateurs${NBSP}: que faire${NBSP}?`,
        answer: `Envoyez-moi quelques captures d’écran, le message d’erreur et la version de Windows ou de macOS. Je vous dis s’il vaut mieux le réparer, le remplacer par un logiciel du marché ou le refaire. Si c’est un logiciel en PHP qui s’ouvre dans un navigateur, la page de ce site sur les vieux logiciels PHP explique comment je le remets en marche. Dans tous les cas, gardez une copie de vos données avant de toucher à l’ancien poste.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Travailler sans réseau, quitter Excel, logiciel du marché ou sur mesure, prix d’un outil${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre logiciel',
    description: `Ce qu’il doit faire, sur quels ordinateurs, et ce qui doit marcher sans internet. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mon logiciel',
  },
  mobileContactBar: {
    text: `Un logiciel pour Windows et Mac${NBSP}?`,
    buttonLabel: 'Décrire mon logiciel',
  },
}
