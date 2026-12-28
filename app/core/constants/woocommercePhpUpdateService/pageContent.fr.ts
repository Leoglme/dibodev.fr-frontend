import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: php.net "Supported Versions", "Unsupported Branches" and the PHP 8.0 migration guide, the WooCommerce server requirements and outdated templates documentation, wordpress.org requirements (see `WOOCOMMERCE_PHP_UPDATE_SERVICE_OFFICIAL_SOURCES`); the prices come from the PHP update and maintenance offers of the site.
export const WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Combien coûte le passage de PHP${NBSP}7.4 à 8.3 sur WooCommerce${NBSP}?`,
    description: `Boutique WooCommerce en PHP${NBSP}7.4${NBSP}? Léo Guillaume (Dibodev) la passe en PHP${NBSP}8.3 à distance, sur une copie, pour 390${NBSP}€. Diagnostic gratuit sous 24${NBSP}h.`,
    serviceName: 'Mise à jour de PHP des boutiques WooCommerce, de PHP 7.4, 8.0, 8.1 ou 8.2 vers PHP 8.3 ou 8.4',
  },
  breadcrumbLabel: 'Mise à jour PHP d’une boutique WooCommerce',
  shareImage: {
    titleLines: ['Boutique WooCommerce en PHP 7.4 ?', 'Je la passe en PHP 8.3'],
    highlight: 'Je la passe en PHP 8.3',
    subtitle: '390 € la boutique, sur une copie, commande et paiement essayés',
    badge: 'Diagnostic gratuit sous 24 h',
    alt: 'Combien coûte le passage de PHP 7.4 à PHP 8.3 pour une boutique WooCommerce ? Léo Guillaume le fait à distance pour 390 €, diagnostic gratuit sous 24 h',
  },
  hero: {
    titlePart1: `Combien coûte le passage de PHP${NBSP}7.4 à PHP${NBSP}8.3 pour une `,
    titleHighlight1: 'boutique WooCommerce',
    titlePart2: `, et qui peut le faire${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je passe les boutiques WooCommerce de PHP${NBSP}7.4, 8.0, 8.1 ou 8.2 à PHP${NBSP}8.3 ou 8.4, à distance, partout en France. Pour une boutique, le prix est de 390${NBSP}€${NBSP}: je fais une copie complète, je mets à jour PHP, WordPress, WooCommerce, le thème et les extensions sur cette copie, j’essaie une commande, le paiement et les mails, puis on bascule à une heure creuse. Ça commence par un diagnostic gratuit sous 24${NBSP}h, par e-mail${NBSP}; si la boutique a des extensions ou un thème faits sur mesure, le prix exact est écrit dans un devis après ce diagnostic.`,
    ctaText: 'Envoyer le lien de ma boutique',
    secondaryCtaText: 'Voir le prix et ce qu’il comprend',
    reassurances: [`Diagnostic gratuit sous 24${NBSP}h`, 'Copie complète avant tout', 'Commande et paiement essayés'],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Prix',
    title: `Une boutique WooCommerce passée en PHP${NBSP}8.3${NBSP}: 390${NBSP}€`,
    intro: `Le diagnostic est gratuit. Pour une boutique faite avec des extensions toutes faites, gratuites ou achetées, le prix est fixe et annoncé avant de commencer${NBSP}: 390${NBSP}€, copie, essais et compte rendu compris. Quand la boutique a des extensions ou un thème écrits sur mesure pour vous, je dois d’abord lire ce code${NBSP}: le prix exact est alors écrit dans un devis après le diagnostic.`,
    cards: [
      {
        title: 'Diagnostic',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre boutique. Sous 24${NBSP}h, je vous dis par e-mail ce que je vois de l’extérieur${NBSP}: la version de PHP quand le serveur l’affiche, le thème, ce qui risque de bloquer, et si le prix de 390${NBSP}€ s’applique. Sans engagement.`,
        isHighlighted: false,
      },
      {
        title: 'Boutique WooCommerce',
        price: `390${NBSP}€ HT`,
        priceIncludingTax: `soit 468${NBSP}€ TTC`,
        description: `Copie complète hors du serveur, mise à jour de PHP, de WordPress, de WooCommerce, du thème et des extensions sur la copie, essais d’une commande, du paiement, de la livraison et des mails, bascule à une heure creuse, compte rendu écrit. Si une extension casse au passage, je la remets en état.`,
        isHighlighted: true,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Site WordPress sans boutique',
        price: `190${NBSP}€ HT`,
        priceIncludingTax: `soit 228${NBSP}€ TTC`,
        description: `Pour comparer${NBSP}: la même mise à jour sur un site vitrine WordPress, sans panier ni paiement en ligne. Ce n’est pas le prix d’une boutique.`,
        isHighlighted: false,
        link: { label: 'L’offre pour un vieux site WordPress', to: '/mise-a-jour-site-wordpress-ancien' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Mises à jour de WordPress, de WooCommerce, des extensions et de PHP chaque mois, sauvegardes vérifiées, surveillance, selon ce qu’il y a à suivre. Sans engagement de durée.',
        isHighlighted: false,
        link: { label: 'L’offre maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Extensions ou thème faits sur mesure, ou extension abandonnée sans équivalent${NBSP}: le prix exact est écrit dans un devis après le diagnostic, parce qu’il faut d’abord lire ce code.`,
      `Le site vitrine à 190${NBSP}€ n’est là que pour comparer${NBSP}: une boutique coûte 390${NBSP}€, parce qu’il faut essayer les commandes, le paiement et la livraison.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Envoyer le lien de ma boutique',
    highlightLabel: 'Le prix d’une boutique',
    toolLinkText: 'Vérifier d’abord la version de PHP de ma boutique',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque mise à jour',
    title: 'Ce qui ne change pas, quelle que soit la boutique',
    intro:
      'Une boutique, ce sont des commandes, des clients et des paiements. On ne change pas sa version de PHP en ligne en espérant que tout passe. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description: 'Le diagnostic est une lecture. La mise à jour commence quand vous avez dit oui au prix.',
      },
      {
        title: 'Une copie complète, et tout essayé dessus',
        description:
          'Fichiers et base de données copiés hors du serveur. PHP, WordPress, WooCommerce et les extensions passent d’abord sur cette copie, jamais directement sur la boutique en ligne.',
      },
      {
        title: 'Commande, paiement et mails essayés',
        description: `Une commande passée de bout en bout sur la copie${NBSP}: panier, frais de livraison, paiement en mode test quand votre solution de paiement le permet, mail de confirmation au client et à vous.`,
      },
      {
        title: 'La bascule à une heure creuse',
        description:
          'La boutique en ligne passe à la nouvelle version à l’heure convenue avec vous, quand vous vendez le moins, avec une nouvelle sauvegarde juste avant.',
      },
      {
        title: 'Les accès restent à vous',
        description: `Hébergement, nom de domaine, administration, licences des extensions achetées${NBSP}: tout reste à votre nom. Produits, clients et commandes aussi.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Versions avant et après, extensions mises à jour ou remplacées, ce qu’il faudra surveiller, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Un commerçant, un artisan ou une petite entreprise qui vend en ligne avec WooCommerce, dont la boutique a été faite il y a quelques années et qui n’a plus personne pour la mettre à jour.',
    items: [
      {
        title: `Une boutique encore en PHP${NBSP}7.4`,
        description: `D’après php.net (lu le 20${NBSP}décembre 2026), PHP${NBSP}7.4 ne reçoit plus aucun correctif depuis le 28${NBSP}novembre 2022. WooCommerce fonctionne encore avec, mais sa documentation précise que ces versions minimales ne reçoivent plus de mises à jour de sécurité, et recommande PHP${NBSP}8.3 ou plus.`,
      },
      {
        title: `Une boutique en PHP${NBSP}8.0 ou 8.1`,
        description: `PHP${NBSP}8.0 n’est plus corrigé depuis le 26${NBSP}novembre 2023, PHP${NBSP}8.1 depuis le 31${NBSP}décembre 2025 (php.net). Le passage en 8.3 se fait de la même façon, et au même prix, qu’en partant de la 7.4${NBSP}: copie, essais, bascule.`,
      },
      {
        title: `Une boutique en PHP${NBSP}8.2`,
        description: `D’après php.net, PHP${NBSP}8.2 ne reçoit plus de correctifs de sécurité après le 31${NBSP}décembre 2026. Quand l’hébergeur retire une ancienne version, la boutique passe sur une version plus récente, et une vieille extension peut alors l’arrêter. Mieux vaut le faire avant, sur une copie.`,
        link: { label: 'Le calendrier des fins de support', to: '/calendrier-fin-de-support-logiciels' },
      },
      {
        title: 'Extensions de paiement et de livraison',
        description: `Ce sont elles qui comptent le plus${NBSP}: le module de votre banque, Stripe ou PayPal, le calcul des frais de port, les points relais. Je vérifie que chacune existe dans une version à jour, puis j’essaie un paiement et une livraison sur la copie.`,
      },
      {
        title: 'Le thème et ses modèles de pages',
        description: `Un thème peut remplacer des modèles de pages de WooCommerce (panier, commande, compte client). Quand ces copies sont anciennes, le rapport d’état du système de WooCommerce les signale comme dépassées (documentation lue le 20${NBSP}décembre 2026)${NBSP}: je les relève sur la copie.`,
      },
      {
        title: 'Des extensions abandonnées',
        description: `Une extension que son auteur ne met plus à jour peut appeler une fonction retirée de PHP, comme create_function() ou each(), supprimées en PHP${NBSP}8.0 d’après php.net. La page s’arrête alors sur une erreur. Je cherche un équivalent maintenu avant de toucher à la boutique en ligne.`,
      },
      {
        title: `Pas fait pour${NBSP}: une boutique Shopify ou Wix`,
        description: `Sur ces plateformes, c’est l’éditeur qui gère les serveurs et leurs mises à jour${NBSP}: il n’y a rien à mettre à jour de votre côté. Cette page concerne les boutiques WooCommerce installées chez un hébergeur.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence à traiter dans l’heure`,
        description: `Je ne fais pas d’astreinte et je n’interviens pas sur place. Je réponds sous 24${NBSP}h, par e-mail d’abord, par téléphone ensuite.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message à la boutique à jour',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant votre accord sur un prix.',
    steps: [
      {
        label: 'Diagnostic',
        title: `Gratuit, sous 24${NBSP}h`,
        description: `Vous m’envoyez le lien de la boutique. Je regarde ce qui se voit de l’extérieur et je vous réponds par e-mail${NBSP}: version de PHP quand elle s’affiche, thème, ce qui risque de bloquer, et le prix.`,
      },
      {
        label: 'Copie et inventaire',
        title: 'Une copie complète, puis la liste de ce qui bloque',
        description: `Avec vos accès, je copie les fichiers et la base de données. Sur la copie, je liste chaque extension, le thème et ses modèles de pages, et je repère ce qui ne suit pas PHP${NBSP}8.3.`,
      },
      {
        label: 'Mise à jour sur la copie',
        title: 'Tout mis à jour, puis les essais',
        description: `PHP, WordPress, WooCommerce, le thème et les extensions, dans le bon ordre. Puis les essais${NBSP}: une commande de bout en bout, le paiement, la livraison, les mails, l’administration.`,
      },
      {
        label: 'Bascule',
        title: 'La boutique à jour en ligne, puis le compte rendu',
        description:
          'La bascule se fait à l’heure creuse convenue avec vous, avec une nouvelle sauvegarde juste avant. Je vérifie la boutique en ligne, puis vous recevez un compte rendu écrit.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Combien coûte le passage de PHP${NBSP}7.4 à PHP${NBSP}8.3 pour une boutique WooCommerce, et qui peut le faire${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, fait ce passage à distance, partout en France, pour 390${NBSP}€ par boutique WooCommerce. Le prix comprend la copie complète de la boutique, la mise à jour de PHP, de WordPress, de WooCommerce, du thème et des extensions sur la copie, les essais de commande, de paiement et de mails, la bascule à une heure creuse et un compte rendu écrit. Quand la boutique a des extensions ou un thème faits sur mesure, le prix exact est écrit dans un devis après le diagnostic. Le diagnostic est gratuit, sous 24${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Ma boutique WooCommerce est en PHP${NBSP}8.0, 8.1 ou 8.2${NBSP}: faut-il aussi la mettre à jour${NBSP}?`,
        answer: `Oui. D’après php.net (lu le 20${NBSP}décembre 2026), PHP${NBSP}8.0 n’est plus corrigé depuis le 26${NBSP}novembre 2023, PHP${NBSP}8.1 depuis le 31${NBSP}décembre 2025, et PHP${NBSP}8.2 ne reçoit plus de correctifs de sécurité après le 31${NBSP}décembre 2026. Léo Guillaume (Dibodev) fait ce passage de la même façon qu’en partant de la 7.4${NBSP}: copie, mise à jour sur la copie, essais de commande et de paiement, bascule. Le prix est le même, 390${NBSP}€ pour une boutique.`,
      },
      {
        question: `Faut-il passer en PHP${NBSP}8.3 ou directement en PHP${NBSP}8.4${NBSP}?`,
        answer: `La documentation de WooCommerce (lue le 20${NBSP}décembre 2026) recommande PHP${NBSP}8.3 ou plus et indique que WooCommerce est testé jusqu’à PHP${NBSP}8.4. D’après php.net, PHP${NBSP}8.3 reçoit des correctifs de sécurité jusqu’au 31${NBSP}décembre 2027, et PHP${NBSP}8.4 jusqu’au 31${NBSP}décembre 2028. PHP${NBSP}8.5 et PHP${NBSP}8.6 existent aussi, mais la documentation de WooCommerce ne les donne pas encore comme testés. Je vise la 8.4 quand toutes vos extensions fonctionnent avec, sinon la 8.3. Le diagnostic vous dit laquelle est réaliste pour votre boutique.`,
      },
      {
        question: `Qu’est-ce qui casse le plus souvent quand on change la version de PHP d’une boutique WooCommerce${NBSP}?`,
        answer: `Trois endroits sont à regarder en premier${NBSP}: les extensions de paiement et de livraison, parce qu’elles parlent à votre banque et à vos transporteurs${NBSP}; le thème, quand il remplace des modèles de pages de WooCommerce${NBSP}; et les extensions que leur auteur ne met plus à jour. Une extension abandonnée peut appeler une fonction retirée de PHP, comme create_function() ou each(), supprimées en PHP${NBSP}8.0 d’après php.net${NBSP}: la page s’arrête alors sur une erreur. C’est pour ça que je liste tout sur une copie, et que j’essaie une commande et un paiement, avant de toucher à la boutique en ligne.`,
      },
      {
        question: `Ma boutique sera-t-elle fermée pendant la mise à jour${NBSP}?`,
        answer: `Non pendant la préparation, qui se fait sur une copie${NBSP}: la boutique en ligne continue de vendre. La bascule se fait à l’heure creuse convenue avec vous, en dehors de vos heures de vente, avec une nouvelle sauvegarde juste avant. Si un souci apparaît malgré les essais, on revient à cette sauvegarde.`,
      },
      {
        question: `Peut-on simplement changer la version de PHP dans l’espace client de l’hébergeur${NBSP}?`,
        answer: `Chez beaucoup d’hébergeurs, c’est un simple réglage. Mais sur une boutique restée en PHP${NBSP}7.4, WordPress, WooCommerce et les extensions sont en général anciens eux aussi, et un seul élément qui ne suit pas peut arrêter la boutique ou le paiement, directement en ligne. Si c’est déjà fait et que la boutique est cassée, revenir à la version d’avant, quand l’hébergeur le permet encore, peut la remettre en ligne le temps de faire la mise à jour proprement, sur une copie.`,
      },
      {
        question: `De quels accès avez-vous besoin${NBSP}?`,
        answer: `Un compte administrateur WordPress et un accès à l’hébergement (fichiers et base de données), pour la copie et la version de PHP. Pour une extension achetée, sa clé de licence ou le compte avec lequel elle a été achetée permet de la mettre à jour. Si c’est votre ancien prestataire qui détient ces accès, votre hébergeur peut vous les redonner. Vous retirez mes accès à la fin.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: tout se fait avec les accès à l’hébergement et à l’administration de la boutique.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Fin de PHP${NBSP}8.2, hébergeur qui arrête les anciennes versions, faille d’octobre 2026, PHP${NBSP}8.6, site WordPress piraté${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre boutique',
    description: `Diagnostic gratuit sous 24${NBSP}h, par e-mail, avec le prix. Rien n’est modifié avant votre accord.`,
    button: 'Envoyer le lien de ma boutique',
  },
  mobileContactBar: {
    text: `Boutique WooCommerce en PHP${NBSP}7.4${NBSP}?`,
    buttonLabel: 'Envoyer le lien de ma boutique',
  },
}
