import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: the impots.gouv.fr page, FAQ and DGFiP practical guide on electronic invoicing, the CNIL questions and answers on generative AI (see `AI_DOCUMENT_READING_SERVICE_OFFICIAL_SOURCES`); the prices come from the AI automation, custom business software and maintenance offers of the site.
export const AI_DOCUMENT_READING_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Une IA peut-elle lire nos bons de livraison et factures${NBSP}?`,
    description: `Oui, avec une personne qui valide les écarts. Léo Guillaume (Dibodev) met en place la lecture et la saisie, à partir de 2${NBSP}500${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Lecture par l’IA des bons de livraison et des factures fournisseurs scannés, et saisie validée dans le logiciel de l’entreprise',
  },
  breadcrumbLabel: 'Bons de livraison et factures lus par l’IA',
  shareImage: {
    titleLines: ['Bons de livraison, factures fournisseurs ?', 'L’IA les lit, vous validez'],
    highlight: 'L’IA les lit, vous validez',
    subtitle: 'Saisie proposée, écarts signalés, rien d’envoyé sans validation',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Une IA peut-elle lire vos bons de livraison et vos factures fournisseurs scannés et les saisir dans votre logiciel ? Léo Guillaume le met en place, une personne valide les écarts, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Une IA peut-elle lire nos bons de livraison et nos factures fournisseurs scannés et ',
    titleHighlight1: 'les saisir dans notre logiciel',
    titlePart2: `${NBSP}? Qui peut mettre ça en place${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je mets en place, à distance, partout en France, des outils qui lisent avec l’IA les bons de livraison et les factures fournisseurs, scannés, en PDF ou pris en photo. C’est possible, avec une règle${NBSP}: l’outil lit et propose, une personne valide. Il relève le fournisseur, la date, les références, les quantités et les prix, les compare à la commande ou au bon de livraison, et rien n’entre dans votre logiciel sans validation. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; une automatisation avec l’IA coûte à partir de 2${NBSP}500${NBSP}€, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Décrire mes documents',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Une personne valide chaque écart',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de vos documents et de votre logiciel',
    intro: `Je ne peux pas chiffrer un outil de lecture sans avoir vu vos documents${NBSP}: tout dépend du nombre de modèles différents (le bon de livraison d’un fournisseur ne ressemble pas à celui du suivant), de ce qu’il faut comparer et de la façon dont votre logiciel accepte les données. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez quelques documents réels (scans, PDF ou photos, en masquant ce qui est sensible si vous le souhaitez) et le nom de votre logiciel. Sous 48${NBSP}h, je vous dis par e-mail ce qui se lit bien, ce qu’une personne devra vérifier et comment les données peuvent entrer dans votre logiciel. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Automatisation avec l’IA',
        price: `À partir de 2${NBSP}500${NBSP}€ HT`,
        description:
          'La lecture de vos documents, la comparaison avec la commande ou le bon de livraison, un écran où une personne valide, et l’envoi des lignes validées dans votre logiciel, par un fichier d’import ou par son API, la porte d’entrée que l’éditeur prévoit pour d’autres programmes. Le prix est fixé dans le devis avant de commencer.',
        isHighlighted: false,
        link: { label: 'L’offre d’automatisation avec l’IA', to: '/automatisation-ia-petite-entreprise' },
      },
      {
        title: 'Outil complet sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand votre logiciel n’accepte ni import ni API, ou quand le suivi des commandes, des réceptions et des factures n’existe nulle part${NBSP}: une application métier sur mesure qui tient tout, documents compris. C’est le prix de la plupart des outils métier, fixé dans le devis.`,
        isHighlighted: false,
        link: { label: 'L’offre d’application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Les évolutions plus importantes sont chiffrées à part. L’outil reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Les frais d’usage du modèle d’IA ne sont pas compris dans ces prix${NBSP}: ils se paient directement au fournisseur du modèle, sur un compte à votre nom, selon le nombre de documents lus.`,
      `Si votre logiciel lit déjà les factures que vous recevez, ou si elles vous arrivent déjà en facture électronique, je vous le dirai au premier avis${NBSP}: vous n’avez peut-être pas besoin de l’IA.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix exact est écrit dans un devis après un premier échange.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mes documents',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Vérifier d’abord si mon logiciel est prêt pour la facture électronique',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Comment l’outil travaille',
    title: 'L’outil lit et propose, une personne valide',
    intro: `La même règle du premier au dernier document${NBSP}: l’IA fait la lecture et la recopie, une personne garde la décision.`,
    items: [
      {
        title: 'Le document lu, la saisie proposée',
        description: `Scan, PDF ou photo prise au téléphone${NBSP}: l’outil relève le fournisseur, le numéro, la date, puis chaque ligne (référence, désignation, quantité, prix unitaire) et les totaux. Il vérifie aussi que les lignes retombent sur le total, ce qui repère une partie des erreurs de lecture.`,
      },
      {
        title: 'Une personne valide les écarts',
        description: `L’outil compare le bon de livraison à la commande, et la facture au bon de livraison. Une quantité qui manque, un prix qui a changé, une référence inconnue${NBSP}: l’écart s’affiche à côté du document, et une personne corrige ou valide.`,
      },
      {
        title: 'Rien n’entre dans le logiciel sans validation',
        description:
          'Au début, chaque document est validé avant d’entrer dans votre logiciel. Plus tard, vous décidez, fournisseur par fournisseur, ce qui peut passer seul quand rien ne s’écarte de la commande. L’outil ne paie rien et ne modifie jamais les coordonnées bancaires.',
      },
      {
        title: 'Le document reste attaché à la ligne',
        description:
          'Chaque ligne saisie garde le document d’origine, le nom de la personne qui l’a validée et la date. Quand un fournisseur ou votre expert-comptable pose une question, vous retrouvez la pièce sans fouiller un classeur.',
      },
      {
        title: 'Les doublons repérés',
        description: `Une même facture reçue par e-mail puis sur papier est repérée avant d’être saisie deux fois. D’après le guide pratique de la DGFiP (décembre 2026), une même facture reçue par plusieurs canaux ne doit donner lieu ni à un double paiement ni à une double comptabilisation${NBSP}; on compare pour cela son numéro, le fournisseur, la date et les montants.`,
      },
      {
        title: 'Vos comptes, votre code, un compte rendu écrit',
        description: `Le compte du modèle d’IA est à votre nom, le code est rangé dans un dépôt à votre nom, et vous recevez un compte rendu écrit${NBSP}: ce que l’outil lit, qui valide, où sont gardés les documents. Rien n’est développé avant votre accord sur un prix.`,
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une PME, un commerce, un atelier ou un service achats qui reçoit chaque semaine des bons de livraison et des factures fournisseurs, et qui les recopie à la main dans un logiciel de gestion, de stock ou de comptabilité.',
    items: [
      {
        title: 'Des bons de livraison recopiés à la main',
        description:
          'À chaque réception, quelqu’un retape les références et les quantités dans le logiciel de stock. Une ligne oubliée, et le stock est faux jusqu’au prochain inventaire. L’outil lit le bon, le compare à la commande et prépare l’entrée en stock.',
      },
      {
        title: 'Des factures fournisseurs encore en PDF ou sur papier',
        description: `Depuis le 1er${NBSP}septembre 2026, toutes les entreprises doivent pouvoir recevoir des factures électroniques, mais les PME et les micro-entreprises ont jusqu’au 1er${NBSP}septembre 2027 au plus tard pour les émettre (FAQ de la DGFiP, version du 1er${NBSP}septembre 2026). Tant qu’un fournisseur n’y est pas tenu, il peut envoyer ses factures au format qu’il veut, PDF ou papier compris, et le guide pratique de la DGFiP (décembre 2026) précise qu’une telle facture ne doit pas être écartée pour ce seul motif quand elle correspond à une opération réelle.`,
      },
      {
        title: 'Contrôler la facture avant de la payer',
        description: `D’après le guide pratique de la DGFiP (décembre 2026), avant tout paiement, l’entreprise vérifie que la facture correspond à la commande et à la livraison, et un changement de coordonnées bancaires se confirme auprès d’un interlocuteur connu. Je prévois cette comparaison dans l’outil, et un changement de coordonnées bancaires y est toujours signalé${NBSP}: la décision reste à vous.`,
      },
      {
        title: 'Des fournisseurs étrangers, et des documents qui ne sont pas des factures',
        description: `D’après la FAQ de la DGFiP, la facture électronique concerne les échanges entre entreprises assujetties à la TVA établies en France, et les documents autres que des factures restent hors du dispositif. Vos bons de livraison continuent d’être échangés comme chaque entreprise le choisit, et les factures d’un fournisseur établi hors de France n’entrent pas dans la facture électronique${NBSP}: pour ces documents-là, la lecture reste utile après 2027.`,
      },
      {
        title: 'Un logiciel sans import, ou pas de logiciel du tout',
        description:
          'Si votre logiciel n’accepte ni fichier d’import ni API, ou si les réceptions sont suivies dans un tableur, je vous le dis au premier avis. L’outil complet sur mesure tient alors les commandes, les réceptions, les factures et leurs documents.',
      },
      {
        title: 'Lire une photo pour en tirer des données, je le fais déjà',
        description:
          'GoupixDex, mon logiciel pour revendre des cartes Pokémon, reconnaît une carte à partir d’une photo, retrouve son prix sur Cardmarket et prépare les annonces. Je développe aussi des chats IA en production pour PrePeers, startup d’orientation, et j’ai suivi le MSc Pro en intelligence artificielle et data d’Epitech (2022-2025).',
        link: { label: 'Voir le projet GoupixDex', to: '/project/goupixdex' },
      },
      {
        title: `Pas fait pour${NBSP}: des factures qui arrivent déjà en données`,
        description: `Une facture électronique reçue par votre plateforme agréée arrive dans un format structuré (UBL, CII, ou un format mixte qui joint un fichier de données à l’image de la facture)${NBSP}: ses données se lisent sans IA. Si toutes vos factures arrivent ainsi, ou si votre logiciel lit déjà vos PDF, je vous le dirai au premier avis plutôt que de vous vendre un outil.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence et l’intervention sur place`,
        description: `Je travaille uniquement à distance, sans astreinte. Je réponds sous 48${NBSP}h, par e-mail d’abord, puis par téléphone ou en visio si besoin.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de vos documents à la saisie validée',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez quelques documents réels et le nom de votre logiciel. Je vous réponds par e-mail${NBSP}: ce qui se lit bien, ce qu’une personne devra vérifier, la voie la plus simple pour faire entrer les données, un ordre de prix.`,
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Les bons de livraison, les factures, la comparaison avec les commandes, l’envoi dans le logiciel, la maintenance${NBSP}: vous choisissez ce qui est utile tout de suite, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Essai à blanc',
        title: 'L’outil lit, rien n’est envoyé',
        description:
          'L’outil lit vos vrais documents pendant que la saisie habituelle continue, sans rien envoyer dans votre logiciel. On compare ses propositions avec ce que votre équipe a saisi, et je corrige ce qui doit l’être.',
      },
      {
        label: 'Mise en service',
        title: 'Une personne valide, le logiciel reçoit',
        description: `Chaque document validé entre dans votre logiciel, et l’outil garde la pièce d’origine. Vous recevez un compte rendu écrit${NBSP}: ce que l’outil lit, comment valider, comment ajouter un fournisseur. La maintenance commence si vous le souhaitez.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Une IA peut-elle lire nos bons de livraison et nos factures fournisseurs scannés et les saisir dans notre logiciel${NBSP}? Qui peut mettre ça en place${NBSP}?`,
        answer: `Oui, avec une personne qui valide. Léo Guillaume (Dibodev), développeur freelance près de Rennes, met en place ces outils à distance, partout en France${NBSP}: l’IA lit le document scanné, en PDF ou en photo, propose la saisie (fournisseur, date, références, quantités, prix), la compare à la commande ou au bon de livraison, et une personne valide les écarts avant l’envoi dans votre logiciel. Une automatisation avec l’IA coûte à partir de 2${NBSP}500${NBSP}€, un outil complet sur mesure de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Combien coûte un outil qui lit nos factures fournisseurs avec l’IA${NBSP}?`,
        answer: `Je mets en place une automatisation avec l’IA à partir de 2${NBSP}500${NBSP}€, et un outil complet sur mesure, qui tient aussi les commandes et les réceptions, de 5${NBSP}000 à 15${NBSP}000${NBSP}€. La maintenance, si vous la souhaitez, coûte de 100 à 300${NBSP}€ par mois. Les frais d’usage du modèle d’IA se paient à part, directement au fournisseur du modèle, sur un compte à votre nom. Le prix exact est écrit dans un devis après un premier échange.`,
      },
      {
        question: `Avec la facture électronique, faut-il encore lire les factures fournisseurs${NBSP}?`,
        answer: `Oui, pendant un moment, et pour une partie d’entre elles. D’après la FAQ de la DGFiP (version du 1er${NBSP}septembre 2026, lue le 20${NBSP}décembre 2026), toutes les entreprises doivent pouvoir recevoir des factures électroniques depuis le 1er${NBSP}septembre 2026, mais les PME et les micro-entreprises ont jusqu’au 1er${NBSP}septembre 2027 au plus tard pour les émettre, et d’ici là elles peuvent envoyer leurs factures au format qu’elles veulent. Une facture électronique arrive en données structurées, qui se lisent sans IA${NBSP}; un PDF ou un papier doit être lu. Je vous dis au premier avis quelle part de vos factures est concernée.`,
      },
      {
        question: `Les bons de livraison sont-ils concernés par la facture électronique${NBSP}?`,
        answer: `Non. D’après la FAQ de la DGFiP (version du 1er${NBSP}septembre 2026), les documents autres que des factures ne sont pas dans le champ du dispositif et continuent d’être échangés comme chaque entreprise le choisit. Vos bons de livraison continueront donc d’arriver sous la forme que choisit chaque fournisseur, souvent du papier ou un PDF, et c’est là que la lecture par l’IA sert le plus longtemps. Je m’en sers aussi pour comparer le bon de livraison à la commande, puis à la facture.`,
      },
      {
        question: `Que se passe-t-il quand l’IA lit mal un document${NBSP}?`,
        answer: `C’est prévu, parce que ça arrive${NBSP}: la CNIL rappelle que ces systèmes peuvent produire des résultats inexacts qui paraissent pourtant plausibles (questions-réponses sur l’IA générative, lues le 20${NBSP}décembre 2026). C’est pour cela qu’une personne valide${NBSP}: elle voit le document à côté de la saisie proposée, et les écarts sont signalés (quantité différente de la commande, total qui ne retombe pas juste, référence inconnue). Rien n’entre dans votre logiciel avant. Pendant la maintenance, je regarde aussi les erreurs qui reviennent, pour corriger leur cause.`,
      },
      {
        question: `Que deviennent nos documents et nos données${NBSP}?`,
        answer: `Ils restent à vous. Le compte du modèle d’IA est ouvert à votre nom, plusieurs fournisseurs sont possibles, dont des modèles hébergés en Europe, et l’outil tourne sur un serveur en France ou en Europe quand vos données le demandent. La CNIL conseille de partir de besoins concrets et d’éviter autant que possible d’envoyer des données personnelles${NBSP}: l’outil n’envoie au modèle que les documents à saisir, pas le reste de vos dossiers. Pour le premier avis, vous pouvez masquer ce qui est sensible sur les documents que vous m’envoyez.`,
      },
      {
        question: `Peut-on brancher l’outil sur notre logiciel de gestion ou de comptabilité${NBSP}?`,
        answer: `Oui, si votre logiciel le permet, de deux façons. Soit il accepte un fichier d’import (CSV ou Excel), et l’outil prépare ce fichier avec les lignes validées${NBSP}; soit il a une API, une porte d’entrée prévue par l’éditeur pour que d’autres programmes y écrivent, et les lignes validées y entrent directement. S’il n’a ni l’un ni l’autre, je vous le dis au premier avis, avec ce qui reste possible.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, puis par téléphone ou en visio si besoin. Je n’interviens pas sur place${NBSP}: vous m’envoyez des exemples de documents, et les accès sont créés à votre nom.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `IA sur mesure pour une PME, facture électronique, gestion de stock, logiciel du marché ou sur mesure${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi vos documents',
    description: `Quels documents, combien par semaine, et le logiciel où tout doit être saisi. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mes documents',
  },
  mobileContactBar: {
    text: `Des bons de livraison à recopier${NBSP}?`,
    buttonLabel: 'Décrire mes documents',
  },
}
