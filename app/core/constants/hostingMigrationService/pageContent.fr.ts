import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: RFC 1035 (TTL) and RFC 5321 (MX), see `HOSTING_MIGRATION_SERVICE_OFFICIAL_SOURCES`; prices come from the other service pages of the site, the migration itself is priced by quote.
export const HOSTING_MIGRATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Changer d’hébergeur sans coupure${NBSP}: qui peut migrer mon site${NBSP}?`,
    description: `Changer d’hébergeur sans coupure ni perte de mails${NBSP}? Léo Guillaume, freelance, migre votre site. Avis gratuit sous 48${NBSP}h, devis fixe, maintenance dès 100${NBSP}€/mois.`,
    serviceName: 'Changement d’hébergeur pour sites WordPress, Joomla et PHP, boîtes mail comprises',
  },
  breadcrumbLabel: 'Changer d’hébergeur',
  shareImage: {
    titleLines: ['Changer d’hébergeur ?', 'Je déménage votre site'],
    highlight: 'Je déménage votre site',
    subtitle: 'Site, base de données, nom de domaine et boîtes mail, sans coupure visible',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Changer d’hébergeur ? Léo Guillaume déménage votre site et vos boîtes mail à distance, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Vous voulez changer d’hébergeur${NBSP}? `,
    titleHighlight1: 'Je déménage votre site',
    titlePart2: ' et vos mails',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je déménage les sites d’un hébergeur à un autre à distance, partout en France. Je copie les fichiers et la base de données, j’installe le site chez le nouvel hébergeur, je le teste sur une adresse provisoire, puis je bascule le nom de domaine au bon moment, sans oublier vos boîtes mail. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; ensuite, le prix est écrit dans un devis fixe avant de commencer, parce qu’il dépend de la taille du site et du nombre de boîtes mail.`,
    ctaText: 'Envoyer le lien de mon site',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [`Premier avis gratuit sous 48${NBSP}h`, 'Site testé avant la bascule', 'Boîtes mail comprises'],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le déménagement se chiffre sur devis',
    intro: `Je n’affiche pas de prix unique pour un changement d’hébergeur${NBSP}: un site vitrine avec une adresse mail ne demande pas le même travail qu’une boutique avec dix boîtes à recopier. Le premier avis est gratuit${NBSP}; ensuite, le prix du déménagement est écrit dans un devis fixe, avant de commencer. Pour vous situer, voici les prix que j’affiche pour les interventions qui l’accompagnent souvent.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site, votre hébergeur actuel et celui que vous visez si vous l’avez choisi. Sous 48${NBSP}h, je vous dis par e-mail avec quoi le site est fait, où sont vos mails, ce qu’il faut déménager et dans quel ordre. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Mise à jour avant le déménagement',
        price: `De 190 à 390${NBSP}€ HT`,
        priceIncludingTax: `soit 228 à 468${NBSP}€ TTC`,
        description: `Un site ancien peut ne pas tourner sur la version de PHP du nouvel hébergeur. WordPress, le thème, les extensions et PHP mis à jour${NBSP}: 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Adresse professionnelle dans Gmail',
        price: `À partir de 90${NBSP}€ HT`,
        priceIncludingTax: `soit 108${NBSP}€ TTC`,
        description: `Si vous lisez vos mails dans Gmail, le déménagement est le bon moment pour régler ce point${NBSP}: transfert vers Gmail à partir de 90${NBSP}€, ou passage à Google Workspace à partir de 190${NBSP}€, et vos mails ne dépendent plus de l’hébergeur du site.`,
        isHighlighted: false,
        link: { label: 'L’offre adresse pro dans Gmail', to: '/adresse-mail-professionnelle-gmail' },
      },
      {
        title: 'Maintenance après le déménagement',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Mises à jour, sauvegardes, surveillance et corrections chaque mois chez le nouvel hébergeur, si vous ne voulez plus vous en occuper.`,
        isHighlighted: false,
        link: { label: 'L’offre maintenance et ses prix', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Changement d’hébergeur${NBSP}: sur devis après un premier avis gratuit, parce que le prix dépend de la taille du site et du nombre de boîtes mail. Le devis est fixe et écrit avant de commencer.`,
      `L’abonnement chez le nouvel hébergeur se paie à l’hébergeur, à votre nom. Pour un logiciel métier ou une application, la montée de version commence à 690${NBSP}€.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Envoyer le lien de mon site',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Tester d’abord mon site gratuitement',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque déménagement',
    title: 'Ce qui ne change pas, quel que soit l’hébergeur',
    intro: `Un déménagement raté, c’est un site qui disparaît ou des mails qui n’arrivent plus, souvent les deux. D’où ces précautions.`,
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description: 'Le premier avis est une lecture. Le déménagement commence quand vous avez dit oui au devis.',
      },
      {
        title: 'L’ancien site reste en place',
        description:
          'Je copie, je ne déplace pas. L’ancien hébergement est gardé quelques jours après la bascule, le temps de vérifier que tout marche chez le nouveau.',
      },
      {
        title: 'Testé avant la bascule',
        description: `Le site est d’abord ouvert chez le nouvel hébergeur sur une adresse provisoire. Pages, formulaires, administration, boutique${NBSP}: tout est vérifié avant que vos visiteurs y arrivent.`,
      },
      {
        title: 'Les boîtes mail d’abord',
        description:
          'Chaque adresse est listée avant de toucher au nom de domaine. Les boîtes sont recréées, leur contenu recopié, et les réglages SPF et DKIM refaits chez le nouvel hébergeur.',
      },
      {
        title: 'Tout reste à votre nom',
        description: `Nouvel hébergement, nom de domaine, accès${NBSP}: tout est à votre nom, payé par vous. Vous pouvez changer de prestataire quand vous voulez, moi compris.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Où est le site, où sont les mails, ce qui a changé dans le nom de domaine et quand résilier l’ancien hébergement, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise, un indépendant ou une association qui veut quitter son hébergeur (prix, pannes, support, version de PHP trop ancienne) sans perdre son site ni ses mails.',
    items: [
      {
        title: 'Un site WordPress, Joomla ou en PHP',
        description: `Le site est copié tel quel, fichiers et base de données, puis installé chez le nouvel hébergeur${NBSP}: o2switch, OVHcloud, IONOS, Hostinger, Infomaniak, LWS ou un autre. Le choix vous revient.`,
      },
      {
        title: 'Vos mails sont chez l’hébergeur du site',
        description: `C’est le point qui fait le plus de dégâts quand on l’oublie. Les mails de votre domaine arrivent chez le serveur indiqué par ses enregistrements MX. Si on bascule le domaine sans recréer les boîtes, les mails partent vers un serveur où elles n’existent pas.`,
        link: { label: 'L’offre adresse pro dans Gmail', to: '/adresse-mail-professionnelle-gmail' },
      },
      {
        title: 'Le nom de domaine reste où il est',
        description: `Changer d’hébergeur ne veut pas dire changer de bureau d’enregistrement. Le plus souvent, le nom de domaine reste chez celui qui l’enregistre aujourd’hui, et seuls ses réglages (les enregistrements DNS) sont modifiés pour pointer vers le nouvel hébergement.`,
      },
      {
        title: 'Un site trop ancien pour le nouvel hébergeur',
        description: `Le nouvel hébergeur ne propose pas toujours l’ancienne version de PHP de votre site. Un thème ou une extension ancienne peut alors casser le site à l’arrivée${NBSP}: le premier avis le dit, et la mise à jour se fait avant ou pendant le déménagement.`,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Vous partez à cause des pannes',
        description: `Avant de déménager, il vaut la peine de savoir si les coupures viennent de l’hébergeur ou du site lui-même. L’outil gratuit «${NBSP}Votre hébergeur est-il en panne${NBSP}?${NBSP}» de ce site affiche l’état annoncé par six hébergeurs.`,
        link: { label: `Voir si mon hébergeur est en${NBSP}panne`, to: '/outils/hebergeur-en-panne' },
      },
      {
        title: 'Après le déménagement, des mails en spam',
        description: `Si les réglages SPF, DKIM et DMARC ne suivent pas le changement de serveur, les mails envoyés depuis le nouvel hébergement peuvent être rejetés ou classés en spam. Je les refais dans le déménagement${NBSP}; le réglage seul a sa propre page.`,
        link: { label: 'L’offre mails en spam et ses prix', to: '/mails-en-spam-spf-dkim-dmarc' },
      },
      {
        title: `Pas fait pour${NBSP}: un site Wix, Shopify ou Jimdo`,
        description: `Ces sites ne se déménagent pas chez un autre hébergeur${NBSP}: ils n’existent que chez leur éditeur. Partir veut dire refaire le site ailleurs, ce qui est un autre travail${NBSP}; je vous le dis dès le premier avis.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: la garantie de zéro minute de coupure`,
        description: `Bien préparé, le changement ne se voit pas${NBSP}: l’ancien site répond tant que le nouveau n’a pas pris le relais. Mais la mise à jour des DNS prend quelques heures selon les réseaux, et je ne garantis pas zéro minute. Pas d’astreinte, pas de déplacement${NBSP}: e-mail d’abord, téléphone ensuite.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message au site chez le nouvel hébergeur',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez le lien du site et votre hébergeur actuel. Je regarde avec quoi le site est fait, où sont les mails et le nom de domaine, et je vous réponds par e-mail${NBSP}: ce qu’il faut déménager, dans quel ordre. Vous recevez ensuite un devis fixe.`,
      },
      {
        label: 'Copie et installation',
        title: 'Le site installé chez le nouvel hébergeur',
        description: `Je copie les fichiers et la base de données, j’installe le site sur le nouvel hébergement, je recrée les boîtes mail et je recopie leur contenu. Le site est testé sur une adresse provisoire.`,
      },
      {
        label: 'Bascule',
        title: 'Le TTL baissé, puis les DNS basculés',
        description: `Le TTL est la durée, en secondes, pendant laquelle les réseaux gardent en mémoire un réglage DNS (RFC${NBSP}1035). Je le baisse à l’avance, puis je fais pointer le site et les mails vers le nouvel hébergement, à une heure calme, et j’installe le certificat HTTPS.`,
      },
      {
        label: 'Vérification',
        title: 'Tout contrôlé, puis le compte rendu écrit',
        description: `Je vérifie le site, les formulaires, l’envoi et la réception des mails, et que plus rien n’arrive sur l’ancien serveur. Vous recevez un compte rendu écrit, avec le moment où vous pouvez résilier l’ancien hébergement.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Je veux changer d’hébergeur pour mon site internet sans coupure et sans perdre mes mails${NBSP}: qui peut s’en occuper${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, déménage les sites WordPress, Joomla et PHP d’un hébergeur à un autre, à distance, partout en France. Je copie le site et la base de données, je l’installe et le teste chez le nouvel hébergeur sur une adresse provisoire, je recrée vos boîtes mail et recopie leur contenu, puis je bascule les DNS au bon moment et je refais les réglages SPF et DKIM. L’ancien hébergement est gardé quelques jours. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail.`,
      },
      {
        question: `Combien coûte un changement d’hébergeur${NBSP}?`,
        answer: `Le premier avis est gratuit. Le déménagement se fait sur devis, parce que le prix dépend de la taille du site et du nombre de boîtes mail${NBSP}; le devis est fixe et écrit avant de commencer. Pour vous situer, voici les prix que j’affiche pour les interventions qui l’accompagnent souvent${NBSP}: la mise à jour de WordPress, du thème, des extensions et de PHP coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé${NBSP}; un logiciel métier ou une application commence à 690${NBSP}€${NBSP}; l’adresse professionnelle dans Gmail commence à 90${NBSP}€${NBSP}; la maintenance coûte de 100 à 300${NBSP}€ par mois. L’abonnement chez le nouvel hébergeur se paie à l’hébergeur. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Mon site va-t-il être coupé pendant le changement${NBSP}?`,
        answer: `Si tout est préparé, vos visiteurs ne voient pas de coupure${NBSP}: l’ancien site reste en ligne tant que les réseaux n’ont pas pris en compte le nouveau réglage, et le nouveau est déjà prêt et testé. Pendant quelques heures, certains visiteurs arrivent sur l’ancien serveur, d’autres sur le nouveau. Je ne garantis pas zéro minute, mais je bascule à une heure calme, après avoir baissé le TTL.`,
      },
      {
        question: `Vais-je perdre des mails${NBSP}?`,
        answer: `C’est tout l’objet de la préparation. Chaque adresse est listée, recréée chez le nouvel hébergeur et son contenu recopié avant de toucher aux enregistrements MX, qui disent à quel serveur livrer les mails de votre domaine. L’ancienne boîte est gardée quelques jours${NBSP}: un mail arrivé là pendant la bascule n’est pas perdu, je le récupère.`,
      },
      {
        question: `Faut-il aussi changer de nom de domaine ou de bureau d’enregistrement${NBSP}?`,
        answer: `Non. Votre adresse de site reste la même, et le nom de domaine peut rester chez celui qui l’enregistre aujourd’hui${NBSP}: on modifie seulement ses réglages DNS pour pointer vers le nouvel hébergement. Transférer aussi le domaine est possible, mais c’est une opération à part, que je ne fais pas en même temps pour ne pas tout changer d’un coup.`,
      },
      {
        question: `Quel hébergeur choisir${NBSP}?`,
        answer: `Celui qui vous convient${NBSP}: o2switch, OVHcloud, IONOS, Hostinger, Infomaniak, LWS et d’autres hébergent très bien un site vitrine ou une boutique. Je ne touche aucune commission d’un hébergeur. Au premier avis, je vous dis ce que votre site demande (version de PHP, place, nombre de boîtes mail), et vous comparez les offres en connaissance de cause.`,
      },
      {
        question: `Mon site est-il trop ancien pour être déménagé${NBSP}?`,
        answer: `Pas forcément, mais il peut ne pas tourner sur la version de PHP du nouvel hébergeur. Dans ce cas, la mise à jour de WordPress, du thème, des extensions et de PHP se fait d’abord sur une copie${NBSP}: 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé. Le premier avis vous dit si c’est nécessaire.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: tout se fait avec les accès à l’ancien et au nouvel hébergement, et au nom de domaine.`,
      },
      {
        question: `Quand puis-je résilier l’ancien hébergement${NBSP}?`,
        answer: `Pas tout de suite. J’attends que plus rien n’arrive sur l’ancien serveur, ni visites ni mails, et que vos boîtes soient bien recopiées. Le compte rendu vous dit à partir de quand résilier. Avant, gardez une sauvegarde complète de l’ancien site, rangée ailleurs que chez l’ancien hébergeur.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Hébergeurs qui arrêtent les anciennes versions de PHP, fin de PHP${NBSP}8.2, mails OVH et o2switch, passage à Google Workspace, sauvegardes${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre site',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis fixe, et rien n’est modifié avant votre accord sur un prix.`,
    button: 'Envoyer le lien de mon site',
  },
  mobileContactBar: {
    text: `Vous changez d’hébergeur${NBSP}?`,
    buttonLabel: 'Envoyer le lien de mon site',
  },
}
