import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: pricing pages of SuperSaaS, Lab Event, Perfect Venue and Stripe France, and the home page of Booking Shake (see `VENUE_BOOKING_TOOL_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const VENUE_BOOKING_TOOL_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut développer un outil de privatisation de nos salles${NBSP}?`,
    description: `Demandes, calendrier, devis et acomptes de vos salles${NBSP}: Léo Guillaume (Dibodev) développe l’outil, de 5${NBSP}000 à 15${NBSP}000${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Développement d’un outil de réservation sur mesure pour la privatisation de salles et d’espaces, avec calendrier, devis et acompte en ligne',
  },
  breadcrumbLabel: 'Outil de privatisation de salles',
  shareImage: {
    titleLines: ['Vos salles à privatiser', 'dans un seul calendrier'],
    highlight: 'dans un seul calendrier',
    subtitle: 'Demande en ligne, devis à options, acompte et planning de l’équipe',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut développer un outil de réservation pour la privatisation de nos salles et de nos espaces ? Léo Guillaume le développe, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut développer un outil de réservation ',
    titleHighlight1: 'pour privatiser nos salles',
    titlePart2: `${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Je développe l’outil qui suit vos privatisations, de la demande à l’acompte${NBSP}: formulaire en ligne, calendrier par espace, devis à options, paiement en ligne et planning de l’équipe. À distance, partout en France.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail. Un outil sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options.`,
    ctaText: 'Décrire mes salles',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Vos règles de privatisation, écrites avec vous',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de la façon dont vous privatisez',
    intro: `Je ne peux pas chiffrer votre outil sans savoir comment vous travaillez${NBSP}: tout dépend du nombre d’espaces, des options du devis, de l’acompte et des logiciels à relier. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me décrivez vos espaces et vous m’envoyez deux ou trois devis récents, sans le nom des clients si vous préférez. Sous 48${NBSP}h, je vous dis par e-mail si un logiciel du marché suffit, ce qu’il faudrait construire sinon, et un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Outil de réservation sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description:
          'De la demande en ligne au planning de l’équipe, en passant par le calendrier, le devis et l’acompte. C’est le prix de la plupart des outils métier, davantage pour une plateforme complète. Il est fixé dans le devis avant de commencer.',
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Complément relié à votre logiciel',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Votre logiciel actuel fait déjà l’essentiel et il manque une pièce${NBSP}: le formulaire de demande, le devis à options ou l’acompte. Un petit outil sur mesure la comble et se relie à lui, quand il le permet. Payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Un tarif ou une option se change sans moi${NBSP}; une évolution plus importante est chiffrée à part. L’outil reste à vous, avec ou sans maintenance.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Si vous louez une seule salle, sur des créneaux simples, un logiciel du marché suffit sans doute${NBSP}: je vous le dirai au premier avis, et vous n’aurez pas besoin d’un développement.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre outil est écrit dans le devis par options, après le premier échange.`,
      `Les frais du prestataire de paiement ne sont pas compris${NBSP}: ils sont à votre charge, sur un compte à votre nom. Exemple${NBSP}: Stripe affiche 1,5${NBSP}% + 0,25${NBSP}€ par paiement pour une carte standard de l’Espace économique européen (page lue le 28${NBSP}décembre 2026).`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mes salles',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord mon cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que fait l’outil',
    title: 'De la première demande au soir de l’événement',
    intro:
      'Une seule fiche par événement, au lieu d’un e-mail, d’une ligne d’agenda, d’un fichier Word et d’un virement à retrouver.',
    items: [
      {
        title: 'La demande arrive complète',
        description: `Un formulaire sur votre site demande la date, le nombre de personnes, l’espace souhaité et les options. Une demande reçue par téléphone se saisit au même endroit, en quelques champs.`,
      },
      {
        title: 'Un calendrier par espace',
        description: `Quelle salle est libre, en option ou confirmée, soir par soir. Deux événements confirmés ne peuvent pas prendre le même espace au même moment, et si deux salles se réunissent en une grande, l’outil en tient compte.`,
      },
      {
        title: 'Le devis préparé avec ses options',
        description: `Location, durée, traiteur, boissons, matériel, ménage${NBSP}: le devis se calcule avec vos tarifs et sort à votre format. Vous le relisez avant l’envoi, et le client l’accepte en ligne.`,
      },
      {
        title: 'L’acompte payé en ligne',
        description: `Le client reçoit un lien et paie sur la page du prestataire de paiement. L’argent arrive sur votre compte, et la date passe en «${NBSP}confirmée${NBSP}» quand le paiement est reçu. Le montant et les conditions, c’est vous qui les fixez.`,
      },
      {
        title: 'Les relances sans y penser',
        description: `Devis sans réponse, acompte non versé, nombre de convives à confirmer${NBSP}: l’outil envoie le rappel par e-mail au moment que vous avez choisi, et s’arrête dès que le client a répondu.`,
      },
      {
        title: 'Le planning de l’équipe, et le code à vous',
        description: `La cuisine, le bar et la salle voient l’événement du jour${NBSP}: horaires, nombre de personnes, options, installation. Le code est rangé dans un dépôt à votre nom, et vous pouvez changer de développeur quand vous voulez, moi compris.`,
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Un lieu qui privatise plusieurs espaces, avec des devis à options, et qui gère encore tout par e-mail, au téléphone et dans un agenda.',
    items: [
      {
        title: 'Une brasserie, un restaurant ou un bar',
        description: `La mezzanine, la terrasse ou tout l’établissement se privatisent, pendant que le service normal continue. L’outil gère les groupes et les événements${NBSP}; votre logiciel de réservation garde les tables.`,
        link: { label: 'Le test gratuit des logiciels de restaurant', to: '/outils/logiciel-restaurant' },
      },
      {
        title: 'Un hôtel, un domaine ou un lieu de réception',
        description:
          'Plusieurs salles, un parc, parfois des chambres, et des événements sur deux jours. Chaque espace a ses horaires, sa capacité et ses tarifs selon la saison.',
      },
      {
        title: 'Un tiers-lieu ou un espace de travail',
        description:
          'Des salles de réunion à l’heure et une grande salle en soirée. Les habitués, les adhérents et les entreprises n’ont pas le même tarif, et l’outil applique le bon.',
      },
      {
        title: 'Une salle de sport, de spectacle ou de loisirs',
        description: `L’activité habituelle occupe déjà les lieux, et la privatisation se glisse entre deux séances. Pour réserver des créneaux d’activité, un logiciel du marché fait souvent l’affaire${NBSP}: le test gratuit vous le dit.`,
        link: {
          label: 'Le test des logiciels de réservation de loisirs',
          to: '/outils/logiciel-reservation-activites-loisirs',
        },
      },
      {
        title: 'Votre logiciel actuel ne sait pas faire la privatisation',
        description: `Il gère bien la caisse ou les tables, pas les devis ni les acomptes d’un groupe. Quand il laisse un autre programme lire ou écrire ses données, par une API ou un export, je relie l’outil à lui. Quand il ne le permet pas, je vous le dis au premier avis.`,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Vos devis sont le vrai problème',
        description:
          'Si le calendrier va bien, mais que chaque devis demande une demi-journée, c’est peut-être un logiciel de devis avec vos règles de prix qu’il vous faut.',
        link: { label: 'L’offre logiciel de devis sur mesure', to: '/logiciel-de-devis-sur-mesure' },
      },
      {
        title: `Pas fait pour${NBSP}: une seule salle et des créneaux simples`,
        description: `Sans devis à options, un logiciel du marché suffit. SuperSaaS a une formule gratuite limitée, puis des formules dès 7${NBSP}€ HT par mois. Pour gérer des événements avec devis, regardez aussi Lab Event (à partir de 99${NBSP}€ par mois, HT ou TTC non précisé, devis à partir de la formule PRO, dont le prix n’est pas affiché), Booking Shake (pas de prix affiché, démo sur demande) ou Perfect Venue (199${NBSP}$ par mois et par lieu, facturé à l’année). Pages lues le 28${NBSP}décembre 2026. Si l’un d’eux vous convient, je vous le dirai.`,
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
    title: 'Six étapes, de vos e-mails à l’outil de réservation',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me dites combien d’espaces vous privatisez, comment arrivent les demandes et ce qui vous fait perdre du temps. Je vous réponds par e-mail${NBSP}: logiciel du marché, complément ou outil sur mesure, avec un ordre de prix.`,
      },
      {
        label: 'Vos règles',
        title: 'Écrites noir sur blanc',
        description: `Capacités, horaires, tarifs, options, durée d’une date en option, montant de l’acompte, conditions d’annulation${NBSP}: je les note avec vous, et vous validez la liste avant la première ligne de code.`,
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Le calendrier et la demande en ligne d’abord, l’acompte, les relances ou le lien avec la caisse ensuite${NBSP}: vous choisissez, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'L’outil, essayé avec vos vrais cas',
        description: `Je construis par étapes et je vous montre chaque étape. On refait ensemble d’anciens devis dans l’outil${NBSP}: il doit retomber sur les mêmes montants. Les paiements sont d’abord essayés en mode test.`,
      },
      {
        label: 'Un espace d’abord',
        title: 'Une salle, puis les autres',
        description:
          'Vous commencez avec un seul espace, pendant que les autres restent dans votre agenda. Ce qui manque ou gêne est corrigé avant d’ajouter le reste.',
      },
      {
        label: 'Mise en route',
        title: 'Toutes les demandes au même endroit',
        description: `Les événements déjà prévus sont repris, le formulaire est placé sur votre site, et vous recevez un compte rendu écrit${NBSP}: comment changer un tarif, ajouter un espace ou donner un accès, et où sont les sauvegardes.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut développer un outil de réservation pour la privatisation de nos salles et de nos espaces${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, développe des outils de réservation sur mesure pour la privatisation de salles et d’espaces, à distance, partout en France${NBSP}: demande en ligne, calendrier par espace, devis à options, acompte payé en ligne, relances et planning de l’équipe. Un outil sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des projets, sur devis par options${NBSP}; un complément relié au logiciel que vous avez déjà, de 2${NBSP}500 à 7${NBSP}000${NBSP}€. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Quel logiciel pour gérer les demandes de privatisation et les acomptes${NBSP}?`,
        answer: `Commencez par regarder les logiciels du marché. Lab Event et Booking Shake s’adressent aux lieux qui accueillent des événements${NBSP}: le premier affiche un prix à partir de 99${NBSP}€ par mois, avec les devis à partir de sa formule PRO${NBSP}; le second n’affiche pas de prix, et dit pouvoir créer des liens de paiement avec Stripe et envoyer une réservation dans Zenchef (pages lues le 28${NBSP}décembre 2026). Si vos espaces se combinent, si vos tarifs ont leurs propres règles ou si l’outil doit suivre votre façon de travailler, Léo Guillaume (Dibodev) développe un outil sur mesure, de 5${NBSP}000 à 15${NBSP}000${NBSP}€. Le premier avis gratuit sert à choisir entre les deux.`,
      },
      {
        question: `Combien coûte un outil de réservation de salles sur mesure${NBSP}?`,
        answer: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils, davantage pour une plateforme complète. Le prix monte avec le nombre d’espaces qui ont des règles différentes, les options du devis et les logiciels à relier. Un complément relié à un logiciel existant coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€. L’outil est payé une seule fois${NBSP}; ensuite, si vous le souhaitez, la maintenance (hébergement, sauvegardes, mises à jour et corrections) coûte de 100 à 300${NBSP}€ par mois. Le devis est découpé en options, pour commencer par ce qui vous fait gagner le plus de temps.`,
      },
      {
        question: `Comment se passe l’acompte en ligne, et qui paie les frais${NBSP}?`,
        answer: `Le client paie par carte sur la page d’un prestataire de paiement, relié à l’outil et ouvert à votre nom${NBSP}: l’argent ne passe jamais par moi. Les frais du prestataire sont à votre charge. Stripe, par exemple, affiche 1,5${NBSP}% + 0,25${NBSP}€ par paiement pour une carte standard de l’Espace économique européen (page lue le 28${NBSP}décembre 2026)${NBSP}; sur un acompte de 300${NBSP}€, cela fait 4,75${NBSP}€. Un acompte reçu par virement se note à la main dans la même fiche.`,
      },
      {
        question: `L’outil peut-il se relier à notre caisse ou à notre logiciel de réservation de tables${NBSP}?`,
        answer: `Cela dépend de ce logiciel. S’il a une API ou un export, l’outil peut lire ou envoyer ce qu’il faut, par exemple bloquer les tables le soir d’une privatisation. Sinon, je vous le dis au premier avis, avant tout devis. L’outil ne remplace ni votre caisse ni votre logiciel de facturation${NBSP}: les encaissements sur place et les factures continuent d’en sortir.`,
      },
      {
        question: `Que deviennent les événements déjà notés dans notre agenda${NBSP}?`,
        answer: `Ils sont repris avant la mise en route, avec leur espace, leur date et leur état (en option ou confirmé). Si votre équipe tient à Google Agenda ou à Outlook, l’outil peut aussi y afficher les événements confirmés${NBSP}: c’est une option du devis.`,
      },
      {
        question: `Avez-vous déjà construit ce genre d’outil${NBSP}?`,
        answer: `Oui, pour la réservation. J’ai travaillé sur Izidoor, un logiciel de réservation adopté par une trentaine de structures de sport et de loisirs${NBSP}: chacune a un module intégré à son site, où ses clients réservent et paient en ligne, et le back-office gère le planning, les paiements et la facturation.`,
      },
      {
        question: `Combien de temps ça prend${NBSP}?`,
        answer: `Le délai est écrit dans le devis, à côté du prix${NBSP}: il dépend du nombre d’espaces, des options et des logiciels à relier. Pendant ce temps, vous continuez avec votre agenda et vos devis actuels, et la bascule se fait espace par espace.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Réservation en ligne sur mesure, réservations directes d’un restaurant, logiciel du marché ou sur mesure, prix d’un outil métier${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi vos salles',
    description: `Combien d’espaces, comment arrivent les demandes, et ce qui vous fait perdre du temps. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mes salles',
  },
  mobileContactBar: {
    text: `Des salles à privatiser${NBSP}?`,
    buttonLabel: 'Décrire mes salles',
  },
}
