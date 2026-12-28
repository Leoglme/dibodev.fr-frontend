import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: pricing pages of Stripe, Mollie, PayPlug and GoCardless in France, Stripe documentation, a Banque de France note on strong authentication and the Service Public page on deposits (see `ONLINE_PAYMENT_INTEGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the pricing page of the site.
export const ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut ajouter le paiement en ligne à mon site, à quel prix${NBSP}?`,
    description: `Acomptes, abonnements, remboursements${NBSP}: Léo Guillaume (Dibodev) ajoute le paiement en ligne à votre site, de 2${NBSP}500 à 7${NBSP}000${NBSP}€. Premier avis gratuit.`,
    serviceName: `Ajout du paiement en ligne à un site ou à une application${NBSP}: acomptes, abonnements, liens de paiement, remboursements et lien avec le logiciel de gestion`,
  },
  breadcrumbLabel: 'Paiement en ligne',
  shareImage: {
    titleLines: ['Le paiement en ligne', 'sur votre site'],
    highlight: 'sur votre site',
    subtitle: 'Acomptes, abonnements, liens de paiement, remboursements',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut ajouter le paiement en ligne à mon site ou à mon application ? Léo Guillaume l’ajoute, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Ajouter ',
    titleHighlight1: 'le paiement en ligne',
    titlePart2: ' à votre site',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. J’ajoute le paiement en ligne à votre site ou à votre application${NBSP}: acomptes, abonnements, liens de paiement et remboursements.\n\nSi un simple lien de paiement suffit, je vous le dis dès le premier avis, gratuit sous 48${NBSP}h. Sinon, un paiement relié à votre outil coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, sur devis par options.`,
    ctaText: 'Décrire mon besoin',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'L’argent arrive sur votre compte, jamais chez moi',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: `Deux coûts à ne pas confondre${NBSP}: le développement et les frais par paiement`,
    intro: `Le développement se paie une seule fois, à moi. Les frais par paiement se paient à chaque encaissement, au prestataire que vous choisissez (Stripe, Mollie, PayPlug, GoCardless…). Voici les prix de développement déjà affichés sur ce site${NBSP}; les frais des prestataires sont juste en dessous.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites ce que vous voulez encaisser et avec quoi votre site est fait. Sous 48${NBSP}h, je vous dis par e-mail si un lien de paiement suffit, ce qu’il faudrait construire sinon, et un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Paiement relié à votre outil',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Votre site ou votre logiciel reste en place. J’y branche le paiement${NBSP}: la réservation, l’abonnement ou la facture passe à «${NBSP}payé${NBSP}» quand l’argent est encaissé, et l’information arrive dans votre logiciel de gestion s’il le permet. Payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Application avec paiement',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand il faut aussi construire l’outil autour${NBSP}: réservation, espace client, gestion des abonnés, factures. C’est le prix de la plupart des outils métier, davantage pour une plateforme complète. Il est fixé dans le devis avant de commencer.`,
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, et le branchement adapté si le prestataire de paiement change le sien. L’outil reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'L’offre maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Un besoin plus petit, comme poser un bouton de paiement sur une page${NBSP}: prix annoncé avant de commencer.`,
      `Frais par carte, lus le 28${NBSP}décembre 2026. Stripe${NBSP}: 1,5${NBSP}% + 0,25${NBSP}€ pour une carte standard de l’Espace économique européen. Mollie${NBSP}: 1,20${NBSP}% + 0,25${NBSP}€ pour une carte Cartes Bancaires de particulier, sans frais mensuels. PayPlug, offre Starter (jusqu’à 100${NBSP}000${NBSP}€ de chiffre d’affaires par an)${NBSP}: 10${NBSP}€ par mois, puis 1,5${NBSP}% + 0,25${NBSP}€ pour une carte de particulier de la zone euro, tarifs hors taxes.`,
      `Frais par prélèvement, lus le même jour. GoCardless, offre Standard${NBSP}: 1${NBSP}% + 0,20${NBSP}€, plafonnés à 2${NBSP}€ en zone euro, prix hors TVA. Stripe et Mollie${NBSP}: 0,35${NBSP}€ par prélèvement SEPA.`,
      `Les autres cartes (professionnelles, premium, étrangères) coûtent souvent plus cher${NBSP}: regardez la page de tarifs du prestataire avant de choisir. Ces frais sont à votre charge, en plus du développement.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre projet est écrit dans le devis par options. Intervention à distance, partout en France.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
    ],
    ctaLabel: 'Décrire mon besoin',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord mon cahier des charges',
  },
  included: {
    anchorId: 'cas-courants',
    eyebrow: 'Les cas courants',
    title: 'Ce que vos clients peuvent payer, et ce que vous n’avez plus à faire',
    intro: 'Vous ne prenez que ce qui vous sert. Chaque partie a sa ligne et son prix dans le devis.',
    items: [
      {
        title: 'L’acompte à la réservation',
        description:
          'Le client choisit sa date et paie une partie tout de suite. La réservation est confirmée quand le paiement est reçu, et le reste à payer est noté. Le montant et les conditions d’annulation, c’est vous qui les fixez.',
      },
      {
        title: 'L’abonnement ou la cotisation',
        description:
          'Le client s’inscrit une fois, puis le paiement part tout seul chaque mois ou chaque année, par carte ou par prélèvement. Vous voyez qui est à jour, et un paiement refusé est signalé.',
      },
      {
        title: 'La facture payée par un lien',
        description: `Vous envoyez la facture avec un lien. Le client l’ouvre sur son téléphone, paie, et la facture passe à «${NBSP}payée${NBSP}» sans que personne ne coche une case.`,
      },
      {
        title: 'Le remboursement',
        description:
          'Total ou partiel, il part de votre outil ou de l’espace du prestataire. La réservation et le remboursement restent liés, et vous décidez qui a le droit de rembourser.',
      },
      {
        title: 'Le reçu ou la facture après paiement',
        description:
          'Dès que l’argent est encaissé, le client reçoit son reçu, et votre logiciel de facturation prépare la facture quand il le permet. Plus besoin de recopier un nom et un montant.',
      },
      {
        title: 'Les comptes qui tombent juste',
        description:
          'Le prestataire verse souvent plusieurs paiements d’un coup, moins ses frais. L’outil dit quels clients sont dans chaque versement, et l’export part chez la personne qui tient vos comptes.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et quand un simple lien suffit',
    intro: `Petites entreprises, associations, loueurs, organismes de formation, prestataires${NBSP}: vous encaissez par virement, par chèque ou par téléphone, et vous voulez que ça se fasse en ligne.`,
    items: [
      {
        title: 'Vous louez une salle ou des espaces',
        description:
          'La date est bloquée par un e-mail, et l’acompte arrive par virement quelques jours plus tard, ou jamais. La demande, le devis et l’acompte peuvent se suivre dans le même outil.',
        link: { label: 'L’outil de réservation de salles', to: '/outil-reservation-privatisation-salles' },
      },
      {
        title: 'Vos clients ont besoin d’un compte',
        description:
          'Ils veulent retrouver leurs factures, payer ce qui reste dû et télécharger leurs documents sans vous appeler. Le paiement prend alors place dans un espace client.',
        link: { label: 'L’offre espace client', to: '/espace-client-en-ligne-sur-mesure' },
      },
      {
        title: 'Vous courez après les paiements',
        description:
          'Un lien de paiement dans la relance évite au client de recopier un IBAN. Encore faut-il savoir chaque matin quelles factures sont en retard.',
        link: { label: 'Le suivi des factures en retard', to: '/suivi-factures-retard-relances' },
      },
      {
        title: 'Votre logiciel maison crée les factures',
        description:
          'Un reçu de paiement ne remplace pas une facture, et la facture électronique entre entreprises a ses propres règles. Si votre logiciel doit s’y adapter, autant prévoir les deux chantiers ensemble.',
        link: { label: 'Adapter un logiciel à la facture électronique', to: '/adapter-logiciel-facture-electronique' },
      },
      {
        title: 'Ce qui reste à faire de votre côté',
        description:
          'Vous ouvrez le compte chez le prestataire, à votre nom, et vous lui donnez vous-même vos justificatifs et vos coordonnées bancaires. Ensuite, vous m’invitez avec un accès limité. Je ne touche jamais l’argent et je ne saisis jamais de coordonnées bancaires.',
      },
      {
        title: `Acompte ou arrhes${NBSP}: à écrire avant d’encaisser`,
        description: `D’après Service Public (page lue le 28${NBSP}décembre 2026), quand votre client est un particulier et que le contrat ne précise rien, une somme versée d’avance est présumée être des arrhes${NBSP}: le client peut renoncer en les perdant, et le professionnel qui ne livre pas rend le double. Un acompte engage les deux côtés. Le mot choisi doit être écrit dans vos conditions, et l’outil affiche le même.`,
      },
      {
        title: `Pas besoin de moi${NBSP}: un seul prix, quelques paiements`,
        description: `Un stage à prix fixe, un don, un abonnement unique${NBSP}: le lien de paiement de Stripe se crée sans code, se partage par e-mail, par QR code ou avec un bouton sur votre site, et permet de rembourser (documentation lue le 28${NBSP}décembre 2026). Commencez par là. Le développement devient utile quand il faut un calendrier, un montant calculé ou un lien avec votre logiciel.`,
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
    title: 'Six étapes, de votre message au premier vrai paiement',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me dites ce que vous voulez encaisser, à quel moment, et avec quoi votre site est fait. Je vous réponds par e-mail${NBSP}: lien de paiement, branchement ou application, avec un ordre de prix.`,
      },
      {
        label: 'Vos règles',
        title: 'Écrites noir sur blanc',
        description:
          'Montant de l’acompte, date du solde, conditions d’annulation, qui peut rembourser, que faire d’un paiement refusé. Vous validez la liste avant la première ligne de code.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `L’acompte d’abord, les abonnements ou le lien avec la facturation ensuite${NBSP}: vous choisissez. Les frais du prestataire sont rappelés à côté, pour que vous voyiez le coût complet.`,
      },
      {
        label: 'Votre compte',
        title: 'Ouvert par vous, à votre nom',
        description:
          'Vous créez le compte chez le prestataire et vous fournissez vos justificatifs. Je vous dis où cliquer, sans jamais saisir vos informations à votre place.',
      },
      {
        label: 'Construction',
        title: 'Essayée avec de faux paiements',
        description:
          'Le prestataire fournit un mode test, sans argent réel. On y rejoue ensemble un paiement réussi, une carte refusée, une annulation et un remboursement.',
      },
      {
        label: 'Ouverture',
        title: 'Un vrai paiement, puis le compte rendu',
        description: `Vous faites un premier paiement réel de petit montant, puis son remboursement. Vous recevez un compte rendu écrit${NBSP}: comment rembourser, où voir les versements, comment retirer mon accès.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut ajouter le paiement en ligne à mon site ou à mon application (acomptes, abonnements, remboursements), et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, ajoute le paiement en ligne à un site ou à une application, à distance, partout en France${NBSP}: acompte à la réservation, abonnement, facture payée par un lien, remboursement, lien avec le logiciel de gestion. Un paiement relié à un outil déjà en place coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, une application sur mesure avec paiement de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils, et la maintenance de 100 à 300${NBSP}€ par mois si vous la voulez. Les frais du prestataire de paiement s’ajoutent à chaque encaissement. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail, et il dit si un simple lien de paiement suffit.`,
      },
      {
        question: `Combien prend le prestataire sur chaque paiement${NBSP}?`,
        answer: `Prenons un acompte de 300${NBSP}€ payé par carte, avec les tarifs lus le 28${NBSP}décembre 2026. Stripe prend 4,75${NBSP}€ (1,5${NBSP}% + 0,25${NBSP}€, carte standard de l’Espace économique européen). Mollie prend 3,85${NBSP}€ (1,20${NBSP}% + 0,25${NBSP}€, carte Cartes Bancaires de particulier). PayPlug prend 4,75${NBSP}€ hors taxes avec l’offre Starter (1,5${NBSP}% + 0,25${NBSP}€, carte de particulier de la zone euro), plus 10${NBSP}€ par mois. Par prélèvement, GoCardless prend 2${NBSP}€ hors TVA (1${NBSP}% + 0,20${NBSP}€, plafonnés à 2${NBSP}€ en zone euro, offre Standard). Les tarifs changent et dépendent de la carte${NBSP}: vérifiez la page du prestataire avant de vous décider.`,
      },
      {
        question: `Un simple lien de paiement suffit-il${NBSP}?`,
        answer: `Souvent, oui. Si vous vendez une seule chose à un prix fixe, si vous encaissez quelques paiements par mois ou si vous proposez un seul abonnement, créez un lien chez votre prestataire${NBSP}: chez Stripe, il se fait sans code. Un développement se justifie quand le montant se calcule, quand le paiement doit bloquer une date ou ouvrir un accès, ou quand quelqu’un recopie chaque paiement dans un autre logiciel. Je vous le dis dès le premier avis, même si la réponse est de ne rien développer.`,
      },
      {
        question: `Carte ou prélèvement pour un abonnement${NBSP}?`,
        answer: `La carte est la plus simple pour le client et confirme le paiement tout de suite, mais elle expire et se remplace. Le prélèvement demande un IBAN et met plus de temps à être confirmé, et il coûte souvent moins cher sur des montants réguliers${NBSP}: 0,35${NBSP}€ par prélèvement SEPA chez Stripe et Mollie, 1${NBSP}% + 0,20${NBSP}€ plafonnés à 2${NBSP}€ en zone euro chez GoCardless (offre Standard, prix hors TVA). Chez Stripe, la gestion des abonnements est facturée 0,7${NBSP}% du volume d’abonnements. Tarifs lus le 28${NBSP}décembre 2026. On peut aussi proposer les deux.`,
      },
      {
        question: `Que se passe-t-il quand je rembourse un client${NBSP}?`,
        answer: `Chez Stripe (pages lues le 28${NBSP}décembre 2026), vous remboursez tout ou partie du paiement, et l’argent retourne sur le moyen de paiement d’origine, en 5 à 10${NBSP}jours ouvrés selon la banque du client. Rembourser une carte n’ajoute pas de frais, mais ceux du paiement de départ ne vous sont pas rendus${NBSP}: sur un acompte de 300${NBSP}€, vous perdez donc 4,75${NBSP}€. Dans votre outil, le remboursement est relié à la réservation ou à la facture.`,
      },
      {
        question: `Mon client devra-t-il valider le paiement avec sa banque${NBSP}?`,
        answer: `Le plus souvent, oui. D’après la note de l’Observatoire de la sécurité des moyens de paiement, publiée par la Banque de France (document d’avril 2021, lu le 28${NBSP}décembre 2026), un paiement par carte fait par le client sur internet est soumis à l’authentification forte, avec quelques exemptions, et sa banque peut toujours la demander. Pour un abonnement, le client valide à la souscription${NBSP}; les paiements suivants, lancés par vous, n’y sont pas soumis, à condition de garder la trace de cette première validation. J’utilise les pages de paiement du prestataire, qui gèrent cette étape.`,
      },
      {
        question: `Verrez-vous passer notre argent ou les cartes de nos clients${NBSP}?`,
        answer:
          'Non. Le compte est ouvert à votre nom, et l’argent va du client au prestataire, puis sur votre compte bancaire. Le client saisit sa carte sur la page du prestataire, et votre site ne garde aucun numéro de carte. J’ai seulement un accès limité pour faire le branchement, que vous retirez quand vous voulez.',
      },
      {
        question: `Avez-vous déjà mis en place des paiements en ligne${NBSP}?`,
        answer:
          'Oui. J’ai travaillé sur Izidoor, une plateforme de réservation pour les structures de sport et de loisirs, avec le paiement Stripe, les acomptes et les remboursements. J’ai aussi créé DevLeadHunter, mon propre logiciel, qui encaisse par Stripe et met le site du client en ligne dès le paiement.',
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Réservation en ligne, annulations, logiciel du marché ou sur mesure, prix d’un outil${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Dites-moi ce que vous voulez encaisser',
    description: `Un acompte, un abonnement, des factures${NBSP}? Le lien de votre site et le nombre de paiements par mois suffisent pour commencer. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mon besoin',
  },
  mobileContactBar: {
    text: `Le paiement en ligne sur votre site${NBSP}?`,
    buttonLabel: 'Décrire mon besoin',
  },
}
