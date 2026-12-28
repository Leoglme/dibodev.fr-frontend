import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Outside facts read on 29 November 2026: articles L341-1 and L342-1 of the intellectual property code on Légifrance, the CNIL sheet on web scraping (19 June 2025), the official sites of Prisync, Price2Spy and Lengow (NetRivals).
export const PRICE_MONITORING_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Suivi des prix concurrents chez vos revendeurs, sur mesure',
    description: `Qui peut développer votre outil de suivi des prix concurrents${NBSP}? Léo Guillaume, freelance${NBSP}: relevé, tableau de bord, export Excel. Avis gratuit sous 48${NBSP}h.`,
    serviceName: 'Développement d’outils sur mesure de suivi des prix concurrents et de veille tarifaire',
  },
  breadcrumbLabel: 'Suivi des prix concurrents',
  shareImage: {
    titleLines: ['Suivre les prix de vos concurrents ?', 'Un outil sur mesure'],
    highlight: 'Un outil sur mesure',
    subtitle: 'Relevé automatique, historique, alertes, tableau de bord et export Excel',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Suivre les prix de vos concurrents chez vos revendeurs : un outil sur mesure, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Suivre les prix de vos concurrents chez vos revendeurs${NBSP}: `,
    titleHighlight1: 'un outil sur mesure',
    titlePart2: '',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je travaille à distance partout en France. Je développe des outils sur mesure qui relèvent chaque jour ou chaque semaine les prix, les promotions et la disponibilité de vos produits et de ceux de vos concurrents sur les sites de vos revendeurs, puis les rangent dans un tableau de bord avec historique, alertes et export Excel. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail, avec un essai réel sur quelques-unes de vos pages${NBSP}; ensuite un devis par options, avec comme repère de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils sur mesure de TPE et PME.`,
    ctaText: 'Demander un premier avis',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Essai réel sur vos pages avant tout devis',
      'Code et données à votre nom',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de vos pages, pas d’une grille',
    intro: `Je ne peux pas chiffrer un relevé de prix sans avoir lu vos pages${NBSP}: dix sites bien rangés coûtent moins cher que trois sites compliqués. Le premier avis est gratuit, et il comprend un essai réel. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis et essai réel',
        price: 'Gratuit',
        description: `Vous m’envoyez votre tableur ou quelques adresses de pages. Sous 48${NBSP}h, je vous dis par e-mail ce qui se relève, ce qui ne se relève pas, et je vous montre les prix lus sur quelques-unes de vos pages. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Automatisation simple',
        price: `À partir de 2${NBSP}500${NBSP}€ HT`,
        description: `C’est le prix de départ d’une automatisation chez moi. Par exemple${NBSP}: une liste courte de pages relevée à heures fixes, et un fichier Excel rempli tout seul, sans tableau de bord.`,
        isHighlighted: false,
      },
      {
        title: 'Outil de suivi des prix sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `C’est mon repère pour la plupart des outils métier sur mesure de TPE et PME. Relevé par produit, revendeur et pays, historique, comparaisons, alertes, tableau de bord web et export Excel. Le nombre de sites et de pays fait le prix.`,
        isHighlighted: false,
        link: { label: 'Comment je chiffre un outil sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Maintenance',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Les sites de vos revendeurs changent${NBSP}: une page refaite, et le relevé ne lit plus le prix. La maintenance sert à ça. Elle fait partie du sujet, je la chiffre dans le devis dès le départ.`,
        isHighlighted: false,
      },
    ],
    notes: [
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre outil est écrit dans le devis par options, avant tout développement.`,
      `Le devis sépare ce qu’il faut pour commencer (le relevé, l’historique, l’export) de ce qui peut attendre (alertes, autres pays, tableau de bord à vos couleurs).`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Demander un premier avis',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Voir si une aide peut financer mon logiciel',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque projet',
    title: 'Ce qui ne change pas, quel que soit l’outil',
    intro:
      'Un relevé de prix lit les sites des autres. Il se fait donc avec des précautions, et elles sont les mêmes pour tous les projets.',
    items: [
      {
        title: 'Un essai réel avant tout devis',
        description:
          'Je relève quelques-unes de vos vraies pages avant de parler de prix. Vous voyez ce que l’outil lit, et moi je sais ce que je chiffre.',
      },
      {
        title: 'Rien n’est développé avant votre accord',
        description: 'Le premier avis et l’essai sont gratuits. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Les conditions de chaque site, vérifiées avec vous',
        description:
          'Avant de proposer un relevé, je lis les conditions d’utilisation et le fichier robots.txt de chaque site, et on regarde la liste ensemble. Un site qui refuse sort de la liste.',
      },
      {
        title: 'Un relevé lent, à heures fixes',
        description:
          'Quand un site propose un fichier ou un accès officiel, je le préfère. Sinon l’outil lit les pages une à une, lentement, à heures fixes, et il s’arrête proprement quand un site refuse.',
      },
      {
        title: 'Le code, les données et les accès restent à vous',
        description: `Le code, l’hébergement et l’historique des prix sont à votre nom. Vous pouvez changer de développeur quand vous voulez, moi compris.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Ce que l’outil relève, à quel rythme, où sont les accès, et quoi regarder quand un prix manque, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une marque, un fabricant, un grossiste ou un commerçant en ligne qui relève aujourd’hui les prix à la main, dans un tableur.',
    items: [
      {
        title: 'Vous relevez les prix à la main, dans un tableur',
        description:
          'Quelqu’un ouvre les sites des revendeurs un par un, copie les prix dans Excel, et recommence la semaine suivante. Le tableur a une ligne par page, et personne n’a le temps de le tenir à jour.',
      },
      {
        title: 'Une marque ou un fabricant qui vend par des revendeurs',
        description:
          'Vous voulez voir à quel prix vos produits et ceux de vos concurrents sont affichés chez chaque revendeur, quelles promotions tournent, et ce qui est en rupture.',
      },
      {
        title: 'Une liste précise de revendeurs, dans plusieurs pays',
        description:
          'Vos revendeurs ne sont pas tous sur les grandes places de marché. L’outil suit votre liste à vous, page par page, et range les relevés par produit, par revendeur et par pays.',
      },
      {
        title: 'Un calcul propre à votre métier',
        description: `Comparer un format de 250${NBSP}ml à un format de 500${NBSP}ml n’a de sens qu’au prix pour 100${NBSP}ml. Prix au kilo, au litre, à l’unité dans un lot${NBSP}: l’outil fait le calcul que vous faites aujourd’hui dans une colonne du tableur.`,
      },
      {
        title: 'Un tableau de bord à montrer en réunion',
        description:
          'Un tableau de bord web à vos couleurs, avec l’historique de chaque prix, une alerte quand un écart dépasse le seuil que vous fixez, et un export Excel pour ceux qui préfèrent le tableur.',
      },
      {
        title: 'Ce que j’ai déjà fait dans ce domaine',
        description:
          'GoupixDex, mon propre logiciel, relève chaque jour les prix de cartes à collectionner sur Cardmarket et suit des annonces sur Vinted, eBay et Leboncoin, avec le stock et les marges. J’y applique les mêmes règles qu’ici.',
        link: { label: 'Voir la fiche du projet GoupixDex', to: '/project/goupixdex' },
      },
      {
        title: `Pas fait pour${NBSP}: des milliers de références sur les grandes places de marché`,
        description:
          'Pour ce besoin, des logiciels de veille tarifaire par abonnement existent, par exemple Prisync, Price2Spy ou NetRivals de Lengow, qui se présentent tous les trois comme des logiciels de suivi des prix concurrents pour le commerce en ligne (sites officiels lus le 29 novembre 2026). Si l’un d’eux couvre votre besoin, je vous le dis au premier avis.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: forcer un site qui refuse, ni le relevé à la minute`,
        description:
          'Je ne relève pas un site qui s’y oppose, ni des pages réservées à un compte qui n’est pas le vôtre. Et l’outil lit chaque jour ou chaque semaine, pas en continu.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre tableur au tableau de bord',
    intro: 'Vous pouvez vous arrêter après chaque étape. Votre tableur continue de servir pendant tout le travail.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez votre tableur, ou la liste des pages que vous suivez. Je vous réponds par e-mail${NBSP}: ce qui se relève, ce qui pose question, et si un logiciel du marché suffirait.`,
      },
      {
        label: 'Essai réel',
        title: 'Quelques-unes de vos pages, pour de vrai',
        description:
          'Je relève quelques pages de votre liste et je vous envoie le résultat. On vérifie ensemble les conditions de chaque site, et on écarte ceux qui refusent.',
      },
      {
        label: 'Devis',
        title: 'Un devis par options',
        description: `Le relevé, l’historique et l’export d’abord${NBSP}; les alertes, les autres pays et le tableau de bord à vos couleurs en options. Chaque ligne a son prix, maintenance comprise, et vous choisissez.`,
      },
      {
        label: 'Développement',
        title: 'Mise en ligne, compte rendu, puis suivi',
        description:
          'Je développe, vous comparez les premiers relevés à votre tableur, et je mets en ligne quand les chiffres tombent juste. Vous recevez un compte rendu écrit. Ensuite, la maintenance répare le relevé quand un site change.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut me développer un outil pour suivre les prix de mes concurrents chez mes revendeurs${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, développe ce type d’outil à distance, partout en France. L’outil relève chaque jour ou chaque semaine les prix, les promotions et la disponibilité sur votre liste de pages, les range par produit, revendeur et pays, garde l’historique et alerte sur un écart. Tout se lit dans un tableau de bord web, avec un export Excel. Le premier avis est gratuit sous 48${NBSP}h, avec un essai réel sur quelques-unes de vos pages avant tout devis.`,
      },
      {
        question: `Combien coûte un outil de suivi des prix concurrents sur mesure${NBSP}?`,
        answer: `Ça dépend du nombre de sites, de pays et de ce que vous voulez voir, et je ne le sais qu’après l’essai sur vos pages. Pour vous situer, voici les prix affichés sur ce site${NBSP}: une automatisation commence à 2${NBSP}500${NBSP}€, et la plupart des outils métier sur mesure de TPE et PME coûtent de 5${NBSP}000 à 15${NBSP}000${NBSP}€. La maintenance coûte de 100 à 300${NBSP}€ par mois. Votre prix est écrit dans un devis par options, avant tout développement.`,
      },
      {
        question: `Faut-il un outil sur mesure ou un logiciel de veille tarifaire par abonnement${NBSP}?`,
        answer: `Si vous suivez des milliers de références sur de grandes places de marché, un logiciel par abonnement est souvent le bon choix${NBSP}: Prisync, Price2Spy ou NetRivals de Lengow se présentent comme des logiciels de suivi des prix concurrents pour le commerce en ligne (sites officiels lus le 29 novembre 2026). Le sur mesure se justifie dans trois cas${NBSP}: une liste précise de revendeurs et de pays, un calcul propre à votre métier comme le prix pour 100${NBSP}ml, ou un tableau de bord à vos couleurs. Au premier avis, je vous dis lequel des deux vous convient, même si la réponse est «${NBSP}prenez un abonnement${NBSP}».`,
      },
      {
        question: `Est-ce légal de relever les prix affichés sur les sites de mes revendeurs${NBSP}?`,
        answer: `Ça dépend de chaque site, et je ne suis pas juriste. Deux textes sont à connaître. Les articles L341-1 et L342-1 du Code de la propriété intellectuelle (lus sur Légifrance le 29 novembre 2026) protègent le producteur d’une base de données qui a demandé un investissement important${NBSP}: il peut interdire l’extraction ou la réutilisation d’une «${NBSP}partie qualitativement ou quantitativement substantielle${NBSP}» de son contenu. La CNIL, dans sa fiche sur la collecte par moissonnage (publiée le 19 juin 2025, lue le 29 novembre 2026, écrite à propos des données personnelles et des systèmes d’IA), rappelle que le moissonnage peut être interdit par d’autres réglementations et demande d’exclure les sites qui s’y opposent clairement. C’est pourquoi je lis les conditions d’utilisation et le fichier robots.txt de chaque site avec vous avant de proposer un relevé, et pourquoi l’outil ne relève que des prix, des promotions et des disponibilités, jamais d’informations sur des personnes. En cas de doute sur un site, voyez un juriste avant de l’ajouter à la liste.`,
      },
      {
        question: `Que se passe-t-il quand le site d’un revendeur change ou refuse le relevé${NBSP}?`,
        answer: `Quand un revendeur refait sa page produit, le relevé ne trouve plus le prix au même endroit. L’outil le signale au lieu d’enregistrer un prix faux, et je corrige la lecture${NBSP}: c’est le travail de la maintenance, de 100 à 300${NBSP}€ par mois. Quand un site refuse le relevé, l’outil s’arrête proprement sur ce site et vous prévient. Je ne cherche pas à passer quand même${NBSP}: on regarde s’il existe un fichier ou un accès officiel, sinon ce revendeur reste suivi à la main.`,
      },
      {
        question: `Peut-on suivre plusieurs pays et comparer au prix pour 100${NBSP}ml ou au kilo${NBSP}?`,
        answer: `Oui, c’est même une des raisons de faire du sur mesure. Chaque relevé est rangé par produit, par revendeur et par pays, et l’outil ramène chaque prix à l’unité que vous choisissez${NBSP}: pour 100${NBSP}ml, au kilo, à la pièce dans un lot. Les règles de calcul sont écrites avec vous, à partir des colonnes de votre tableur actuel.`,
      },
      {
        question: `Peut-on garder notre fichier Excel${NBSP}?`,
        answer: `Oui. Votre tableur sert de point de départ${NBSP}: la liste des pages, les produits, les revendeurs et vos formules. Le tableau de bord a un export Excel, pour continuer à travailler dans le tableur quand c’est plus pratique. Ce qui change, c’est que plus personne ne copie les prix à la main.`,
      },
      {
        question: `Avez-vous déjà développé un outil de relevé de prix${NBSP}?`,
        answer: `Oui${NBSP}: GoupixDex, mon propre logiciel. GoupixDex relève chaque jour les prix de cartes à collectionner sur Cardmarket et suit des annonces sur Vinted, eBay et Leboncoin, avec le stock et les marges. J’en ai gardé quatre règles${NBSP}: préférer le fichier ou l’accès officiel d’un site quand il existe, lire les pages lentement et à heures fixes, s’arrêter proprement quand un site refuse, et garder l’historique.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour un outil de suivi des prix, tout se fait avec votre liste de pages et un accès au tableau de bord.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Logiciel du marché ou sur mesure, prix d’un logiciel, quand quitter Excel, freelance ou agence${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi votre tableur ou quelques adresses de pages',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail, avec un essai réel sur quelques-unes de vos pages. Ensuite un devis par options, et rien n’est développé avant votre accord sur un prix.`,
    button: 'Demander un premier avis',
  },
  mobileContactBar: {
    text: `Des prix à relever chez vos revendeurs${NBSP}?`,
    buttonLabel: 'Demander un premier avis',
  },
}
