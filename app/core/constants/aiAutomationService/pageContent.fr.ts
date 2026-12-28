import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Legal facts read on 29 November 2026 on cnil.fr: "Les questions-réponses de la CNIL sur l'utilisation d'un système d'IA générative" (18 July 2024) and "Profilage et décision entièrement automatisée" (29 May 2018).
export const AI_AUTOMATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut automatiser une tâche avec l’IA dans ma PME${NBSP}?`,
    description: `Qui peut automatiser une tâche répétitive avec l’IA dans votre PME${NBSP}? Léo Guillaume, freelance${NBSP}: e-mails, factures, devis. Avis gratuit sous 48${NBSP}h, dès 2${NBSP}500${NBSP}€.`,
    serviceName: 'Automatisation d’une tâche répétitive avec l’IA pour les TPE et PME',
  },
  breadcrumbLabel: 'Automatisation avec l’IA',
  shareImage: {
    titleLines: ['Une tâche qui revient toujours ?', 'L’IA la prépare, vous validez'],
    highlight: 'L’IA la prépare, vous validez',
    subtitle: 'E-mails, documents, factures, devis, relances : sur mesure pour les TPE et PME',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Automatiser une tâche répétitive avec l’IA dans une petite entreprise : l’IA prépare, vous validez, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Automatiser une tâche répétitive ',
    titleHighlight1: 'avec l’IA',
    titlePart2: ' dans une petite entreprise',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je travaille à distance partout en France. J’automatise avec l’IA les tâches qui reviennent toujours dans une petite entreprise (répondre aux mêmes demandes, trier des e-mails et des documents, ressaisir des bons ou des factures, préparer des devis, relancer des clients, rédiger des comptes rendus)${NBSP}: l’outil lit et propose, et une personne valide ce qui engage l’entreprise. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; une automatisation avec l’IA coûte à partir de 2${NBSP}500${NBSP}€, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Demander un premier avis',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Un humain valide ce qui engage',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de la tâche et de ce que l’outil doit lire',
    intro: `Je ne peux pas chiffrer une automatisation sans avoir vu la tâche${NBSP}: ce qui arrive, sous quelle forme, et ce qu’il faut en faire. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me décrivez la tâche qui revient et les logiciels que vous utilisez. Sous 48${NBSP}h, je vous dis par e-mail si l’IA est la bonne réponse, si des règles simples suffisent, ou si un outil tout fait fait déjà le travail. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Automatisation avec l’IA',
        price: `À partir de 2${NBSP}500${NBSP}€ HT`,
        description: `Un outil qui lit vos e-mails, vos documents ou vos messages et prépare le travail${NBSP}: une réponse, un classement, une saisie, un devis, une relance. Vous relisez et vous validez. C’est le prix de départ, pour une seule tâche bien délimitée.`,
        isHighlighted: false,
      },
      {
        title: 'Outil métier sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand l’automatisation a besoin de son propre outil autour${NBSP}: des écrans pour l’équipe, un historique, des droits d’accès, un lien avec vos logiciels. C’est le prix de la plupart des outils de TPE et PME.`,
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Maintenance',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Si vous le souhaitez${NBSP}: je surveille l’outil, je corrige ce qui casse et je l’adapte quand un modèle d’IA ou un de vos logiciels change. Sinon, le code et les accès sont à vous, et vous faites sans moi.`,
        isHighlighted: false,
      },
    ],
    notes: [
      `Les frais d’usage du modèle d’IA ne sont pas compris dans ces prix${NBSP}: ils se paient directement au fournisseur du modèle, sur un compte à votre nom, selon le volume traité.`,
      `Si un outil tout fait suffit, je vous le dis au premier avis${NBSP}: vous n’avez pas besoin d’un développement.`,
      `Commerce ou artisan en Ille-et-Vilaine${NBSP}: le simulateur gratuit de ce site indique si votre projet peut être aidé par le Pass Commerce et Artisanat. La réponse dépend de votre intercommunalité, et la demande se dépose avant de signer un devis.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre automatisation est écrit dans le devis par options, avant tout développement.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Demander un premier avis',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Voir si mon projet peut être aidé',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque projet',
    title: 'Ce qui ne change pas, quelle que soit la tâche',
    intro:
      'Une IA lit vite, mais elle peut se tromper, et elle lit parfois des données de vos clients. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est développé avant votre accord',
        description:
          'Le premier avis et la lecture de vos exemples ne coûtent rien et ne changent rien chez vous. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Un humain valide ce qui engage l’entreprise',
        description: `L’outil prépare, une personne de votre équipe relit et envoie. Un devis, une réponse à une réclamation, une relance de facture ne partent pas sans un clic de votre part. L’IA ne prend aucune décision seule sur un client.`,
      },
      {
        title: 'On regarde d’abord quelles données passent par l’IA',
        description: `Avant de commencer, je regarde avec vous ce que l’outil va lire. Je choisis le modèle d’IA selon le besoin${NBSP}: plusieurs fournisseurs sont possibles, dont des modèles hébergés en Europe. L’outil tourne sur un serveur en France ou en Europe quand vos données le demandent.`,
      },
      {
        title: 'Du code, pour que l’outil dure',
        description: `J’écris l’outil en code (Python, TypeScript) plutôt que d’assembler des outils sans code. Il reste lisible et modifiable, par moi ou par un autre développeur, le jour où votre façon de travailler change.`,
      },
      {
        title: 'Les accès et le code restent à vous',
        description: `Le compte chez le fournisseur du modèle d’IA est créé à votre nom, et le code est rangé dans un dépôt à votre nom. Vous pouvez changer de développeur quand vous voulez, moi compris.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Ce que l’outil lit, ce qu’il propose, ce qu’il ne fait jamais seul, où lire son journal et quoi faire quand il se trompe, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une TPE ou une PME de 2 à 50 personnes, où quelqu’un passe des heures sur une tâche qui revient toujours de la même façon.',
    items: [
      {
        title: 'Les mêmes demandes reviennent tous les jours',
        description:
          'Horaires, délais, suivi de commande, pièces à fournir. Un assistant IA (un chatbot sur mesure) répond à partir de vos documents sur votre site, ou prépare la réponse dans votre boîte mail pour que vous n’ayez plus qu’à la relire.',
      },
      {
        title: 'Des e-mails et des documents à trier et à classer',
        description:
          'Demandes de devis, réclamations, candidatures, pièces jointes. L’outil lit chaque message, le range au bon endroit, en sort les informations utiles et signale ce qui presse.',
      },
      {
        title: 'Des bons et des factures à ressaisir',
        description:
          'Un bon de commande, un bon de livraison ou une facture fournisseur arrive en PDF ou en photo. L’outil lit le document, remplit les champs, et vous vérifiez avant qu’il les écrive dans votre logiciel.',
      },
      {
        title: 'Des devis, des relances et des comptes rendus à rédiger',
        description:
          'À partir de vos notes, de vos tarifs et de vos anciens documents, l’outil prépare un brouillon de devis, de relance ou de compte rendu, dans votre ton. Vous corrigez, puis vous envoyez.',
      },
      {
        title: 'Ce que j’ai déjà construit',
        description: `Dans ma mission en cours pour PrePeers, startup d’orientation, je développe des chats IA en production, reliés au CRM${NBSP}: un pour les étudiants, un sur les sites des écoles partenaires. DevLeadHunter, mon logiciel, génère des sites de démonstration et envoie des campagnes d’e-mails automatiquement. GoupixDex reconnaît des cartes à partir d’une photo et prépare les annonces.`,
      },
      {
        title: 'Formation, presse et référencement',
        description:
          'J’ai suivi le MSc Pro en intelligence artificielle et data d’Epitech (2022-2025). Bretagne Économique, le média des CCI de Bretagne, a publié le 5 novembre 2026 un portrait qui parle des intelligences artificielles sur mesure que je conçois pour les entreprises. Dibodev est référencé Activateur France Num.',
      },
      {
        title: `Pas besoin de moi${NBSP}: un outil tout fait suffit`,
        description:
          'Parfois, la fonction qu’il vous faut existe déjà dans votre messagerie ou dans votre logiciel, ou un outil du marché fait le travail pour quelques réglages. Quand c’est votre cas, je vous le dis dès le premier avis, et vous n’avez rien à me commander.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: laisser l’IA décider seule, ni l’urgence`,
        description:
          'Je ne construis pas un outil qui refuse un client, fixe un prix ou tranche un litige sans qu’une personne ait relu. Je ne fais pas de dépannage dans l’heure et je n’interviens pas sur place.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message à la mise en route',
    intro:
      'Vous pouvez vous arrêter après chaque étape. Votre équipe continue de travailler comme avant pendant tout le projet.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me décrivez la tâche et vos logiciels. Je vous réponds par e-mail${NBSP}: IA, règles simples ou outil tout fait, et par où commencer.`,
      },
      {
        label: 'Exemples',
        title: 'Voir la tâche sur de vrais cas',
        description: `Vous m’envoyez quelques exemples réels${NBSP}: des e-mails reçus, des documents, les réponses que vous avez faites. On regarde ensemble quelles données passent par l’IA et ce qu’une personne doit toujours valider.`,
      },
      {
        label: 'Devis',
        title: 'Un devis par options',
        description: `La tâche qui vous pèse le plus, celles qui peuvent attendre, ce qui serait un plus${NBSP}: chaque ligne a son prix, et vous choisissez.`,
      },
      {
        label: 'Mise en route',
        title: 'Essai, réglages, compte rendu',
        description:
          'L’outil tourne d’abord sur vos exemples, puis à côté de votre façon de faire habituelle. Quand ses propositions sont justes, votre équipe s’en sert, et vous recevez un compte rendu écrit.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut automatiser une tâche répétitive dans ma petite entreprise avec l’IA${NBSP}?`,
        answer: `Un développeur qui regarde la tâche, choisit le modèle d’IA adapté et écrit l’outil qui la prépare à votre place. Je suis Léo Guillaume, développeur freelance près de Rennes, formé à l’intelligence artificielle et à la data à Epitech (MSc Pro, 2022-2025), et je le fais à distance, partout en France, pour les TPE et PME de 2 à 50 personnes. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Une automatisation avec l’IA coûte à partir de 2${NBSP}500${NBSP}€, sur devis par options.`,
      },
      {
        question: `Combien coûte une automatisation avec l’IA pour une TPE ou une PME${NBSP}?`,
        answer: `Ça dépend de la tâche, et je ne le sais qu’après l’avoir vue. Le premier avis est gratuit. Pour vous situer, voici les prix affichés sur ce site${NBSP}: à partir de 2${NBSP}500${NBSP}€ pour une automatisation avec l’IA, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils métier sur mesure, puis de 100 à 300${NBSP}€ par mois de maintenance si vous la voulez. Les frais d’usage du modèle d’IA se paient en plus, au fournisseur, selon le volume. Votre prix est écrit dans un devis par options, avant tout développement.`,
      },
      {
        question: `Quelle différence entre une automatisation classique et une automatisation avec l’IA${NBSP}?`,
        answer: `Une automatisation classique suit des règles fixes${NBSP}: «${NBSP}si une facture est payée, envoyer le reçu${NBSP}». Elle fait toujours la même chose, et elle ne sait traiter que des données déjà rangées dans des cases. Une automatisation avec l’IA lit du texte libre, un document ou un message, comprend de quoi il s’agit et propose une suite${NBSP}: une réponse, un classement, une saisie. Elle sert donc là où les règles fixes s’arrêtent, mais elle peut se tromper, ce qu’une règle fixe ne fait pas. Quand des règles suffisent, je ne mets pas d’IA.`,
      },
      {
        question: `Quelles tâches peut-on confier à un assistant IA dans une petite entreprise${NBSP}?`,
        answer: `Celles qui reviennent toujours et qui commencent par lire quelque chose. Répondre aux mêmes demandes, trier et classer des e-mails ou des documents, ressaisir des bons ou des factures, préparer des devis, relancer des clients, rédiger des comptes rendus. Ça peut prendre la forme d’un chatbot sur mesure sur votre site, d’un assistant dans votre boîte mail ou d’un agent IA branché sur votre logiciel. Dans tous les cas, l’outil prépare et une personne valide ce qui engage l’entreprise.`,
      },
      {
        question: `L’IA peut-elle se tromper${NBSP}?`,
        answer: `Oui. D’après les questions-réponses de la CNIL sur l’utilisation d’un système d’IA générative (publiées le 18 juillet 2024, lues le 29 novembre 2026), ces systèmes peuvent produire des résultats inexacts qui paraissent pourtant plausibles, et une bonne pratique consiste à ne jamais reprendre leurs sorties telles quelles. C’est pour ça que l’outil que j’écris propose et ne décide pas${NBSP}: une personne relit avant tout envoi à un client. L’outil garde aussi un journal de ce qu’il a lu et proposé, pour retrouver une erreur.`,
      },
      {
        question: `Peut-on laisser une IA décider seule pour un client${NBSP}?`,
        answer: `Je ne le fais pas. D’après la page «${NBSP}Profilage et décision entièrement automatisée${NBSP}» de la CNIL (publiée le 29 mai 2018, lue le 29 novembre 2026), une personne a par principe le droit de ne pas faire l’objet d’une décision prise sans aucune intervention humaine quand elle produit des effets juridiques ou l’affecte de manière significative, sauf exceptions prévues par les textes, et elle peut demander qu’une personne humaine intervienne. Refuser un client, fixer un prix ou trancher une réclamation reste donc une décision de votre équipe. Je ne suis pas juriste${NBSP}: pour un cas précis, voyez la CNIL ou un conseil.`,
      },
      {
        question: `Que deviennent les données de mes clients quand elles passent par une IA${NBSP}?`,
        answer: `C’est la première chose que je regarde avec vous, avant de commencer. Dans ses questions-réponses du 18 juillet 2024 (lues le 29 novembre 2026), la CNIL recommande de partir de besoins concrets, d’éviter autant que possible de saisir des données personnelles dans un système d’IA générative, et d’informer les personnes quand elles échangent avec un système d’IA. Concrètement, l’outil ne lit que ce dont il a besoin, votre chatbot dit qu’il est une IA, et je choisis le modèle et l’hébergement selon vos données${NBSP}: des modèles hébergés en Europe existent, et l’outil peut tourner sur un serveur en France ou en Europe.`,
      },
      {
        question: `Faut-il du sur mesure, ou un outil tout fait suffit-il${NBSP}?`,
        answer: `Souvent, un outil tout fait suffit, et je vous le dis au premier avis. La fonction existe parfois déjà dans votre messagerie ou votre logiciel, et des outils du marché comme Zapier, Make ou n8n relient deux services en quelques réglages. Le sur mesure se justifie quand la tâche a vos règles à vous, quand elle touche à des données que vous ne voulez pas confier à n’importe quel service, ou quand l’outil doit s’intégrer à votre logiciel métier. J’écris alors l’outil en code (Python, TypeScript), pour qu’il dure et reste modifiable.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour une automatisation, tout se fait avec vos exemples et des accès créés à votre nom.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Logiciel du marché ou sur mesure, aides qui existent vraiment, application faite avec l’IA, site cité par ChatGPT${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi la tâche qui revient toujours',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est développé avant votre accord sur un prix.`,
    button: 'Demander un premier avis',
  },
  mobileContactBar: {
    text: `Une tâche répétitive à automatiser${NBSP}?`,
    buttonLabel: 'Demander un premier avis',
  },
}
