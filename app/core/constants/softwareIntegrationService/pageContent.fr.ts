import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Prices read on 29 November 2026 in the site's own pages (inventory software test, budget estimator, llms.txt); no outside legal or publisher fact is stated.
export const SOFTWARE_INTEGRATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut relier mon logiciel de stock à ma facturation${NBSP}?`,
    description: `Vous ressaisissez les mêmes chiffres d’un logiciel à l’autre${NBSP}? Je relie stock, facturation, boutique en ligne et comptabilité. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName: 'Connexion sur mesure entre deux logiciels pour supprimer la double saisie',
  },
  breadcrumbLabel: 'Relier deux logiciels',
  shareImage: {
    titleLines: ['Vos logiciels ne se parlent pas ?', 'Je les relie'],
    highlight: 'Je les relie',
    subtitle: 'Stock, facturation, boutique en ligne, comptabilité : plus de double saisie',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Vos logiciels ne se parlent pas ? Je les relie pour ne plus ressaisir, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Vos logiciels ne se parlent pas${NBSP}? `,
    titleHighlight1: 'Je les relie',
    titlePart2: ' pour ne plus ressaisir',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je travaille à distance partout en France. Je relie les logiciels qu’une petite entreprise utilise déjà (stock, devis et factures, boutique en ligne, CRM, comptabilité, planning, tableur) pour que le même chiffre ne soit plus saisi deux fois${NBSP}: par un export et un import automatiques, par une connexion directe entre les deux logiciels, ou par un petit outil placé entre eux. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; un complément sur mesure branché sur vos logiciels coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Demander un premier avis',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Vous gardez vos logiciels',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce que vos deux logiciels permettent',
    intro: `Je ne peux pas chiffrer un lien entre deux logiciels sans les avoir vus${NBSP}: tout dépend de ce que chacun laisse sortir et entrer. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’écrivez le nom de vos deux logiciels et ce que vous ressaisissez de l’un à l’autre. Sous 48${NBSP}h, je vous dis par e-mail si le lien est possible, par quelle voie, et si un connecteur tout fait existe déjà. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Complément sur mesure branché sur vos logiciels',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `C’est l’ordre de prix que donne le test de gestion de stock de ce site${NBSP}: 2${NBSP}500 à 4${NBSP}000${NBSP}€ pour une équipe de 2 à 4 personnes sur un seul dépôt, 4${NBSP}000 à 7${NBSP}000${NBSP}€ pour une équipe plus grande ou plusieurs dépôts. Payé une seule fois, en plus de votre abonnement actuel.`,
        isHighlighted: false,
        link: { label: 'Le test de gestion de stock', to: '/outils/logiciel-gestion-de-stock' },
      },
      {
        title: 'Automatisation avec l’IA',
        price: `À partir de 2${NBSP}500${NBSP}€ HT`,
        description: `Quand ce qu’il faut recopier n’arrive pas dans un logiciel mais dans un e-mail ou un PDF${NBSP}: un bon de commande, une facture fournisseur, un bon de livraison. L’outil le lit, vous le montre, et vous validez avant qu’il l’écrive dans votre logiciel.`,
        isHighlighted: false,
      },
      {
        title: 'Outil métier sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand le vrai problème est le tableur qui sert de pont entre tous vos logiciels. Un outil fait pour vous le remplace et reste relié à votre facturation et à votre comptabilité. C’est le prix de la plupart des outils de TPE et PME.`,
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
    ],
    notes: [
      `Si un connecteur tout fait suffit, chez l’éditeur d’un de vos logiciels ou ailleurs, je vous le dis au premier avis${NBSP}: vous n’avez pas besoin d’un développement.`,
      `Maintenance ensuite, si vous le souhaitez${NBSP}: de 100 à 300${NBSP}€ par mois.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre lien est écrit dans le devis par options, après avoir vu les deux logiciels.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Demander un premier avis',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Faire d’abord le test de gestion de stock',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque projet',
    title: 'Ce qui ne change pas, quels que soient vos logiciels',
    intro: 'Relier deux logiciels, c’est toucher à vos factures, à votre stock, à vos clients. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est développé avant votre accord',
        description:
          'Le premier avis et l’état des lieux sont une lecture. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Vous gardez vos logiciels',
        description:
          'Je ne vous demande pas d’en changer. Le lien s’ajoute à ce que vous utilisez déjà, et votre équipe garde ses habitudes.',
      },
      {
        title: 'Un devis par options',
        description: `Le lien qui vous fait gagner le plus de temps, ceux qui peuvent attendre, ce qui serait un plus${NBSP}: chaque ligne a son prix, et vous choisissez.`,
      },
      {
        title: 'Essai sur des données de test d’abord',
        description:
          'Le lien tourne d’abord sur un export ou sur un compte d’essai. Vos vraies factures et votre vrai stock ne sont touchés que quand les chiffres tombent juste.',
      },
      {
        title: 'Les accès et le code restent à vous',
        description: `Les clés d’accès à vos logiciels sont créées à votre nom, et le code est rangé dans un dépôt à votre nom. Vous pouvez changer de développeur quand vous voulez, moi compris.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Ce qui passe d’un logiciel à l’autre, à quel moment, où lire le journal des transferts et quoi faire si l’un d’eux échoue, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise de 2 à 30 personnes, qui garde ses logiciels et qui recopie les mêmes chiffres de l’un à l’autre.',
    items: [
      {
        title: 'Stock et facturation ne se parlent pas',
        description:
          'Vous avez un logiciel de stock comme Odoo, Erplain ou Dolibarr, et un autre pour vos devis et vos factures. Chaque vente est saisie deux fois, et le stock est faux dès qu’on oublie la seconde.',
      },
      {
        title: 'Les commandes de la boutique en ligne sont recopiées',
        description:
          'Une commande arrive sur le site, quelqu’un la retape dans la facturation, puis sort les articles du stock à la main. Le soir, le site vend encore un produit que vous n’avez plus.',
      },
      {
        title: 'La comptabilité attend un fichier chaque mois',
        description:
          'Vous exportez vos factures, vous retouchez le fichier dans Excel et vous l’envoyez à votre comptable. Un export automatique sort le bon fichier, au bon format, sans y penser.',
      },
      {
        title: 'CRM, planning et tableur ont chacun leur fiche client',
        description:
          'Le même client existe à trois endroits, avec trois numéros de téléphone. Dans ma mission en cours, je travaille justement sur une intégration avec un CRM.',
      },
      {
        title: 'Ce que j’ai déjà construit',
        description:
          'Je développe des API depuis des années. Stockpme, mon logiciel de gestion de stock et d’inventaire, suit les produits et leurs mouvements sur plusieurs dépôts, avec des étiquettes QR. Gest-Time suit le temps de travail par chantier. Dans DevLeadHunter, le paiement en ligne et l’envoi des e-mails sont reliés au reste de l’outil.',
      },
      {
        title: `Pas besoin de moi${NBSP}: un connecteur tout fait suffit`,
        description:
          'Certains logiciels se relient entre eux par un réglage ou par un connecteur que vend leur éditeur. Quand c’est votre cas, je vous le dis dès le premier avis, et vous n’avez rien à me commander.',
        isOutOfScope: true,
      },
      {
        title: `Pas possible${NBSP}: un logiciel fermé`,
        description:
          'Si l’un des deux logiciels n’a ni export, ni import, ni API, on ne peut rien y brancher proprement. Je ne bricole pas un robot qui clique à votre place sur les écrans. Je vous le dis, et on regarde s’il vaut mieux changer ce logiciel.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: les gros progiciels, l’urgence, le déplacement`,
        description:
          'Je ne me connecte pas à un progiciel d’entreprise comme SAP, ni à un logiciel écrit avec une technologie que je ne pratique pas. Mais si vous pouvez en sortir un fichier, je crée un outil web qui part de ce fichier. Je ne fais pas de dépannage dans l’heure et je n’interviens pas sur place.',
        link: { label: 'Un outil web à partir d’un export SAP', to: '/outil-web-a-partir-export-sap' },
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message au premier transfert',
    intro: 'Vous pouvez vous arrêter après chaque étape. Vos logiciels continuent de tourner pendant tout le travail.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’écrivez le nom des deux logiciels et ce que vous ressaisissez. Je lis ce que leurs éditeurs publient et je vous réponds par e-mail${NBSP}: lien possible ou non, par quelle voie, connecteur tout fait ou sur mesure.`,
      },
      {
        label: 'État des lieux',
        title: 'Voir les deux logiciels de l’intérieur',
        description: `Vous me montrez un export, une vraie facture, une fiche article. On décide ensemble quel logiciel fait foi pour chaque donnée${NBSP}: le prix, le stock, la fiche client.`,
      },
      {
        label: 'Devis',
        title: 'La voie la plus simple qui marche',
        description: `Un fichier exporté et importé tout seul, une connexion directe quand les deux logiciels ont une API, ou un petit outil entre les deux. Chaque option a son prix, et vous choisissez.`,
      },
      {
        label: 'Mise en route',
        title: 'Essai, premier transfert, compte rendu',
        description:
          'Le lien tourne d’abord sur des données de test. Quand les chiffres tombent juste, il passe sur vos vraies données, et vous recevez un compte rendu écrit.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut relier mon logiciel de stock à mon logiciel de facturation${NBSP}?`,
        answer: `Un développeur qui lit ce que les deux logiciels laissent sortir et entrer, puis écrit le lien entre eux. Je suis Léo Guillaume, développeur freelance près de Rennes, et je le fais à distance, partout en France, pour les petites entreprises. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail${NBSP}: je vous dis si le lien est possible et par quelle voie. Un complément sur mesure branché sur vos logiciels coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, sur devis par options.`,
      },
      {
        question: `Comment relier deux logiciels qui ne se parlent pas${NBSP}?`,
        answer: `Il y a trois façons. La première${NBSP}: le logiciel A exporte un fichier (Excel ou CSV) et le logiciel B l’importe, et un petit programme le fait tout seul, chaque nuit ou chaque heure. La deuxième${NBSP}: une connexion directe, quand les deux logiciels ont une API, c’est-à-dire une porte prévue par l’éditeur pour qu’un autre programme lise ou écrive des données sans passer par l’écran${NBSP}; la vente arrive alors dans l’autre logiciel presque aussitôt. La troisième${NBSP}: un petit outil placé entre les deux, quand aucun ne s’y prête tel quel, qui reçoit les données de l’un, les met en forme et les envoie à l’autre. Je choisis toujours la voie la plus simple qui marche.`,
      },
      {
        question: `Combien coûte un connecteur sur mesure entre deux logiciels${NBSP}?`,
        answer: `Ça dépend de ce que les deux logiciels permettent, et je ne le sais qu’après les avoir vus. Le premier avis est gratuit. Pour vous situer, voici les prix affichés sur ce site${NBSP}: de 2${NBSP}500 à 7${NBSP}000${NBSP}€, payés une seule fois, pour un complément sur mesure branché sur vos logiciels, à partir de 2${NBSP}500${NBSP}€ pour une automatisation avec l’IA, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils métier sur mesure, puis de 100 à 300${NBSP}€ par mois de maintenance si vous la voulez. Votre prix est écrit dans un devis par options, avant tout développement.`,
      },
      {
        question: `Peut-on toujours relier deux logiciels${NBSP}?`,
        answer: `Non. Si l’un des deux n’a ni export, ni import, ni API, il n’y a pas de porte où se brancher, et je ne vous vends pas un lien fragile. Pour le savoir, cherchez dans les réglages ou dans l’aide de chaque logiciel les mots «${NBSP}export${NBSP}», «${NBSP}import${NBSP}», «${NBSP}API${NBSP}», «${NBSP}intégrations${NBSP}» ou «${NBSP}connecteurs${NBSP}», et regardez si votre formule d’abonnement y donne droit. Si vous ne trouvez pas, envoyez-moi le nom des deux logiciels${NBSP}: je lis leur documentation et je vous réponds au premier avis.`,
      },
      {
        question: `Faut-il changer de logiciel pour éviter la double saisie${NBSP}?`,
        answer: `Le plus souvent, non. Si vos logiciels font bien leur travail chacun de leur côté, les relier coûte moins cher que d’en changer, et votre équipe garde ses habitudes. Parfois un connecteur tout fait existe déjà, et je vous le dis. Je propose de changer quand un logiciel est fermé, ou quand un tableur fait à lui seul le travail d’un outil qui n’existe pas chez vous. Le test gratuit «${NBSP}Quel logiciel pour gérer votre stock${NBSP}?${NBSP}» de ce site dit en 2 minutes si un complément sur mesure suffit.`,
      },
      {
        question: `Peut-on connecter mon logiciel à ma boutique en ligne${NBSP}?`,
        answer: `Souvent, oui. Le but est simple${NBSP}: une commande passée sur le site crée la facture et sort les articles du stock, et le stock du logiciel met à jour celui qui s’affiche sur le site. Ce qui est faisable dépend de la boutique et du logiciel, et de ce que chacun laisse lire et écrire. Envoyez-moi leurs deux noms${NBSP}: je vous réponds sous 48${NBSP}h, gratuitement.`,
      },
      {
        question: `Peut-on envoyer automatiquement mes factures vers ma comptabilité${NBSP}?`,
        answer: `Oui, dans la plupart des cas, par un export automatique. Votre comptable vous dit quel fichier son logiciel sait importer, et le lien produit ce fichier à partir de votre facturation, à la fréquence que vous voulez. Vous ne retouchez plus rien dans Excel avant de l’envoyer. Si votre logiciel de facturation propose déjà cet export, je vous le montre et il n’y a rien à développer.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour relier deux logiciels, tout se fait avec des accès créés à votre nom.`,
      },
      {
        question: `Que se passe-t-il si l’un des deux logiciels change${NBSP}?`,
        answer: `Un éditeur peut modifier son export ou son API, et le lien doit alors être adapté. C’est pour ça que chaque transfert est noté dans un journal et qu’une erreur vous est signalée par e-mail, au lieu de passer inaperçue. Le code et les accès sont à votre nom${NBSP}: vous, un autre développeur ou moi pouvons faire la correction. Si vous voulez que je suive le lien, la maintenance coûte de 100 à 300${NBSP}€ par mois.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Logiciel de stock, logiciel du marché ou sur mesure, tableur qui déborde, facture électronique${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Écrivez-moi le nom de vos deux logiciels',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est développé avant votre accord sur un prix.`,
    button: 'Demander un premier avis',
  },
  mobileContactBar: {
    text: `Deux logiciels à relier${NBSP}?`,
    buttonLabel: 'Demander un premier avis',
  },
}
