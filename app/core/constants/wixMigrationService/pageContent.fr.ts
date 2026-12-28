import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: the Wix help center on exports, backups, domains and plan cancellation, Google Search Central on site moves and 301 redirects (see `WIX_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the showcase website, trade website and maintenance offers of the site.
export const WIX_MIGRATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut refaire mon site Wix sans perdre le référencement${NBSP}?`,
    description: `Site Wix trop limité${NBSP}? Léo Guillaume (Dibodev) le refait ailleurs et redirige chaque ancienne adresse. Site sur mesure dès 1${NBSP}500${NBSP}€, sur modèle 290${NBSP}€.`,
    serviceName:
      'Refonte d’un site Wix devenu trop limité en site indépendant, avec reprise des contenus et redirection des anciennes adresses',
  },
  breadcrumbLabel: 'Quitter Wix',
  shareImage: {
    titleLines: ['Votre site Wix est trop limité ?', 'Je le refais ailleurs'],
    highlight: 'Je le refais ailleurs',
    subtitle: 'Contenus repris, anciennes adresses redirigées, nom de domaine gardé',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Votre site Wix est trop limité ? Léo Guillaume le refait ailleurs et redirige chaque ancienne adresse, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Mon site Wix est trop limité${NBSP}: qui peut le refaire `,
    titleHighlight1: 'sans perdre mon référencement',
    titlePart2: `, et combien ça coûte${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je refais ailleurs, à distance, partout en France, les sites Wix devenus trop limités. Un site Wix ne se déménage pas chez un autre hébergeur${NBSP}: on le refait. Je relève toutes les adresses de vos pages, je reprends vos contenus, je redirige chaque ancienne adresse vers la page qui la remplace, et votre nom de domaine reste à vous. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; un site vitrine sur mesure commence à 1${NBSP}500${NBSP}€, prix exact écrit dans un devis après un premier échange.`,
    ctaText: 'Décrire mon site Wix',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Chaque ancienne adresse redirigée',
      'Votre nom de domaine reste à vous',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce que contient votre site',
    intro: `Je ne peux pas chiffrer un nouveau site sans avoir vu l’ancien${NBSP}: tout dépend du nombre de pages, des articles et des produits à reprendre, et des fonctions à ajouter. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site Wix et ce qui vous manque. Sous 48${NBSP}h, je vous dis par e-mail ce qu’il faut reprendre, ce que deviennent vos adresses et votre nom de domaine, et si rester sur Wix ne serait pas plus simple. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Site vitrine sur mesure',
        price: `À partir de 1${NBSP}500${NBSP}€ HT`,
        description: `Un site de quelques pages, rapide, que vous mettez à jour vous-même${NBSP}: vos contenus repris, chaque ancienne adresse redirigée, le code à vous. Le prix exact est écrit dans un devis, après un premier échange.`,
        isHighlighted: false,
        link: { label: 'Le baromètre des prix d’un site internet', to: '/prix-site-internet' },
      },
      {
        title: 'Site sur modèle, par métier',
        price: `290${NBSP}€ HT`,
        priceIncludingTax: `soit 348${NBSP}€ TTC`,
        description: `Payé une seule fois, nom de domaine et hébergement compris, en ligne sous 48${NBSP}h. Vous changez vos textes, vos photos et vos prix depuis un éditeur simple. Un modèle par métier, et un modèle qui convient à tous les autres.`,
        isHighlighted: false,
        link: { label: 'Les sites par métier', to: '/site-internet-par-metier' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Pour un site sur mesure${NBSP}: hébergement, sauvegardes, mises à jour et petites évolutions, selon le site. Elle est facultative${NBSP}: le site reste à vous, avec ou sans maintenance.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Si votre site Wix vous convient et qu’un seul détail vous gêne, je vous le dirai au premier avis${NBSP}: vous n’avez pas forcément besoin de le refaire.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre site est écrit dans le devis par options, après un premier échange. Le site sur modèle n’a pas de maintenance mensuelle.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mon site Wix',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Tester d’abord mon site gratuitement',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque reprise',
    title: 'Ce qui ne change pas, quel que soit le site',
    intro:
      'Changer de plateforme, c’est le moment où un site perd le plus facilement des pages, des visites ou des e-mails. Ces points sont dans chaque reprise, et rien n’est construit avant votre accord sur un prix.',
    items: [
      {
        title: 'Toutes vos adresses relevées avant de commencer',
        description: `Je relève l’adresse de chaque page${NBSP}: pages, articles de blog, fiches produits. Si votre site est relié à Google Search Console, j’y regarde aussi les pages qui reçoivent des visites depuis Google, pour n’en oublier aucune.`,
      },
      {
        title: 'Vos contenus repris page par page',
        description: `Textes, photos, articles et produits passent sur le nouveau site. D’après l’aide de Wix (lue le 20${NBSP}décembre 2026), les articles du blog ne s’exportent pas vers une autre plateforme${NBSP}: je les reprends un par un. Les produits (sauf les produits numériques) et les collections du CMS, eux, s’exportent en fichier CSV.`,
      },
      {
        title: 'Chaque ancienne adresse redirigée vers sa nouvelle page',
        description: `Une redirection permanente (301) envoie chaque ancienne adresse vers la page qui la remplace, pas toutes vers l’accueil. C’est ce que recommande Google (pages lues le 20${NBSP}décembre 2026), avec des redirections gardées au moins un an.`,
      },
      {
        title: 'Votre nom de domaine reste à vous',
        description:
          'S’il a été acheté chez Wix, on peut le relier au nouveau site sans le transférer, ou le transférer chez un autre bureau d’enregistrement. En cas de transfert, ses enregistrements, dont ceux de vos e-mails, sont relevés avant et recréés chez le nouveau.',
      },
      {
        title: 'Le site Wix reste en ligne jusqu’à la bascule',
        description: `Le nouveau site est construit et vérifié sur une adresse provisoire, pendant que votre site Wix reste en ligne. D’après Wix, la modification du nom de domaine peut prendre jusqu’à 48${NBSP}h${NBSP}: pendant ce temps, certains visiteurs voient encore l’ancien site, puis tous voient le nouveau. Vous ne résiliez votre forfait Wix qu’après.`,
      },
      {
        title: 'Le code, les accès et un compte rendu écrit',
        description:
          'Le code est rangé dans un dépôt à votre nom, comme l’hébergement et le nom de domaine. Le compte rendu liste les redirections, ce qui a été repris et ce qu’il reste à résilier chez Wix.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Un artisan, un commerçant, un indépendant ou une association dont le site, sur Wix ou ailleurs, ne suffit plus.',
    items: [
      {
        title: 'Il vous manque une fonction, et votre forfait ne la permet pas',
        description: `Un devis en ligne calculé avec vos prix, une réservation reliée à votre agenda, un espace client, un lien avec votre logiciel de gestion${NBSP}: quand votre forfait ou l’éditeur ne le permet pas, un site sur mesure le peut.`,
      },
      {
        title: 'Vous voulez un site à vous, que vous modifiez vous-même',
        description: `D’après l’aide de Wix (lue le 20${NBSP}décembre 2026), un site Wix ne peut être hébergé que sur les serveurs de Wix, et il n’est pas possible d’en garder une sauvegarde hors de Wix. Le code d’un site sur mesure est à votre nom, et le site peut avoir un éditeur de contenu${NBSP}: sur le site d’A2M Ôrizon Solution, la cliente met à jour les textes, les images et les articles sans aide technique.`,
        link: { label: 'La fiche projet A2M Ôrizon Solution', to: '/project/a2m-orizon-solution' },
      },
      {
        title: 'Un artisan qui hésite entre Wix et un freelance',
        description: `Le baromètre des prix de ce site compare, sur trois ans, un abonnement et un site payé une fois. Chez moi, le site sur modèle coûte 290${NBSP}€ une seule fois, nom de domaine et hébergement compris${NBSP}; le site sur mesure commence à 1${NBSP}500${NBSP}€. La bonne question${NBSP}: qui modifiera le site, et à quelle fréquence${NBSP}?`,
        link: { label: 'Le baromètre des prix d’un site internet', to: '/prix-site-internet' },
      },
      {
        title: 'Un vieux site qui s’affiche mal sur téléphone',
        description: `Texte minuscule, boutons trop petits, page qu’il faut agrandir avec les doigts${NBSP}: l’outil gratuit «${NBSP}Tester mon site internet${NBSP}» vérifie, entre autres, si votre site est prévu pour l’affichage sur téléphone. Le site refait l’est dès le départ.`,
        link: { label: 'Tester mon site gratuitement', to: '/outils/tester-mon-site' },
      },
      {
        title: 'Un site sur Jimdo, Squarespace ou un autre créateur',
        description: `La méthode est la même${NBSP}: relever les adresses, reprendre les contenus, rediriger chaque ancienne adresse, garder le nom de domaine.`,
      },
      {
        title: 'Un vieux site WordPress ou Joomla',
        description: `Il n’est pas forcément à refaire${NBSP}: une mise à jour suffit parfois. Je vous le dis au premier avis${NBSP}; la remise à jour a sa propre page.`,
        link: { label: 'L’offre pour remettre à jour un vieux WordPress', to: '/mise-a-jour-site-wordpress-ancien' },
      },
      {
        title: `Pas fait pour${NBSP}: un site Wix qui vous convient`,
        description: `Si vous modifiez souvent votre site vous-même, que ses fonctions vous suffisent et que l’abonnement ne vous gêne pas, gardez-le. Je vous le dirai au premier avis plutôt que de vous vendre un site.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: la garantie de garder chaque place dans Google`,
        description: `D’après Google (lu le 20${NBSP}décembre 2026), un changement d’adresses entraîne des variations temporaires du classement, et Google peut mettre quelques semaines à afficher les nouvelles adresses. Je fais ce que Google recommande pour limiter la perte, mais je ne garantis pas les places.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre site Wix au nouveau site',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est construit avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez le lien de votre site Wix et ce qui vous manque. Je vous réponds par e-mail${NBSP}: ce qu’il faut reprendre, ce que devient votre nom de domaine, un ordre de prix, ou le conseil de rester sur Wix.`,
      },
      {
        label: 'Inventaire et devis',
        title: 'Chaque adresse relevée, chaque ligne chiffrée',
        description: `Je relève toutes les adresses du site et ce qu’il faut reprendre. Vous recevez un devis par options${NBSP}: ce qui est indispensable, ce qui peut attendre, ce qui serait un plus.`,
      },
      {
        label: 'Construction',
        title: 'Le nouveau site, sur une adresse provisoire',
        description:
          'Je construis le site et je reprends vos contenus. Vous le voyez et le validez sur une adresse provisoire, pendant que votre site Wix reste en ligne.',
      },
      {
        label: 'Bascule',
        title: 'Le nom de domaine relié, les redirections vérifiées',
        description:
          'Je relie votre nom de domaine au nouveau site, je vérifie les redirections une par une et je déclare le plan du site dans Google Search Console. Vous recevez le compte rendu écrit, et vous résiliez Wix quand tout est vérifié.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Mon site Wix est trop limité${NBSP}: qui peut le refaire sans perdre mon référencement${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, refait les sites Wix ailleurs, à distance, partout en France. Je relève toutes les adresses de votre site, je reprends vos contenus, je redirige chaque ancienne adresse vers la page qui la remplace, et votre nom de domaine reste à vous. Je ne garantis pas chaque place dans Google, mais je fais ce que Google recommande pour limiter la perte. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail${NBSP}; un site vitrine sur mesure commence à 1${NBSP}500${NBSP}€.`,
      },
      {
        question: `Combien coûte la refonte d’un site Wix${NBSP}?`,
        answer: `Le premier avis est gratuit. Un site vitrine sur mesure commence à 1${NBSP}500${NBSP}€, avec le prix exact écrit dans un devis après un premier échange, parce qu’il dépend du nombre de pages, d’articles et de produits à reprendre. Pour le petit site d’un artisan ou d’un commerçant, le site sur modèle coûte 290${NBSP}€ une seule fois, nom de domaine et hébergement compris, en ligne sous 48${NBSP}h. La maintenance d’un site sur mesure est facultative et coûte de 100 à 300${NBSP}€ par mois. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Wix ou un site fait par un freelance${NBSP}: que choisir pour un artisan${NBSP}?`,
        answer: `Wix convient si vous voulez modifier votre site souvent vous-même, que ses fonctions vous suffisent et que l’abonnement ne vous gêne pas. Un site fait par un freelance se paie à sa création, et un site sur mesure peut faire ce dont votre métier a besoin, comme un devis ou une réservation en ligne. Chez Léo Guillaume (Dibodev), vous restez propriétaire du site et du nom de domaine${NBSP}: le site sur modèle coûte 290${NBSP}€ une seule fois, nom de domaine et hébergement compris, et le site sur mesure commence à 1${NBSP}500${NBSP}€. Le baromètre des prix de ce site compare les deux sur trois ans.`,
      },
      {
        question: `Que peut-on récupérer d’un site Wix${NBSP}?`,
        answer: `Vos contenus${NBSP}: textes, photos, pages, articles et produits, que je reprends sur le nouveau site. D’après l’aide de Wix (lue le 20${NBSP}décembre 2026), le site lui-même ne peut pas être hébergé ailleurs et les articles du blog ne s’exportent pas vers une autre plateforme${NBSP}; les produits (sauf les produits numériques), les collections du CMS et les contacts s’exportent en fichier CSV, les contacts par le propriétaire du site. Les articles sont donc repris un par un, et le reste importé à partir de ces fichiers.`,
      },
      {
        question: `Vais-je perdre mon référencement en quittant Wix${NBSP}?`,
        answer: `Le risque vient surtout des anciennes adresses qui ne mènent plus nulle part, et il se prépare. D’après Google (lu le 20${NBSP}décembre 2026), chaque ancienne adresse doit être redirigée vers la nouvelle page qui lui correspond, par une redirection permanente côté serveur gardée au moins un an, et il faut s’attendre à des variations temporaires du classement, parfois pendant quelques semaines. Je le fais adresse par adresse, sans garantir chaque place, puis je vérifie dans Search Console que Google suit les nouvelles adresses.`,
      },
      {
        question: `Que devient mon nom de domaine acheté chez Wix${NBSP}?`,
        answer: `Il reste à vous. D’après l’aide de Wix (lue le 20${NBSP}décembre 2026), on peut le relier à un site hébergé ailleurs en modifiant ses enregistrements dans Wix, sans transfert, ou le transférer${NBSP}: le transfert prend en général jusqu’à 7${NBSP}jours, et il n’est pas possible dans les 60${NBSP}jours qui suivent l’achat du domaine, un changement de titulaire ou un précédent transfert. Résilier le forfait du site ne résilie ni le domaine, ni la messagerie, ni les applications, qui se résilient à part${NBSP}; une fois le forfait terminé, le site Wix reste en ligne sur une adresse gratuite de Wix, avec des publicités, tant qu’il n’est pas dépublié.`,
      },
      {
        question: `Qui peut refaire mon vieux site pour qu’il s’affiche bien sur téléphone${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, refait les vieux sites, sur Wix ou ailleurs, pour qu’ils s’affichent bien sur téléphone, à distance, partout en France. Je reprends vos textes et vos photos, je garde votre nom de domaine et je redirige chaque ancienne adresse${NBSP}; un site vitrine sur mesure commence à 1${NBSP}500${NBSP}€. Avant de décider, l’outil gratuit «${NBSP}Tester mon site internet${NBSP}» vérifie, entre autres, si votre site est prévu pour l’affichage sur téléphone. Et si c’est un vieux WordPress, une mise à jour suffit parfois${NBSP}: je vous le dis au premier avis.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour refaire un site, il me faut vos contenus et l’accès à votre nom de domaine, et tout se fait à distance.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Site d’artisan qui attire des clients, site vitrine ou outil sur mesure, aides pour financer un site, mises à jour de Google, être cité par ChatGPT${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre site Wix',
    description: `Son lien, ce qui vous manque, et ce que vous voulez garder. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est construit avant votre accord sur un prix.`,
    button: 'Décrire mon site Wix',
  },
  mobileContactBar: {
    text: `Votre site Wix est trop limité${NBSP}?`,
    buttonLabel: 'Décrire mon site',
  },
}
