import type { DibodevFrenchSalesDates2027PageContent } from '~/core/types/DibodevFrenchSalesDates2027Page'
import {
  SALES_DATES_SOURCE,
  SALES_REFERENCE_PRICE_SOURCE,
  SALES_RULES_SOURCE,
  SALES_STOCK_SOURCE,
  SALES_TERRITORIES_SOURCE,
  SALES_TERRITORY_RULES_SOURCE,
} from '~/core/constants/frenchSalesDates2027/pageShared'
import { NBSP } from '~/core/constants/typography'

/** French content of the 2027 sales page; official pages read on 28 December 2026. */
export const FRENCH_SALES_DATES_2027_PAGE_CONTENT_FR: DibodevFrenchSalesDates2027PageContent = {
  meta: {
    title: `Soldes hiver 2027 et été 2027${NBSP}: quelles sont les dates${NBSP}?`,
    description: `Soldes d’hiver 2027 du 6${NBSP}janvier au 9${NBSP}février, soldes d’été dès le 23${NBSP}juin. Dates par département et règles pour votre boutique en ligne.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Dates et règles des soldes d’hiver et d’été 2027 en France, pour les commerçants',
  },
  breadcrumbLabel: 'Soldes 2027',
  hero: {
    titlePart1: `Soldes 2027${NBSP}: `,
    titleHighlight: 'les dates d’hiver et d’été',
    titlePart2: '',
    description: `Les soldes d’hiver vont du mercredi 6${NBSP}janvier, 8${NBSP}h, au mardi 9${NBSP}février 2027. D’après la règle officielle, les soldes d’été iront du mercredi 23${NBSP}juin au mardi 20${NBSP}juillet.\n\nCette page est faite pour les commerçants${NBSP}: les dates par département, les règles à respecter et les points à vérifier sur votre boutique en ligne.`,
    cta: 'Voir les dates',
    ctaSecondary: 'Télécharger le calendrier 2027',
    reassurances: [
      `Dates vérifiées le 28${NBSP}décembre 2026`,
      'Sources officielles en lien',
      'Boutiques en ligne comprises',
    ],
    stats: [
      { value: `6${NBSP}janvier`, label: `début des soldes d’hiver, à 8${NBSP}h` },
      { value: `9${NBSP}février`, label: 'fin des soldes d’hiver' },
      { value: `23${NBSP}juin`, label: 'début des soldes d’été' },
    ],
  },
  weekCountTemplate: `{count}${NBSP}semaines`,
  nationalPeriods: {
    eyebrow: 'Les dates',
    title: 'Les deux périodes de soldes en 2027',
    intro: 'Ces dates valent pour la plupart des départements et pour toutes les boutiques en ligne.',
    seasonColumnLabel: 'Soldes',
    startColumnLabel: 'Début en 2027',
    endColumnLabel: 'Fin, jour compris',
    durationColumnLabel: 'Durée',
    openingTimeNote: `À 8${NBSP}h`,
    items: {
      winter: { name: 'Soldes d’hiver', durationNote: 'Une semaine de plus que d’habitude' },
      summer: { name: 'Soldes d’été', durationNote: 'Dates calculées d’après la règle officielle' },
    },
    callout: {
      emphasizedIntro: `La fin est le 9${NBSP}février, pas le 2${NBSP}:`,
      text: `un arrêté du 22${NBSP}décembre 2026 a prolongé les soldes d’hiver 2027 d’une semaine, à titre exceptionnel. Les calendriers écrits avant cette date affichent encore le 2${NBSP}février.`,
      footnote: `Pour l’été, Service Public n’affiche pas encore les dates 2027. La règle dit${NBSP}: dernier mercredi de juin, ou le mercredi d’avant s’il tombe après le 28. En 2027, le dernier mercredi est le 30, donc les soldes commencent le 23. La fin peut changer${NBSP}: un arrêté peut prolonger la période, comme cet hiver.`,
    },
  },
  territories: {
    eyebrow: 'Départements et outre-mer',
    title: 'Où les dates des soldes 2027 sont différentes',
    intro: 'Ces dates concernent les magasins. Une boutique en ligne suit toujours les dates nationales.',
    nameColumnLabel: 'Territoire',
    winterColumnLabel: 'Soldes d’hiver 2027',
    summerColumnLabel: 'Soldes d’été 2027',
    nationalDatesLabel: 'Dates nationales',
    publishedDatesNoteTemplate: `{count}${NBSP}semaines, dates officielles`,
    calculatedDatesNoteTemplate: `{count}${NBSP}semaines, dates calculées`,
    items: {
      lorraine: 'Meurthe-et-Moselle (54), Meuse (55), Moselle (57) et Vosges (88)',
      corsica: 'Corse (2A et 2B)',
      guadeloupe: 'Guadeloupe (971)',
      martinique: 'Martinique (972)',
      reunion: 'La Réunion (974)',
      saintPierreAndMiquelon: 'Saint-Pierre-et-Miquelon (975)',
      saintBarthelemyAndSaintMartin: 'Saint-Barthélemy (977) et Saint-Martin (978)',
    },
    callout: {
      emphasizedIntro: `Ce qui est officiel et ce qui est calculé${NBSP}:`,
      text: `les dates marquées «${NBSP}dates officielles${NBSP}» sont publiées par le ministère de l’Économie, du premier au dernier jour. Les autres dates d’été sont calculées d’après l’annexe de l’arrêté du 27${NBSP}mai 2019, qui fixe le premier jour dans chaque territoire. L’administration ne les affiche pas encore.`,
      footnote: `À La Réunion, les soldes d’été passent avant ceux d’hiver, et ce sont eux qui sont prolongés. La Guyane et Mayotte ne sont pas dans cette annexe${NBSP}: les dates nationales s’y appliquent.`,
    },
  },
  rules: {
    eyebrow: 'Les règles',
    title: 'Ce qu’une boutique doit respecter pendant les soldes',
    intro: 'Les mêmes règles valent en magasin et en ligne. Voici ce qu’elles changent sur votre site.',
    nameColumnLabel: 'Sujet',
    ruleColumnLabel: 'La règle',
    onlineShopColumnLabel: 'Sur votre boutique en ligne',
    items: {
      openingTime: {
        name: 'Dates et heure',
        rule: `Les soldes commencent à 8${NBSP}h le premier jour. Le mot «${NBSP}soldes${NBSP}» est interdit en dehors des périodes officielles.`,
        onlineShop: `Dates nationales, où que soit votre siège. Aucune commande au prix soldé avant 8${NBSP}h${NBSP}: programmez l’heure des nouveaux prix.`,
      },
      stockAge: {
        name: 'Produits concernés',
        rule: 'Le produit doit être proposé à la vente et payé à votre fournisseur depuis au moins un mois avant le début des soldes.',
        onlineShop: 'Triez vos produits par date d’arrivée et retirez les plus récents de la liste des soldes.',
      },
      restocking: {
        name: 'Réassort',
        rule: 'Il est interdit de se réapprovisionner pendant les soldes pour vendre au prix soldé.',
        onlineShop: 'Affichez le stock réel et bloquez la commande d’un produit soldé épuisé.',
      },
      referencePrice: {
        name: 'Prix de référence',
        rule: `C’est le prix le plus bas pratiqué pendant les 30${NBSP}jours avant la réduction. Si vous baissez les prix en plusieurs fois, gardez le prix d’avant la première baisse.`,
        onlineShop: `Vérifiez le prix barré que votre boutique affiche. Gardez une trace de vos prix des 30${NBSP}derniers jours.`,
      },
      priceDisplay: {
        name: 'Affichage',
        rule: 'Le client doit voir le prix réduit et le prix de référence, et distinguer les articles soldés des autres. La publicité donne la date de début et la nature des produits soldés.',
        onlineShop: 'Une rubrique à part pour les soldes suffit à séparer les articles.',
      },
      resaleAtLoss: {
        name: 'Revente à perte',
        rule: 'Elle est autorisée pendant les soldes. Elle reste interdite pour une promotion, sauf exceptions.',
        onlineShop: 'Remettez les prix normaux le soir du dernier jour, surtout ceux qui sont sous votre prix d’achat.',
      },
      guaranteesAndReturns: {
        name: 'Garanties et retours',
        rule: 'Un article soldé garde les mêmes garanties légales qu’un autre, pour la conformité et les vices cachés.',
        onlineShop: `Le client a 14${NBSP}jours pour changer d’avis, même sur un article soldé. Depuis le 19${NBSP}juin 2026, il doit pouvoir se rétracter directement sur le site.`,
      },
    },
    callout: {
      emphasizedIntro: `Ce que vous risquez${NBSP}:`,
      text: `le mot «${NBSP}soldes${NBSP}» hors période, ou des soldes sur un stock de moins d’un mois, peut coûter 15${NBSP}000${NBSP}€ d’amende à un entrepreneur individuel et 75${NBSP}000${NBSP}€ à une société.`,
      footnote:
        'Un prix de référence gonflé est une pratique trompeuse, punie plus lourdement. Cette page informe, elle ne remplace pas un conseil juridique.',
    },
  },
  shopChecklist: {
    eyebrow: 'À vérifier avant le premier jour',
    title: `Votre boutique en ligne est-elle prête${NBSP}?`,
    items: {
      speed: {
        label: 'Vitesse',
        title: 'La boutique s’ouvre vite sur téléphone',
        description: `Ouvrez une page produit en 4G, sans wifi. Si vous attendez, vos clients aussi. Accélération${NBSP}: 390${NBSP}€ pour une boutique, 190${NBSP}€ pour un site vitrine.`,
      },
      phpVersion: {
        label: 'Version de PHP',
        title: 'Le serveur utilise une version de PHP suivie',
        description: `PHP${NBSP}8.2 n’a plus de correctifs de sécurité après le 31${NBSP}décembre 2026. La mise à jour se fait sur une copie, jamais la veille des soldes. Boutique WooCommerce${NBSP}: 390${NBSP}€.`,
      },
      backup: {
        label: 'Sauvegarde',
        title: 'Une copie récente existe hors du serveur',
        description: `Vérifiez sa date et essayez de l’ouvrir. Refaites-en une juste avant de changer les prix. Maintenance avec suivi des sauvegardes${NBSP}: de 100 à 300${NBSP}€ par mois.`,
      },
      payment: {
        label: 'Paiement',
        title: 'Une vraie commande passe jusqu’au bout',
        description: `Achetez un article avec votre carte, sur téléphone, puis remboursez-vous. Essayez aussi un code promo. Si la commande bloque, je répare à distance, à partir de 190${NBSP}€.`,
      },
      orderEmails: {
        label: 'Mails de commande',
        title: 'La confirmation n’arrive pas en spam',
        description: `Commandez avec une adresse Gmail, puis avec une adresse Outlook, et regardez où arrive le mail. Le réglage de votre nom de domaine coûte 90${NBSP}€, prix fixe.`,
      },
      stock: {
        label: 'Stock',
        title: 'Le stock du site est celui du magasin',
        description: `Comptez vos articles soldés avant l’ouverture, pour ne pas vendre deux fois le dernier. Relier votre logiciel de stock à la boutique${NBSP}: de 2${NBSP}500 à 7${NBSP}000${NBSP}€, sur devis.`,
      },
    },
  },
  sources: {
    eyebrow: 'Les sources',
    title: 'D’où viennent ces dates et ces règles',
    intro: 'Chaque point renvoie vers la page publique qui l’explique.',
    facts: [
      {
        contextLabel: 'Hiver 2027',
        title: `Du 6${NBSP}janvier au 9${NBSP}février, sur 5${NBSP}semaines`,
        text: `La page a été mise à jour le 23${NBSP}décembre 2026, après l’arrêté qui prolonge les soldes d’hiver.`,
        sourceName: SALES_DATES_SOURCE.name,
        sourceUrl: SALES_DATES_SOURCE.url,
      },
      {
        contextLabel: 'Été 2027',
        title: 'La règle qui fixe le premier jour',
        text: `Dernier mercredi de juin à 8${NBSP}h, avancé d’une semaine s’il tombe après le 28. Les soldes durent 4${NBSP}semaines.`,
        sourceName: SALES_RULES_SOURCE.name,
        sourceUrl: SALES_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Territoires et vente en ligne',
        title: 'Les départements à part, et la règle pour internet',
        text: 'La page donne le premier et le dernier jour des soldes d’hiver dans chaque département et territoire d’outre-mer à part. Elle précise que la vente à distance suit les dates nationales, quel que soit le siège de l’entreprise.',
        sourceName: SALES_TERRITORIES_SOURCE.name,
        sourceUrl: SALES_TERRITORIES_SOURCE.url,
      },
      {
        contextLabel: 'Été par territoire',
        title: `L’annexe de l’arrêté du 27${NBSP}mai 2019`,
        text: 'Elle fixe le premier jour des soldes d’été en Corse (deuxième mercredi de juillet), en Guadeloupe (dernier samedi de septembre), en Martinique (premier jeudi d’octobre), à Saint-Pierre-et-Miquelon, à Saint-Barthélemy et à Saint-Martin.',
        sourceName: SALES_TERRITORY_RULES_SOURCE.name,
        sourceUrl: SALES_TERRITORY_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Stock',
        title: 'Un mois en vente, et déjà payé',
        text: `La page rappelle aussi qu’un site ne peut pas prendre de commandes avant 8${NBSP}h le premier jour.`,
        sourceName: SALES_STOCK_SOURCE.name,
        sourceUrl: SALES_STOCK_SOURCE.url,
      },
      {
        contextLabel: 'Prix de référence',
        title: `Le prix le plus bas des 30${NBSP}derniers jours`,
        text: 'La règle vient de l’article L112-1-1 du Code de la consommation. La page compare aussi les soldes et les promotions.',
        sourceName: SALES_REFERENCE_PRICE_SOURCE.name,
        sourceUrl: SALES_REFERENCE_PRICE_SOURCE.url,
      },
    ],
    author: {
      emphasizedIntro: `Qui tient cette page${NBSP}:`,
      text: 'Léo Guillaume (Dibodev), développeur de sites et de boutiques en ligne près de Rennes.',
      footnote: `Dates et sources vérifiées le 28${NBSP}décembre 2026.`,
    },
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Soldes 2027${NBSP}: vos questions de commerçant`,
    questions: [
      {
        question: `Quelles sont les dates des soldes 2027, en hiver et en été${NBSP}?`,
        answer: `Les soldes d’hiver vont du mercredi 6${NBSP}janvier, 8${NBSP}h, au mardi 9${NBSP}février 2027. D’après la règle officielle, les soldes d’été iront du mercredi 23${NBSP}juin au mardi 20${NBSP}juillet 2027. Quelques départements et l’outre-mer ont d’autres dates.`,
      },
      {
        question: `Quelles dates de soldes pour une boutique en ligne${NBSP}?`,
        answer: `Les dates nationales, quel que soit le siège de l’entreprise. Un site basé à Nancy ouvre donc ses soldes d’hiver le 6${NBSP}janvier 2027 à 8${NBSP}h, même si les magasins de la ville commencent le 2${NBSP}janvier.`,
      },
      {
        question: `Les soldes flottants existent-ils encore${NBSP}?`,
        answer: `Non. Ils sont supprimés depuis le 1er${NBSP}janvier 2015, par la loi du 18${NBSP}juin 2014. Vous ne choisissez donc plus vos propres dates de soldes. En dehors des deux périodes, vous pouvez faire une promotion, sans utiliser le mot «${NBSP}soldes${NBSP}».`,
      },
      {
        question: `Quelle différence entre soldes, promotion et déstockage${NBSP}?`,
        answer: `Les soldes ont lieu deux fois par an, sur un stock que vous ne pouvez pas renouveler, et la revente à perte est permise. Une promotion est possible toute l’année si elle reste courte et occasionnelle, avec réassort, mais sans revente à perte, sauf exceptions. Un «${NBSP}déstockage${NBSP}» fait hors des périodes de soldes est une promotion${NBSP}: il ne peut pas s’appeler «${NBSP}soldes${NBSP}».`,
      },
      {
        question: `Quel prix barré afficher pendant les soldes${NBSP}?`,
        answer: `Le prix le plus bas que vous avez pratiqué pendant les 30${NBSP}jours avant la réduction. Si vous faites une deuxième démarque, gardez le prix d’avant la première. Un produit passé de 40 à 50${NBSP}€ dix jours avant les soldes se barre à 40${NBSP}€.`,
      },
      {
        question: `Puis-je solder un produit reçu la semaine dernière${NBSP}?`,
        answer: `Non. Le produit doit être en vente et payé depuis au moins un mois quand les soldes commencent. Pour le 6${NBSP}janvier 2027, il devait donc être en vente et payé au plus tard le 6${NBSP}décembre 2026.`,
      },
      {
        question: `Suis-je obligé de rembourser un article soldé${NBSP}?`,
        answer: `En magasin, non, si le client change simplement d’avis. En ligne, oui${NBSP}: il a 14${NBSP}jours pour se rétracter, même sur un article soldé. Dans les deux cas, un article défectueux garde ses garanties légales.`,
      },
      {
        question: `Que faire si mon site tombe en panne pendant les soldes${NBSP}?`,
        answer: `Notez l’heure et le message affiché, puis regardez la page d’état de votre hébergeur. Si la panne ne vient pas de lui, pensez à ce qui a changé juste avant${NBSP}: une extension, un thème, une version de PHP. Gardez une copie avant de toucher au site. Je répare les sites en panne à distance, à partir de 190${NBSP}€, avec un premier avis gratuit sous 24${NBSP}h.`,
      },
    ],
  },
  contactCta: {
    title: `Un doute sur votre boutique avant les soldes${NBSP}?`,
    description: `Je suis Léo Guillaume (Dibodev). Envoyez-moi le lien de votre boutique. Je vous dis par e-mail, sous 24${NBSP}h, ce qui risque de bloquer. Ce premier avis est gratuit, et rien n’est modifié avant votre accord. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
    button: 'Demander un avis gratuit',
  },
}
