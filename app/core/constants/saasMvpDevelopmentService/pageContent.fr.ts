import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: the pricing pages of Stripe, Bubble and Lovable and the Bubble FAQ (see `SAAS_MVP_DEVELOPMENT_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, mobile app, AI app takeover and maintenance pages of the site, the market medians from its custom software price barometer.
export const SAAS_MVP_DEVELOPMENT_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut développer mon SaaS ou mon MVP, et à quel prix${NBSP}?`,
    description: `Léo Guillaume (Dibodev), freelance, développe la première version de votre SaaS ou application, de 5${NBSP}000 à 15${NBSP}000${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Développement d’un SaaS ou de la première version d’une application (MVP) : comptes, abonnements, paiement en ligne et espace d’administration',
  },
  breadcrumbLabel: 'Création de SaaS et de MVP',
  shareImage: {
    titleLines: ['Votre SaaS ou votre MVP', 'une première version à vendre'],
    highlight: 'une première version à vendre',
    subtitle: 'Comptes, abonnements, paiement en ligne, administration',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut développer mon SaaS ou la première version de mon application (MVP) ? Léo Guillaume, de 5 000 à 15 000 €, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut développer ',
    titleHighlight1: 'mon SaaS ou mon MVP',
    titlePart2: `${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Je développe la première version de votre produit en ligne${NBSP}: petite, vendable, et prête à grandir.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail. Une première version coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options.`,
    ctaText: 'Décrire mon projet',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Le code et les comptes à votre nom',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce que la première version doit faire',
    intro: `Un seul parcours bien fait, ce n’est pas le même travail qu’une plateforme avec trois types d’utilisateurs. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites à qui s’adresse le produit, quel problème il règle et où vous en êtes. Sous 48${NBSP}h, je vous dis par e-mail ce que je mettrais dans la première version, ce que je laisserais pour plus tard, si un outil sans code suffit pour tester, et un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Première version sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `L’application web de vos clients et votre espace d’administration${NBSP}: comptes, parcours principal, paiement si le produit se vend en ligne. C’est la fourchette d’une application sur mesure chez moi, davantage pour une plateforme complète. Le prix est fixé dans le devis avant de commencer.`,
        isHighlighted: false,
        link: { label: 'L’offre application sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Reprise d’un prototype fait avec une IA',
        price: `De 2${NBSP}500 à 6${NBSP}000${NBSP}€ HT`,
        description: `Vous avez déjà un début avec Lovable, Bolt ou Cursor${NBSP}: je corrige ce qui bloque et je le mets en production, si le code vaut la peine d’être gardé. La mise en sécurité seule coûte de 900 à 1${NBSP}500${NBSP}€.`,
        isHighlighted: false,
        link: { label: 'L’offre de reprise d’une application IA', to: '/reprendre-application-lovable-bolt' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Les nouvelles fonctions sont chiffrées à part. Le produit reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Ce qui fait monter le prix${NBSP}: plusieurs types d’utilisateurs avec des droits différents, des abonnements à plusieurs formules, la reprise de données existantes, une connexion à d’autres logiciels, une application publiée chez Apple et Google.`,
      `Une application web s’ouvre sur ordinateur et sur téléphone, et suffit souvent pour commencer. S’il vous faut une application mobile dans les boutiques, le repère affiché sur ce site est à partir de 3${NBSP}500${NBSP}€ pour des écrans et des fonctions bien délimités, et de 5${NBSP}000 à 15${NBSP}000${NBSP}€ avec un espace de gestion complet.`,
      `Les services que vous payez directement ne sont pas compris${NBSP}: commissions de paiement, frais des boutiques, envoi d’e-mails en nombre ou modèle d’IA, selon le produit.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre première version est écrit dans le devis par options. Intervention à distance, partout en France.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
    ],
    ctaLabel: 'Décrire mon projet',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord mon cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que contient une première version',
    title: 'Peu de fonctions, mais un produit que l’on peut vendre',
    intro:
      'Un MVP, c’est la plus petite version qui rend service à un vrai client. Vous ne prenez que ce qui vous sert, et chaque partie a son prix dans le devis.',
    items: [
      {
        title: 'Un parcours principal, fait jusqu’au bout',
        description:
          'La raison pour laquelle on vous paiera, du premier écran au résultat. Le reste attend que de vrais utilisateurs le demandent.',
      },
      {
        title: 'Les comptes et les données séparées',
        description:
          'Inscription, connexion, mot de passe oublié, invitations dans une équipe. Chaque client ne voit que ses propres données, et c’est vérifié avant l’ouverture.',
      },
      {
        title: 'Le paiement et les abonnements',
        description:
          'Paiement à l’acte ou abonnement avec Stripe, sur un compte ouvert à votre nom. L’argent de vos clients arrive chez vous, il ne passe pas par moi.',
      },
      {
        title: 'Votre espace d’administration',
        description:
          'Vos clients, leurs abonnements, leurs demandes et quelques chiffres utiles. Vous gérez le quotidien sans développeur.',
      },
      {
        title: 'Une base prête à grandir',
        description:
          'Un code écrit pour durer, pas un brouillon à jeter. Quand le produit trouve ses clients, on ajoute les fonctions une par une au lieu de tout refaire.',
      },
      {
        title: 'Le code et les accès à vous',
        description:
          'Le code est rangé dans un dépôt à votre nom, avec les accès au serveur. Vous pouvez recruter une équipe ou changer de développeur quand vous voulez, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Un porteur de projet, une jeune entreprise ou une PME qui veut mettre un produit en ligne entre les mains de vrais clients, avec un budget pour le construire.',
    items: [
      {
        title: 'Vous connaissez un métier et son problème',
        description:
          'Vous savez ce qui fait perdre du temps à vos confrères, et aucun logiciel ne le règle bien. Vous apportez le métier, j’apporte le produit.',
      },
      {
        title: 'Votre PME veut vendre son outil interne',
        description:
          'Un fichier ou un logiciel maison marche chez vous, et d’autres entreprises le voudraient. Il faut des comptes séparés, un paiement et une administration pour en faire un vrai service.',
      },
      {
        title: 'Votre prototype plaît, mais il ne tient pas',
        description: `Fait avec Lovable, Bolt ou Cursor, il a convaincu vos premiers utilisateurs, et chaque correction casse autre chose. Je vous dis ce qui se garde et ce qui se refait.`,
        link: { label: 'Faire reprendre mon application', to: '/reprendre-application-lovable-bolt' },
      },
      {
        title: 'Des SaaS que j’ai déjà construits',
        description: `Chez Izidoor, j’ai développé un SaaS de réservation pour le sport et les loisirs, adopté par une trentaine de structures${NBSP}: planning, facturation, gestion des équipes, paiement Stripe avec acomptes et remboursements. J’ai aussi construit DevLeadHunter, un SaaS qui prépare des sites de démonstration pour les artisans et les met en ligne dès le paiement.`,
        link: { label: 'La fiche projet Izidoor', to: '/project/izidoor' },
      },
      {
        title: 'Un outil sans code suffit parfois pour tester',
        description: `Si vous ne savez pas encore si quelqu’un paiera, commencez par une page, un formulaire et un outil comme Bubble ou Lovable. D’après leurs pages de prix lues le 28${NBSP}décembre 2026, Bubble met une application en ligne à partir de 32 dollars par mois, payés à l’année, et l’offre Pro de Lovable est à 25${NBSP}€ par mois. Je vous le dirai plutôt que de vous vendre un développement trop tôt.`,
      },
      {
        title: 'Préparer votre projet gratuitement',
        description:
          'Le générateur de cahier des charges pose cinq questions et rédige le document, en Word ou en PDF. Il reste neutre, vous pouvez l’envoyer à n’importe quel prestataire.',
        link: { label: 'Le générateur de cahier des charges', to: '/outils/cahier-des-charges' },
      },
      {
        title: `Pas fait pour${NBSP}: un paiement en parts ou au résultat`,
        description:
          'C’est une prestation, payée sur devis. Je ne travaille ni contre des parts de la société, ni contre un pourcentage des ventes futures. En échange, le produit et le code sont entièrement à vous.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: les jeux et le très grand public`,
        description:
          'Je ne prends pas de projet de jeu, ni d’application qui vise tout de suite des centaines de milliers d’utilisateurs. Ces projets demandent une équipe, pas un freelance seul.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Six étapes, de votre idée aux premiers clients',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me décrivez le produit, ses clients et ce qui existe déjà. Je vous réponds par e-mail${NBSP}: outil du marché, outil sans code ou développement, avec un ordre de prix.`,
      },
      {
        label: 'Tri',
        title: 'Ce qui attend, écrit noir sur blanc',
        description:
          'On liste les écrans et les règles, puis on garde ce qu’il faut pour qu’un premier client paie. Le reste va dans une liste pour plus tard.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description:
          'La première version d’abord, les options ensuite. Le prix et le délai sont écrits dans le devis, avant la première ligne de code.',
      },
      {
        label: 'Construction',
        title: 'Une partie après l’autre',
        description:
          'Je vous montre chaque partie dès qu’elle marche, et vous l’essayez. Une idée nouvelle en cours de route est chiffrée à part, puis vous décidez.',
      },
      {
        label: 'Essai',
        title: 'Quelques vrais utilisateurs d’abord',
        description:
          'Un petit groupe se sert du produit, et les parcours sensibles sont vérifiés, connexion et paiement compris. Ce qui gêne est corrigé avant l’ouverture.',
      },
      {
        label: 'Ouverture',
        title: 'En ligne, et la suite selon vos clients',
        description: `Vous recevez un compte rendu écrit${NBSP}: où sont le code, les accès et les sauvegardes. La version suivante se décide sur ce que vos clients font vraiment.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut développer mon SaaS ou la première version de mon application (MVP), et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, développe des SaaS et des premières versions d’applications, à distance, partout en France${NBSP}: comptes, parcours principal, paiement en ligne et espace d’administration. Une première version sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€, davantage pour une plateforme complète, et la maintenance de 100 à 300${NBSP}€ par mois si vous la voulez. Reprendre un prototype fait avec une IA jusqu’à la mise en production coûte de 2${NBSP}500 à 6${NBSP}000${NBSP}€. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail, puis vous recevez un devis par options.`,
      },
      {
        question: `Que faut-il mettre dans une première version, et que faut-il laisser${NBSP}?`,
        answer: `Mettez ce qui rend le service pour lequel on vous paiera, la connexion, et de quoi encaisser si vous vendez en ligne. Laissez pour plus tard les statistiques détaillées, les réglages que personne n’a demandés, la deuxième langue et l’application dans les boutiques, sauf si le produit n’a pas de sens sans elle. Une question aide à trier${NBSP}: sans cette fonction, un premier client paierait-il quand même${NBSP}? Si oui, elle attend.`,
      },
      {
        question: `Qu’est-ce qui fait monter le prix d’un SaaS${NBSP}?`,
        answer: `Le nombre de rôles différents, les règles de calcul, les formules d’abonnement, les connexions à d’autres logiciels, la reprise de données et l’application mobile en plus du web. Le baromètre de ce site, fait à partir des prix publiés par 14 prestataires français et relevés le 11${NBSP}octobre 2026, donne des médianes de 5${NBSP}000 à 12${NBSP}500${NBSP}€ pour un outil simple ou un MVP, de 13${NBSP}500 à 50${NBSP}000${NBSP}€ pour une application métier complète, et de 50${NBSP}000 à 150${NBSP}000${NBSP}€ pour une plateforme. C’est pour cela que je propose de commencer petit. Le détail est sur la page du prix d’un logiciel sur mesure.`,
      },
      {
        question: `Bubble, Lovable ou un développeur${NBSP}: par quoi commencer${NBSP}?`,
        answer: `Pour vérifier qu’une idée intéresse quelqu’un, un outil sans code ou une IA suffit souvent, et coûte bien moins cher qu’un développement. Regardez seulement comment vous pourrez en sortir${NBSP}: la FAQ de Bubble (lue le 28${NBSP}décembre 2026) indique que vos données s’exportent en CSV, mais qu’il n’y a pas de code classique à exporter. Avec Lovable, le code peut être envoyé sur GitHub et repris par un développeur. Un développement se justifie quand des clients paient, que leurs données doivent être bien protégées ou que vos règles n’entrent plus dans l’outil.`,
      },
      {
        question: `Combien coûte le paiement en ligne et par abonnement${NBSP}?`,
        answer: `Vous payez la commission directement au service de paiement. D’après la page de prix de Stripe pour la France (lue le 28${NBSP}décembre 2026), c’est 1,5${NBSP}% + 0,25${NBSP}€ par paiement avec une carte standard de l’Espace économique européen, plus 0,7${NBSP}% du volume d’abonnements avec son outil d’abonnement, sans frais de mise en service. Pour un abonnement de 30${NBSP}€, cela fait environ 0,91${NBSP}€. Le compte Stripe est ouvert à votre nom.`,
      },
      {
        question: `Acceptez-vous d’être payé en parts de la société ou au résultat${NBSP}?`,
        answer: `Non. C’est une prestation payée sur devis, comme pour tous mes clients, et cela vaut aussi pour une très bonne idée. L’avantage pour vous est simple${NBSP}: vous gardez toutes vos parts, le code est à vous et vous décidez seul de la suite. Si le budget manque pour l’instant, je vous dis dans le premier avis gratuit ce que vous pouvez tester sans développeur.`,
      },
      {
        question: `Combien de temps faut-il pour une première version${NBSP}?`,
        answer: `Le délai est écrit dans le devis, à côté du prix${NBSP}: il dépend du nombre d’écrans, de règles et de connexions à d’autres logiciels. Vous voyez chaque partie dès qu’elle marche, sans attendre la fin. Ce qui raccourcit le plus un projet, c’est une liste de fonctions courte et des réponses rapides de votre côté.`,
      },
      {
        question: `Que se passe-t-il si le produit marche et que je veux recruter une équipe${NBSP}?`,
        answer: `C’est le but, et rien ne vous retient. Le code est dans un dépôt à votre nom, les comptes de l’hébergeur et du paiement aussi, et le compte rendu écrit explique où se trouve chaque chose. Un développeur que vous recrutez peut prendre la suite. Je peux aussi continuer avec vous, version après version, chacune avec son devis.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Limites du sans code, prototype fait avec une IA, coût de Lovable, prix d’un logiciel sur mesure${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre produit',
    description: `À qui il s’adresse, quel problème il règle, et ce qui existe déjà. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mon projet',
  },
  mobileContactBar: {
    text: `Un SaaS ou un MVP à créer${NBSP}?`,
    buttonLabel: 'Décrire mon projet',
  },
}
