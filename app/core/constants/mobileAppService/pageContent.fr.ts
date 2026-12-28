import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Outside facts read on 6 December 2026: Apple Developer Program enrollment page, App Store Review Guidelines (4.2 and 5.1.1(v)), Google Play Console help page on the registration fee.
export const MOBILE_APP_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Combien coûte une application mobile pour mon entreprise${NBSP}?`,
    description: `Combien coûte une application mobile, et qui la développe${NBSP}? Léo Guillaume (Dibodev), freelance${NBSP}: iPhone, Android et web dès 3${NBSP}500${NBSP}€. Avis gratuit sous 48${NBSP}h.`,
    serviceName: 'Développement d’applications mobiles pour les petites entreprises',
  },
  breadcrumbLabel: 'Application mobile',
  shareImage: {
    titleLines: ['Une application mobile ?', 'Une seule base de code'],
    highlight: 'Une seule base de code',
    subtitle: 'iPhone, Android, web et ordinateur, dès 3 500 €',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Application mobile pour une petite entreprise : iPhone, Android, web et ordinateur à partir d’une seule base de code, dès 3 500 €, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Combien coûte une application mobile pour mon entreprise, ',
    titleHighlight1: 'et qui peut la développer',
    titlePart2: `${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je travaille à distance partout en France. Je développe des applications mobiles pour les petites entreprises, et je fais vivre la même application sur le web, sur iPhone, sur Android et sur ordinateur à partir d’une seule base de code, pour que vous ne payiez pas trois développements. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail, où je vous dis d’abord si une application des boutiques est vraiment utile${NBSP}; une application mobile coûte à partir de 3${NBSP}500${NBSP}€, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Demander un premier avis',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Web, iPhone, Android avec un seul code',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce que l’application doit faire',
    intro: `Je ne peux pas chiffrer une application sans savoir qui s’en sert, sur quoi, et ce qu’elle doit faire. La première question n’est d’ailleurs pas «${NBSP}combien${NBSP}», c’est «${NBSP}faut-il vraiment une application mobile${NBSP}?». Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me décrivez qui utilisera l’application et pour quoi faire. Sous 48${NBSP}h, je vous dis par e-mail si une application web qui s’installe sur le téléphone suffit, ou s’il faut une application des boutiques, et par où commencer. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Application mobile',
        price: `À partir de 3${NBSP}500${NBSP}€ HT`,
        description: `Une application pour votre équipe ou vos clients, sur iPhone et Android, et sur le web si vous le voulez, écrite une seule fois. C’est le prix de départ, pour une application aux écrans et aux fonctions bien délimités.`,
        isHighlighted: false,
        link: { label: 'Le modèle gratuit de cahier des charges', to: '/outils/cahier-des-charges/application-mobile' },
      },
      {
        title: 'Application avec un espace de gestion complet',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand l’application mobile a aussi son logiciel de gestion derrière${NBSP}: un espace pour le bureau, des comptes et des droits d’accès, un historique, des exports, un lien avec vos logiciels. C’est le prix de la plupart des applications métier de TPE et PME.`,
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Maintenance',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Si vous le souhaitez${NBSP}: je surveille l’application, je corrige ce qui casse et je la mets à jour quand Apple, Google ou vos logiciels changent leurs règles. Sinon, le code et les accès sont à vous, et vous faites sans moi.`,
        isHighlighted: false,
      },
    ],
    notes: [
      `Les frais des boutiques ne sont pas compris dans ces prix${NBSP}: ils se paient à Apple et à Google, sur des comptes à votre nom. Le 6 décembre 2026, la page officielle d’Apple indique 99 dollars américains par année d’adhésion au programme développeur (prix variable selon la région), et l’aide officielle de Google Play des frais d’inscription uniques de 25 dollars américains.`,
      `Si une application web qui s’installe sur l’écran d’accueil suffit, je vous le dis au premier avis${NBSP}: elle coûte moins cher et ne passe par aucune boutique.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre application est écrit dans le devis par options, avant tout développement.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Demander un premier avis',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger mon cahier des charges en 5 minutes',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque projet',
    title: 'Ce qui ne change pas, quelle que soit l’application',
    intro:
      'Une application vit sur les téléphones de votre équipe ou de vos clients, et dans les boutiques d’Apple et de Google. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est développé avant votre accord',
        description:
          'Le premier avis et le cadrage des écrans ne coûtent rien et ne vous engagent à rien. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Une seule base de code',
        description: `Avec Tauri, la même application tourne sur le web, sur iPhone, sur Android et sur ordinateur (Windows, Mac). Une correction est faite une fois, et elle vaut partout.`,
      },
      {
        title: 'Les comptes des boutiques à votre nom',
        description:
          'Le compte développeur Apple et le compte Google Play sont créés au nom de votre entreprise. L’application vous appartient dans les boutiques, pas à moi.',
      },
      {
        title: 'Le code et les accès restent à vous',
        description:
          'Le code est rangé dans un dépôt à votre nom, avec les accès au serveur. Vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
      {
        title: 'Essai sur vos téléphones avant la publication',
        description:
          'Votre équipe installe une version d’essai et s’en sert sur de vrais cas. L’application part dans les boutiques quand elle a dit oui.',
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Ce que fait l’application, où sont les comptes et les accès, et ce qu’il faudra surveiller, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une TPE ou une PME, une équipe sur le terrain ou des clients fidèles, et un vrai besoin que le téléphone règle mieux qu’un site.',
    items: [
      {
        title: 'Une équipe sur le chantier, en tournée ou en intervention',
        description:
          'Bons d’intervention, photos, signature du client, sur le téléphone, même là où le réseau ne passe pas. Les données partent vers le bureau au retour du réseau.',
      },
      {
        title: 'Un entrepôt, un stock, des codes-barres',
        description:
          'Scanner un article avec l’appareil photo ou un lecteur de codes-barres, compter un stock, préparer une commande, sans ressaisie le soir.',
      },
      {
        title: `Souvent, une application web suffit`,
        description:
          'Si vos utilisateurs consultent, réservent ou remplissent un formulaire, une application web qui s’installe sur l’écran d’accueil du téléphone fait le travail, pour moins cher. Une application des boutiques se justifie pour l’appareil photo et le scan, les notifications, le travail sans réseau ou un lecteur de codes-barres.',
      },
      {
        title: 'Ce que j’ai déjà construit',
        description: `GoupixDex, mon logiciel pour revendre des cartes Pokémon, tourne sur le web, sur mobile et sur ordinateur. J’ai aussi écrit un prototype de client Reddit multiplateforme avec Tauri, Rust et Vue, sur une seule base de code.`,
        link: { label: 'Voir mes applications mobiles', to: '/projets/categorie/application-mobile' },
      },
      {
        title: 'L’espace de gestion derrière l’application',
        description:
          'Chez Izidoor, j’ai développé un SaaS de réservation adopté par une trentaine de structures, avec son back-office. Chez Kodeva, j’ai écrit trois applications métier toujours en production dans des TPE et PME.',
        link: { label: 'La fiche projet Izidoor', to: '/project/izidoor' },
      },
      {
        title: 'Préparer votre projet gratuitement',
        description:
          'Le modèle de cahier des charges d’application mobile de ce site, en Word, avec un exemple rempli, vous aide à poser les écrans et les fonctions avant de demander un devis, à moi ou à un autre.',
        link: { label: 'Le modèle de cahier des charges', to: '/outils/cahier-des-charges/application-mobile' },
      },
      {
        title: `Pas fait pour${NBSP}: les jeux et les applications grand public`,
        description:
          'Je ne développe pas de jeu, ni d’application grand public qui vise des centaines de milliers d’utilisateurs. Ces projets demandent une équipe, pas un freelance seul.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: une idée sans budget, ou une copie du site`,
        description:
          'Une idée de start-up sans budget, je vous le dis franchement au premier avis. Une application qui reprend seulement votre site n’apporte rien à vos clients, et Apple demande qu’une application aille au-delà d’un site web reconditionné.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message aux boutiques',
    intro:
      'Vous pouvez vous arrêter après chaque étape. Vous voyez l’application sur votre téléphone avant qu’elle soit publiée.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me décrivez qui utilisera l’application et pour quoi faire. Je vous réponds par e-mail${NBSP}: application web, application des boutiques ou rien du tout, et par où commencer.`,
      },
      {
        label: 'Cadrage',
        title: 'Les écrans et les fonctions, par écrit',
        description:
          'On liste les écrans, ce que chacun permet, ce qui doit marcher sans réseau, et ce qui est essentiel ou peut attendre. Le modèle gratuit de cahier des charges sert de base.',
      },
      {
        label: 'Devis',
        title: 'Un devis par options',
        description: `L’application de départ, l’espace de gestion, ce qui serait un plus${NBSP}: chaque ligne a son prix, et vous choisissez.`,
      },
      {
        label: 'Publication',
        title: 'Essai, boutiques, compte rendu',
        description:
          'Votre équipe essaie l’application sur ses téléphones. Je la publie sur l’App Store et Google Play avec les comptes à votre nom, et vous recevez un compte rendu écrit.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut développer une application mobile pour ma petite entreprise${NBSP}?`,
        answer: `Un développeur qui sait faire l’application et l’espace de gestion qui va avec. Je suis Léo Guillaume (Dibodev), développeur freelance près de Rennes, et je le fais à distance, partout en France, pour les TPE et PME. J’écris la même application pour le web, l’iPhone, Android et l’ordinateur à partir d’une seule base de code. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail, et une application mobile coûte à partir de 3${NBSP}500${NBSP}€, sur devis par options.`,
      },
      {
        question: `Combien coûte une application mobile pour une petite entreprise${NBSP}?`,
        answer: `Ça dépend de ce qu’elle doit faire, et je ne le sais qu’après en avoir parlé avec vous. Le premier avis est gratuit. Pour vous situer, voici les prix affichés sur ce site${NBSP}: à partir de 3${NBSP}500${NBSP}€ pour une application mobile, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ quand elle a aussi un espace de gestion complet, puis de 100 à 300${NBSP}€ par mois de maintenance si vous la voulez. Les frais des boutiques d’Apple et de Google se paient en plus, directement à eux. Votre prix est écrit dans un devis par options, avant tout développement.`,
      },
      {
        question: `Faut-il vraiment une application mobile, ou une application web suffit-elle${NBSP}?`,
        answer: `Souvent, une application web suffit. Elle s’ouvre dans le navigateur, s’installe sur l’écran d’accueil du téléphone comme une application, ne passe par aucune boutique et coûte moins cher. Une application des boutiques se justifie quand il faut l’appareil photo et le scan, des notifications, le travail sans réseau (chantier, tournée, entrepôt) ou un lecteur de codes-barres. Je vous dis laquelle des deux il vous faut dès le premier avis.`,
      },
      {
        question: `Peut-on avoir la même application sur iPhone, Android et ordinateur sans payer trois fois${NBSP}?`,
        answer: `Oui, c’est mon point fort. Avec Tauri, j’écris une seule base de code qui tourne sur le web, sur iPhone, sur Android et sur ordinateur (Windows, Mac). Vous payez un développement au lieu de trois, et une correction vaut partout. GoupixDex, mon logiciel pour revendre des cartes Pokémon, tourne ainsi sur le web, sur mobile et sur ordinateur.`,
      },
      {
        question: `Combien coûte la publication sur l’App Store et Google Play${NBSP}?`,
        answer: `Il faut un compte développeur chez chacun, que je crée avec vous au nom de votre entreprise. D’après la page officielle d’inscription d’Apple (lue le 6 décembre 2026), le programme développeur coûte 99 dollars américains par année d’adhésion, prix variable selon la région et affiché en monnaie locale. D’après l’aide officielle de la console Google Play (lue le 6 décembre 2026), l’inscription coûte 25 dollars américains, une seule fois. Ces frais se paient directement à Apple et à Google, en plus de mon devis.`,
      },
      {
        question: `Apple peut-elle refuser une application qui reprend simplement mon site${NBSP}?`,
        answer: `Oui, c’est un risque réel. Les règles de validation de l’App Store (règle 4.2, lues le 6 décembre 2026) demandent qu’une application apporte des fonctions, du contenu et une interface qui vont au-delà d’un site web reconditionné. La même page (règle 5.1.1) exige aussi que la suppression du compte soit proposée dans l’application quand on peut y créer un compte. C’est pour ça que je ne fais pas d’application qui copie votre site${NBSP}: dans ce cas, une application web suffit.`,
      },
      {
        question: `L’application peut-elle marcher sans réseau${NBSP}?`,
        answer: `Oui, si c’est prévu dès le départ. L’application garde sur le téléphone ce qu’il faut pour travailler (fiches, bons, photos, signatures), et envoie les données au bureau quand le réseau revient. C’est souvent la vraie raison de faire une application des boutiques plutôt qu’une application web, pour une équipe sur le chantier, en tournée ou dans un entrepôt.`,
      },
      {
        question: `Comment préparer mon projet d’application avant de demander un devis${NBSP}?`,
        answer: `Écrivez qui va s’en servir, les écrans dont vous avez besoin et ce qui est essentiel ou peut attendre. Le modèle gratuit de cahier des charges d’application mobile de ce site (en Word, avec un exemple rempli) vous guide partie par partie, et le générateur de cahier des charges le rédige en cinq questions. Le document reste neutre${NBSP}: vous pouvez l’envoyer à n’importe quel prestataire, pas seulement à moi.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: vous essayez l’application sur vos téléphones grâce à une version d’essai.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Créer une application mobile, travailler sans réseau, application métier sur mesure, réservation en ligne, freelance ou agence${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi l’application dont vous avez besoin',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Je vous dis d’abord s’il vous faut vraiment une application mobile, puis un devis par options, et rien n’est développé avant votre accord sur un prix.`,
    button: 'Demander un premier avis',
  },
  mobileContactBar: {
    text: `Une application mobile à créer${NBSP}?`,
    buttonLabel: 'Demander un premier avis',
  },
}
