import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: CNIL generative AI Q&A (18 July 2024), OpenAI "Enterprise privacy", Claude Privacy Center, Mistral Help Center, Microsoft Learn Copilot privacy page and Google Workspace generative AI Privacy Hub (see `INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_OFFICIAL_SOURCES`); the prices come from the AI agent, AI automation, pricing and maintenance pages of the site.
export const INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut créer un assistant IA sur nos documents internes${NBSP}?`,
    description: `Un assistant IA qui répond à vos salariés à partir de vos documents, en citant la source${NBSP}? Léo Guillaume (Dibodev) le crée, dès 2${NBSP}500${NBSP}€. Avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Assistant IA sur mesure qui répond aux questions des salariés à partir des documents internes de l’entreprise, en citant la source',
  },
  breadcrumbLabel: 'Assistant IA sur vos documents',
  shareImage: {
    titleLines: ['Vos salariés cherchent dans vos documents ?', 'Un assistant IA qui cite la source'],
    highlight: 'Un assistant IA qui cite la source',
    subtitle: 'Procédures, fiches techniques, contrats types, avec les droits de chacun',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Un assistant IA qui répond à vos salariés à partir de vos documents internes, en citant la source, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut créer un assistant IA ',
    titleHighlight1: 'qui répond aux questions de mes salariés',
    titlePart2: ` à partir de nos documents internes${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je travaille à distance partout en France. Je crée des assistants IA qui répondent aux questions de vos salariés à partir de vos documents internes (procédures, fiches techniques, contrats types, base de connaissances)${NBSP}: chaque réponse cite le document et le passage d’où elle vient, chacun ne voit que ce qu’il a le droit de lire, et quand la réponse n’est pas dans vos documents, l’assistant dit qu’il ne sait pas. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; un assistant IA coûte à partir de 2${NBSP}500${NBSP}€, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Demander un premier avis',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Chaque réponse cite sa source',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de vos documents et de qui pose les questions',
    intro: `Je ne peux pas chiffrer un assistant sans avoir vu vos documents, où ils sont rangés et qui doit pouvoir les lire. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites quels documents, où ils sont rangés (dossier partagé, SharePoint, Google Drive, logiciel) et quelles questions reviennent. Sous 48${NBSP}h, je vous dis par e-mail si un assistant sur mesure vaut la peine, ou si celui de votre suite bureautique suffit. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Assistant IA sur vos documents',
        price: `À partir de 2${NBSP}500${NBSP}€ HT`,
        description: `Un assistant qui répond à partir d’un ensemble de documents bien délimité, en citant la source, avec les droits de chaque personne. C’est le prix de départ${NBSP}; d’autres sources de documents ou des droits plus fins se chiffrent en options.`,
        isHighlighted: false,
      },
      {
        title: 'Maintenance',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Si vous le souhaitez${NBSP}: hébergement, mises à jour quand un modèle d’IA change, relecture des questions restées sans réponse, corrections. Sinon, le code et les accès sont à vous.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `L’usage du modèle d’IA n’est pas compris dans ces prix${NBSP}: il se paie directement au fournisseur du modèle, sur un compte à votre nom, selon le nombre de questions.`,
      `Si l’assistant de votre suite bureautique suffit, je vous le dis au premier avis${NBSP}: vous n’avez pas besoin d’un développement.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre assistant est écrit dans le devis par options, avant tout développement.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Demander un premier avis',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Voir l’offre pour un assistant qui répond à vos clients',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque assistant',
    title: 'Ce qui ne change pas, quels que soient vos documents',
    intro:
      'Un assistant qui répond à vos salariés doit dire juste, dire d’où il le tient, et ne rien montrer à qui n’a pas à le voir. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est développé avant votre accord',
        description:
          'Le premier avis et le tri de vos documents ne coûtent rien et ne changent rien chez vous. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Chaque réponse cite sa source',
        description:
          'L’assistant donne le nom du document et le passage qu’il a utilisé, avec un lien pour l’ouvrir. Votre salarié vérifie en un clic.',
      },
      {
        title: 'Il dit quand il ne sait pas',
        description: `Quand la réponse n’est pas dans vos documents, il le dit, au lieu d’inventer. Les questions restées sans réponse sont notées${NBSP}: elles montrent ce qui manque dans vos documents.`,
      },
      {
        title: 'Chacun ne lit que ce qu’il a le droit de lire',
        description:
          'L’assistant applique les mêmes droits que vos dossiers. Une personne de l’atelier ne reçoit pas de réponse tirée des documents de la direction ou des ressources humaines.',
      },
      {
        title: 'Vos documents mis à jour, sans rien refaire',
        description:
          'Quand une procédure change, vous la modifiez là où elle est rangée. L’assistant relit tout seul les documents ajoutés, modifiés ou supprimés, et l’ancienne version ne sert plus.',
      },
      {
        title: 'Votre compte, votre code, votre compte rendu',
        description: `Le compte chez le fournisseur du modèle et le code sont à votre nom. Vous recevez un compte rendu écrit${NBSP}: ce que l’assistant lit, comment ajouter un document, où voir les questions sans réponse.`,
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro: `Une TPE ou une PME dont les salariés cherchent chaque jour la même information dans des documents${NBSP}: procédures, fiches techniques, contrats types, notes internes.`,
    items: [
      {
        title: 'Les mêmes questions tombent sur les mêmes personnes',
        description: `Quelle est la procédure pour un retour client, quelle référence pour telle pièce, que dit le contrat type sur les pénalités. C’est souvent la personne la plus expérimentée qu’on interrompt${NBSP}: l’assistant répond avec le passage, et elle garde son temps.`,
      },
      {
        title: 'Des documents partout, des versions qui se contredisent',
        description:
          'Dossier partagé, SharePoint, Google Drive, pièces jointes. On commence par choisir ensemble ce que l’assistant doit lire et les vieilles versions à écarter, parce qu’un assistant nourri de documents périmés répond faux.',
      },
      {
        title: 'Un nouveau salarié à mettre dans le bain',
        description:
          'Il pose ses questions à l’assistant plutôt que de n’oser déranger personne, et chaque réponse le renvoie au bon document. Ça ne remplace pas la personne qui le forme.',
      },
      {
        title: 'Les chiffres de votre logiciel plutôt que vos documents',
        description: `Si la question porte sur des chiffres à jour (commandes, stock, interventions), il faut relier l’IA à votre logiciel, pas à des documents${NBSP}: c’est le rôle d’un connecteur.`,
        link: { label: 'L’offre connecteur MCP pour Claude ou ChatGPT', to: '/connecteur-mcp-sur-mesure' },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description: `Depuis avril 2026, je développe pour PrePeers, startup d’orientation, des chats IA en production${NBSP}: Lola pour les étudiants, Lily sur les sites des écoles partenaires, avec une intégration au CRM. J’ai aussi conçu EpiTrip, un assistant de voyage qui comprend une demande écrite en langage courant.`,
      },
      {
        title: 'Formation et presse',
        description:
          'J’ai suivi le MSc Pro en intelligence artificielle et data d’Epitech (2022-2025). Parmi mes projets publiés, AI Pneumonia Detector analyse des radiographies pulmonaires avec plusieurs modèles comparés. Bretagne Économique, le média des CCI de Bretagne, a publié mon portrait le 5 novembre 2026.',
      },
      {
        title: `Pas besoin de moi${NBSP}: l’assistant de votre suite bureautique suffit`,
        description: `Si vos documents sont déjà dans Microsoft${NBSP}365 ou Google Workspace, regardez d’abord leurs assistants, Copilot chez Microsoft, Gemini chez Google. D’après leurs pages officielles (lues le 20${NBSP}décembre 2026), ils ne montrent à chacun que les contenus qu’il a le droit d’ouvrir. Si ça couvre votre besoin, je vous le dis au premier avis.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: trancher à la place d’une personne`,
        description: `L’assistant retrouve ce que disent vos documents. Il ne décide pas d’une sanction, d’un avenant ou d’un geste commercial, et il ne remplace pas un avis juridique ou médical${NBSP}: une personne qualifiée garde la main.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence et l’intervention sur place`,
        description: `Je travaille uniquement à distance, par e-mail d’abord, par téléphone ensuite. Je ne fais pas de dépannage dans l’heure.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Cinq étapes, de vos documents à la première réponse juste',
    intro:
      'Vous pouvez vous arrêter après chaque étape. Vos documents restent rangés où ils sont pendant tout le projet.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me dites quels documents, où ils sont rangés et quelles questions reviennent. Je vous réponds par e-mail${NBSP}: l’assistant de votre suite bureautique, un assistant sur mesure, et par où commencer.`,
      },
      {
        label: 'Tri',
        title: 'Ce que l’assistant lit, et qui peut le lire',
        description:
          'On choisit ensemble les dossiers à lire, les versions à écarter et qui a le droit de voir quoi. Vous m’envoyez aussi de vraies questions, avec la bonne réponse.',
      },
      {
        label: 'Devis',
        title: 'Un devis par options',
        description: `Les documents par lesquels commencer, les sources qui peuvent attendre, ce qui serait un plus${NBSP}: chaque ligne a son prix, et vous choisissez.`,
      },
      {
        label: 'Essai',
        title: 'Testé sur vos vraies questions',
        description:
          'L’assistant répond d’abord à quelques personnes. On compare ses réponses aux bonnes réponses, et on corrige ce qui manque avant de l’ouvrir à tous.',
      },
      {
        label: 'Mise en service',
        title: 'Toute l’équipe, puis le compte rendu',
        description:
          'Chaque salarié se connecte avec son compte, et vous recevez un compte rendu écrit de ce qui a été fait.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut créer un assistant IA qui répond aux questions de mes salariés à partir de nos documents internes${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, crée des assistants IA sur mesure pour les TPE et PME, à distance, partout en France. L’assistant répond à vos salariés à partir de vos procédures, fiches techniques, contrats types ou base de connaissances, cite le document et le passage utilisés, respecte les droits de chacun et dit quand il ne sait pas. Je suis formé à l’intelligence artificielle et à la data à Epitech (MSc Pro, 2022-2025) et je développe des chats IA en production pour PrePeers depuis avril 2026. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail, et un assistant coûte à partir de 2${NBSP}500${NBSP}€, sur devis par options. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Comment l’assistant trouve-t-il la réponse, et peut-il l’inventer${NBSP}?`,
        answer: `Vos documents sont découpés en passages et rangés dans un index de recherche. À chaque question, l’assistant cherche d’abord les passages qui y répondent, parmi ceux que la personne a le droit de lire, puis il rédige sa réponse à partir de ces passages seulement, en les citant. C’est ce qu’on appelle le RAG (génération augmentée par la recherche). D’après les questions-réponses de la CNIL sur l’IA générative (publiées le 18 juillet 2024, lues le 20${NBSP}décembre 2026), ces systèmes peuvent produire des résultats inexacts qui paraissent pourtant plausibles. Le risque ne tombe pas à zéro${NBSP}: c’est pour ça que l’assistant dit «${NBSP}je ne sais pas${NBSP}» quand rien ne correspond, qu’il cite toujours sa source, et qu’on le teste sur vos vraies questions avant de l’ouvrir.`,
      },
      {
        question: `Où vont nos documents, et servent-ils à entraîner l’IA${NBSP}?`,
        answer: `Les documents et leur index sont rangés sur un serveur en France ou en Europe. À chaque question, seuls les passages utiles partent vers le modèle d’IA, par l’offre API du fournisseur, sur un compte à votre nom. D’après leurs pages officielles, lues le 20${NBSP}décembre 2026${NBSP}: OpenAI n’entraîne pas ses modèles sur les données de son API par défaut, et peut les garder jusqu’à 30 jours pour repérer les abus${NBSP}; Anthropic n’utilise pas par défaut les échanges de son API et de ses offres professionnelles pour entraîner ses modèles${NBSP}; chez Mistral AI, les données sont hébergées dans l’Union européenne par défaut, et leur usage pour améliorer les modèles se coupe dans la console d’administration. Pour des documents sensibles, la CNIL conseille plutôt un déploiement «${NBSP}sur site${NBSP}»${NBSP}: certaines parties peuvent alors tourner sur un serveur que vous contrôlez.`,
      },
      {
        question: `Et le RGPD${NBSP}?`,
        answer: `D’après les questions-réponses de la CNIL sur l’IA générative (lues le 20${NBSP}décembre 2026), l’entreprise qui relie un système d’IA à sa propre base de documents est, elle aussi, responsable de ce traitement dès que ces documents contiennent des données personnelles, et le recours à une infrastructure extérieure doit être encadré par un contrat de sous-traitance. Concrètement, on écarte de l’assistant ce qui n’a rien à y faire (dossiers du personnel, données de santé), et je vous donne la liste des services extérieurs utilisés. Je ne suis pas juriste${NBSP}: pour un cas précis, voyez un conseil.`,
      },
      {
        question: `Quand une procédure change, faut-il tout refaire${NBSP}?`,
        answer: `Non. Vous modifiez le document là où il est rangé, comme d’habitude. L’assistant relit tout seul les documents ajoutés, modifiés ou supprimés, et l’ancienne version ne sert plus aux réponses. Ce qu’il faut garder, c’est l’habitude de ranger la bonne version au bon endroit${NBSP}: l’assistant ne sait pas qu’une procédure est périmée si personne ne l’a retirée.`,
      },
      {
        question: `Copilot ou Gemini ne suffisent-ils pas${NBSP}?`,
        answer: `Parfois, si, et je vous le dis au premier avis. D’après Microsoft (page lue le 20${NBSP}décembre 2026), Copilot ne montre à chaque personne que les contenus qu’elle a au moins le droit de voir, et les questions, les réponses et les données lues ne servent pas à entraîner les modèles de base. D’après Google, Gemini ne va chercher dans Workspace que les contenus auxquels la personne a accès, et Workspace n’utilise pas vos données pour entraîner ses modèles sans votre accord. Le sur mesure se justifie quand vos documents sont ailleurs (dossier partagé, logiciel métier, base de connaissances), quand l’assistant doit suivre vos règles à vous, ou quand vous voulez choisir le modèle et l’hébergement.`,
      },
      {
        question: `Combien ça coûte ensuite, et qu’est-ce qui nous appartient${NBSP}?`,
        answer: `L’assistant est payé une seule fois. Ensuite, si vous le souhaitez, la maintenance coûte de 100 à 300${NBSP}€ par mois${NBSP}: hébergement, mises à jour quand un modèle d’IA change, relecture des questions restées sans réponse, corrections. L’usage du modèle se paie à part, directement au fournisseur, selon le nombre de questions. Le compte chez le fournisseur et le code sont à votre nom, avec un compte rendu écrit${NBSP}: vous pouvez changer de développeur quand vous voulez, moi compris.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Ce que l’IA sur mesure peut faire sur vos données, limites du no-code, logiciel du marché ou sur mesure, aides qui existent vraiment${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Dites-moi quelles questions vos salariés se posent',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est développé avant votre accord sur un prix.`,
    button: 'Demander un premier avis',
  },
  mobileContactBar: {
    text: `Un assistant IA sur vos documents${NBSP}?`,
    buttonLabel: 'Demander un premier avis',
  },
}
