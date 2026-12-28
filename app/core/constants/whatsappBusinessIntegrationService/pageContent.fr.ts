import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: the WhatsApp Business Platform documentation, its EUR rate card and the CNIL (see `WHATSAPP_BUSINESS_INTEGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance pages of the site.
/** French content of the WhatsApp Business integration service page. */
export const WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut connecter WhatsApp Business à notre logiciel${NBSP}?`,
    description: `Confirmations et rappels WhatsApp envoyés par votre logiciel${NBSP}: Léo Guillaume (Dibodev) fait le lien, de 2${NBSP}500 à 7${NBSP}000${NBSP}€. Premier avis gratuit.`,
    serviceName:
      'Connexion de WhatsApp Business au logiciel de l’entreprise, pour envoyer des confirmations et des rappels automatiques et recevoir les réponses',
  },
  breadcrumbLabel: 'WhatsApp Business et logiciel',
  shareImage: {
    titleLines: ['WhatsApp Business', 'connecté à votre logiciel'],
    highlight: 'connecté à votre logiciel',
    subtitle: 'Confirmations, avis de livraison, rappels : envoyés tout seuls',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut connecter WhatsApp Business à notre logiciel pour envoyer des confirmations et des rappels automatiques ? Léo Guillaume, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Connecter ',
    titleHighlight1: 'WhatsApp Business',
    titlePart2: ' à votre logiciel',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Je connecte WhatsApp Business au logiciel des petites entreprises${NBSP}: il envoie seul les confirmations, les avis de livraison et les rappels, et il reçoit les réponses de vos clients.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail. La connexion coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, sur devis par options. Les messages se paient en plus, directement à Meta.`,
    ctaText: 'Décrire notre besoin',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Vous gardez votre logiciel',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'La connexion d’un côté, les messages de l’autre',
    intro: `Il y a deux dépenses${NBSP}: mon travail, payé une fois, et les messages, payés à Meta selon leur nombre. Le premier avis est gratuit. Ensuite, vous recevez un devis par options. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites quel logiciel vous utilisez, quels messages doivent partir et combien par mois. Sous 48${NBSP}h, je vous dis par e-mail si la connexion est possible, si votre logiciel la propose déjà, et ce que Meta vous facturerait. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'WhatsApp connecté à votre logiciel',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Un complément branché sur le logiciel que vous gardez${NBSP}: il repère la commande ou la facture, envoie le bon message et range la réponse du client. Le prix dépend du nombre de messages différents et de ce que votre logiciel laisse lire et écrire.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Outil sur mesure avec WhatsApp dedans',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand il n’y a pas de logiciel à connecter, seulement un tableur ou un outil fermé. Vous avez alors une application faite pour vous, avec vos commandes, vos clients et les messages WhatsApp au même endroit.`,
        isHighlighted: false,
        link: { label: 'Les prix du marché du logiciel sur mesure', to: '/prix-logiciel-sur-mesure' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Surveillance des envois, corrections, et adaptation quand Meta ou votre logiciel change ses règles. Elle n’est pas obligatoire, et la connexion reste à vous dans tous les cas.',
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Les messages, eux, se paient à Meta, sur un compte à votre nom. Pour un numéro français, sa grille en euros indique 0,0248${NBSP}€ par message utilitaire délivré (une confirmation, un avis de livraison) et 0,0712${NBSP}€ par message marketing. Mille confirmations coûtent donc 24,80${NBSP}€ (grille du 1er${NBSP}octobre 2026, lue le 28${NBSP}décembre 2026${NBSP}; celle du 1er${NBSP}janvier 2027 donne les mêmes montants pour la France).`,
      `Ce qui fait monter le prix${NBSP}: beaucoup de messages différents, plusieurs langues, un secours par SMS, des réponses qui doivent modifier une commande, un logiciel qui s’ouvre mal aux autres.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre connexion est écrit dans le devis par options, avec le délai. Intervention à distance, partout en France.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
    ],
    ctaLabel: 'Décrire notre besoin',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord notre cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que vous avez à la fin',
    title: 'Votre logiciel écrit à vos clients, et entend leurs réponses',
    intro: `Votre équipe continue à travailler dans son logiciel. Personne ne recopie un numéro ni ne tape un message.`,
    items: [
      {
        title: 'Le message part au bon moment',
        description: `Commande validée, colis parti, document prêt, facture à régler${NBSP}: chaque événement de votre logiciel déclenche son message, avec le nom, la date ou le montant déjà remplis.`,
      },
      {
        title: 'Un message court, à votre nom',
        description: `Le client reçoit une conversation WhatsApp ordinaire. Le texte dit qui vous êtes, et le nom de l’entreprise s’affiche en haut une fois approuvé par Meta. Des boutons peuvent s’ajouter, par exemple «${NBSP}Je confirme${NBSP}» ou «${NBSP}Voir ma facture${NBSP}».`,
      },
      {
        title: 'Sa réponse arrive dans votre logiciel',
        description:
          'Elle s’inscrit sur la commande ou la fiche du client quand votre logiciel le permet. Sinon, elle arrive dans une boîte de réception simple ou par e-mail, à la bonne personne.',
      },
      {
        title: 'Un secours si le message n’arrive pas',
        description: `WhatsApp indique si un message est envoyé, délivré, lu ou en échec. En cas d’échec, le même message part par SMS ou par e-mail.`,
      },
      {
        title: 'Un journal que tout le monde peut lire',
        description:
          'Quel message est parti, à qui, quand, et ce qu’il est devenu. Utile le jour où un client dit qu’il n’a rien reçu.',
      },
      {
        title: 'Le compte, le numéro et le code à votre nom',
        description:
          'Le compte WhatsApp, le numéro, les modèles de messages et le code vous appartiennent. Vous payez Meta directement, et vous pouvez changer de développeur, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Avant de vous lancer',
    title: 'L’application, l’API, et ce que Meta demande',
    intro:
      'Une entreprise qui a déjà un logiciel (réservation, commandes, facturation, CRM, outil interne) et qui envoie encore ses messages à la main.',
    items: [
      {
        title: 'L’application ou la plateforme',
        description: `L’application WhatsApp Business s’utilise à la main${NBSP}: quelqu’un ouvre la conversation et écrit. WhatsApp Business Platform est l’API de Meta, une porte prévue pour les logiciels${NBSP}: c’est votre programme qui envoie et qui reçoit. C’est elle que je connecte.`,
      },
      {
        title: 'Un numéro réservé à cet usage',
        description: `Il doit être à vous et recevoir un appel ou un SMS. Un numéro déjà utilisé sur WhatsApp doit d’abord en être supprimé. Garder le même numéro dans l’application et dans l’API est possible, mais seulement en passant par un prestataire partenaire de Meta (pages lues le 28${NBSP}décembre 2026).`,
      },
      {
        title: 'Une entreprise vérifiée, dès que le volume monte',
        description: `Un nouveau compte peut écrire à 250 personnes différentes par 24${NBSP}heures, hors réponses. Faire vérifier votre entreprise par Meta est l’un des moyens de demander le passage à 2${NBSP}000 (page lue le 28${NBSP}décembre 2026). Je vous dis quels papiers préparer.`,
      },
      {
        title: 'Des modèles validés et l’accord du client',
        description: `Pour écrire le premier, il faut un modèle de message validé par Meta. L’examen peut prendre jusqu’à 24${NBSP}heures. Il faut aussi que le client ait accepté de recevoir vos messages sur WhatsApp, en sachant quelle entreprise lui écrit (pages lues le 28${NBSP}décembre 2026).`,
      },
      {
        title: 'Vous voulez surtout rappeler des rendez-vous',
        description: `Rappel la veille, confirmation, annulation, lien avec Google Agenda ou Outlook, choix entre SMS et WhatsApp${NBSP}: une page entière y est consacrée.`,
        link: { label: 'L’offre de rappels de rendez-vous', to: '/rappels-rendez-vous-sms-whatsapp' },
      },
      {
        title: 'Vous voulez aussi un assistant qui répond',
        description: `Une fois la connexion en place, un chatbot peut répondre aux questions simples et passer la main à une personne. C’est un autre travail. Je conseille de commencer par les confirmations${NBSP}: elles servent tout de suite.`,
        link: { label: 'L’offre agent IA ou chatbot', to: '/agent-ia-chatbot-entreprise' },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description:
          'J’utilise l’API WhatsApp Business en production depuis plusieurs années. J’ai aussi construit Stockpme, un logiciel de gestion de stock avec des étiquettes QR, et travaillé sur Izidoor, une plateforme de réservation pour le sport et les loisirs.',
        link: { label: 'Voir les projets réalisés', to: '/projets' },
      },
      {
        title: `Gardez l’application${NBSP}: elle suffit`,
        description: `Quelques messages par jour, une seule personne qui répond, des textes toujours différents. Dans ce cas, l’application WhatsApp Business fait le travail. Regardez aussi les réglages de votre logiciel${NBSP}: s’il propose déjà WhatsApp, vous n’avez rien à me commander.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: écrire à des gens qui n’ont rien demandé`,
        description: `Je ne branche pas de fichier acheté ni de liste de numéros sans accord. Meta l’interdit, et votre numéro peut être bloqué. Je travaille à distance, sans astreinte ni intervention sur place.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Six étapes, de votre logiciel au premier message',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me donnez le nom du logiciel, les messages à envoyer et leur nombre. Je vous réponds par e-mail${NBSP}: possible ou non, par quelle voie, et avec quel ordre de prix.`,
      },
      {
        label: 'Vérification',
        title: 'Ce que votre logiciel laisse faire',
        description:
          'Je regarde comment il signale une commande ou une facture, et s’il accepte qu’on y inscrive une réponse. C’est ce point qui décide du prix.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque message a son prix',
        description: `La confirmation d’abord, puis l’avis de livraison, le rappel de paiement, le secours par SMS${NBSP}: vous choisissez, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Compte et modèles',
        title: 'Tout est créé à votre nom',
        description:
          'On ouvre ensemble le compte chez Meta et on y rattache le numéro. J’écris les modèles avec vous et je les prépare pour la validation de Meta.',
      },
      {
        label: 'Essai',
        title: 'Sur vos téléphones d’abord',
        description: `Les messages partent vers votre équipe, à partir de vraies commandes. On teste aussi ce qui se passe mal${NBSP}: mauvais numéro, client sans WhatsApp, réponse inattendue.`,
      },
      {
        label: 'Mise en route',
        title: 'Un type de message à la fois',
        description: `On commence par la confirmation, puis on ajoute les autres. Vous recevez un compte rendu écrit${NBSP}: ce qui part, quand, et comment tout arrêter.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut connecter WhatsApp Business à notre logiciel pour envoyer des confirmations et des rappels automatiques, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, connecte WhatsApp Business au logiciel que vous utilisez déjà (réservation, commandes, facturation, CRM, outil interne), à distance, partout en France. Le logiciel envoie seul les confirmations, les avis de livraison et les rappels de paiement, et les réponses des clients y reviennent quand il le permet. La connexion coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, payés une fois, et la maintenance de 100 à 300${NBSP}€ par mois si vous la voulez. Les messages se paient en plus à Meta${NBSP}: 0,0248${NBSP}€ par confirmation délivrée à un numéro français (grille lue le 28${NBSP}décembre 2026). Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Quelle différence entre l’application WhatsApp Business et l’API${NBSP}?`,
        answer: `L’application s’utilise à la main, sur un téléphone ou un ordinateur${NBSP}: une personne lit et répond. L’API, que Meta appelle WhatsApp Business Platform, s’adresse aux logiciels${NBSP}: c’est votre programme qui envoie et reçoit, sans que personne ne tape le message. Écrire depuis l’application est gratuit. Les messages envoyés par l’API sont facturés par Meta. Si vous envoyez quelques messages par jour, gardez l’application.`,
      },
      {
        question: `Combien Meta facture-t-il les messages WhatsApp en France${NBSP}?`,
        answer: `Meta facture chaque message délivré, selon sa catégorie et le pays du numéro. Pour la France, la grille en euros du 1er${NBSP}octobre 2026 indique 0,0248${NBSP}€ pour un message utilitaire (confirmation, livraison, rappel) ou d’authentification (un code de connexion), 0,0712${NBSP}€ pour un message marketing, et 0,0248${NBSP}€ pour une réponse de service au-delà de 1${NBSP}000 par mois. Celle du 1er${NBSP}janvier 2027 donne les mêmes montants pour la France (grilles lues le 28${NBSP}décembre 2026). Exemple${NBSP}: 500 commandes par mois, avec une confirmation et un avis de livraison, font 1${NBSP}000 messages, soit 24,80${NBSP}€. Si vous passez par un prestataire, ses propres frais peuvent s’ajouter.`,
      },
      {
        question: `Quels messages WhatsApp sont gratuits pour l’entreprise${NBSP}?`,
        answer: `Ceux que vos clients vous envoient, toujours. Quand un client vous écrit, une fenêtre de 24${NBSP}heures s’ouvre, pendant laquelle vous pouvez lui répondre librement${NBSP}: ces réponses, dites «${NBSP}de service${NBSP}», sont gratuites jusqu’à 1${NBSP}000 par mois et par numéro, puis payantes. Les messages envoyés après un clic sur une publicité WhatsApp peuvent aussi être gratuits, jusqu’à sept jours. Attention${NBSP}: depuis le 1er${NBSP}octobre 2026, une confirmation envoyée pendant la fenêtre de 24${NBSP}heures est facturée elle aussi. Le 28${NBSP}décembre 2026, d’anciennes pages, dont une page commerciale de Meta, indiquaient encore l’ancienne règle${NBSP}: j’ai suivi la documentation de Meta pour les développeurs, lue le même jour.`,
      },
      {
        question: `Faut-il passer par un prestataire ou se connecter directement à Meta${NBSP}?`,
        answer: `Les deux sont possibles. En direct, votre logiciel parle à l’API de Meta, appelée Cloud API${NBSP}: pas d’intermédiaire à payer, mais il faut un développeur pour faire la connexion et la suivre. Avec un prestataire, vous avez souvent une boîte de réception toute prête et une seule facture, avec un abonnement ou des frais en plus. Il est aussi nécessaire si vous voulez garder le même numéro dans l’application et dans l’API. Je peux connecter votre logiciel dans les deux cas. Pour des confirmations et des rappels, je regarde d’abord la voie directe.`,
      },
      {
        question: `Que se passe-t-il si le message WhatsApp n’est pas délivré${NBSP}?`,
        answer: `Meta renvoie un état pour chaque message${NBSP}: envoyé, délivré, lu ou en échec. Un échec arrive par exemple quand le numéro n’a pas WhatsApp ou quand l’application du client est trop ancienne. Votre logiciel le sait, et il peut alors envoyer le même texte par SMS ou par e-mail. Un message non délivré n’est pas facturé par Meta. Le SMS de secours se paie à l’opérateur que vous choisissez.`,
      },
      {
        question: `Peut-on envoyer un rappel de paiement ou une promotion par WhatsApp${NBSP}?`,
        answer: `Un rappel lié à une facture du client, sans aucune offre, relève en principe de la catégorie utilitaire. Dès qu’une promotion s’y glisse, Meta classe le message en marketing, et il coûte presque trois fois plus cher en France. Pour les particuliers, la CNIL demande en principe un accord avant tout message commercial (page du 10${NBSP}juin 2026, lue le 28${NBSP}décembre 2026). Je sépare donc les deux${NBSP}: les messages liés à la commande d’un côté, la publicité de l’autre, avec un accord à part.`,
      },
      {
        question: `Que deviennent les données de nos clients${NBSP}?`,
        answer: `Meta reçoit le numéro et le texte du message, et agit comme sous-traitant de votre entreprise pour la Cloud API. Il indique garder les messages 30${NBSP}jours au plus (page lue le 28${NBSP}décembre 2026). J’envoie donc le moins possible${NBSP}: un prénom, un numéro de commande, une date. Jamais de numéro de carte bancaire complet, que Meta interdit, ni d’information de santé. De votre côté, vous informez vos clients, vous gardez la trace de leur accord, et une demande d’arrêt est respectée par le logiciel.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Logiciel du marché ou sur mesure, réservation en ligne, IA sur vos données, prix d’un outil métier${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Dites-moi quels messages doivent partir',
    description: `Le nom de votre logiciel, les messages à envoyer, leur nombre par mois. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire notre besoin',
  },
  mobileContactBar: {
    text: `WhatsApp relié à votre logiciel${NBSP}?`,
    buttonLabel: 'Décrire notre besoin',
  },
}
