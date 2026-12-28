import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: php.net "Supported Versions", wordpress.org "Download", "Requirements" and "Security" (see `OUTDATED_WORDPRESS_UPDATE_SERVICE_OFFICIAL_SOURCES`); the prices come from the PHP update and maintenance pages of the site.
export const OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `WordPress pas mis à jour depuis des années${NBSP}: qui peut le faire${NBSP}?`,
    description: `WordPress pas mis à jour depuis des années${NBSP}? Léo Guillaume, freelance, le remet à jour sans tout casser, à distance${NBSP}: 190${NBSP}€ pour un site vitrine.`,
    serviceName:
      'Mise à jour d’un site WordPress resté des années sans mise à jour (WordPress, thème, extensions, PHP)',
  },
  breadcrumbLabel: 'Mise à jour d’un vieux site WordPress',
  shareImage: {
    titleLines: ['WordPress pas à jour depuis des années ?', 'Je le remets à jour'],
    highlight: 'Je le remets à jour',
    subtitle: 'Copie, mise à jour par étapes, extensions remplacées, PHP suivi',
    badge: 'Site vitrine : 190 €',
    alt: 'WordPress pas mis à jour depuis des années ? Léo Guillaume le remet à jour sans tout casser, 190 € pour un site vitrine',
  },
  hero: {
    titlePart1: `Votre WordPress n’a pas été mis à jour depuis des années${NBSP}? `,
    titleHighlight1: `Je${NBSP}le${NBSP}remets${NBSP}à${NBSP}jour`,
    titlePart2: ' sans tout casser',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je remets à jour les sites WordPress oubliés depuis des années, à distance, partout en France. Vieux thème, constructeur de pages, extensions abandonnées, version de PHP dépassée${NBSP}: je fais d’abord une copie complète du site hors du serveur, je mets à jour par étapes sur une copie, je remplace ce qui n’est plus suivi, puis je bascule et je vous écris ce que j’ai fait. Ça commence par un premier avis gratuit sous 24${NBSP}h, par e-mail${NBSP}; la mise à jour coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé.`,
    ctaText: 'Envoyer le lien de mon site',
    secondaryCtaText: 'Voir les prix',
    reassurances: [`Premier avis gratuit sous 24${NBSP}h`, 'Copie du site avant tout', 'Prix annoncés d’avance'],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Offres et prix',
    title: 'Deux forfaits, un prix connu avant de commencer',
    intro: `Le premier avis est gratuit. Ensuite, la mise à jour a un prix fixe selon la taille du site, pas un taux horaire qui dérape. Le seul cas qui sort du forfait, c’est un thème qui n’est plus maintenu du tout${NBSP}: je vous le dis dès le premier avis, et le devis montre alors deux options.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site. Sous 24${NBSP}h, je vous dis par e-mail ce que je vois de l’extérieur${NBSP}: la version de WordPress quand elle s’affiche, la version de PHP quand le serveur la montre, le thème, et ce qui risque de bloquer. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Site vitrine WordPress',
        price: `190${NBSP}€ HT`,
        priceIncludingTax: `soit 228${NBSP}€ TTC`,
        description: `Sauvegarde hors du serveur, test sur une copie, mise à jour de WordPress, du thème et des extensions, extension abandonnée remplacée quand elle bloque, passage à une version de PHP suivie, contrôle de l’accueil, des pages et de l’administration, compte rendu écrit.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Boutique ou site chargé',
        price: `390${NBSP}€ HT`,
        priceIncludingTax: `soit 468${NBSP}€ TTC`,
        description: `Tout le forfait site vitrine, plus les extensions nombreuses, les modules de paiement et de livraison, le test d’une commande et des formulaires, et la remise en état si une extension casse au passage.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Suivi mensuel ensuite',
        price: `100${NBSP}€ HT par mois`,
        description: `Mises à jour chaque mois et surveillance, pour ne pas revenir au point de départ dans cinq ans. Sans engagement de durée.`,
        isHighlighted: false,
        link: { label: 'L’offre maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Thème plus maintenu ou constructeur de pages abandonné${NBSP}: le devis montre deux options, le réparer ou refaire le site. Un site vitrine refait commence à 1${NBSP}500${NBSP}€, avec vos textes, vos photos, votre nom de domaine et les adresses de vos pages.`,
      `Site piraté (redirections, pages inconnues dans Google)${NBSP}: le nettoyage a sa propre offre. Maintenance plus large d’un site ou d’un outil${NBSP}: de 100 à 300${NBSP}€ par mois.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Envoyer le lien de mon site',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Tester d’abord mon site gratuitement',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque mise à jour',
    title: 'Ce qui ne change pas, quel que soit l’âge du site',
    intro: `Un site resté cinq ans sans mise à jour casse rarement à cause d’une seule chose. C’est l’empilement${NBSP}: WordPress, thème, extensions et PHP qui ont tous avancé sans lui. D’où ces précautions.`,
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description:
          'Le premier avis et l’état des lieux sont une lecture. La mise à jour commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Une copie complète hors du serveur',
        description:
          'Fichiers et base de données copiés ailleurs que sur l’hébergement, dans l’état où ils sont. Si une étape tourne mal, on revient à cette copie.',
      },
      {
        title: 'Par étapes, sur une copie',
        description: `Je ne saute pas cinq ans d’un coup en production. Les mises à jour passent d’abord sur une copie du site, dans un ordre qui évite les blocages${NBSP}: extensions, thème, WordPress, puis PHP.`,
      },
      {
        title: 'Les extensions abandonnées remplacées',
        description:
          'Une extension qui ne reçoit plus de mises à jour est remplacée par une extension suivie qui fait la même chose, en gardant vos réglages quand c’est possible.',
      },
      {
        title: 'Les accès restent à vous',
        description: `Hébergement, nom de domaine, administration${NBSP}: tout reste à votre nom. Vous pouvez changer de prestataire quand vous voulez, moi compris.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Les versions d’avant et d’après, ce qui a été remplacé, ce qui reste à surveiller, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise, un indépendant ou une association dont le site WordPress a été fait il y a des années, et que plus personne n’ose mettre à jour.',
    items: [
      {
        title: `Le bouton «${NBSP}Mettre à jour${NBSP}» vous fait peur`,
        description: `Avec raison${NBSP}: sur un site resté des années sans mise à jour, tout cliquer d’un coup peut afficher une erreur critique. Un vieux thème, un constructeur de pages ou une extension abandonnée ne suivent pas toujours la nouvelle version de WordPress ou de PHP.`,
      },
      {
        title: 'La personne qui a fait le site n’est plus là',
        description: `Une agence fermée, un neveu, un ancien salarié. Il faut d’abord retrouver les accès à l’hébergement et à l’administration${NBSP}: je vous dis lesquels me sont nécessaires, et ils restent à votre nom.`,
      },
      {
        title: 'Votre site tourne sur une ancienne version de PHP',
        description: `D’après php.net (page «${NBSP}Supported Versions${NBSP}», lue le 14${NBSP}décembre 2026), PHP${NBSP}8.2 ne reçoit plus de correctifs de sécurité après le 31${NBSP}décembre 2026, PHP${NBSP}8.3 après le 31${NBSP}décembre 2027. Les hébergeurs retirent ensuite les anciennes versions et font passer les sites sur une version plus récente${NBSP}: un site resté en arrière peut alors casser du jour au lendemain.`,
        link: { label: 'Le calendrier des fins de support', to: '/calendrier-fin-de-support-logiciels' },
      },
      {
        title: 'WordPress a plusieurs versions de retard',
        description: `Sur wordpress.org (pages «${NBSP}Download${NBSP}» et «${NBSP}Security${NBSP}», lues le 14${NBSP}décembre 2026), la version proposée est WordPress${NBSP}7.2, et seule la dernière version est officiellement suivie. Les correctifs envoyés aux anciennes versions sont un geste de l’équipe de sécurité, pas un engagement.`,
      },
      {
        title: 'Votre site est déjà en panne',
        description: `Message «${NBSP}Il y a eu une erreur critique sur ce site${NBSP}», page blanche, erreur 500${NBSP}: on répare d’abord, on met à jour ensuite. Le dépannage a sa propre page.`,
        link: { label: 'L’offre de dépannage', to: '/depannage-site-internet' },
      },
      {
        title: 'Un site qui fait des choses étranges',
        description: `Une redirection vers un autre site, des pages que vous n’avez pas écrites dans Google${NBSP}: un site resté longtemps sans mise à jour est une cible facile. Si c’est le cas, il faut le nettoyer avant de le mettre à jour.`,
        link: { label: `L’offre de nettoyage d’un site${NBSP}piraté`, to: '/site-wordpress-pirate-nettoyage' },
      },
      {
        title: `Pas fait pour${NBSP}: un site fait avec un créateur en ligne`,
        description: `Avec Wix, Jimdo ou Shopify, c’est l’éditeur qui fait les mises à jour. Il n’y a rien à mettre à jour de votre côté${NBSP}; je vous le dis dès le premier avis.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: un site dont plus personne ne peut retrouver les accès`,
        description: `Sans accès à l’hébergement ni à l’administration, je ne peux rien copier ni mettre à jour${NBSP}; votre hébergeur peut souvent vous les rendre, c’est par lui qu’il faut commencer. Je n’interviens pas sur place et je ne fais pas d’astreinte${NBSP}: je réponds par e-mail d’abord, par téléphone ensuite.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Cinq étapes, de votre message au site à jour',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 24${NBSP}h`,
        description: `Vous m’envoyez le lien. Je regarde ce qui se voit de l’extérieur et je vous réponds par e-mail${NBSP}: versions visibles, thème, ce qui risque de bloquer, forfait qui correspond.`,
      },
      {
        label: 'Copie',
        title: 'Une copie complète hors du serveur',
        description: `Avec vos accès, je copie les fichiers et la base de données, puis je fais l’inventaire${NBSP}: thème, constructeur de pages, extensions, et celles qui ne sont plus suivies.`,
      },
      {
        label: 'Mise à jour',
        title: 'Par étapes, sur une copie',
        description: `Extensions, thème, WordPress, puis une version de PHP suivie. Les extensions abandonnées sont remplacées. Si le thème n’est plus maintenu, je m’arrête et je vous propose les deux options du devis.`,
      },
      {
        label: 'Contrôle',
        title: 'Pages et formulaires vérifiés',
        description: `Je compare la copie à jour avec le site actuel${NBSP}: accueil, pages clés, menus, formulaires de contact, et la commande pour une boutique.`,
      },
      {
        label: 'Bascule',
        title: 'Le site à jour en ligne, puis le compte rendu',
        description: `La version à jour remplace l’ancienne, et je vérifie de nouveau en ligne. Vous recevez un compte rendu écrit des versions et de ce qui a été remplacé.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Mon site WordPress n’a pas été mis à jour depuis 5 ans${NBSP}: qui peut le mettre à jour sans tout casser, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, remet à jour les sites WordPress restés des années sans mise à jour, à distance, partout en France. Je fais une copie complète du site hors du serveur, je mets à jour par étapes sur une copie (extensions, thème, WordPress, puis PHP), je remplace les extensions abandonnées, je contrôle les pages et les formulaires, puis je bascule et je vous remets un compte rendu écrit. C’est 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé. Le premier avis est gratuit, sous 24${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Pourquoi ne pas simplement cliquer sur «${NBSP}Mettre à jour${NBSP}»${NBSP}?`,
        answer: `Parce que sur un site resté des années en arrière, tout a bougé en même temps. Une extension abandonnée ou un vieux constructeur de pages peut ne pas fonctionner avec la nouvelle version de WordPress ou de PHP, et le site affiche alors une erreur critique. Sans copie hors du serveur, revenir en arrière devient difficile. C’est pour ça que je mets à jour par étapes, sur une copie.`,
      },
      {
        question: `Que risque-t-on à ne rien faire${NBSP}?`,
        answer: `Deux choses. Les failles${NBSP}: d’après wordpress.org (page «${NBSP}Security${NBSP}», lue le 14${NBSP}décembre 2026), seule la dernière version de WordPress est officiellement suivie, et une extension abandonnée ne reçoit plus aucun correctif. Et l’hébergeur${NBSP}: d’après php.net (lu le 14${NBSP}décembre 2026), PHP${NBSP}8.2 ne reçoit plus de correctifs de sécurité après le 31${NBSP}décembre 2026${NBSP}; quand l’hébergeur retire une ancienne version, un site resté en arrière peut casser sans prévenir.`,
      },
      {
        question: `Quelle version de PHP faut-il viser${NBSP}?`,
        answer: `Une version encore suivie. Sur wordpress.org (pages «${NBSP}Download${NBSP}» et «${NBSP}Requirements${NBSP}», lues le 14${NBSP}décembre 2026), WordPress recommande PHP${NBSP}8.3 ou plus récent${NBSP}; il fonctionne encore avec PHP${NBSP}7.4, mais ces versions ne sont plus suivies. D’après php.net, PHP${NBSP}8.3 reçoit des correctifs de sécurité jusqu’au 31${NBSP}décembre 2027 et PHP${NBSP}8.4 jusqu’au 31${NBSP}décembre 2028. Je choisis la plus récente que votre thème et vos extensions supportent après la mise à jour.`,
      },
      {
        question: `Et si mon thème n’est plus maintenu${NBSP}?`,
        answer: `C’est le seul cas qui sort du forfait. Le devis montre alors deux options avec leur prix${NBSP}: réparer le thème pour qu’il fonctionne avec les versions actuelles, ou refaire le site. Un site vitrine refait commence à 1${NBSP}500${NBSP}€, en gardant vos textes, vos photos, votre nom de domaine et les adresses de vos pages. Vous choisissez.`,
      },
      {
        question: `Mon site sera-t-il coupé pendant la mise à jour${NBSP}?`,
        answer: `Non, le site reste en ligne pendant tout le travail sur la copie. La bascule elle-même est courte${NBSP}; si elle demande une minute d’arrêt, je vous préviens avant.`,
      },
      {
        question: `Faut-il refaire le site plutôt que le mettre à jour${NBSP}?`,
        answer: `Je regarde toujours d’abord si la mise à jour suffit. La plupart du temps, elle suffit. Refaire ne se justifie que lorsque le thème est abandonné et que le réparer coûterait presque autant qu’un site neuf. Dans ce cas, je vous montre les deux prix et vous décidez.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: tout se fait avec les accès à l’hébergement et à l’administration.`,
      },
      {
        question: `Comment ne pas revenir au même point dans cinq ans${NBSP}?`,
        answer: `En mettant le site à jour chaque mois, avec une sauvegarde rangée hors du serveur. Vous pouvez le faire vous-même avec le compte rendu, ou me le confier${NBSP}: le suivi mensuel d’un site mis à jour coûte 100${NBSP}€ par mois, sans engagement de durée.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Fin de PHP${NBSP}8.2, hébergeur qui arrête les anciennes versions, faille d’octobre 2026, site piraté, sauvegardes${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre site',
    description: `Premier avis gratuit sous 24${NBSP}h, par e-mail. Ensuite un prix annoncé d’avance, et rien n’est modifié avant votre accord.`,
    button: 'Envoyer le lien de mon site',
  },
  mobileContactBar: {
    text: `WordPress pas à jour depuis des années${NBSP}?`,
    buttonLabel: 'Envoyer le lien de mon site',
  },
}
