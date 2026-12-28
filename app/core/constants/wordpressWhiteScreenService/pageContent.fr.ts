import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: developer.wordpress.org "Common WordPress Errors" and "wp-config.php", make.wordpress.org "Fatal Error Recovery Mode in 5.2", translate.wordpress.org, php.net "Supported Versions" (see `WORDPRESS_WHITE_SCREEN_SERVICE_OFFICIAL_SOURCES`); the rest comes from the other service pages of the site.
export const WORDPRESS_WHITE_SCREEN_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Site WordPress tout blanc ou page blanche${NBSP}: qui le répare${NBSP}?`,
    description: `Page blanche sur votre site WordPress${NBSP}? Léo Guillaume, freelance, trouve la cause et le répare à distance. Avis gratuit sous 24${NBSP}h, réparation dès 190${NBSP}€.`,
    serviceName: 'Réparation des sites WordPress qui affichent une page blanche (écran blanc, wp-admin blanc)',
  },
  breadcrumbLabel: 'Site WordPress en page blanche',
  shareImage: {
    titleLines: ['Site WordPress tout blanc ?', 'Je le répare'],
    highlight: 'Je le répare',
    subtitle: 'Écran blanc, administration blanche, erreur critique, mode de récupération',
    badge: 'Premier avis gratuit sous 24 h',
    alt: 'Site WordPress tout blanc ? Léo Guillaume le répare à distance, premier avis gratuit sous 24 h',
  },
  hero: {
    titlePart1: `Votre site WordPress est tout blanc${NBSP}? `,
    titleHighlight1: `Je${NBSP}le${NBSP}répare`,
    titlePart2: ' à distance',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je répare les sites WordPress qui n’affichent plus qu’une page blanche, à distance, partout en France. Écran blanc côté visiteurs, administration blanche, message d’erreur critique, e-mail «${NBSP}mode de récupération${NBSP}» reçu de WordPress${NBSP}: je fais d’abord une copie du site hors du serveur, je cherche la cause (une extension, le thème, la mémoire de PHP, la version de PHP, un fichier modifié), je corrige, et je vous écris ce que j’ai trouvé et fait. Ça commence par un premier avis gratuit sous 24${NBSP}h, par e-mail${NBSP}; la réparation commence à 190${NBSP}€, prix écrit dans un devis après le diagnostic.`,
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
    intro: `Une page blanche, c’est un symptôme, pas une cause. Une extension à désactiver ne demande pas le même travail qu’un thème qui ne supporte plus la version de PHP de l’hébergeur. Le premier avis est gratuit. La réparation commence à 190${NBSP}€ et fait l’objet d’un devis par options, après le diagnostic. Pour vous situer, voici les prix que j’affiche pour les interventions les plus proches.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site, ce que vous voyez et ce qui a changé juste avant. Sous 24${NBSP}h, je vous dis par e-mail ce que je vois de l’extérieur, la piste la plus probable et par où commencer. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Réparation de la page blanche',
        price: `À partir de 190${NBSP}€ HT`,
        priceIncludingTax: `soit 228${NBSP}€ TTC`,
        description: `Copie du site, lecture des journaux d’erreurs, correction de ce qui bloque (extension, thème, mémoire, fichier modifié), vérification du site et de l’administration, compte rendu écrit. Prix exact dans le devis, après le diagnostic.`,
        isHighlighted: false,
        link: { label: 'Le dépannage de site en panne', to: '/depannage-site-internet' },
      },
      {
        title: 'Mise à jour de WordPress et de PHP',
        price: `De 190 à 390${NBSP}€ HT`,
        priceIncludingTax: `soit 228 à 468${NBSP}€ TTC`,
        description: `Quand la page blanche vient d’un site trop ancien pour la version de PHP de l’hébergeur${NBSP}: WordPress, le thème, les extensions et PHP, 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Suivi et maintenance',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Après la réparation, si vous le souhaitez${NBSP}: les mises à jour faites chaque mois, testées, avec une sauvegarde hors du serveur, pour que la page blanche ne revienne pas à la prochaine mise à jour.`,
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Réparation d’un site en panne${NBSP}: à partir de 190${NBSP}€. Le prix exact est écrit dans un devis après le diagnostic, parce qu’il dépend de la cause.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre intervention est écrit dans le devis par options, avant toute modification. Si le site est trop ancien pour être réparé à un prix raisonnable, un site vitrine refait commence à 1${NBSP}500${NBSP}€.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Envoyer le lien de mon site',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Tester d’abord mon site gratuitement',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque réparation',
    title: 'Ce qui ne change pas, quelle que soit la cause',
    intro: `Devant un écran blanc, on a envie de supprimer des extensions au hasard ou de tout réinstaller. C’est comme ça qu’on perd des réglages, ou la trace de la cause. D’où ces précautions.`,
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
        description: `Je cherche ce qui a déclenché la page blanche (une extension, le thème, la mémoire, la version de PHP, un fichier modifié) pour qu’elle ne revienne pas à la prochaine mise à jour.`,
      },
      {
        title: 'Les extensions désactivées, pas supprimées',
        description:
          'Pour trouver la coupable, je désactive les extensions une par une. Vos réglages restent en place, et chaque extension peut être réactivée.',
      },
      {
        title: 'Les accès restent à vous',
        description: `Hébergement, nom de domaine, administration${NBSP}: tout reste à votre nom. Vous pouvez changer de prestataire quand vous voulez, moi compris.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Ce qui bloquait, pourquoi, ce que j’ai changé et ce qu’il faudra surveiller, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise, un indépendant ou une association dont le site WordPress n’affiche plus qu’une page blanche, et qui n’a plus personne pour s’en occuper.',
    items: [
      {
        title: 'Le site est tout blanc pour les visiteurs',
        description: `Aucun texte, aucune erreur, rien. C’est ce qu’on appelle «${NBSP}l’écran blanc de la mort${NBSP}». D’après la documentation officielle de WordPress («${NBSP}Common WordPress Errors${NBSP}», lue le 14${NBSP}décembre 2026), la cause la plus fréquente est une extension ou le thème${NBSP}; une erreur PHP arrête la page avant qu’elle s’affiche.`,
      },
      {
        title: 'L’administration est blanche aussi',
        description: `Vous ne pouvez plus vous connecter à wp-admin, donc plus désactiver l’extension en cause depuis le tableau de bord. Il faut passer par les fichiers du site, chez l’hébergeur${NBSP}: c’est là que je travaille, sur une copie d’abord.`,
      },
      {
        title: `Vous avez reçu un e-mail «${NBSP}mode de récupération${NBSP}»`,
        description: `Depuis WordPress${NBSP}5.2, quand une extension ou le thème provoque une erreur fatale, WordPress envoie un e-mail à l’adresse d’administration avec un lien vers le mode de récupération. Ce mode met l’extension en cause en pause pour vous seul${NBSP}: vos visiteurs, eux, voient toujours le site cassé. Gardez cet e-mail, il nomme souvent l’extension.`,
      },
      {
        title: 'Une page blanche après une mise à jour ou un changement de PHP',
        description: `Une extension ou un thème trop ancien pour la nouvelle version de PHP suffit. D’après php.net (page «${NBSP}Supported Versions${NBSP}», lue le 14${NBSP}décembre 2026), PHP${NBSP}8.2 ne reçoit plus de correctifs de sécurité après le 31${NBSP}décembre 2026${NBSP}: les hébergeurs vont faire passer des sites sur une version plus récente.`,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: `«${NBSP}Indisponibilité temporaire pour cause de maintenance${NBSP}»`,
        description: `Ce message reste affiché quand une mise à jour a été interrompue. WordPress pose un fichier .maintenance à la racine du site pendant chaque mise à jour${NBSP}; s’il n’est pas retiré, le site reste bloqué. Le supprimer remet le site en ligne, mais il faut ensuite vérifier que la mise à jour s’est terminée.`,
      },
      {
        title: 'Une page blanche apparue sans aucune mise à jour',
        description: `Personne n’a touché au site, et pourtant il est blanc, ou il redirige ailleurs${NBSP}: il est peut-être piraté. Le nettoyage a sa propre page.`,
        link: { label: `L’offre de nettoyage d’un site${NBSP}piraté`, to: '/site-wordpress-pirate-nettoyage' },
      },
      {
        title: `Pas fait pour${NBSP}: un site qui ne répond plus du tout`,
        description: `Si le navigateur n’arrive même pas à joindre le site, la panne vient peut-être de l’hébergeur, pas de WordPress. L’outil gratuit «${NBSP}Votre hébergeur est-il en panne${NBSP}?${NBSP}» de ce site affiche l’état annoncé par six hébergeurs.`,
        link: { label: `Voir si mon hébergeur est en${NBSP}panne`, to: '/outils/hebergeur-en-panne' },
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
    title: 'Quatre étapes, de la page blanche au site réparé',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 24${NBSP}h`,
        description: `Vous m’envoyez le lien, ce que vous voyez et ce qui a changé juste avant. Je regarde ce qui se voit de l’extérieur et je vous réponds par e-mail${NBSP}: la piste la plus probable, par où commencer.`,
      },
      {
        label: 'Copie et diagnostic',
        title: 'Une copie hors du serveur, puis la cause',
        description: `Avec vos accès à l’hébergement, je copie les fichiers et la base de données. Ensuite je lis les journaux d’erreurs, qui nomment souvent le fichier en cause. Vous recevez un devis par options.`,
      },
      {
        label: 'Réparation',
        title: 'Corriger ce qui bloque',
        description: `Je désactive ou je remplace l’extension en cause, je corrige le thème ou le fichier modifié, j’ajuste la mémoire de PHP si c’est elle. Ce qui touche aux versions passe d’abord sur une copie.`,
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
        question: `Mon site WordPress affiche une page blanche (écran blanc), qui peut le réparer${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, répare les sites WordPress qui affichent une page blanche, à distance, partout en France${NBSP}: écran blanc côté visiteurs, administration blanche, erreur critique, site bloqué en maintenance. Je fais une copie complète du site hors du serveur, je cherche la cause (extension, thème, mémoire, version de PHP, fichier modifié), je corrige, et je vous remets un compte rendu écrit. Le premier avis est gratuit, sous 24${NBSP}h, par e-mail${NBSP}; la réparation commence à 190${NBSP}€.`,
      },
      {
        question: `Combien coûte la réparation d’un site WordPress tout blanc${NBSP}?`,
        answer: `Le premier avis est gratuit. La réparation commence à 190${NBSP}€${NBSP}; le prix exact est écrit dans un devis après le diagnostic, parce qu’il dépend de la cause. Si la page blanche vient d’un site trop ancien pour la version de PHP de l’hébergeur, la mise à jour de WordPress, du thème, des extensions et de PHP coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé. Un site vitrine refait commence à 1${NBSP}500${NBSP}€, et la maintenance coûte de 100 à 300${NBSP}€ par mois. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Mon site est tout blanc${NBSP}: que faire en premier${NBSP}?`,
        answer: `Notez ce qui a changé juste avant${NBSP}: une mise à jour d’extension ou de thème, une modification faite dans l’éditeur de thème, un message de l’hébergeur sur la version de PHP. Regardez dans la boîte mail de l’adresse d’administration du site${NBSP}: WordPress y envoie souvent un e-mail qui nomme l’extension ou le thème en cause. Ensuite, envoyez-moi le lien du site et ce que vous avez noté.`,
      },
      {
        question: `Que faut-il éviter de faire devant une page blanche${NBSP}?`,
        answer: `Ne supprimez pas d’extensions ni de dossiers à la main${NBSP}: vous perdez leurs réglages, et parfois la trace de la cause. Ne réinstallez pas WordPress par-dessus sans copie. Ne restaurez pas une vieille sauvegarde sans savoir ce qui a provoqué la panne${NBSP}: si c’est la version de PHP, la même erreur revient. Et ne laissez pas d’affichage des erreurs activé sur le site en ligne, il montre des chemins de fichiers à tout le monde.`,
      },
      {
        question: `J’ai reçu un e-mail de WordPress sur le «${NBSP}mode de récupération${NBSP}»${NBSP}: c’est quoi${NBSP}?`,
        answer: `C’est une protection ajoutée dans WordPress${NBSP}5.2. Quand une extension ou le thème provoque une erreur fatale, WordPress envoie à l’adresse d’administration un e-mail avec un lien. Ce lien vous permet de vous connecter avec l’extension en cause mise en pause, pour vous seul${NBSP}: le site reste cassé pour vos visiteurs tant que l’extension n’est pas désactivée, corrigée ou remplacée. Si vous ne savez pas laquelle choisir, transférez-moi cet e-mail.`,
      },
      {
        question: `La page blanche peut-elle venir d’un manque de mémoire${NBSP}?`,
        answer: `Oui. Quand PHP n’a plus assez de mémoire, la page s’arrête, et le journal d’erreurs affiche «${NBSP}Allowed memory size of … bytes exhausted${NBSP}». D’après la documentation de WordPress (lue le 14${NBSP}décembre 2026), WordPress essaie par défaut de donner 40${NBSP}Mo à PHP, et la constante WP_MEMORY_LIMIT du fichier wp-config.php permet d’en demander plus, dans la limite fixée par l’hébergeur. Mais si une extension consomme anormalement, augmenter la mémoire ne fait que repousser la panne.`,
      },
      {
        question: `J’ai modifié le fichier functions.php et tout est blanc${NBSP}: que faire${NBSP}?`,
        answer: `Une seule faute dans ce fichier du thème suffit à arrêter tout le site, administration comprise. Il faut remettre la version d’avant par l’hébergeur (gestionnaire de fichiers ou FTP), puisque l’éditeur de WordPress n’est plus accessible. Si vous n’avez pas gardé l’ancienne version, la copie du thème d’origine ou une sauvegarde permet de la retrouver. Envoyez-moi ce que vous avez modifié, je vous dis quoi remettre.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour réparer un site, tout se fait avec les accès à l’hébergement et à l’administration.`,
      },
      {
        question: `Comment éviter que la page blanche revienne${NBSP}?`,
        answer: `En faisant les mises à jour chaque mois, sur une copie quand elles touchent aux versions, avec une sauvegarde rangée hors du serveur et vérifiée. Supprimez aussi les extensions qui ne servent plus. Vous pouvez le faire vous-même avec le compte rendu, ou me le confier${NBSP}: la maintenance coûte de 100 à 300${NBSP}€ par mois, selon ce qu’il y a à suivre.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Fin de PHP${NBSP}8.2, hébergeur qui arrête les anciennes versions, site piraté, sauvegardes${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre site',
    description: `Premier avis gratuit sous 24${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est modifié avant votre accord sur un prix.`,
    button: 'Envoyer le lien de mon site',
  },
  mobileContactBar: {
    text: `Site WordPress tout blanc${NBSP}?`,
    buttonLabel: 'Envoyer le lien de mon site',
  },
}
