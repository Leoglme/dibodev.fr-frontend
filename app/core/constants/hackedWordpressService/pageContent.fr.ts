import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Outside facts read on 29 November 2026: "Défiguration de site Internet, que faire ?" on cybermalveillance.gouv.fr, "Notifier une violation de données personnelles" on cnil.fr, "FAQ My site was hacked" on wordpress.org (last updated 26 July 2026).
export const HACKED_WORDPRESS_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Mon site WordPress a été piraté${NBSP}: qui peut le nettoyer${NBSP}?`,
    description: `Qui peut nettoyer votre site WordPress piraté${NBSP}? Léo Guillaume, freelance${NBSP}: copie, nettoyage, mots de passe, mises à jour. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName: 'Nettoyage et remise en sécurité de sites WordPress piratés',
  },
  breadcrumbLabel: 'Nettoyage de site WordPress piraté',
  shareImage: {
    titleLines: ['Site WordPress piraté ?', 'Je le nettoie'],
    highlight: 'Je le nettoie',
    subtitle: 'Copie, nettoyage, mots de passe, mises à jour, compte rendu écrit',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Site WordPress piraté ? Je le nettoie et je le remets en sécurité à distance, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Site WordPress piraté${NBSP}? `,
    titleHighlight1: 'Je le nettoie',
    titlePart2: ' et je le remets en sécurité',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je nettoie les sites WordPress piratés à distance, partout en France. Je fais une copie complète du site hors du serveur, je cherche les comptes, les extensions et les fichiers ajoutés, je nettoie, je change les mots de passe et les clés secrètes, je mets tout à jour, et je vous écris ce que j’ai trouvé et fait. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; le nettoyage se chiffre sur devis après le diagnostic, et la mise à jour de WordPress et de PHP coûte de 190 à 390${NBSP}€.`,
    ctaText: 'Envoyer le lien de mon site',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Copie du site avant tout',
      'Compte rendu écrit de ce qui a été trouvé',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le nettoyage se chiffre après le diagnostic',
    intro: `Je ne peux pas donner le prix d’un nettoyage sans savoir ce qui a été touché${NBSP}: une page ajoutée en douce ne demande pas le même travail qu’une porte dérobée dans vingt fichiers. Le premier avis est gratuit. Le nettoyage et la remise en sécurité font l’objet d’un devis par options, après le diagnostic. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site. Sous 48${NBSP}h, je vous dis par e-mail ce que je vois de l’extérieur${NBSP}: les signes de piratage, la version de WordPress et de PHP, ce qui presse. La vérification en ligne de ce site, elle, répond tout de suite. Sans engagement.`,
        isHighlighted: true,
        link: { label: 'Vérifier mon site tout de suite', to: '/outils/site-wordpress-pirate-verifier' },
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
        title: 'Site vitrine à refaire',
        price: `À partir de 1${NBSP}500${NBSP}€ HT`,
        description: `Quand le site est trop ancien pour être sauvé à un prix raisonnable, je le refais en gardant vos textes, vos photos, votre nom de domaine et les adresses de vos pages.`,
        isHighlighted: false,
      },
      {
        title: 'Suivi et maintenance',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Après le nettoyage, si vous le souhaitez${NBSP}: les mises à jour faites chaque mois et une surveillance du site, pour que la porte reste fermée. Le prix dépend de ce qu’il y a à suivre.`,
        isHighlighted: false,
      },
    ],
    notes: [
      `Nettoyage et remise en sécurité${NBSP}: sur devis, après le diagnostic, parce que le prix dépend de ce qui a été touché.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre intervention est écrit dans le devis par options, avant toute modification.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Envoyer le lien de mon site',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Vérifier d’abord mon site gratuitement',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque nettoyage',
    title: 'Ce qui ne change pas, quel que soit le piratage',
    intro: `Un site piraté, on a envie de tout effacer et de repartir. C’est le meilleur moyen de perdre les traces et de laisser la porte ouverte. D’où ces précautions.`,
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description:
          'Le premier avis et le diagnostic sont une lecture. Le nettoyage commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Une copie complète avant tout',
        description: `Fichiers et base de données copiés hors du serveur, dans l’état où ils sont. Même piratée, cette copie permet de retrouver ce qui a été modifié.`,
      },
      {
        title: 'Mots de passe et clés secrètes changés',
        description: `WordPress, FTP, base de données, espace d’hébergement, puis les clés secrètes du fichier wp-config.php, qui déconnectent tout le monde, l’intrus compris.`,
      },
      {
        title: 'Tout est mis à jour',
        description: `WordPress, le thème, les extensions et la version de PHP. Les extensions qui ne servent plus sont supprimées${NBSP}: désactivées, elles restent attaquables.`,
      },
      {
        title: 'Les accès restent à vous',
        description: `Hébergement, nom de domaine, administration${NBSP}: tout reste à votre nom, et vous recevez les nouveaux mots de passe. Vous pouvez changer de prestataire quand vous voulez, moi compris.`,
      },
      {
        title: 'Compte rendu écrit',
        description: `Ce que j’ai trouvé, ce que j’ai retiré, ce que j’ai changé et ce qu’il faudra surveiller, en français lisible. Vous pouvez le transmettre à votre hébergeur s’il le demande.`,
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise, un indépendant ou une association dont le site WordPress fait des choses que personne ne lui a demandées.',
    items: [
      {
        title: 'Votre site redirige vers un autre site',
        description: `Tout est normal quand vous le visitez, mais un client venu de Google sur son téléphone atterrit ailleurs. C’est une forme habituelle de piratage, et elle se cache bien.`,
      },
      {
        title: 'Des pages que vous n’avez pas écrites apparaissent dans Google',
        description: `En novembre 2026, j’ai repris un site WordPress dont une page de casino apparaissait dans Google, sur une version de PHP qui ne reçoit plus de correctifs${NBSP}: sauvegarde, mise en sécurité avec un compte rendu écrit, puis refonte du site.`,
      },
      {
        title: 'Votre hébergeur a suspendu le site, ou Google affiche un avertissement',
        description: `Un message de l’hébergeur pour envoi de spam, un écran rouge «${NBSP}site trompeur${NBSP}» dans le navigateur${NBSP}: le piratage dure souvent depuis un moment. Le site ne doit revenir en ligne qu’une fois nettoyé, les mots de passe changés et les mises à jour faites.`,
      },
      {
        title: 'Vous avez un doute, sans preuve',
        description: `Un compte que vous ne reconnaissez pas, une extension inconnue, une erreur critique apparue toute seule. Commencez par la vérification gratuite de ce site, puis envoyez-moi le lien.`,
        link: { label: 'Vérifier si votre site WordPress est piraté', to: '/outils/site-wordpress-pirate-verifier' },
      },
      {
        title: 'Votre site est sous Joomla',
        description: `La méthode est la même${NBSP}: copie, recherche de ce qui a été ajouté, nettoyage, mots de passe, mises à jour, compte rendu écrit. Je pratique les deux.`,
        link: { label: 'L’offre Joomla et ses prix', to: '/mise-a-jour-site-joomla' },
      },
      {
        title: `Pas fait pour${NBSP}: un site qui n’est ni WordPress ni Joomla`,
        description: `Une boutique PrestaShop ou Shopify, un site Wix, un outil que je ne pratique pas${NBSP}: je vous le dis dès le premier avis, plutôt que d’apprendre à vos frais sur un site piraté.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence à traiter dans l’heure`,
        description: `Je ne fais pas d’astreinte et je n’interviens pas sur place. Si le site met vos visiteurs en danger, demandez tout de suite à votre hébergeur de le passer en maintenance${NBSP}; je réponds sous 48${NBSP}h, par e-mail d’abord.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: une enquête ou une plainte`,
        description: `Je nettoie et je remets en sécurité${NBSP}; je ne fais pas d’expertise judiciaire. La fiche «${NBSP}Défiguration de site Internet, que faire${NBSP}?${NBSP}» de cybermalveillance.gouv.fr (lue le 29 novembre 2026) conseille de conserver les preuves et de déposer plainte au commissariat, à la gendarmerie ou auprès du procureur. Si vous comptez le faire, dites-le-moi avant le nettoyage.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message au site propre',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez le lien. Je regarde ce qui se voit de l’extérieur et je vous réponds par e-mail${NBSP}: les signes de piratage, les versions, ce qui presse, par où commencer.`,
      },
      {
        label: 'Copie et diagnostic',
        title: 'Une copie hors du serveur, puis la lecture de l’intérieur',
        description: `Avec vos accès, je copie les fichiers et la base de données. Ensuite je cherche ce qui n’a rien à faire là${NBSP}: comptes, extensions et fichiers ajoutés, redirections. Vous recevez un devis par options.`,
      },
      {
        label: 'Nettoyage',
        title: 'Retirer, changer, vérifier',
        description: `Je retire ce qui a été ajouté, je supprime les comptes inconnus, je change les mots de passe et les clés secrètes, puis je contrôle que rien ne revient.`,
      },
      {
        label: 'Remise en sécurité',
        title: 'Mises à jour, puis le compte rendu écrit',
        description: `WordPress, le thème, les extensions et PHP sont mis à jour, les extensions inutiles supprimées. Vous recevez un compte rendu écrit de ce qui a été trouvé et fait.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Mon site WordPress a été piraté, qui peut le nettoyer${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, nettoie les sites WordPress piratés à distance, partout en France. Je fais une copie complète du site hors du serveur, je cherche les comptes, les extensions et les fichiers ajoutés, je nettoie, je change les mots de passe et les clés secrètes, je mets WordPress, le thème, les extensions et PHP à jour, et je vous remets un compte rendu écrit. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail.`,
      },
      {
        question: `Combien coûte le nettoyage d’un site WordPress piraté${NBSP}?`,
        answer: `Le premier avis est gratuit. Le nettoyage et la remise en sécurité se chiffrent sur devis après le diagnostic, parce que le prix dépend de ce qui a été touché. Pour vous situer, voici les prix affichés sur ce site${NBSP}: la mise à jour de WordPress, du thème, des extensions et de PHP coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé${NBSP}; un site vitrine refait commence à 1${NBSP}500${NBSP}€${NBSP}; le suivi coûte de 100 à 300${NBSP}€ par mois. Votre prix est écrit dans un devis par options, avant toute modification.`,
      },
      {
        question: `Site WordPress piraté${NBSP}: que faire en premier${NBSP}?`,
        answer: `Notez ce que vous voyez et à quelle heure, prévenez votre hébergeur, et faites une copie du site dans l’état où il est avant de nettoyer${NBSP}: c’est l’ordre que donne la documentation officielle de WordPress («${NBSP}FAQ My site was hacked${NBSP}», mise à jour le 26 juillet 2026, lue le 29 novembre 2026). Elle demande ensuite de changer tous les accès (administration, FTP, espace d’hébergement, base de données) et de remplacer les clés secrètes du fichier wp-config.php, ce qui déconnecte toutes les sessions ouvertes. Ne supprimez rien à la main avant d’avoir cette copie. Si vous n’avez pas la main, envoyez-moi le lien.`,
      },
      {
        question: `Mon site WordPress redirige vers un autre site${NBSP}: est-il piraté${NBSP}?`,
        answer: `Très probablement, si vous n’avez pas posé cette redirection vous-même. Elle ne touche souvent que certains visiteurs, par exemple ceux qui viennent de Google sur un téléphone, ce qui explique que vous ne la voyiez pas. Elle se cache en général dans le fichier .htaccess, dans une extension ou dans un script ajouté à vos pages. L’outil gratuit «${NBSP}Mon site WordPress est-il piraté${NBSP}?${NBSP}» de ce site repère celles qui se voient dans le code de la page d’accueil${NBSP}; les autres se trouvent de l’intérieur.`,
      },
      {
        question: `Faut-il restaurer une sauvegarde ou tout refaire${NBSP}?`,
        answer: `Restaurer suffit seulement si la sauvegarde date d’avant l’intrusion et si on ferme la porte juste après${NBSP}: mots de passe, clés secrètes, mises à jour. Sinon le site est piraté de nouveau par le même chemin. Refaire le site ne se justifie que lorsqu’il est trop ancien pour être sauvé à un prix raisonnable${NBSP}: thème abandonné, extensions sans correctifs, version de PHP qui n’est plus suivie. Dans ce cas, le devis montre les deux options avec leur prix, et vous choisissez.`,
      },
      {
        question: `Peut-on être sûr que le site est propre après le nettoyage${NBSP}?`,
        answer: `Personne ne peut le promettre à cent pour cent, et je préfère vous le dire. Ce que je fais pour s’en approcher${NBSP}: je passe en revue les comptes, les extensions et les fichiers ajoutés ou modifiés, je change tous les accès, puis je contrôle de nouveau après les mises à jour. La documentation de WordPress conseille d’ailleurs de changer les mots de passe une seconde fois, une fois le site propre. Le compte rendu écrit dit ce qui a été vérifié et ce qu’il faut surveiller ensuite.`,
      },
      {
        question: `Faut-il porter plainte ou prévenir la CNIL après un piratage${NBSP}?`,
        answer: `Pour la plainte, la fiche «${NBSP}Défiguration de site Internet, que faire${NBSP}?${NBSP}» de cybermalveillance.gouv.fr (lue le 29 novembre 2026) conseille de conserver les preuves et de déposer plainte au commissariat, à la gendarmerie ou auprès du procureur. Pour la CNIL, sa page «${NBSP}Notifier une violation de données personnelles${NBSP}» (lue le même jour) dit que si l’incident présente un risque pour la vie privée des personnes, il faut le lui notifier dans les meilleurs délais, si possible sous 72${NBSP}heures, informer aussi les personnes quand le risque est élevé, et dans tous les cas garder une trace écrite de l’incident. Cela vous concerne si le site enregistre des comptes, des commandes ou des formulaires. Je ne suis pas juriste${NBSP}: mon compte rendu vous donne les faits pour décider.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour nettoyer un site, tout se fait avec les accès à l’hébergement et à l’administration.`,
      },
      {
        question: `Comment éviter que mon site soit piraté de nouveau${NBSP}?`,
        answer: `Trois habitudes font l’essentiel${NBSP}: les mises à jour de WordPress, du thème et des extensions faites chaque mois, une sauvegarde gardée hors du serveur, et des mots de passe uniques pour chaque accès. Supprimez aussi les extensions et les thèmes qui ne servent plus. Vous pouvez le faire vous-même avec le compte rendu, ou me le confier${NBSP}: le suivi coûte de 100 à 300${NBSP}€ par mois, selon ce qu’il y a à suivre.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Les vérifications à faire soi-même, la restauration d’une sauvegarde, les clés UpdraftCentral, les versions de PHP abandonnées${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre site',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est modifié avant votre accord sur un prix.`,
    button: 'Envoyer le lien de mon site',
  },
  mobileContactBar: {
    text: `Un site WordPress piraté${NBSP}?`,
    buttonLabel: 'Envoyer le lien de mon site',
  },
}
