import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026 on impots.gouv.fr (DGFiP pages, FAQs of 1 September 2026, practical start-up guide of December 2026, external specifications of 18 December 2026) and on Service-Public (see `E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, PHP update, custom business software and maintenance pages of the site.
export const E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Facture électronique${NBSP}: qui peut adapter notre logiciel maison${NBSP}?`,
    description: `Factures émises par un logiciel maison${NBSP}? Léo Guillaume (Dibodev) l’adapte et le relie à une plateforme agréée, dès 2${NBSP}500${NBSP}€. Avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Adaptation d’un logiciel de facturation maison à la facture électronique et raccordement à la plateforme agréée choisie par l’entreprise',
  },
  breadcrumbLabel: 'Adapter un logiciel à la facture électronique',
  shareImage: {
    titleLines: ['Facture électronique en 2027 ?', 'J’adapte votre logiciel maison'],
    highlight: 'J’adapte votre logiciel maison',
    subtitle: 'Nouvelles mentions, bon format, envoi par la plateforme agréée de votre choix',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Votre entreprise doit émettre ses factures électroniques en 2027 ? Léo Guillaume adapte votre logiciel maison et le relie à la plateforme agréée de votre choix, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Facture électronique en septembre 2027${NBSP}: qui peut `,
    titleHighlight1: 'adapter votre logiciel maison',
    titlePart2: `${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et j’adapte à distance, partout en France, les logiciels de facturation faits sur mesure (outil maison, logiciel métier, intranet) à la facture électronique. Votre logiciel garde son rôle${NBSP}: il prépare la facture avec les nouvelles mentions obligatoires, dans un format accepté (UBL, CII ou Factur-X), l’envoie à la plateforme agréée que vous avez choisie, en général par son API, et récupère ses retours (facture rejetée, refusée, encaissée). Les PME et les micro-entreprises doivent émettre leurs factures électroniques au plus tard le 1er${NBSP}septembre 2027, et toutes les entreprises doivent pouvoir en recevoir depuis le 1er${NBSP}septembre 2026. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; le raccordement d’un logiciel existant coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Décrire mon logiciel de facturation',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Testé avant la première vraie facture',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce que votre logiciel sait déjà faire',
    intro: `Je ne peux pas chiffrer l’adaptation d’un logiciel sans l’avoir vu${NBSP}: tout dépend des données qu’il a déjà (SIREN des clients, adresses, TVA), de l’état de son code et de la plateforme choisie. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites comment sortent vos factures aujourd’hui (logiciel, langage s’il est connu, nombre de factures par mois) et à qui vous facturez (entreprises, particuliers, secteur public, étranger). Sous 48${NBSP}h, je vous dis par e-mail ce qu’il faut changer, s’il vaut mieux garder votre logiciel ou passer à un logiciel du marché, et un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Raccordement à votre plateforme agréée',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description:
          'Nouvelles mentions, format de la facture, envoi à la plateforme et retour des statuts, ajoutés à votre logiciel existant. C’est le prix d’un complément sur mesure relié à un logiciel que vous gardez, payé une seule fois.',
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Mise à jour préalable d’un logiciel en PHP',
        price: `Dès 690${NBSP}€ HT`,
        description: `Si votre logiciel tourne sur une ancienne version de PHP ou de son framework (Laravel, Symfony ou maison), on le remet d’abord à jour${NBSP}: audit du code et des dépendances, montée de version, tests sur une copie, mise en production accompagnée.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour PHP', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Si la plateforme ou les règles changent, l’adaptation est chiffrée à part. Le logiciel reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Si votre outil ne fait que des factures (un modèle Word ou Excel, une petite base Access), je vous dirai au premier avis si un logiciel du marché déjà raccordé à une plateforme agréée vous coûterait moins cher qu’une adaptation.`,
      `Si le logiciel doit être largement repris, le devis le dit avant de commencer${NBSP}: une refonte complète relève alors d’une application sur mesure, de 5${NBSP}000 à 15${NBSP}000${NBSP}€.`,
      'L’abonnement éventuel à la plateforme agréée se règle directement avec elle.',
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mon logiciel de facturation',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: `Faire d’abord le test${NBSP}: suis-je concerné, et quand${NBSP}?`,
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque projet',
    title: 'Ce qui ne change pas, quel que soit le logiciel',
    intro: 'Toucher à la facturation, c’est toucher à l’argent qui rentre. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est développé avant votre accord',
        description:
          'Le premier avis et l’inventaire sont une lecture. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Testé avant la première vraie facture',
        description: `Les envois sont d’abord faits sur des factures d’essai, dans l’environnement de test de la plateforme quand elle en a un, puis comparés avec vos factures actuelles${NBSP}: montants, TVA, mentions.`,
      },
      {
        title: 'Vos règles de facturation gardées',
        description: `Numérotation, conditions de paiement, avoirs, présentation${NBSP}: ce qui marche chez vous reste en place. On ajoute ce que la réforme demande, rien de plus.`,
      },
      {
        title: 'Pas de facture en double',
        description: `Quand la facture électronique est bien partie, pas de PDF envoyé en plus à chaque fois${NBSP}: le guide pratique de la DGFiP (décembre 2026) demande d’éviter les doubles, et de marquer ceux qui restent utiles, par exemple «${NBSP}copie${NBSP}».`,
      },
      {
        title: 'Le code et les données restent à vous',
        description:
          'Le code est rangé dans un dépôt à votre nom, vos factures et leurs statuts restent dans votre logiciel. Vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Ce qui part, par où, comment lire les statuts, que faire quand une facture est rejetée ou refusée, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une TPE ou une PME qui émet ses factures avec un logiciel fait pour elle (outil maison, logiciel métier, intranet), et qui doit passer à la facture électronique.',
    items: [
      {
        title: 'Vos factures sortent d’un logiciel métier fait pour vous',
        description: `Planning, interventions, stock ou contrats${NBSP}: la facture est produite à partir de votre activité, et personne ne veut la ressaisir ailleurs. On garde ce fonctionnement et on ajoute l’envoi par la plateforme.`,
      },
      {
        title: 'Un outil en PHP écrit il y a des années',
        description:
          'Avant de toucher à la facturation, on vérifie la version de PHP et du framework. Si elle n’est plus suivie, la mise à jour passe en premier.',
        link: { label: 'L’offre mise à jour PHP', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Vous facturez aussi le secteur public',
        description: `Chorus Pro reste la plateforme de réception de l’État, des collectivités et des établissements publics. Depuis le 1er${NBSP}septembre 2026, votre plateforme agréée peut aussi y transmettre vos factures (hors marchés de travaux), aux formats UBL, CII ou Factur-X (guide pratique de la DGFiP, décembre 2026).`,
      },
      {
        title: 'Vous vendez aussi à des particuliers ou à l’étranger',
        description: `Ces ventes ne donnent pas lieu à une facture électronique, mais leurs données partent à l’administration par la plateforme (e-reporting), au même calendrier. Votre logiciel peut les lui envoyer en même temps que les factures.`,
      },
      {
        title: 'Vous hésitez avec un logiciel du marché',
        description: `Tapez son nom dans le vérificateur du site${NBSP}: plateforme agréée, raccordé à une plateforme, ou rien, d’après la liste officielle et les pages des éditeurs.`,
        link: { label: 'Vérifier un logiciel du marché', to: '/outils/facture-electronique-logiciel-agree' },
      },
      {
        title: `Pas fait pour${NBSP}: un simple modèle de facture Word ou Excel`,
        description: `Un modèle Word, Excel ou PDF ne fait pas de factures électroniques, et l’adapter coûterait plus cher qu’un logiciel du marché déjà raccordé à une plateforme agréée. Je vous le dirai au premier avis.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: le conseil fiscal`,
        description: `Je m’occupe du logiciel, pas de vos règles de TVA${NBSP}: la catégorie de vos opérations ou l’option pour la TVA sur les débits, c’est votre expert-comptable qui les valide.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence et l’intervention sur place`,
        description: `Je travaille uniquement à distance, sans astreinte. Je réponds sous 48${NBSP}h, par e-mail d’abord, par téléphone ensuite.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Six étapes, de votre logiciel actuel à la facture électronique',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me dites comment sortent vos factures, combien par mois, et à qui vous facturez. Je vous réponds par e-mail${NBSP}: garder et relier votre logiciel, ou passer à un logiciel du marché, les étapes, un ordre de prix.`,
      },
      {
        label: 'Inventaire',
        title: 'Ce que votre logiciel a, ce qui lui manque',
        description: `SIREN des clients, catégorie des opérations, adresses de livraison, option pour la TVA sur les débits, numérotation, avoirs${NBSP}: on regarde vos données et votre code avant de chiffrer.`,
      },
      {
        label: 'Plateforme',
        title: 'Vous la choisissez, je vérifie son API',
        description: `Le choix de la plateforme agréée vous appartient, et vous pouvez en changer. Je lis sa documentation et les spécifications de la DGFiP (version 3.3 du 18${NBSP}décembre 2026), et je vérifie que votre logiciel peut lui parler avant le devis.`,
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Émission, réception des factures fournisseurs, e-reporting, mise à jour du code${NBSP}: vous choisissez ce qui est indispensable pour votre date et ce qui peut attendre, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'Sur des factures d’essai d’abord',
        description:
          'J’ajoute les mentions, le format et l’envoi, puis la lecture des statuts. Tout est testé sur des factures d’essai avant la première vraie facture.',
      },
      {
        label: 'Mise en service',
        title: 'Les premières factures suivies ensemble',
        description:
          'Les premières vraies factures partent, on vérifie leurs statuts ensemble, et vous recevez un compte rendu écrit. La maintenance démarre si vous la souhaitez.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `En septembre 2027, mon entreprise devra émettre ses factures en électronique${NBSP}: qui peut adapter notre logiciel maison, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, adapte à distance, partout en France, les logiciels de facturation faits sur mesure à la facture électronique${NBSP}: nouvelles mentions obligatoires, format accepté (UBL, CII ou Factur-X), envoi à la plateforme agréée choisie par l’entreprise, en général par son API, et retour des statuts. Le raccordement d’un logiciel existant coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, payé une seule fois${NBSP}; la mise à jour préalable d’un logiciel métier en PHP, si elle est nécessaire, à partir de 690${NBSP}€${NBSP}; la maintenance de 100 à 300${NBSP}€ par mois. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Un PDF envoyé par e-mail, ça ne suffit plus${NBSP}?`,
        answer: `Non. D’après la FAQ de la DGFiP (version du 1er${NBSP}septembre 2026, lue le 20${NBSP}décembre 2026), un PDF simple envoyé par voie électronique n’est pas une facture électronique au sens de la réforme. La facture part par une plateforme agréée, dans un format structuré${NBSP}: UBL, CII, ou Factur-X, qui joint les données de la facture à un PDF. Elle porte aussi quatre nouvelles mentions${NBSP}: le SIREN du client, la catégorie de l’opération (livraison de biens, prestation de services, ou les deux), l’option pour le paiement de la TVA sur les débits le cas échéant, et l’adresse de livraison si elle diffère de l’adresse de facturation.`,
      },
      {
        question: `Notre logiciel doit-il devenir une plateforme agréée${NBSP}?`,
        answer: `Non. Une plateforme agréée est un opérateur immatriculé par l’État${NBSP}: c’est elle qui transmet vos factures et qui extrait les données utiles à l’administration. Votre logiciel doit devenir ce que la DGFiP appelle une «${NBSP}solution compatible${NBSP}»${NBSP}: il fait ce que la réforme attend (mentions, format, statuts) et il est relié à au moins une plateforme agréée. Vous choisissez la plateforme librement, vous signez avec elle, et vous pouvez en changer. Mon travail, c’est votre logiciel et son raccordement${NBSP}: je ne remplace pas la plateforme.`,
      },
      {
        question: `Faut-il garder notre logiciel ou passer à un logiciel du marché${NBSP}?`,
        answer: `Ça dépend de ce qu’il fait à côté des factures. S’il produit vos factures à partir de votre activité (planning, interventions, stock, contrats), le garder et le relier coûte en général moins cher que de tout changer, et votre équipe garde ses habitudes. S’il ne fait que des factures, ou si son code est trop ancien pour être repris, un logiciel du marché déjà raccordé à une plateforme agréée est souvent plus simple. Je vous le dis franchement au premier avis, et le vérificateur du site vous dit où en est un logiciel du marché.`,
      },
      {
        question: `Combien de temps faut-il, et quand commencer${NBSP}?`,
        answer: `Le délai est écrit dans le devis. Il dépend surtout de vos données (le SIREN de chaque client professionnel, par exemple), de l’état du code et des tests avec la plateforme. Pour une PME, l’émission devient obligatoire au plus tard le 1er${NBSP}septembre 2027${NBSP}: commencer au premier semestre 2027 laisse le temps de tester sur de vraies factures. La réception, elle, est obligatoire pour toutes les entreprises depuis le 1er${NBSP}septembre 2026.`,
      },
      {
        question: `Risque-t-on une amende si notre logiciel n’est pas prêt${NBSP}?`,
        answer: `Oui, une fois l’obligation en place. D’après la FAQ «${NBSP}J’approfondis la facturation électronique${NBSP}» de la DGFiP (version du 1er${NBSP}septembre 2026), une facture qui n’est pas émise sous forme électronique coûte une amende de 50${NBSP}€, dans la limite de 15${NBSP}000${NBSP}€ par année civile, et la première infraction n’est pas sanctionnée. Le guide pratique de la DGFiP mis à jour en décembre 2026 ajoute qu’aucune sanction ne sera appliquée pour les manquements de 2026, et qu’à partir du 1er${NBSP}janvier 2027 l’administration distinguera les entreprises qui agissent de celles qui n’ont rien engagé. Le calendrier, lui, ne bouge pas.`,
      },
      {
        question: `À qui appartient le travail, et que se passe-t-il ensuite${NBSP}?`,
        answer: `À vous. Le code est rangé dans un dépôt à votre nom, et vos factures et leurs statuts restent dans votre logiciel. Ensuite, si vous le souhaitez, la maintenance (hébergement, sauvegardes, mises à jour et corrections) coûte de 100 à 300${NBSP}€ par mois selon l’outil${NBSP}; si la plateforme change son API ou si les règles évoluent, l’adaptation est chiffrée à part. Tous mes prix publics sont sur la page tarifs.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Ce que la facture électronique change, la facturation d’un garage, logiciel du marché ou sur mesure, prix d’un outil métier${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre logiciel de facturation',
    description: `Comment sortent vos factures, combien par mois, et à qui vous facturez. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mon logiciel de facturation',
  },
  mobileContactBar: {
    text: `Facture électronique en 2027${NBSP}?`,
    buttonLabel: 'Décrire mon logiciel',
  },
}
