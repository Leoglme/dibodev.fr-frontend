import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: developer.wordpress.org "Common WordPress Errors" and "wp-config.php", translate.wordpress.org (French wording of the message) (see `DATABASE_CONNECTION_ERROR_SERVICE_OFFICIAL_SOURCES`); the rest comes from the other service pages of the site.
export const DATABASE_CONNECTION_ERROR_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Erreur de connexion à la base de données${NBSP}: qui peut réparer${NBSP}?`,
    description: `«${NBSP}Erreur lors de la connexion à la base de données${NBSP}»${NBSP}? Léo Guillaume, freelance, répare votre site à distance. Avis gratuit sous 24${NBSP}h, réparation dès 190${NBSP}€.`,
    serviceName: `Réparation des sites qui affichent «${NBSP}Erreur lors de la connexion à la base de données${NBSP}»`,
  },
  breadcrumbLabel: 'Erreur de connexion à la base de données',
  shareImage: {
    titleLines: ['Erreur de base de données ?', 'Je la répare'],
    highlight: 'Je la répare',
    subtitle: 'Erreur lors de la connexion à la base de données, WordPress, Joomla, PHP',
    badge: 'Premier avis gratuit sous 24 h',
    alt: 'Erreur de connexion à la base de données ? Léo Guillaume répare le site à distance, premier avis gratuit sous 24 h',
  },
  hero: {
    titlePart1: `Erreur de connexion à la base de données${NBSP}? `,
    titleHighlight1: `Je${NBSP}la${NBSP}répare`,
    titlePart2: ' à distance',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je répare les sites qui affichent «${NBSP}Erreur lors de la connexion à la base de données${NBSP}», à distance, partout en France. Identifiants du fichier wp-config.php qui ne correspondent plus, mot de passe changé chez l’hébergeur, serveur de base de données saturé, tables abîmées, déménagement d’hébergement mal fini${NBSP}: je vérifie d’abord si l’hébergeur est en panne, je fais une copie du site, je cherche la cause, je corrige, et je vous écris ce que j’ai trouvé et fait. Ça commence par un premier avis gratuit sous 24${NBSP}h, par e-mail${NBSP}; la réparation commence à 190${NBSP}€, prix écrit dans un devis après le diagnostic.`,
    ctaText: 'Envoyer le lien de mon site',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 24${NBSP}h`,
      'Copie du site et de la base avant tout',
      'Compte rendu écrit de la cause',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'La réparation se chiffre après le diagnostic',
    intro: `Le message est toujours le même, mais la cause change tout${NBSP}: un mot de passe à remettre dans un fichier ne demande pas le même travail que des tables abîmées ou un déménagement d’hébergement à reprendre. Le premier avis est gratuit. La réparation commence à 190${NBSP}€ et fait l’objet d’un devis par options, après le diagnostic. Pour vous situer, voici les prix que j’affiche pour les interventions les plus proches.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site et ce qui a changé juste avant. Sous 24${NBSP}h, je vous dis par e-mail ce que je vois de l’extérieur, si l’hébergeur annonce un incident, la piste la plus probable et par où commencer. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Réparation de la connexion',
        price: `À partir de 190${NBSP}€ HT`,
        priceIncludingTax: `soit 228${NBSP}€ TTC`,
        description: `Copie des fichiers et de la base, vérification des identifiants et du serveur de base de données, réparation des tables si besoin, contrôle du site et de l’administration, compte rendu écrit. Prix exact dans le devis, après le diagnostic.`,
        isHighlighted: false,
        link: { label: 'Le dépannage de site en panne', to: '/depannage-site-internet' },
      },
      {
        title: 'Logiciel métier, intranet, application',
        price: `Dès 690${NBSP}€ HT`,
        description: `Quand c’est un outil sur mesure en PHP qui ne joint plus sa base de données, souvent après un changement de serveur ou de version${NBSP}: diagnostic, correction, tests sur une copie, remise en service accompagnée.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Suivi et maintenance',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Après la réparation, si vous le souhaitez${NBSP}: les mises à jour faites chaque mois, une sauvegarde des fichiers et de la base rangée hors du serveur et vérifiée, et un œil sur la place occupée par la base.`,
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Réparation d’un site en panne${NBSP}: à partir de 190${NBSP}€. Le prix exact est écrit dans un devis après le diagnostic, parce qu’il dépend de la cause.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre intervention est écrit dans le devis par options, avant toute modification. Si la panne vient d’un site trop ancien, la mise à jour de WordPress et de PHP coûte de 190 à 390${NBSP}€.`,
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
    intro: `Quand la base de données ne répond plus, on a peur d’avoir tout perdu, et on a envie de réinstaller ou de restaurer n’importe quelle sauvegarde. Le plus souvent, les données sont toujours là. D’où ces précautions.`,
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description:
          'Le premier avis et le diagnostic sont une lecture. La réparation commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'L’hébergeur vérifié en premier',
        description: `Si son serveur de base de données est en panne, il n’y a rien à réparer dans votre site${NBSP}: je vous le dis, et on attend la fin de l’incident.`,
      },
      {
        title: 'Une copie de la base avant toute réparation',
        description:
          'Fichiers et base de données copiés hors du serveur dès que la base répond. Si une réparation de tables tourne mal, on revient à cette copie.',
      },
      {
        title: 'La cause, pas seulement le symptôme',
        description: `Mot de passe changé, quota atteint, serveur saturé, tables abîmées${NBSP}: je cherche ce qui a coupé la connexion, pour qu’elle ne saute pas de nouveau le mois prochain.`,
      },
      {
        title: 'Les accès restent à vous',
        description: `Hébergement, base de données, nom de domaine, administration${NBSP}: tout reste à votre nom, et vous recevez les nouveaux mots de passe si l’un d’eux change.`,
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
      'Une petite entreprise, un indépendant ou une association dont le site n’affiche plus qu’un message d’erreur de base de données, et qui n’a plus personne pour s’en occuper.',
    items: [
      {
        title: `«${NBSP}Erreur lors de la connexion à la base de données${NBSP}»`,
        description: `C’est le message exact de WordPress en français. Le site n’arrive plus à joindre sa base de données, là où sont rangés vos pages, vos articles, vos réglages et vos commandes. D’après la documentation officielle de WordPress («${NBSP}Common WordPress Errors${NBSP}», lue le 14${NBSP}décembre 2026), il vient le plus souvent d’une erreur dans le fichier wp-config.php.`,
      },
      {
        title: 'Après un changement de mot de passe chez l’hébergeur',
        description: `Le mot de passe de la base a été changé dans l’espace de l’hébergeur, mais pas dans le fichier wp-config.php, qui garde le nom de la base, l’utilisateur, le mot de passe et l’adresse du serveur. Les quatre doivent correspondre exactement.`,
      },
      {
        title: 'Après un déménagement d’hébergement',
        description: `Base pas encore importée, adresse du serveur de base de données qui n’est plus la même, nom de domaine qui pointe encore vers l’ancien hébergement${NBSP}: un déménagement à moitié fini donne souvent ce message.`,
      },
      {
        title: 'Une erreur qui va et vient',
        description: `Le site marche, puis affiche l’erreur, puis remarche${NBSP}: le serveur de base de données est peut-être saturé, ou la base a atteint le quota de l’hébergeur. La documentation de WordPress cite ces deux cas, à voir avec l’hébergeur.`,
      },
      {
        title: 'Un site Joomla ou un site en PHP',
        description: `La même panne existe hors de WordPress, avec un autre message${NBSP}: le fichier de configuration et les identifiants changent de nom, la méthode reste la même. Copie, recherche de la cause, correction, compte rendu écrit.`,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Une erreur apparue sans raison',
        description: `Personne n’a touché à rien, et des mots de passe ont changé, ou des comptes inconnus apparaissent${NBSP}: le site est peut-être piraté. Le nettoyage a sa propre page.`,
        link: { label: `L’offre de nettoyage d’un site${NBSP}piraté`, to: '/site-wordpress-pirate-nettoyage' },
      },
      {
        title: `Pas fait pour${NBSP}: une panne annoncée par l’hébergeur`,
        description: `Si l’hébergeur annonce un incident, il n’y a rien à réparer dans le site, il faut attendre. L’outil gratuit «${NBSP}Votre hébergeur est-il en panne${NBSP}?${NBSP}» de ce site affiche l’état annoncé par six hébergeurs.`,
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
    title: 'Quatre étapes, de l’erreur au site rétabli',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 24${NBSP}h`,
        description: `Vous m’envoyez le lien et ce qui a changé juste avant. Je regarde si l’hébergeur annonce un incident et ce qui se voit de l’extérieur, puis je vous réponds par e-mail${NBSP}: la piste la plus probable, par où commencer.`,
      },
      {
        label: 'Copie et diagnostic',
        title: 'Une copie hors du serveur, puis la cause',
        description: `Avec vos accès à l’hébergement, je copie les fichiers, et la base dès qu’elle répond. Je compare les identifiants du site à ceux de l’hébergeur et je lis les journaux d’erreurs. Vous recevez un devis par options.`,
      },
      {
        label: 'Réparation',
        title: 'Rétablir la connexion',
        description: `Je remets les bons identifiants, je répare les tables abîmées, je termine le déménagement, ou je vous écris quoi demander à l’hébergeur si la panne est de son côté.`,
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
        question: `Mon site affiche «${NBSP}Erreur lors de la connexion à la base de données${NBSP}», qui peut réparer ça${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, répare les sites qui affichent «${NBSP}Erreur lors de la connexion à la base de données${NBSP}», à distance, partout en France. Je vérifie d’abord si l’hébergeur est en panne, puis je fais une copie du site, je cherche la cause (identifiants de wp-config.php, mot de passe changé, serveur saturé, quota atteint, tables abîmées, déménagement mal fini), je corrige, et je vous remets un compte rendu écrit. WordPress, Joomla et sites en PHP. Le premier avis est gratuit, sous 24${NBSP}h, par e-mail${NBSP}; la réparation commence à 190${NBSP}€.`,
      },
      {
        question: `Combien coûte la réparation d’une erreur de connexion à la base de données${NBSP}?`,
        answer: `Le premier avis est gratuit. La réparation commence à 190${NBSP}€${NBSP}; le prix exact est écrit dans un devis après le diagnostic, parce qu’il dépend de la cause. Pour un logiciel métier, un intranet ou une application en PHP, l’intervention commence à 690${NBSP}€. Si le site est trop ancien, la mise à jour de WordPress, du thème, des extensions et de PHP coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé. La maintenance coûte de 100 à 300${NBSP}€ par mois. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Ai-je perdu mon site et mes données${NBSP}?`,
        answer: `Le plus souvent, non. Le message dit que le site n’arrive pas à joindre la base, pas qu’elle a disparu. Dans la plupart des cas, c’est un identifiant qui ne correspond plus, ou un serveur indisponible pour un moment. C’est pour ça qu’il ne faut rien effacer ni réinstaller avant d’avoir trouvé la cause.`,
      },
      {
        question: `Que faire en premier${NBSP}?`,
        answer: `Vérifiez d’abord si votre hébergeur annonce un incident, avec l’outil gratuit «${NBSP}Votre hébergeur est-il en panne${NBSP}?${NBSP}» de ce site ou sa page d’état. Ensuite, notez ce qui a changé juste avant${NBSP}: un mot de passe modifié dans l’espace de l’hébergeur, un déménagement, une mise à jour, un message sur la place occupée. Puis envoyez-moi le lien du site et ce que vous avez noté.`,
      },
      {
        question: `Que faut-il éviter de faire${NBSP}?`,
        answer: `Ne réinstallez pas WordPress et ne créez pas une nouvelle base vide${NBSP}: vous risquez d’écraser la bonne. Ne restaurez pas une vieille sauvegarde de la base sans savoir ce qui a coupé la connexion${NBSP}: vous perdriez les commandes et les messages arrivés depuis. Et ne collez pas vos mots de passe dans un forum ou un e-mail non chiffré.`,
      },
      {
        question: `Les tables de la base peuvent-elles être abîmées${NBSP}?`,
        answer: `Oui, ça arrive, par exemple après une coupure du serveur. WordPress prévoit un outil de réparation${NBSP}: d’après sa documentation (lue le 14${NBSP}décembre 2026), on l’active avec la constante WP_ALLOW_REPAIR dans wp-config.php, puis on ouvre la page wp-admin/maint/repair.php. Cette page est accessible sans être connecté${NBSP}: il faut retirer la ligne dès que la réparation est faite. Je fais toujours une copie de la base avant.`,
      },
      {
        question: `L’erreur apparaît puis disparaît${NBSP}: pourquoi${NBSP}?`,
        answer: `C’est souvent le serveur de base de données qui sature aux heures chargées, ou une base qui a atteint la limite de place de l’offre d’hébergement. La documentation de WordPress cite ces deux cas, qui se règlent avec l’hébergeur. Je regarde ce que le site demande à la base (extensions trop gourmandes, tables qui grossissent sans fin) et je vous dis si le problème vient du site ou de l’offre.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour réparer un site, tout se fait avec les accès à l’hébergement et à l’administration.`,
      },
      {
        question: `Comment éviter que ça recommence${NBSP}?`,
        answer: `En notant dans un endroit sûr tout changement de mot de passe de la base, en gardant une sauvegarde des fichiers et de la base hors du serveur, vérifiée, et en surveillant la place occupée. Vous pouvez le faire vous-même avec le compte rendu, ou me le confier${NBSP}: la maintenance coûte de 100 à 300${NBSP}€ par mois, selon ce qu’il y a à suivre.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Hébergeur qui arrête les anciennes versions, fin de PHP${NBSP}8.2, site piraté, sauvegardes${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre site',
    description: `Premier avis gratuit sous 24${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est modifié avant votre accord sur un prix.`,
    button: 'Envoyer le lien de mon site',
  },
  mobileContactBar: {
    text: `Erreur de base de données${NBSP}?`,
    buttonLabel: 'Envoyer le lien de mon site',
  },
}
