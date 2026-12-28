import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 13 December 2026: php.net "Supported Versions" (see `WEBSITE_REPAIR_SERVICE_OFFICIAL_SOURCES`); the rest comes from the other service pages of the site.
export const WEBSITE_REPAIR_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Site en panne ou erreur critique${NBSP}: qui peut le réparer${NBSP}?`,
    description: `Erreur critique WordPress, page blanche, erreur 500${NBSP}? Léo Guillaume, freelance, répare votre site à distance. Avis gratuit, réparation dès 190${NBSP}€.`,
    serviceName: 'Dépannage de sites internet en panne (erreur critique WordPress, page blanche, erreur 500)',
  },
  breadcrumbLabel: 'Dépannage de site internet',
  shareImage: {
    titleLines: ['Votre site ne s’affiche plus ?', 'Je le répare'],
    highlight: 'Je le répare',
    subtitle: 'Erreur critique, page blanche, erreur 500, site cassé après PHP',
    badge: 'Premier avis gratuit sous 24 h',
    alt: 'Votre site ne s’affiche plus ? Léo Guillaume le répare à distance, premier avis gratuit sous 24 h',
  },
  hero: {
    titlePart1: `Votre site ne s’affiche plus${NBSP}? `,
    titleHighlight1: `Je${NBSP}le${NBSP}répare`,
    titlePart2: ' à distance',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je répare les sites en panne à distance, partout en France. Message «${NBSP}Il y a eu une erreur critique sur ce site${NBSP}», page blanche, erreur 500, site cassé après un changement de version de PHP chez l’hébergeur${NBSP}: je fais d’abord une copie du site hors du serveur, je cherche la cause, je corrige, et je vous écris ce que j’ai trouvé et fait. Ça commence par un premier avis gratuit sous 24${NBSP}h, par e-mail${NBSP}; la réparation commence à 190${NBSP}€, prix écrit dans un devis après le diagnostic, et la mise à jour de WordPress et de PHP coûte de 190 à 390${NBSP}€.`,
    ctaText: 'Envoyer le lien de mon site',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 24${NBSP}h`,
      'Copie du site avant tout',
      'Compte rendu écrit de la cause',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'La réparation se chiffre après le diagnostic',
    intro: `Une réparation commence à 190${NBSP}€. Je ne peux pas donner le prix exact sans connaître la cause${NBSP}: une extension qui ne supporte pas la nouvelle version de PHP ne demande pas le même travail qu’un thème abandonné ou un site piraté. Le premier avis est gratuit. La réparation fait l’objet d’un devis par options, après le diagnostic. Pour vous situer, voici les prix que j’affiche pour les interventions les plus proches.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site et ce que vous voyez. Sous 24${NBSP}h, je vous dis par e-mail ce que je vois de l’extérieur${NBSP}: avec quoi le site est fait, la version de PHP quand le serveur l’affiche, la piste la plus probable et par où commencer. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Mise à jour de WordPress et de PHP',
        price: `De 190 à 390${NBSP}€ HT`,
        priceIncludingTax: `soit 228 à 468${NBSP}€ TTC`,
        description: `WordPress, le thème, les extensions et la version de PHP${NBSP}: 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé. Sauvegarde hors du serveur, test sur une copie et compte rendu écrit compris.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Logiciel métier, intranet, application',
        price: `Dès 690${NBSP}€ HT`,
        description: `Quand c’est un outil sur mesure qui ne démarre plus après un changement de version${NBSP}: montée de version de PHP et du framework, tests sur une copie, mise en production accompagnée.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Site vitrine à refaire',
        price: `À partir de 1${NBSP}500${NBSP}€ HT`,
        description: `Quand le site est trop ancien pour être réparé à un prix raisonnable, je le refais en gardant vos textes, vos photos, votre nom de domaine et les adresses de vos pages.`,
        isHighlighted: false,
      },
    ],
    notes: [
      `Réparation d’un site en panne${NBSP}: à partir de 190${NBSP}€. Le prix exact est écrit dans un devis après le diagnostic, parce qu’il dépend de la cause.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre intervention est écrit dans le devis par options, avant toute modification. Ensuite, si vous le souhaitez, la maintenance coûte de 100 à 300${NBSP}€ par mois.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Envoyer le lien de mon site',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Tester d’abord mon site gratuitement',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque dépannage',
    title: 'Ce qui ne change pas, quelle que soit la panne',
    intro: `Quand un site ne s’affiche plus, on a envie de tout réinstaller tout de suite. C’est souvent comme ça qu’on perd des pages ou des réglages. D’où ces précautions.`,
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description:
          'Le premier avis et le diagnostic sont une lecture. La réparation commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Une copie complète avant tout',
        description:
          'Fichiers et base de données copiés hors du serveur, dans l’état où ils sont. Si une correction tourne mal, on revient à cette copie.',
      },
      {
        title: 'La cause, pas seulement le symptôme',
        description: `Je cherche ce qui a déclenché la panne (une extension, le thème, la version de PHP, un fichier modifié) pour que le site ne retombe pas à la prochaine mise à jour.`,
      },
      {
        title: 'Les corrections testées sur une copie',
        description:
          'Quand la réparation touche aux versions de PHP, de WordPress ou des extensions, elle passe d’abord sur une copie du site.',
      },
      {
        title: 'Les accès restent à vous',
        description: `Hébergement, nom de domaine, administration${NBSP}: tout reste à votre nom. Vous pouvez changer de prestataire quand vous voulez, moi compris.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Ce qui était cassé, pourquoi, ce que j’ai changé et ce qu’il faudra surveiller, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise, un indépendant ou une association dont le site ne s’affiche plus, ou plus correctement, et qui n’a plus personne pour s’en occuper.',
    items: [
      {
        title: `«${NBSP}Il y a eu une erreur critique sur ce site${NBSP}»`,
        description: `C’est le message que WordPress affiche quand une erreur PHP arrête la page. Il arrive souvent juste après une mise à jour d’extension, de thème ou de version de PHP. Le message ne dit pas la cause${NBSP}: elle se trouve dans les journaux d’erreurs.`,
      },
      {
        title: 'Une page blanche ou une erreur 500',
        description: `Le site n’affiche rien, ou seulement «${NBSP}500${NBSP}». Le serveur a planté en préparant la page. La cause peut venir du code du site comme de la configuration de l’hébergement${NBSP}: je commence par la trouver.`,
      },
      {
        title: 'Un site cassé après un changement de version de PHP',
        description: `D’après php.net (page «${NBSP}Supported Versions${NBSP}», lue le 13${NBSP}décembre 2026), PHP${NBSP}8.2 ne reçoit plus de correctifs de sécurité après le 31${NBSP}décembre 2026. Les hébergeurs retirent ensuite les anciennes versions et font passer les sites sur une version plus récente, et un thème ou une extension ancienne peut alors casser le site.`,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Le site ne répond plus du tout',
        description: `Avant de chercher dans le site, il faut savoir si la panne vient de l’hébergeur. L’outil gratuit «${NBSP}Votre hébergeur est-il en panne${NBSP}?${NBSP}» de ce site affiche l’état annoncé par six hébergeurs.`,
        link: { label: `Voir si mon hébergeur est en${NBSP}panne`, to: '/outils/hebergeur-en-panne' },
      },
      {
        title: 'Un site Joomla',
        description: `La méthode est la même${NBSP}: copie, recherche de la cause, correction, compte rendu écrit. En novembre 2026, j’ai passé le site Joomla d’un cabinet de psychologie de Joomla${NBSP}5.4 à Joomla${NBSP}6 et de PHP${NBSP}8.2 à PHP${NBSP}8.3, avec la même présentation et les mêmes formulaires.`,
        link: { label: 'L’offre Joomla et ses prix', to: '/mise-a-jour-site-joomla' },
      },
      {
        title: 'Un site qui fait des choses étranges',
        description: `Une redirection vers un autre site, des pages que vous n’avez pas écrites dans Google, une erreur critique apparue sans aucune mise à jour${NBSP}: le site est peut-être piraté. Le nettoyage a sa propre page.`,
        link: { label: `L’offre de nettoyage d’un site${NBSP}piraté`, to: '/site-wordpress-pirate-nettoyage' },
      },
      {
        title: `Pas fait pour${NBSP}: un site fait avec un créateur en ligne`,
        description: `Avec Wix, Jimdo ou Shopify, c’est l’éditeur qui gère la technique. Si le site ne s’affiche plus, son support est le bon interlocuteur${NBSP}; je vous le dis dès le premier avis.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence à traiter dans l’heure`,
        description: `Je ne fais pas d’astreinte et je n’interviens pas sur place. Je réponds sous 24${NBSP}h, par e-mail d’abord, par téléphone ensuite. Une grande plateforme qui ne peut pas attendre doit passer par une équipe qui fait de l’astreinte.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message au site réparé',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 24${NBSP}h`,
        description: `Vous m’envoyez le lien et ce que vous voyez. Je regarde ce qui se voit de l’extérieur et je vous réponds par e-mail${NBSP}: avec quoi le site est fait, la piste la plus probable, par où commencer.`,
      },
      {
        label: 'Copie et diagnostic',
        title: 'Une copie hors du serveur, puis la cause',
        description: `Avec vos accès, je copie les fichiers et la base de données. Ensuite je lis les journaux d’erreurs et je cherche ce qui a déclenché la panne. Vous recevez un devis par options.`,
      },
      {
        label: 'Réparation',
        title: 'Corriger, d’abord sur une copie',
        description: `Je mets à jour, je remplace ou je corrige ce qui bloque${NBSP}: extension, thème, version de PHP, configuration. Ce qui touche aux versions passe d’abord sur une copie.`,
      },
      {
        label: 'Vérification',
        title: 'Le site contrôlé, puis le compte rendu écrit',
        description: `Je vérifie l’accueil, les pages clés, les formulaires et l’administration. Vous recevez un compte rendu écrit de la cause et de ce qui a été fait.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Mon site ne s’affiche plus${NBSP}: qui peut le réparer${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, répare les sites en panne à distance, partout en France${NBSP}: erreur critique WordPress, page blanche, erreur 500, site cassé après un changement de version de PHP. Je fais une copie complète du site hors du serveur, je cherche la cause, je corrige, et je vous remets un compte rendu écrit. Je travaille sur WordPress, Joomla et les sites en PHP. Le premier avis est gratuit, sous 24${NBSP}h, par e-mail.`,
      },
      {
        question: `Combien coûte la réparation d’un site en panne${NBSP}?`,
        answer: `Le premier avis est gratuit. La réparation commence à 190${NBSP}€${NBSP}; le prix exact est écrit dans un devis après le diagnostic, parce qu’il dépend de la cause. Pour vous situer, voici les prix que j’affiche pour les interventions les plus proches${NBSP}: la mise à jour de WordPress, du thème, des extensions et de PHP coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé${NBSP}; la montée de version d’un logiciel métier, d’un intranet ou d’une application commence à 690${NBSP}€${NBSP}; un site vitrine refait commence à 1${NBSP}500${NBSP}€${NBSP}; la maintenance coûte de 100 à 300${NBSP}€ par mois. Votre prix est écrit dans un devis par options, avant toute modification. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `«${NBSP}Il y a eu une erreur critique sur ce site${NBSP}»${NBSP}: que faire en premier${NBSP}?`,
        answer: `Notez ce qui a changé juste avant${NBSP}: une mise à jour d’extension ou de thème, un message de votre hébergeur sur la version de PHP. Ne réinstallez rien et ne supprimez rien à la main${NBSP}: vous risquez d’effacer la trace de la cause, ou des réglages. Si vous avez une sauvegarde récente, gardez-la de côté. Ensuite, envoyez-moi le lien du site et ce que vous avez noté.`,
      },
      {
        question: `Mon hébergeur a changé la version de PHP et mon site est cassé${NBSP}: que faire${NBSP}?`,
        answer: `Si votre hébergeur le permet encore, revenir à la version d’avant peut remettre le site en ligne, le temps de faire la mise à jour proprement. Mais ce n’est qu’un répit${NBSP}: d’après php.net (lu le 13${NBSP}décembre 2026), PHP${NBSP}8.2 ne reçoit plus de correctifs de sécurité après le 31${NBSP}décembre 2026, et PHP${NBSP}8.3 après le 31${NBSP}décembre 2027. La vraie réparation, c’est de mettre WordPress, le thème et les extensions à jour sur une copie, puis de passer sur une version suivie${NBSP}: 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé.`,
      },
      {
        question: `Mon site ne répond plus du tout${NBSP}: est-ce la faute de l’hébergeur${NBSP}?`,
        answer: `Peut-être. Commencez par l’outil gratuit «${NBSP}Votre hébergeur est-il en panne${NBSP}?${NBSP}» de ce site, qui affiche l’état annoncé par six hébergeurs. Si l’hébergeur annonce un incident, il n’y a rien à réparer dans le site${NBSP}: il faut attendre la fin de l’incident. Sinon, la panne vient du site ou de son hébergement, et je la cherche.`,
      },
      {
        question: `Faut-il restaurer une sauvegarde${NBSP}?`,
        answer: `Ça marche si la sauvegarde date d’avant la panne et si la cause a disparu. Si la panne vient d’un changement de version de PHP, la sauvegarde remet le même site sur la même version, et la même erreur revient. C’est pour ça que je cherche d’abord la cause, puis que je choisis entre restaurer et corriger.`,
      },
      {
        question: `Faut-il réparer le site ou le refaire${NBSP}?`,
        answer: `Je regarde toujours d’abord si on peut le réparer. Le refaire ne se justifie que lorsqu’il est trop ancien pour être réparé à un prix raisonnable${NBSP}: thème abandonné, extensions sans correctifs, version de PHP qui n’est plus suivie. Dans ce cas, le devis montre les deux options avec leur prix, et vous choisissez. Un site vitrine refait commence à 1${NBSP}500${NBSP}€.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour réparer un site, tout se fait avec les accès à l’hébergement et à l’administration.`,
      },
      {
        question: `Comment éviter que mon site retombe en panne${NBSP}?`,
        answer: `En le gardant à jour chaque mois, avec une sauvegarde rangée hors du serveur et vérifiée. Un site qu’on ne touche pas pendant des années finit par casser au premier changement de version chez l’hébergeur. Vous pouvez le faire vous-même avec le compte rendu, ou me le confier${NBSP}: la maintenance coûte de 100 à 300${NBSP}€ par mois, selon ce qu’il y a à suivre.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Fin de PHP${NBSP}8.2, hébergeur qui arrête les anciennes versions, faille d’octobre 2026, site piraté, sauvegardes${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre site',
    description: `Premier avis gratuit sous 24${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est modifié avant votre accord sur un prix.`,
    button: 'Envoyer le lien de mon site',
  },
  mobileContactBar: {
    text: `Votre site ne s’affiche plus${NBSP}?`,
    buttonLabel: 'Envoyer le lien de mon site',
  },
}
