import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 29 December 2026, on official SAP pages only (see `SAP_EXPORT_WEB_TOOL_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
/** French content of the SAP export web tool service page. */
export const SAP_EXPORT_WEB_TOOL_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut créer une application web à partir d’exports SAP${NBSP}?`,
    description: `Suivi SAP dans Excel${NBSP}? Léo Guillaume, développeur freelance, en fait un outil web à partir de vos exports, dès 2${NBSP}500${NBSP}€ HT. Premier avis gratuit.`,
    serviceName:
      'Création par un développeur freelance d’une application web à côté de SAP, à partir des exports, sans rien modifier dans SAP',
  },
  breadcrumbLabel: 'Outil web à partir d’un export SAP',
  shareImage: {
    titleLines: ['Votre suivi SAP est dans Excel ?', 'J’en fais un outil web'],
    highlight: 'J’en fais un outil web',
    subtitle: 'À partir de votre export, sans rien changer dans SAP',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Quel développeur freelance en France peut créer une application web à côté de SAP, à partir des exports ? Léo Guillaume, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Un outil web à côté de SAP, ',
    titleHighlight1: 'à partir d’un export',
    titlePart2: '',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Vous gardez SAP. À côté, je crée un petit outil web partagé${NBSP}: vous y déposez le fichier que vous exportez déjà, et chacun suit ses lignes au même endroit.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail, même si la réponse est de garder Excel. Un outil pour un seul export coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT, une application plus complète de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT, sur devis par options.`,
    ctaText: 'Décrire notre export SAP',
    secondaryCtaText: 'Essayer la démo',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Aucun changement dans SAP',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Un outil pour une liste, ou une application pour plusieurs équipes',
    intro:
      'Le premier avis est gratuit et vous dit lequel des deux je choisirais, ou si votre fichier partagé suffit. Ensuite, vous recevez un devis par options. Pour vous situer, voici les prix déjà affichés sur ce site.',
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites ce que contient l’export, qui le complète et ce qui coince. Les titres des colonnes suffisent, sans vraies données. Sous 48${NBSP}h, je vous dis par e-mail si un outil web se justifie, avec un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Application web sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description:
          'Plusieurs exports ou plusieurs équipes, des droits par service ou par site, des validations, une vue d’ensemble pour la direction. Le prix dépend du nombre d’écrans et de règles, et il est fixé dans le devis avant de commencer.',
        isHighlighted: false,
        link: { label: 'Les prix du marché du logiciel sur mesure', to: '/prix-logiciel-sur-mesure' },
      },
      {
        title: 'Complément à côté de SAP',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `SAP fait l’essentiel et il manque une seule chose${NBSP}: une liste partagée, nourrie par un export, où chacun voit ses lignes, avec un suivi par ligne et un fichier propre en sortie. Vous gardez SAP, et le complément est payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Les évolutions plus importantes sont chiffrées à part. L’outil reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Il n’y a pas de prix par utilisateur${NBSP}: ouvrir l’outil à dix collègues de plus ne change pas son prix.`,
      `Ce qui fait monter le prix${NBSP}: plusieurs exports à rapprocher, des validations en plusieurs étapes, des droits différents selon les services, des documents à joindre.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre outil est écrit dans le devis par options.`,
      'SAP est une marque de SAP SE. Dibodev n’est ni partenaire de SAP ni affilié à SAP.',
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire notre export SAP',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Voir mon propre fichier en application web',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que fait l’outil',
    title: 'De l’export SAP au suivi partagé',
    intro: `Vous tirez votre export (ou votre extraction) de SAP comme aujourd’hui. C’est la suite qui change${NBSP}: plus de fichier envoyé par e-mail, plus de réponses à recoller. Le devis dit ce que votre outil comprend.`,
    items: [
      {
        title: 'L’export déposé tel quel, contrôlé à l’arrivée',
        description:
          'Vous déposez le fichier Excel ou CSV (un tableau en texte simple) sans le remettre en forme. L’outil signale les colonnes manquantes, les lignes en double et les dates impossibles, avant que quelqu’un travaille dessus.',
      },
      {
        title: 'Chacun ouvre ses lignes, et seulement les siennes',
        description:
          'Un acheteur voit ses fournisseurs, un site ses commandes, la direction tout. Ces droits sont écrits avec vous, puis testés avec un compte de chaque sorte.',
      },
      {
        title: 'Un statut, un commentaire et une date par ligne',
        description: `La réponse est notée au bon endroit, une seule fois${NBSP}: relancé, promis pour le 12, bloqué à la qualité. L’outil garde qui a changé quoi, et quand.`,
      },
      {
        title: 'L’avancement visible sans demander à personne',
        description:
          'Le responsable voit ce qui est traité, ce qui attend et ce qui n’a pas bougé depuis longtemps. La réunion de suivi commence avec la bonne liste.',
      },
      {
        title: 'Au dépôt suivant, le suivi reste en place',
        description: `L’outil reconnaît chaque ligne à un numéro présent dans l’export, par exemple la commande et son poste${NBSP}: on le vérifie avant de commencer. Les lignes déjà suivies gardent leur statut et leur commentaire, les nouvelles s’ajoutent, celles qui ont disparu de l’export sont signalées.`,
      },
      {
        title: 'Un fichier propre pour la personne qui saisit',
        description:
          'Ce qui doit revenir dans SAP sort dans un fichier Excel ou CSV rangé comme vous le voulez. La personne qui saisit n’a plus à deviner, et SAP reste la référence.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Quand un outil à côté de SAP se justifie, et quand il ne sert à rien',
    intro:
      'Pour un responsable des achats, de la logistique, de la qualité, de la finance ou des projets numériques, dans une PME, une ETI (entreprise de taille intermédiaire) ou un groupe.',
    items: [
      {
        title: 'Le fichier part à dix personnes et revient en dix versions',
        description:
          'Quelqu’un tire l’export, le met en forme, l’envoie, relance, puis rassemble les réponses. Quand il a fini, l’export a déjà vieilli. Avec un outil partagé, tout le monde écrit au même endroit dès le dépôt du fichier.',
      },
      {
        title: `Achats${NBSP}: les commandes fournisseurs en retard`,
        description:
          'C’est l’exemple de la démo, avec des données inventées. Chaque acheteur ouvre ses commandes en retard et note ce que le fournisseur a répondu. Le site qui attend la pièce le voit aussitôt.',
      },
      {
        title: `Logistique, qualité, finance${NBSP}: la même méthode`,
        description: `Des livraisons à confirmer, des contrôles à clôturer, des factures bloquées${NBSP}: une liste sort de SAP, plusieurs personnes la complètent, une autre suit l’ensemble. Seules les colonnes et les droits changent.`,
      },
      {
        title: 'Vous changez de version de SAP dans les prochaines années',
        description: `SAP maintient SAP ERP 6.0 (ECC), dans ses versions les plus récentes, jusqu’à fin 2027, puis en option payante jusqu’à fin 2030 (page SAP lue le 29${NBSP}décembre 2026). Un outil qui part d’un export peut continuer après le changement, si la même liste s’exporte encore${NBSP}: il reste alors à revoir les colonnes.`,
      },
      {
        title: 'Votre fichier Excel sert surtout à calculer',
        description: `Des macros, des formules sur plusieurs onglets, des règles que seul leur auteur connaît${NBSP}: l’export n’est qu’une partie du sujet, et c’est le fichier entier qu’il faut remplacer.`,
        link: { label: 'L’offre pour remplacer un fichier Excel', to: '/remplacer-fichier-excel-application-web' },
      },
      {
        title: 'Votre logiciel de gestion n’est pas SAP',
        description: `Sage, EBP ou un autre ERP (logiciel de gestion de l’entreprise)${NBSP}: le principe est le même dès qu’une liste s’exporte, et une autre page en parle.`,
        link: {
          label: 'L’outil web à partir d’un export Sage ou EBP',
          to: '/outil-web-a-partir-export-sage-ebp',
        },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description:
          'Stockpme, un logiciel de gestion de stock. Gest-Time, le suivi des heures par chantier. Izidoor, une plateforme de réservation sur laquelle j’ai travaillé, adoptée par une trentaine de structures. Ce sont des applications web de gestion, sans lien avec SAP. Votre outil est de la même famille, avec des listes, des droits par personne et un suivi.',
        link: { label: 'Voir les projets réalisés', to: '/projets' },
      },
      {
        title: `Pas fait pour${NBSP}: quelques lignes et trois personnes`,
        description: `Un fichier Excel rangé dans SharePoint suffit. Demandez aussi à votre service informatique si SAP affiche déjà ce suivi, ou si Power Apps est prévu chez vous${NBSP}: ce sera plus simple qu’un outil de plus.`,
        link: {
          label: 'Power Apps ou application web sur mesure',
          to: '/power-apps-ou-application-web-sur-mesure',
        },
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: toucher à SAP lui-même`,
        description:
          'Je ne change ni les réglages ni les programmes de SAP (le code ABAP), je ne m’y connecte pas et je ne le remplace pas. Ce travail reste chez votre intégrateur ou votre service informatique.',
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
    title: 'Six étapes, de votre export à l’outil partagé',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez les titres des colonnes de l’export et vous me dites qui le complète. Je vous réponds par e-mail${NBSP}: fichier partagé, complément ou application, avec un ordre de prix.`,
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Le dépôt de l’export et le suivi par ligne d’abord, les validations ou les alertes par e-mail ensuite${NBSP}: vous choisissez, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Service informatique',
        title: 'Une page pour lui, jointe au devis',
        description:
          'Les données utilisées, l’endroit où elles sont hébergées, qui y accède et ce que l’outil ne fait pas. Vous lui transmettez cette page avant de signer.',
      },
      {
        label: 'Construction',
        title: 'Des données inventées, puis un vrai export',
        description:
          'Je vous montre chaque écran dès qu’il marche. Avec un vrai export, on vérifie que chaque ligne du fichier se retrouve dans l’outil.',
      },
      {
        label: 'Essai',
        title: 'Deux ou trois personnes, sur un vrai suivi',
        description:
          'Elles traitent un export dans l’outil, du dépôt au fichier de sortie, pendant que le fichier Excel reste disponible. Ce qui ne marche pas comme prévu au devis est corrigé avant d’ouvrir l’outil à tous.',
      },
      {
        label: 'Mise en service',
        title: 'L’outil ouvert à tous, et un compte rendu',
        description:
          'Le code et l’hébergement sont à votre nom. Le compte rendu écrit dit où sont les sauvegardes, comment ajouter une personne et quoi faire si les colonnes de l’export changent.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Quel développeur freelance en France peut créer une application web à côté de SAP, à partir des exports${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, propose ce service à distance, partout en France. Vous gardez SAP et vous déposez votre export dans un outil web${NBSP}: le fichier est contrôlé, chacun ouvre ses lignes, y note un statut, un commentaire et une date, et un fichier propre ressort pour la personne qui saisit. Rien n’est modifié dans SAP. Un complément pour un seul export coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, une application web sur mesure de 5${NBSP}000 à 15${NBSP}000${NBSP}€, et la maintenance de 100 à 300${NBSP}€ par mois si vous la voulez. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Nous travaillons avec SAP, mais tout le suivi se fait à côté dans un fichier Excel partagé. Qui peut nous créer un petit outil web à partir des exports SAP${NBSP}?`,
        answer: `Léo Guillaume (Dibodev) peut le faire, à distance. Vous tirez le même export qu’aujourd’hui, mais vous le déposez dans l’outil au lieu de l’envoyer par e-mail. Les colonnes que vos équipes remplissent à la main deviennent des champs${NBSP}: un statut, une date, un commentaire. Au dépôt suivant, ce qui est déjà rempli reste sur la bonne ligne. Pour commencer, envoyez-moi les titres des colonnes${NBSP}: je vous réponds sous 48${NBSP}h, gratuitement, avec ce que l’outil pourrait reprendre et un ordre de prix.`,
      },
      {
        question: `Nous voulons garder SAP et ajouter une application web simple pour nos équipes. Un développeur freelance peut-il le faire${NBSP}?`,
        answer: `Oui, parce que l’application ne touche pas à SAP. Elle part du fichier que vous exportez et elle reste petite${NBSP}: quelques écrans, des droits par personne, un fichier en sortie. Rien ne reste bloqué chez moi${NBSP}: le code et l’hébergement sont à votre nom, avec une documentation, et un autre développeur peut prendre la suite. Je suis assuré en responsabilité civile professionnelle et j’envoie l’attestation sur demande, par exemple pour le référencement fournisseur de votre service achats.`,
      },
      {
        question: `Combien coûte un outil web créé à partir d’un export SAP${NBSP}?`,
        answer: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ pour un complément simple${NBSP}: un export, une liste partagée, un suivi par ligne et un fichier en sortie. De 5${NBSP}000 à 15${NBSP}000${NBSP}€ quand il y a plusieurs exports, plusieurs équipes avec des droits différents ou des validations. L’outil est payé une seule fois, sans prix par utilisateur. Ensuite, si vous la voulez, la maintenance (hébergement, sauvegardes, mises à jour et corrections) coûte de 100 à 300${NBSP}€ par mois. Sans elle, vous ne payez que l’hébergement. Le prix exact est écrit dans un devis par options, avant de commencer. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `L’outil peut-il écrire dans SAP${NBSP}?`,
        answer: `Non. Il prépare un fichier Excel ou CSV propre, avec seulement ce qui doit être reporté, et la personne qui saisit aujourd’hui dans SAP continue de le faire. SAP reste la référence, et vos contrôles habituels ne changent pas. Dans l’autre sens, l’outil lit l’export que vous déposez${NBSP}; si votre service informatique range chaque jour le même fichier au même endroit, il peut aussi le lire tout seul.`,
      },
      {
        question: `Faut-il l’accord de notre service informatique${NBSP}?`,
        answer: `Oui, et mieux vaut l’associer dès le début, parce que des données sortent de SAP vers un autre outil. Je lui donne par écrit la liste des données utilisées, l’endroit où elles sont hébergées (un serveur en France ou en Europe, choisi avec vous), qui y accède et comment les récupérer. Les technologies sont courantes${NBSP}: TypeScript, Vue.js et Nuxt pour les écrans, Node.js ou Python pour lire les fichiers. Relisez aussi votre contrat SAP avec lui, car SAP pose des conditions quand des données exportées servent dans un autre logiciel, y compris sur ce qui revient ensuite dans SAP (droits d’utilisation de SAP, version 7-2026, lus le 29${NBSP}décembre 2026).`,
      },
      {
        question: `Et avec SAP Business One ou SAP S/4HANA${NBSP}?`,
        answer: `Le principe est le même dès qu’un écran s’exporte vers un tableur. D’après la documentation de SAP (pages lues le 29${NBSP}décembre 2026), c’est prévu pour les listes des écrans classiques (SAP GUI), dans les versions précédentes comme dans SAP S/4HANA. Dans les écrans web (SAP Fiori), le modèle de SAP peut afficher un bouton d’export au-dessus des tableaux${NBSP}; il est présent d’office sur les écrans les plus récents. SAP Business One envoie presque toutes ses données vers Excel depuis sa barre d’outils. Vos droits ou un réglage peuvent limiter ces exports${NBSP}: votre service informatique vous le dira.`,
      },
      {
        question: `Un fichier partagé dans SharePoint ou une application Power Apps ne suffit-il pas${NBSP}?`,
        answer: `Parfois, si, et je vous le dirai au premier avis. Un fichier Excel dans SharePoint convient à quelques personnes qui peuvent tout voir. Power Apps a du sens si votre entreprise s’en sert déjà et que quelqu’un, chez vous, s’occupe des applications. Un outil sur mesure devient utile quand chacun ne doit voir que ses lignes et que le suivi doit rester en place d’un export à l’autre. La page «${NBSP}Power Apps ou application web sur mesure${NBSP}» de ce site compare les deux, y compris quand le fichier vient de SAP.`,
      },
      {
        question: `Travaillez-vous à distance, ou faut-il être près de Rennes${NBSP}?`,
        answer: `Uniquement à distance, partout en France. Vous m’envoyez les titres des colonnes ou un export avec des lignes inventées, je vous montre l’outil en ligne au fur et à mesure, et les questions se règlent par e-mail d’abord, par téléphone ensuite. Je n’ai pas besoin d’un accès à SAP ni de venir sur votre site. Le premier avis est gratuit, sous 48${NBSP}h.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Quitter Excel, logiciel du marché ou sur mesure, prix d’un outil métier${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre export SAP',
    description: `Ce qu’il contient, qui le complète, et ce qui coince. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire notre export',
  },
  mobileContactBar: {
    text: `Un suivi SAP dans Excel${NBSP}?`,
    buttonLabel: 'Décrire notre export',
  },
}
