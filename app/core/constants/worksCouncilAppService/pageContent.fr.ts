import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: Service Public and Urssaf pages on the benefits given by a CSE, and the public pages of Leeto, UniCSE, HappyPal and Pluxee (see `WORKS_COUNCIL_APP_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, mobile app, software integration and maintenance pages of the site.
export const WORKS_COUNCIL_APP_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut créer une application pour notre CSE et ses salariés${NBSP}?`,
    description: `Infos, inscriptions, réservations du CSE sur téléphone${NBSP}: Léo Guillaume (Dibodev) crée l’application, de 5${NBSP}000 à 15${NBSP}000${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Création d’une application sur mesure pour un CSE : informations, avantages, inscriptions, réservations et demandes de remboursement des salariés',
  },
  breadcrumbLabel: 'Application pour un CSE',
  shareImage: {
    titleLines: ['Votre CSE', 'dans une seule application'],
    highlight: 'dans une seule application',
    subtitle: 'Informations, inscriptions, réservations, lien vers votre billetterie',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut créer une application pour notre CSE : billetterie, avantages et informations pour les salariés ? Léo Guillaume la crée, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut créer ',
    titleHighlight1: 'une application pour notre CSE',
    titlePart2: ` et ses salariés${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Je crée l’application de votre CSE${NBSP}: informations, inscriptions, remboursements et réservations au même endroit, sur le téléphone des salariés. Votre billetterie actuelle peut rester. À distance, partout en France.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail. Une application sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options.`,
    ctaText: 'Décrire notre CSE',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Votre billetterie actuelle peut rester',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce que les salariés doivent y faire',
    intro: `Afficher des informations et prendre des inscriptions, ce n’est pas le même travail que calculer des aides et gérer un planning de location. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites combien de salariés sont concernés, ce que le CSE propose et l’outil que vous avez déjà. Sous 48${NBSP}h, je vous dis par e-mail si une plateforme du marché suffit, ce qu’il faudrait construire sinon, et un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Application CSE sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `L’application des salariés et l’espace de gestion des élus${NBSP}: informations, inscriptions, demandes, réservations, droits d’accès et exports. Le prix dépend du nombre d’écrans et de règles, et il est fixé dans le devis avant de commencer.`,
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Complément à votre plateforme',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Votre plateforme fait l’essentiel et il manque une seule chose, par exemple le planning du logement de vacances${NBSP}: un petit outil sur mesure à côté, relié à elle si elle le permet, payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Les évolutions plus importantes sont chiffrées à part. L’application reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Une application web qui s’installe sur l’écran d’accueil du téléphone suffit souvent. S’il vous faut une application publiée chez Apple et Google, le repère affiché sur ce site est à partir de 3${NBSP}500${NBSP}€ pour des écrans et des fonctions bien délimités, et de 5${NBSP}000 à 15${NBSP}000${NBSP}€ avec un espace de gestion complet. Les frais des boutiques se paient en plus, directement à elles.`,
      `L’abonnement à une plateforme de billetterie n’est pas compris${NBSP}: vous le payez à la plateforme, si vous en gardez une.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre application est écrit dans le devis par options.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire notre CSE',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord notre cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que fait l’application',
    title: 'Un seul endroit pour les salariés, un seul pour les élus',
    intro: 'Vous ne prenez que ce qui vous sert. Chaque partie a sa ligne et son prix dans le devis.',
    items: [
      {
        title: 'Les informations du CSE',
        description:
          'Actualités, comptes rendus, permanences, contacts des élus, documents à télécharger. Vous publiez vous-mêmes, sans développeur, et chaque salarié lit la même chose sur son téléphone.',
      },
      {
        title: 'Les inscriptions aux activités',
        description: `Arbre de Noël, sortie, voyage, cours de sport${NBSP}: nombre de places, date limite, liste d’attente, accompagnants. Les élus voient la liste à jour et l’exportent.`,
      },
      {
        title: 'La réservation de vos biens',
        description: `Logement de vacances, matériel prêté, salle${NBSP}: un planning, des demandes, vos règles de priorité écrites noir sur blanc, et plus deux familles sur la même semaine.`,
      },
      {
        title: 'Vos aides, calculées selon vos règles',
        description: `Montant selon le quotient familial, plafond par salarié, solde restant${NBSP}: l’application applique les règles votées par le CSE et montre au salarié ce qu’il lui reste.`,
      },
      {
        title: 'Les demandes de remboursement suivies',
        description:
          'Le salarié envoie sa facture en photo, un élu accepte ou refuse avec un motif, et chacun voit où en est la demande. L’export part ensuite chez la personne qui tient vos comptes.',
      },
      {
        title: 'Les données et le code à vous',
        description:
          'Les données des salariés restent sur un serveur en France ou en Europe, et le CSE en reste responsable. Le code est rangé dans un dépôt à votre nom, et vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Les élus d’un CSE dont les informations, les inscriptions et les aides passent par des affiches, des e-mails et des tableurs, ou dont la plateforme laisse un manque précis.',
    items: [
      {
        title: 'Les salariés ne savent pas ce que propose le CSE',
        description:
          'Une affiche à la machine à café, un e-mail que l’atelier ne lit pas, un dossier partagé que personne n’ouvre. L’application se consulte sur le téléphone, même sans adresse e-mail professionnelle.',
      },
      {
        title: 'Le CSE possède ou loue des biens',
        description: `Un mobil-home, un appartement, une remorque, des vélos${NBSP}: le planning tient dans un fichier, et l’élu qui le connaît passe ses soirées à répondre. C’est là que le sur-mesure est le plus utile.`,
      },
      {
        title: 'Vos règles n’entrent pas dans la plateforme',
        description: `Les plateformes savent déjà régler beaucoup de choses${NBSP}: UniCSE, par exemple, indique que les montants peuvent varier selon le quotient familial (page lue le 28${NBSP}décembre 2026). Demandez d’abord à la vôtre. Si un calcul ou un cas particulier de votre CSE n’y entre pas, je le construis.`,
      },
      {
        title: 'Vous gardez votre plateforme de billetterie',
        description: `L’application devient le point d’entrée${NBSP}: un bouton mène à la billetterie, le reste se fait sur place. Aller plus loin, avec une connexion unique ou des soldes repris, dépend de ce que la plateforme permet${NBSP}; je le vérifie avant le devis.`,
      },
      {
        title: 'Vous avez encore une condition d’ancienneté',
        description: `D’après Service Public et l’Urssaf (pages lues le 28${NBSP}décembre 2026), un CSE ne peut plus réserver ses activités sociales et culturelles aux salariés ayant une certaine ancienneté, et la date limite pour se mettre en conformité était fixée au 31${NBSP}décembre 2026. Je ne programme donc pas cette règle, même si votre ancien fichier l’applique.`,
      },
      {
        title: 'Préparer votre projet avant une réunion du CSE',
        description:
          'Le modèle gratuit de cahier des charges d’application mobile, en Word, vous aide à poser les écrans et les règles entre élus. Vous pouvez l’envoyer à n’importe quel prestataire.',
        link: { label: 'Le modèle de cahier des charges', to: '/outils/cahier-des-charges/application-mobile' },
      },
      {
        title: `Pas fait pour${NBSP}: la billetterie à prix négociés`,
        description: `Une application sur mesure n’apporte aucun catalogue de billets à tarif réduit. Si c’est votre seul besoin, prenez une plateforme du marché${NBSP}: Leeto annonce plus de 500${NBSP}000 offres, Pluxee 60${NBSP}000 événements, et HappyPal ou UniCSE ajoutent des actualités et des inscriptions. Leurs prix sont sur devis ou sur proposition, sans montant affiché (pages lues le 28${NBSP}décembre 2026).`,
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
    title: 'Six étapes, de votre message à l’application des salariés',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me décrivez votre CSE, ce qu’il propose et ce qui vous prend du temps. Je vous réponds par e-mail${NBSP}: plateforme du marché, complément ou application sur mesure, avec un ordre de prix.`,
      },
      {
        label: 'Vos règles',
        title: 'Écrites noir sur blanc',
        description:
          'Qui a droit à quoi, avec quel plafond, qui valide, comment se départagent deux demandes pour la même semaine. Vous relisez la liste entre élus et vous la validez avant la première ligne de code.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Les informations et les inscriptions d’abord, les réservations ou les remboursements ensuite${NBSP}: vous choisissez, et vous avez un document clair à présenter au vote du CSE.`,
      },
      {
        label: 'Construction',
        title: 'Une partie après l’autre',
        description:
          'Je vous montre chaque partie dès qu’elle marche, sur vos propres téléphones. Les calculs d’aides sont vérifiés sur de vrais cas que vous connaissez.',
      },
      {
        label: 'Essai',
        title: 'Un petit groupe de salariés d’abord',
        description:
          'Quelques salariés de services différents s’en servent pour une vraie activité. Ce qui gêne est corrigé avant d’ouvrir l’application à tout le monde.',
      },
      {
        label: 'Ouverture',
        title: 'Tous les salariés, et des élus autonomes',
        description: `Vous recevez un compte rendu écrit${NBSP}: comment publier, comment ajouter ou retirer un salarié, comment passer la main aux prochains élus, où sont les sauvegardes.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut créer une application pour notre CSE${NBSP}: billetterie, avantages et informations pour les salariés${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, crée des applications sur mesure pour les CSE, à distance, partout en France${NBSP}: informations, inscriptions aux activités, aides selon vos règles, demandes de remboursement, réservation des biens du CSE. Pour les billets à prix négociés, vous gardez une plateforme du marché et l’application y mène. Une application sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils, un complément à une plateforme déjà en place de 2${NBSP}500 à 7${NBSP}000${NBSP}€, et la maintenance de 100 à 300${NBSP}€ par mois si vous la voulez. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Application CSE sur mesure ou plateforme du marché${NBSP}?`,
        answer: `Si vous cherchez surtout des billets et des bons d’achat à prix réduit, prenez une plateforme${NBSP}: elle a négocié un catalogue, ce qu’un développeur ne peut pas faire. Beaucoup proposent aussi des actualités, des inscriptions et des remboursements. Le sur-mesure se justifie quand un besoin précis n’y entre pas${NBSP}: la réservation d’un logement ou de matériel du CSE, un calcul d’aide particulier, ou un seul point d’entrée devant plusieurs outils. On peut garder les deux. Je vous dis laquelle des voies je choisirais dès le premier avis, même si c’est une plateforme.`,
      },
      {
        question: `Combien coûte une application pour un CSE${NBSP}?`,
        answer: `En sur-mesure, chez Léo Guillaume (Dibodev), de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils, payés une seule fois, ou de 2${NBSP}500 à 7${NBSP}000${NBSP}€ pour un complément à la plateforme que vous avez déjà, puis de 100 à 300${NBSP}€ par mois de maintenance si vous la voulez. Côté plateformes, les pages lues le 28${NBSP}décembre 2026 n’affichent pas de montant${NBSP}: Leeto calcule son prix sur devis selon l’effectif et l’offre choisie, UniCSE parle d’un abonnement selon la taille du comité et les modules, HappyPal et Pluxee proposent de demander un devis. Demandez-leur un prix pour votre effectif et comparez sur plusieurs années.`,
      },
      {
        question: `Peut-on garder notre billetterie actuelle et avoir une seule application${NBSP}?`,
        answer: `Oui, et c’est souvent le meilleur montage. L’application du CSE rassemble les informations, les inscriptions et les demandes, et un bouton ouvre la billetterie. Selon la plateforme, le salarié devra peut-être s’y connecter à part${NBSP}: une connexion unique ou la reprise des soldes n’est possible que si elle le prévoit. Je pose la question avant le devis, pas après.`,
      },
      {
        question: `L’application peut-elle calculer les aides selon le quotient familial ou l’ancienneté${NBSP}?`,
        answer: `Selon le quotient familial, oui. L’Urssaf (page lue le 28${NBSP}décembre 2026) admet que le montant varie selon des critères sociaux objectifs et fixés à l’avance, comme le quotient familial ou le revenu fiscal de référence, sans priver certains salariés de l’avantage, et ces critères doivent être connus de tous. Selon l’ancienneté, non${NBSP}: Service Public indique qu’aucune condition d’ancienneté ne peut être prévue pour ces activités, avec une mise en conformité au plus tard le 31${NBSP}décembre 2026. Le CSE vote ses règles et en reste responsable${NBSP}; l’application les applique. Pour un doute sur une règle, posez la question à l’Urssaf ou à votre conseil habituel.`,
      },
      {
        question: `Où sont rangées les données des salariés${NBSP}?`,
        answer: `Sur un serveur en France ou en Europe, choisi avec vous, et le CSE en reste responsable. On ne demande au salarié que ce qui sert${NBSP}: si une tranche suffit pour calculer une aide, l’application n’a pas besoin de garder l’avis d’imposition. Les accès des élus sont limités à leur rôle, et vous exportez les données quand vous voulez.`,
      },
      {
        question: `Que se passe-t-il quand les élus changent${NBSP}?`,
        answer: `L’application ne dépend pas d’une personne. Les accès des anciens élus sont retirés, ceux des nouveaux sont ajoutés depuis l’espace de gestion, et les plannings, les demandes et l’historique restent en place. Le compte rendu écrit explique comment tout fonctionne, et le code reste dans un dépôt au nom du CSE.`,
      },
      {
        question: `Faut-il passer par l’App Store et Google Play${NBSP}?`,
        answer: `Pas forcément. Une application web s’ouvre avec un lien ou un QR code affiché en salle de pause, et s’installe sur l’écran d’accueil du téléphone. Elle suffit pour lire, s’inscrire, réserver et envoyer une facture en photo. Si vous tenez à une application dans les boutiques, je la chiffre à part dans le devis, avec les comptes Apple et Google ouverts à votre nom.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Logiciel du marché ou sur mesure, réservation en ligne, application mobile, prix d’un outil${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre CSE',
    description: `Combien de salariés, ce que vous proposez, l’outil que vous avez déjà et ce qui manque. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire notre CSE',
  },
  mobileContactBar: {
    text: `Une application pour votre CSE${NBSP}?`,
    buttonLabel: 'Décrire notre CSE',
  },
}
