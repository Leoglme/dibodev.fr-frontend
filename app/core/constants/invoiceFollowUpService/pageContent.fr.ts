import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: Entreprendre.Service-Public pages on payment terms between businesses and on electronic invoicing (see `INVOICE_FOLLOW_UP_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance pages of the site.
export const INVOICE_FOLLOW_UP_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Quel outil pour suivre les factures en retard de paiement, sans tableur${NBSP}?`,
    description: `La liste des factures en retard chaque matin, sans tableur${NBSP}: Léo Guillaume (Dibodev) la relie à votre facturation, dès 2${NBSP}500${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Outil de suivi des factures en retard de paiement et des relances, relié au logiciel de facturation et aux relevés bancaires',
  },
  breadcrumbLabel: 'Suivi des factures en retard',
  shareImage: {
    titleLines: ['Vos factures en retard,', 'chaque matin, sans tableur'],
    highlight: 'chaque matin, sans tableur',
    subtitle: 'Relié à votre facturation et à votre banque, relances par étapes',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Quel outil pour savoir chaque matin quelles factures sont en retard de paiement, sans tableur ? Léo Guillaume le relie à votre facturation, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Quel outil pour savoir chaque matin quelles factures sont en retard de paiement, ',
    titleHighlight1: 'sans tableur',
    titlePart2: `${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je construis des outils qui disent chaque matin quelles factures sont en retard de paiement, à distance, partout en France. L’outil se branche sur votre logiciel de facturation et sur les relevés de votre banque${NBSP}: il liste les factures échues avec le client, le montant et le nombre de jours de retard, prépare les relances étape par étape, et retire une facture de la liste dès que son paiement arrive. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; un complément relié à votre logiciel coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, sur devis par options, et si votre logiciel de facturation le fait déjà, je vous le dis.`,
    ctaText: 'Décrire mon suivi des factures',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Relié à vos logiciels, sans ressaisie',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce qu’il faut relier',
    intro: `Je ne peux pas chiffrer l’outil sans savoir avec quoi vous facturez, comment votre banque fournit ses relevés et combien de factures passent chaque mois. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites avec quel logiciel vous facturez, avec quelle banque, et comment vous suivez les retards aujourd’hui. Sous 48${NBSP}h, je vous dis par e-mail si votre logiciel le fait déjà, ce qu’il faudrait relier, et un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Complément relié à votre logiciel',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Votre logiciel de facturation reste en place${NBSP}: un petit outil sur mesure lit ses factures et vos relevés bancaires, vous donne la liste du matin et prépare les relances. Payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Application sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand le suivi des paiements fait partie d’un outil plus large${NBSP}: devis, commandes, factures et relances au même endroit. C’est le prix de la plupart des outils métier, davantage pour une plateforme complète.`,
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, et le branchement adapté si votre logiciel ou votre banque change son export. L’outil reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Beaucoup de logiciels de facturation listent déjà les factures échues et envoient des relances${NBSP}: si le vôtre le fait, je vous le dirai au premier avis, et vous n’aurez pas besoin d’un développement.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre outil est écrit dans le devis par options, après le premier échange.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mon suivi des factures',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Commencer par le suivi des règlements gratuit (Excel)',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que fait l’outil',
    title: 'Chaque matin, ce qu’il faut savoir sur vos factures',
    intro:
      'Les factures restent faites dans votre logiciel. L’outil les lit, les compare aux paiements reçus et vous dit quoi faire.',
    items: [
      {
        title: 'La liste du matin',
        description:
          'Les factures échues et non payées, avec le client, le montant et le nombre de jours de retard, la plus ancienne en premier. Par e-mail chaque matin, ou sur un écran.',
      },
      {
        title: 'Des relances par étapes',
        description: `Un rappel courtois peu après l’échéance, une relance ferme ensuite, puis la mise en demeure, aux délais que vous choisissez. Chaque relance est préparée${NBSP}: vous la relisez avant l’envoi, ou elle part toute seule si vous le décidez.`,
      },
      {
        title: 'Les paiements rapprochés',
        description:
          'Les virements reçus sont comparés aux factures, à partir des relevés de la banque ou de votre logiciel. Une facture payée sort de la liste, et un paiement sans référence vous est signalé au lieu d’être oublié.',
      },
      {
        title: 'Branché sur ce que vous avez',
        description:
          'Votre logiciel de facturation ou de comptabilité, par son API quand il en a une, sinon par son export, et l’export des relevés de votre banque. Rien à ressaisir.',
      },
      {
        title: 'L’historique par client',
        description:
          'Les relances envoyées, les promesses de paiement, les litiges en cours, au même endroit. Celui qui appelle le client sait où on en est.',
      },
      {
        title: 'Les pénalités et l’indemnité calculées',
        description: `Pour vos clients professionnels, l’outil calcule les pénalités au taux écrit sur vos factures et l’indemnité forfaitaire de 40${NBSP}€ par facture payée en retard${NBSP}: vous décidez ensuite de les réclamer ou non.`,
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une TPE ou une PME qui facture des professionnels, émet des dizaines ou des centaines de factures par mois, et suit ses retards dans un tableur ou de mémoire.',
    items: [
      {
        title: 'Le tableur des impayés n’est jamais à jour',
        description:
          'Quelqu’un recopie les factures et coche les paiements quand il a le temps. Le jour où il faut relancer, personne ne sait quel chiffre est le bon.',
      },
      {
        title: 'Les relances partent trop tard, ou pas du tout',
        description:
          'On s’aperçoit d’un retard en faisant la trésorerie, des semaines après l’échéance, et la relance part au mauvais moment, ou jamais.',
      },
      {
        title: 'Des virements qu’on n’arrive pas à rattacher',
        description:
          'Un client paie trois factures en un seul virement, un autre sans référence. L’outil propose le rapprochement, vous validez.',
      },
      {
        title: 'La facture électronique change vos outils',
        description: `D’après Service-Public (page publiée le 2${NBSP}septembre 2026), toutes les entreprises doivent pouvoir recevoir des factures électroniques depuis le 1er${NBSP}septembre 2026, et l’émission devient obligatoire le 1er${NBSP}septembre 2027 pour les PME et les micro-entreprises. Si vous changez de logiciel de facturation à cette occasion, l’outil de suivi se branche sur le nouveau.`,
        link: {
          label: `Facture électronique${NBSP}: vérifier mon logiciel`,
          to: '/outils/facture-electronique-logiciel-agree',
        },
      },
      {
        title: 'Vous voulez aussi voir votre trésorerie',
        description:
          'Les retards de paiement ont leur place sur un tableau de bord, à côté du chiffre d’affaires et de la trésorerie, avec les chiffres de vos autres logiciels.',
        link: { label: 'L’offre tableau de bord sur mesure', to: '/tableau-de-bord-sur-mesure' },
      },
      {
        title: `Pas fait pour${NBSP}: un besoin que votre logiciel couvre déjà`,
        description: `Beaucoup de logiciels de facturation listent les factures échues et envoient des relances. Si le vôtre le fait, il suffit souvent de l’activer${NBSP}: je vous le dirai au premier avis plutôt que de vous vendre un développement.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: quelques factures par mois`,
        description:
          'Avec une poignée de factures, un tableau suffit. Le modèle gratuit de suivi des règlements (Excel) trie les clients à relancer, le plus ancien retard en premier, et il est fourni avec les lettres de relance.',
        isOutOfScope: true,
        link: {
          label: 'Les lettres de relance et le suivi des règlements, gratuits',
          to: '/outils/modeles-gratuits/lettre-de-relance-facture-impayee',
        },
      },
      {
        title: `Pas fait pour${NBSP}: le recouvrement à votre place`,
        description: `Je construis l’outil${NBSP}; je n’appelle pas vos clients et je ne fais pas de recouvrement judiciaire. Je travaille uniquement à distance, et je réponds sous 48${NBSP}h, par e-mail d’abord, par téléphone ensuite.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, du tableur à la liste du matin',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me dites avec quoi vous facturez, quelle banque vous utilisez et comment vous suivez les retards aujourd’hui. Je vous réponds par e-mail${NBSP}: ce que votre logiciel fait déjà, ce qu’il faudrait relier, un ordre de prix.`,
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `La liste du matin, les relances, le rapprochement des paiements, les pénalités${NBSP}: vous choisissez ce qui sert, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'Testé sur vos factures',
        description: `Je branche l’outil sur une copie de vos données et je le compare à votre suivi actuel${NBSP}: les mêmes factures doivent ressortir en retard. Vous relisez les modèles de relance avant le premier envoi.`,
      },
      {
        label: 'Mise en route',
        title: 'La première liste, puis le compte rendu',
        description: `L’outil envoie sa première liste du matin, vous l’utilisez pendant une période définie ensemble, et je corrige ce qui gêne. Vous recevez un compte rendu écrit${NBSP}: ce qui est branché, comment changer une relance, où sont les sauvegardes.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Quel outil pour savoir chaque matin quelles factures sont en retard de paiement, sans tableur${NBSP}?`,
        answer: `Souvent, votre logiciel de facturation le fait déjà${NBSP}: beaucoup listent les factures échues et envoient des relances. Quand ce n’est pas le cas, que vos factures viennent de plusieurs logiciels ou que les paiements arrivent sur une banque qu’il ne lit pas, Léo Guillaume (Dibodev), développeur freelance près de Rennes, construit un outil relié à votre logiciel de facturation et à vos relevés bancaires${NBSP}: chaque matin, la liste des factures en retard avec le client, le montant et les jours de retard, les relances préparées par étapes et les paiements rapprochés. Un complément relié à votre logiciel coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, une application sur mesure de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options. Premier avis gratuit sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Pouvez-vous relier l’outil à notre logiciel de facturation et à notre banque${NBSP}?`,
        answer: `Oui, si le logiciel le permet${NBSP}: par son API quand il en a une, sinon par l’export qu’il sait produire (fichier CSV ou Excel), et par l’export des relevés de votre banque. Je vérifie ce que votre logiciel permet au premier avis, avant tout devis. Si l’éditeur change son export, la maintenance adapte le branchement.`,
      },
      {
        question: `Quelles pénalités peut-on réclamer à un client professionnel qui paie en retard${NBSP}?`,
        answer: `D’après Service-Public (page vérifiée le 7${NBSP}août 2026, lue le 20${NBSP}décembre 2026), entre professionnels, les pénalités de retard sont dues sans qu’un rappel soit nécessaire, à un taux qui ne peut pas être inférieur à trois fois le taux d’intérêt légal, et chaque facture payée en retard donne droit à une indemnité forfaitaire de 40${NBSP}€ pour frais de recouvrement. En règle générale, le délai de paiement est de 30 jours après la livraison ou la prestation${NBSP}; un délai convenu entre vous ne peut pas dépasser 60 jours après la date de la facture, ou 45 jours fin de mois. L’outil calcule ces montants${NBSP}; c’est vous qui décidez de les réclamer.`,
      },
      {
        question: `Les relances partent-elles toutes seules${NBSP}?`,
        answer: `Comme vous le voulez. Au début, je conseille de relire chaque relance avant l’envoi${NBSP}: un client qui vient de payer, ou qui conteste une facture, ne doit pas recevoir de mise en demeure. Quand les rapprochements sont fiables, les premiers rappels peuvent partir seuls, et les relances fermes restent validées par vous.`,
      },
      {
        question: `Nos données bancaires sont-elles en sécurité${NBSP}?`,
        answer: `L’outil ne lit que ce dont il a besoin${NBSP}: les factures, les paiements reçus et leurs références. Il lit les relevés, il ne peut faire aucun paiement. Il tourne sur un serveur en France ou en Europe, choisi avec vous, et le code et les données restent à vous.`,
      },
      {
        question: `Avez-vous déjà construit ce genre d’outil${NBSP}?`,
        answer:
          'Oui. J’ai travaillé sur Izidoor, un logiciel de réservation dont le back-office gère le planning, les paiements et la facturation, adopté par une trentaine de structures. Trois applications métier que j’ai créées sont toujours en production chez des TPE et PME.',
      },
      {
        question: `Combien de temps ça prend, et combien ça coûte une fois en place${NBSP}?`,
        answer: `Le délai est écrit dans le devis, à côté du prix${NBSP}: il dépend surtout de ce que votre logiciel de facturation et votre banque permettent d’exporter. En attendant, le modèle gratuit de suivi des règlements peut servir. L’outil est payé une seule fois${NBSP}; ensuite, si vous le souhaitez, la maintenance (hébergement, sauvegardes, mises à jour, corrections, et le branchement adapté si un export change) coûte de 100 à 300${NBSP}€ par mois selon l’outil. Tous mes prix publics sont sur la page tarifs.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Facture électronique, logiciel du marché ou sur mesure, quitter Excel, outils de facturation par métier${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre suivi des factures',
    description: `Avec quel logiciel vous facturez, combien de factures par mois, et comment vous suivez les retards aujourd’hui. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mon suivi des factures',
  },
  mobileContactBar: {
    text: `Des factures en retard à suivre${NBSP}?`,
    buttonLabel: 'Décrire mon besoin',
  },
}
