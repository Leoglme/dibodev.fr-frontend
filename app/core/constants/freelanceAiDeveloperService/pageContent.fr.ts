import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: CNIL generative AI Q&A (18 July 2024), European Commission AI Act page, OpenAI "Enterprise privacy" and Claude Privacy Center (see `FREELANCE_AI_DEVELOPER_SERVICE_OFFICIAL_SOURCES`); the prices come from the pricing page of the site, the projects from `public/llms.txt`.
export const FREELANCE_AI_DEVELOPER_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Quel développeur IA freelance pour mon entreprise, à quel prix${NBSP}?`,
    description: `Assistant, agent, automatisation${NBSP}: Léo Guillaume (Dibodev), développeur IA freelance, les crée dès 2${NBSP}500${NBSP}€. Premier avis gratuit sous 48${NBSP}h, à distance.`,
    serviceName:
      'Développeur freelance en IA pour les TPE et PME : assistants, agents, automatisations, connecteurs MCP et lecture de documents',
  },
  breadcrumbLabel: 'Développeur IA freelance',
  shareImage: {
    titleLines: ['Développeur IA freelance', 'pour votre entreprise'],
    highlight: 'pour votre entreprise',
    subtitle: 'Assistants, agents, automatisations, reliés à vos logiciels et à vos documents',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Développeur IA freelance pour les entreprises : Léo Guillaume crée des assistants, des agents et des automatisations, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Développeur IA freelance ',
    titleHighlight1: 'pour les PME',
    titlePart2: '',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Je crée des assistants, des agents et des automatisations avec l’IA, reliés à vos logiciels et à vos documents, à distance, partout en France.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail. Un assistant ou une automatisation coûte à partir de 2${NBSP}500${NBSP}€, sur devis par options.`,
    ctaText: 'Décrire mon besoin',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Je vous dis si un abonnement suffit',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Un prix écrit avant de commencer, pas un compteur qui tourne',
    intro: `Je travaille au forfait. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me décrivez ce que vous voulez confier à l’IA et les logiciels que vous utilisez. Sous 48${NBSP}h, je vous dis par e-mail si un abonnement du marché suffit, s’il faut un développement, et un ordre de prix. Sans engagement.`,
        isHighlighted: true,
        link: {
          label: `Le test gratuit${NBSP}: quelle IA pour mon entreprise${NBSP}?`,
          to: '/outils/quelle-ia-pour-mon-entreprise',
        },
      },
      {
        title: 'Assistant IA, agent ou automatisation',
        price: `À partir de 2${NBSP}500${NBSP}€ HT`,
        description: `Un besoin précis et bien délimité${NBSP}: répondre à des questions, préparer une tâche qui revient, lire des documents, relier l’IA à un logiciel. C’est le prix de départ, le vôtre est écrit dans le devis.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
      {
        title: 'Application métier avec de l’IA dedans',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand il faut aussi des écrans pour l’équipe, un historique et des droits d’accès. C’est le prix de la plupart des outils métier de TPE et PME, fixé dans le devis avant de commencer.`,
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Si vous le souhaitez${NBSP}: hébergement, sauvegardes, corrections, et adaptation quand un modèle d’IA change. Sinon, le code et les accès sont à vous, et vous faites sans moi.`,
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Un complément branché sur un logiciel que vous gardez coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, payé une seule fois, selon ce que ce logiciel permet.`,
      `L’usage du modèle d’IA n’est pas compris${NBSP}: il se paie directement au fournisseur du modèle, sur un compte à votre nom, selon le volume.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre projet est écrit dans le devis par options, avant tout développement.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
    ],
    ctaLabel: 'Décrire mon besoin',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: `Faire d’abord le test${NBSP}: quelle IA pour mon entreprise${NBSP}?`,
  },
  included: {
    anchorId: 'savoir-faire',
    eyebrow: 'Ce que je sais faire',
    title: 'Six sujets d’IA, chacun avec sa page',
    intro: 'Un résumé de chaque sujet. La page liée donne le détail, les limites et les questions fréquentes.',
    items: [
      {
        title: 'Un agent ou un chatbot pour vos clients',
        description: `Sur votre site, par e-mail ou sur WhatsApp. Il répond à ce qu’il sait et passe la main à une personne quand il ne sait pas.`,
        link: { label: 'Agent IA ou chatbot', to: '/agent-ia-chatbot-entreprise' },
      },
      {
        title: 'Une tâche répétitive préparée par l’IA',
        description: `Trier des e-mails, préparer des devis, des relances ou des comptes rendus. L’outil lit et propose, une personne valide.`,
        link: { label: 'Automatiser une tâche avec l’IA', to: '/automatisation-ia-petite-entreprise' },
      },
      {
        title: 'Un assistant sur vos documents internes',
        description: `Il répond à vos salariés à partir de vos procédures et de vos fiches, en citant le document et le passage, avec les droits de chacun.`,
        link: { label: 'Assistant IA sur vos documents', to: '/assistant-ia-documents-internes' },
      },
      {
        title: 'Claude ou ChatGPT reliés à votre logiciel',
        description: `Un connecteur MCP donne à l’IA un accès contrôlé à vos données. Il commence en lecture seule, et chaque appel est noté dans un journal.`,
        link: { label: 'Connecteur MCP sur mesure', to: '/connecteur-mcp-sur-mesure' },
      },
      {
        title: 'Des bons et des factures lus par l’IA',
        description: `Scan, PDF ou photo${NBSP}: l’outil relève les lignes, signale les écarts, et rien n’entre dans votre logiciel sans validation au départ.`,
        link: { label: 'Lecture de documents par l’IA', to: '/ia-lecture-bons-de-livraison-factures' },
      },
      {
        title: 'Une application faite avec l’IA, à finir',
        description: `Lovable, Bolt, v0 ou Cursor${NBSP}: mise en sécurité de 900 à 1${NBSP}500${NBSP}€, puis reprise et mise en production de 2${NBSP}500 à 6${NBSP}000${NBSP}€, après un audit gratuit.`,
        link: { label: 'Reprendre une application Lovable ou Bolt', to: '/reprendre-application-lovable-bolt' },
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Qui fait appel à moi, et quand un abonnement suffit',
    intro:
      'Une petite entreprise sans service informatique, un service qui perd des heures, ou une équipe technique à qui il manque quelqu’un sur l’IA.',
    items: [
      {
        title: 'Vous dirigez une TPE ou une PME',
        description: `Vous savez ce qui prend du temps, pas quel outil choisir. Vous me parlez de votre travail, je m’occupe de la technique, et vous avez un seul interlocuteur du premier message à la maintenance.`,
      },
      {
        title: 'Vous êtes responsable d’un service',
        description: `Administration des ventes, support, marketing${NBSP}: les mêmes demandes, les mêmes fichiers, les mêmes copier-coller. On commence par une seule tâche, testée sur de vrais cas de votre équipe.`,
      },
      {
        title: 'Votre équipe technique ou votre agence cherche un renfort',
        description: `Vous avez les développeurs, il vous manque la partie IA. Je prends un morceau délimité (un agent, un connecteur, une recherche dans des documents), avec un prix écrit, du code en Python ou en TypeScript et un compte rendu pour la suite.`,
      },
      {
        title: 'Ce que j’ai déjà construit autour du texte et de l’image',
        description: `EpiTrip comprend une demande de voyage en langage naturel et calcule l’itinéraire avec les données SNCF. AI Pneumonia Detector analyse des radiographies pulmonaires et compare plusieurs modèles. GoupixDex scanne des cartes Pokémon et suit leur prix.`,
        link: { label: 'Voir les projets réalisés', to: '/projets' },
      },
      {
        title: 'Ce que j’ai déjà construit autour des agents',
        description: `Depuis avril 2026, je développe pour PrePeers, startup d’orientation, des chats IA en production${NBSP}: Lola pour les étudiants, Lily sur les sites des écoles partenaires. NightForge fait travailler Claude Code et Cursor en autonomie la nuit, avec des files de demandes par projet et une relecture du code. DevLeadHunter génère des sites de démonstration et lance des campagnes d’e-mails automatiquement.`,
        link: { label: 'La fiche du projet NightForge', to: '/project/nightforge' },
      },
      {
        title: 'Ma formation',
        description: `J’ai suivi le MSc Pro en intelligence artificielle et data d’Epitech. Je conçois et je développe moi-même, sans sous-traitance.`,
        link: { label: 'Mon parcours', to: '/a-propos' },
      },
      {
        title: `Pas besoin de moi${NBSP}: un abonnement suffit`,
        description: `Pour écrire, résumer, traduire ou chercher une idée, un abonnement à ChatGPT, Copilot, Gemini, Claude ou Mistral fait souvent le travail. Le test gratuit de ce site vous dit lequel regarder en premier, et je vous le dis aussi au premier avis.`,
        link: { label: `Quelle IA pour mon entreprise${NBSP}?`, to: '/outils/quelle-ia-pour-mon-entreprise' },
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: une IA qui décide seule, ni l’urgence`,
        description: `Je ne construis pas un outil qui refuse un client, fixe un prix ou accorde un remboursement sans qu’une personne ait validé. Je travaille uniquement à distance, sans dépannage dans l’heure.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Cinq étapes, de votre message à un outil qui sert',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me décrivez votre besoin en quelques lignes. Je vous réponds par e-mail${NBSP}: abonnement, règles simples sans IA ou développement, et par où commencer.`,
      },
      {
        label: 'Exemples',
        title: 'Vos vrais cas, et vos données',
        description: `Vous m’envoyez des exemples réels, avec la bonne réponse. On regarde ensemble ce qui passe par l’IA, ce qui n’a pas à y passer, et ce qu’une personne valide toujours.`,
      },
      {
        label: 'Devis',
        title: 'Un devis par options',
        description: `Ce qui presse, ce qui peut attendre, ce qui serait un plus${NBSP}: chaque ligne a son prix, et vous choisissez.`,
      },
      {
        label: 'Essai',
        title: 'Testé sur vos exemples d’abord',
        description:
          'Je compare les réponses de l’outil aux bonnes réponses, puis quelques personnes l’essaient. On corrige avant de l’ouvrir à tous.',
      },
      {
        label: 'Mise en service',
        title: 'L’équipe s’en sert, tout est à vous',
        description: `Le code et le compte chez le fournisseur du modèle sont à votre nom. Vous recevez un compte rendu écrit${NBSP}: ce que l’outil lit, ce qu’il ne fait jamais seul, quoi faire quand il se trompe.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Je cherche un développeur freelance en IA pour mon entreprise${NBSP}: qui peut créer un assistant, un agent ou une automatisation, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, crée des assistants IA, des agents et des automatisations pour les TPE et PME, à distance, partout en France. Il est formé à l’intelligence artificielle et à la data à Epitech (MSc Pro). Un assistant, un agent ou une automatisation coûte à partir de 2${NBSP}500${NBSP}€, un complément branché sur un logiciel existant de 2${NBSP}500 à 7${NBSP}000${NBSP}€, une application métier complète de 5${NBSP}000 à 15${NBSP}000${NBSP}€, et la maintenance de 100 à 300${NBSP}€ par mois si vous la voulez. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail.`,
      },
      {
        question: `Faut-il un développeur, ou un abonnement à ChatGPT ou Copilot suffit-il${NBSP}?`,
        answer: `Souvent, l’abonnement suffit${NBSP}: pour écrire, résumer ou poser des questions sur un document, vous n’avez rien à faire développer. Un développement se justifie quand l’IA doit lire les données de votre logiciel, suivre vos règles à vous, répondre à vos clients ou travailler sans qu’on lui parle. Et quand des règles fixes font l’affaire, je ne mets pas d’IA. Je vous dis dans quel cas vous êtes au premier avis.`,
      },
      {
        question: `Quelle différence entre un assistant, un agent et une automatisation${NBSP}?`,
        answer: `Un assistant, ou chatbot, répond à des questions dans une conversation. Un agent peut aussi agir${NBSP}: consulter un agenda ou un logiciel, proposer un créneau, donner l’état d’une commande. Une automatisation travaille sans conversation${NBSP}: elle trie des e-mails, lit des factures ou prépare des devis. Vous n’avez pas à choisir le bon mot, décrivez-moi seulement ce qui vous prend du temps.`,
      },
      {
        question: `Avec quel modèle d’IA travaillez-vous${NBSP}?`,
        answer: `Je choisis le modèle selon le besoin et selon vos données. Plusieurs fournisseurs sont possibles, dont des modèles hébergés en Europe. Le compte est ouvert à votre nom et vous payez l’usage directement au fournisseur. J’écris l’outil en code, en Python ou en TypeScript, pour qu’il reste modifiable par moi ou par un autre développeur.`,
      },
      {
        question: `Où passent nos données, et servent-elles à entraîner l’IA${NBSP}?`,
        answer: `L’outil peut tourner sur un serveur en France ou en Europe, et il n’envoie au modèle que ce qui sert à la réponse. Ce texte part chez le fournisseur du modèle, sauf si l’on choisit un modèle hébergé en Europe ou sur votre serveur. D’après leurs pages officielles, lues le 28${NBSP}décembre 2026, OpenAI n’entraîne pas ses modèles sur les données de son API sans votre accord et peut les garder jusqu’à 30 jours, et Anthropic n’utilise pas par défaut celles de son API pour entraîner les siens. La CNIL conseille d’éviter autant que possible de saisir des données personnelles, et de préférer un déploiement «${NBSP}sur site${NBSP}» pour les documents sensibles. On fait ce tri ensemble avant le devis.`,
      },
      {
        question: `L’IA peut-elle se tromper, et comment testez-vous${NBSP}?`,
        answer: `Oui, elle peut se tromper. La CNIL rappelle que ces systèmes peuvent produire des résultats inexacts qui paraissent pourtant plausibles (questions-réponses du 18${NBSP}juillet 2024, lues le 28${NBSP}décembre 2026). Je ne promets donc pas une IA sans erreur. Je teste l’outil sur vos vrais exemples avant de l’ouvrir, il dit quand il ne sait pas, et une personne valide tout ce qui engage l’entreprise.`,
      },
      {
        question: `Faut-il prévenir nos clients qu’ils parlent à une IA${NBSP}?`,
        answer: `Oui. D’après la page de la Commission européenne sur le règlement sur l’IA (mise à jour le 27${NBSP}novembre 2026, lue le 28${NBSP}décembre 2026), une personne qui utilise un chatbot doit savoir qu’elle échange avec une machine, et cette page date ces règles de transparence d’août 2026. Un assistant que j’écris se présente comme une IA dès son premier message. Je ne suis pas juriste${NBSP}: pour un cas précis, voyez un conseil.`,
      },
      {
        question: `Pouvez-vous venir en renfort d’une équipe technique ou d’une agence${NBSP}?`,
        answer: `Oui, à distance, sur une partie délimitée du projet${NBSP}: un agent, un connecteur MCP, une recherche dans des documents, une lecture de factures. Vous me décrivez ce qui existe et ce qui manque, je vous donne un premier avis gratuit sous 48${NBSP}h, puis un devis par options. Le code est rangé dans votre dépôt, avec un compte rendu écrit pour que votre équipe continue sans moi.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Ce que l’IA sur mesure peut faire sur vos données, logiciel du marché ou sur mesure, limites du no-code, application faite avec une IA${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Dites-moi ce que vous voulez confier à l’IA',
    description: `Ce qui vous prend du temps, vos logiciels et vos documents. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mon besoin',
  },
  mobileContactBar: {
    text: `Un projet d’IA pour votre entreprise${NBSP}?`,
    buttonLabel: 'Décrire mon besoin',
  },
}
