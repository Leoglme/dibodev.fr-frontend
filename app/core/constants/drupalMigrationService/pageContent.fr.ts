import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: drupal.org "Drupal 7 End of Life", core release schedule and Drupal 12.0.0 release page (see `DRUPAL_MIGRATION_SERVICE_OFFICIAL_SOURCES`); prices come from the other service pages of the site.
export const DRUPAL_MIGRATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Drupal${NBSP}7 sans mises à jour${NBSP}: que faire, et qui peut migrer${NBSP}?`,
    description: `Site en Drupal${NBSP}7 sans mises à jour${NBSP}? Léo Guillaume, freelance, le refait en gardant contenus, adresses, domaine. Premier avis gratuit, site vitrine dès 1${NBSP}500${NBSP}€.`,
    serviceName: 'Sortie de Drupal 7 : diagnostic, reconstruction du site et migration des contenus',
  },
  breadcrumbLabel: 'Sortir de Drupal 7',
  shareImage: {
    titleLines: ['Site en Drupal 7 ?', 'Trois chemins pour en sortir'],
    highlight: 'Trois chemins pour en sortir',
    subtitle: 'Contenus, adresses des pages et nom de domaine gardés',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Site en Drupal 7 sans mises à jour ? Léo Guillaume vous aide à en sortir, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Votre site est en Drupal${NBSP}7${NBSP}? `,
    titleHighlight1: `Trois${NBSP}chemins${NBSP}pour${NBSP}en${NBSP}sortir`,
    titlePart2: '',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je reprends les sites restés en Drupal${NBSP}7 à distance, partout en France. Drupal${NBSP}7 ne reçoit plus de mises à jour de sécurité depuis le 5${NBSP}janvier 2025, et passer à une version actuelle de Drupal n’est pas une mise à jour en un clic${NBSP}: c’est une reconstruction, avec migration des contenus. Je fais une copie du site, l’inventaire des contenus et des modules, puis je vous dis franchement quel chemin convient. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail.`,
    ctaText: 'Envoyer le lien de mon site',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Contenus et adresses des pages gardés',
      'Un avis franc sur le bon chemin',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend du chemin choisi',
    intro: `Le premier avis est gratuit. Ensuite, la copie du site et l’inventaire des contenus et des modules me permettent de choisir le chemin avec vous, et le prix est écrit dans un devis par options. Je refais surtout des sites vitrines plus simples et je reconstruis les outils métier en applications sur mesure. Quand le bon choix est un Drupal actuel pour un gros site, je vous le dis et je vous oriente vers une agence Drupal${NBSP}: ce chemin-là n’a pas de prix chez moi.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site. Sous 48${NBSP}h, je vous dis par e-mail ce que je vois de l’extérieur${NBSP}: la plateforme, le nombre de pages à peu près, les langues, et le chemin qui semble le plus raisonnable. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Site vitrine refait',
        price: `À partir de 1${NBSP}500${NBSP}€`,
        description: `Le site refait en WordPress ou sur mesure, plus simple à tenir à jour, en gardant vos textes, vos images, votre nom de domaine et les adresses de vos pages, avec des redirections 301 quand une adresse change.`,
        isHighlighted: false,
      },
      {
        title: 'Outil métier en application sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€`,
        description: `Quand Drupal${NBSP}7 sert d’outil interne (fiches, demandes, espace adhérents, suivi)${NBSP}: je le reconstruis en application web sur mesure et j’y reprends vos données.`,
        isHighlighted: false,
        link: { label: 'L’offre application sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Maintenance du nouveau site',
        price: `De 100 à 300${NBSP}€ par mois`,
        description: `Mises à jour, sauvegardes vérifiées et surveillance chaque mois, pour ne plus se retrouver bloqué sur une version abandonnée. Sans engagement de durée.`,
        isHighlighted: false,
        link: { label: 'L’offre maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Copie du site et inventaire des contenus et des modules${NBSP}: chiffrés dans le devis après le premier avis. Quand deux chemins se valent, le devis montre les deux avec leur prix, et vous choisissez.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre projet est écrit dans le devis par options, avant tout travail.`,
      'Prix nets, TVA non applicable (art. 293 B du CGI). Travail à distance, partout en France.',
    ],
    ctaLabel: 'Envoyer le lien de mon site',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Vérifier d’abord la plateforme et la version de PHP de mon site',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Quel que soit le chemin',
    title: 'Ce qui ne change pas',
    intro: `Sortir de Drupal${NBSP}7, c’est déménager un site, pas le mettre à jour. Ce qui compte, c’est de ne rien perdre en route. D’où ces précautions.`,
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description:
          'Le premier avis, la copie et l’inventaire sont une lecture. Le site en ligne reste tel quel jusqu’à la bascule.',
      },
      {
        title: 'Une copie complète avant tout',
        description:
          'Fichiers et base de données copiés hors du serveur, dans l’état où ils sont. Rien ne se perd, même si l’hébergement s’arrête.',
      },
      {
        title: 'L’inventaire avant le devis',
        description: `Types de contenus, pages, images, documents, langues, modules, formulaires, comptes${NBSP}: la liste de ce qu’il faut reprendre.`,
      },
      {
        title: 'Adresses des pages et nom de domaine gardés',
        description:
          'Le nom de domaine ne change pas. Quand une adresse de page change, une redirection 301 envoie l’ancienne vers la nouvelle.',
      },
      {
        title: 'Les accès restent à vous',
        description: `Hébergement, nom de domaine, administration${NBSP}: tout reste à votre nom. Vous pouvez changer de prestataire quand vous voulez, moi compris.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Ce qui a été repris, ce qui a été laissé de côté et pourquoi, où sont les sauvegardes, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Trois chemins, et ce que je ne fais pas',
    intro:
      'Une petite entreprise, une association ou un organisme dont le site a été fait en Drupal 7 il y a des années, et qui n’a plus personne pour s’en occuper.',
    items: [
      {
        title: `Drupal${NBSP}7${NBSP}: plus de mises à jour depuis le 5${NBSP}janvier 2025`,
        description: `D’après drupal.org (page «${NBSP}Drupal 7 End of Life${NBSP}», lue le 14${NBSP}décembre 2026), Drupal${NBSP}7 ne reçoit plus de mises à jour de sécurité ni de compatibilité. Le site continue de s’afficher, mais plus personne dans la communauté ne corrige ses failles.`,
        link: { label: 'Le calendrier des fins de support', to: '/calendrier-fin-de-support-logiciels' },
      },
      {
        title: 'Le support étendu payant',
        description: `drupal.org signale un programme de support de sécurité étendu, payant, proposé par des prestataires certifiés. Il fait gagner du temps, mais le site reste en Drupal${NBSP}7. Je n’en fais pas partie et je ne vends pas ce support.`,
      },
      {
        title: 'Les versions de Drupal suivies aujourd’hui',
        description: `D’après le calendrier de drupal.org, Drupal${NBSP}10 est arrivé en fin de vie le 11${NBSP}décembre 2026, Drupal${NBSP}11 est suivi jusqu’à début décembre 2028, et Drupal${NBSP}12, sorti le 11${NBSP}décembre 2026, jusqu’à début décembre 2030.`,
      },
      {
        title: `Chemin 1${NBSP}: migrer vers un Drupal actuel`,
        description: `Le bon choix pour un gros site, multilingue, avec beaucoup de modules et de types de contenus. Le site est reconstruit dans un Drupal neuf et les contenus y sont migrés. Pour ce chemin, je vous oriente vers une agence Drupal.`,
      },
      {
        title: `Chemin 2${NBSP}: un site vitrine plus simple`,
        description: `Pour un site de présentation, un site en WordPress ou fait sur mesure coûte moins cher à tenir à jour. Je reprends vos contenus, je garde le nom de domaine et je redirige les anciennes adresses des pages (redirections 301).`,
      },
      {
        title: `Chemin 3${NBSP}: un outil métier reconstruit sur mesure`,
        description: `Quand Drupal${NBSP}7 sert d’outil de travail (demandes, fiches, espace membres), je le reconstruis en application web sur mesure, avec vos données, et seulement ce dont vous vous servez vraiment.`,
        link: { label: 'L’offre application sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Un site qui casse au changement de PHP',
        description: `Un vieux site qui n’est plus mis à jour finit par casser quand l’hébergeur retire les anciennes versions de PHP. Si le vôtre ne s’affiche déjà plus, le dépannage a sa propre page.`,
        link: { label: 'L’offre dépannage', to: '/depannage-site-internet' },
      },
      {
        title: `Pas fait pour${NBSP}: un gros site à reconstruire dans un Drupal actuel`,
        description: `Je ne suis pas un spécialiste de Drupal. Quand le bon choix est un Drupal actuel complexe (gros site, multilingue, nombreux modules), je vous le dis dès le premier avis et je vous oriente vers une agence Drupal.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence à traiter dans l’heure`,
        description: `Je ne fais pas d’astreinte et je n’interviens pas sur place. Je réponds sous 48${NBSP}h, par e-mail d’abord, par téléphone ensuite.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Cinq étapes, de votre message au nouveau site',
    intro: 'Vous pouvez vous arrêter après chaque étape. Le site Drupal 7 reste en ligne jusqu’à la bascule.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez le lien du site. Je regarde ce qui se voit de l’extérieur et je vous réponds par e-mail${NBSP}: taille du site, langues, et le chemin qui semble le plus raisonnable.`,
      },
      {
        label: 'Copie et inventaire',
        title: 'Une copie complète, puis la liste de ce qu’il faut reprendre',
        description: `Avec vos accès, je copie les fichiers et la base de données, puis je liste les contenus, les modules, les formulaires, les comptes et les adresses des pages.`,
      },
      {
        label: 'Devis',
        title: 'Le chemin choisi ensemble',
        description: `Un devis par options${NBSP}: site vitrine refait ou application sur mesure. Si le bon choix est un Drupal actuel complexe, je vous le dis et je vous oriente vers une agence.`,
      },
      {
        label: 'Reconstruction',
        title: 'Le nouveau site, avec vos contenus',
        description: `Je construis le nouveau site à part, j’y reprends vos contenus et je prépare les redirections 301. Vous le relisez avant la bascule.`,
      },
      {
        label: 'Bascule',
        title: 'Mise en ligne, puis le compte rendu écrit',
        description: `Le nom de domaine pointe vers le nouveau site, les anciennes adresses sont redirigées, et vous recevez un compte rendu écrit.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Mon site est en Drupal${NBSP}7 et ne reçoit plus de mises à jour de sécurité${NBSP}: que faire, et qui peut le migrer${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, reprend les sites restés en Drupal${NBSP}7 à distance, partout en France. Je fais une copie complète du site, l’inventaire des contenus et des modules, puis je vous dis franchement quel chemin convient${NBSP}: refaire un site vitrine plus simple en gardant contenus, adresses des pages et nom de domaine, ou reconstruire un outil métier en application sur mesure. Quand le bon choix est un Drupal actuel pour un gros site, je vous oriente vers une agence Drupal. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail.`,
      },
      {
        question: `Combien coûte la sortie de Drupal${NBSP}7${NBSP}?`,
        answer: `Le premier avis est gratuit. Ensuite, le prix dépend du chemin, et il est écrit dans un devis par options${NBSP}: un site vitrine refait commence à 1${NBSP}500${NBSP}€, une application métier sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€, et la maintenance du nouveau site coûte de 100 à 300${NBSP}€ par mois. La migration vers un Drupal actuel complexe n’a pas de prix chez moi${NBSP}: je vous oriente vers une agence Drupal. Prix nets, TVA non applicable (art. 293 B du CGI).`,
      },
      {
        question: `Mon site en Drupal${NBSP}7 s’affiche encore${NBSP}: est-ce grave${NBSP}?`,
        answer: `Il s’affiche, mais d’après drupal.org (lu le 14${NBSP}décembre 2026), Drupal${NBSP}7 ne reçoit plus de mises à jour de sécurité ni de compatibilité depuis le 5${NBSP}janvier 2025. Une faille découverte aujourd’hui ne sera plus corrigée par la communauté. Et un site qu’on ne met plus à jour finit souvent par casser le jour où l’hébergeur retire les anciennes versions de PHP.`,
      },
      {
        question: `Peut-on mettre à jour Drupal${NBSP}7 vers Drupal${NBSP}11 ou 12 en un clic${NBSP}?`,
        answer: `Non. Entre Drupal${NBSP}7 et les versions actuelles, la façon de construire un site a changé${NBSP}: thème, modules et réglages ne passent pas d’une version à l’autre. Il faut reconstruire le site, puis y migrer les contenus. C’est pour ça que la question devient${NBSP}: puisqu’on reconstruit, dans quoi le faire${NBSP}?`,
      },
      {
        question: `Le support étendu payant de Drupal${NBSP}7, c’est une solution${NBSP}?`,
        answer: `drupal.org signale un programme de support de sécurité étendu, payant, proposé par des prestataires certifiés. C’est un moyen de gagner du temps quand la migration ne peut pas se faire tout de suite. Mais le site reste en Drupal${NBSP}7 et la sortie reste à faire. Je n’en fais pas partie et je ne vends pas ce support.`,
      },
      {
        question: `Êtes-vous spécialiste de Drupal${NBSP}?`,
        answer: `Non, et je préfère le dire tout de suite. Je fais le diagnostic, la copie et l’inventaire des contenus et des modules, et je propose surtout deux chemins${NBSP}: un site vitrine plus simple, ou une application sur mesure pour un outil métier. Quand le bon choix est un Drupal actuel complexe (gros site, multilingue, nombreux modules), je vous le dis dès le premier avis et je vous oriente vers une agence Drupal.`,
      },
      {
        question: `Vais-je perdre mon référencement${NBSP}?`,
        answer: `Je ne peux pas promettre un classement dans Google. Mais je garde le nom de domaine, je reprends les contenus, et chaque ancienne adresse de page qui change est redirigée vers la nouvelle par une redirection 301${NBSP}: les liens vers votre site et les favoris de vos visiteurs continuent de marcher.`,
      },
      {
        question: `Que deviennent mes contenus, mes images et mes documents${NBSP}?`,
        answer: `Ils sont listés dans l’inventaire, puis repris dans le nouveau site. Ce qui ne sert plus (vieilles pages, modules inutilisés) est signalé dans l’inventaire, et vous décidez s’il faut le garder. Le compte rendu dit ce qui a été repris et ce qui a été laissé de côté.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises et des associations de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Hébergeur qui arrête les anciennes versions de PHP, fin de PHP${NBSP}8.2, faille d’octobre 2026${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre site Drupal 7',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options, et un avis franc sur le chemin qui vous convient.`,
    button: 'Envoyer le lien de mon site',
  },
  mobileContactBar: {
    text: `Site en Drupal${NBSP}7${NBSP}?`,
    buttonLabel: 'Envoyer le lien de mon site',
  },
}
