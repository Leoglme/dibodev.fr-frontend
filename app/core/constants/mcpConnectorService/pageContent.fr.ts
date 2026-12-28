import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: modelcontextprotocol.io (introduction, specification, MCP blog), Anthropic MCP announcement, Claude Help Center, docs and connectors directory, OpenAI Help Center and developer docs, Mistral docs and Help Center, Claude Privacy Center and OpenAI "Enterprise privacy" (see `MCP_CONNECTOR_SERVICE_OFFICIAL_SOURCES`); the prices come from the AI automation, AI agent, pricing and maintenance pages of the site.
export const MCP_CONNECTOR_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut créer un connecteur MCP pour Claude ou ChatGPT${NBSP}?`,
    description: `Claude ou ChatGPT qui lisent les données de votre logiciel${NBSP}? Léo Guillaume (Dibodev) crée le connecteur MCP, dès 2${NBSP}500${NBSP}€. Avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Connecteur MCP sur mesure qui permet à Claude ou à ChatGPT de lire, et si besoin de modifier, les données d’un logiciel métier',
  },
  breadcrumbLabel: 'Connecteur MCP',
  shareImage: {
    titleLines: ['Claude ou ChatGPT sur votre logiciel ?', 'Un connecteur MCP sur mesure'],
    highlight: 'Un connecteur MCP sur mesure',
    subtitle: 'Lecture seule d’abord, droits de chaque personne, journal de chaque appel',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Un connecteur MCP sur mesure pour que Claude ou ChatGPT lisent les données de votre logiciel, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut créer un connecteur MCP pour que Claude ou ChatGPT ',
    titleHighlight1: 'lisent les données de mon logiciel',
    titlePart2: `${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je travaille à distance partout en France. Je crée des connecteurs MCP sur mesure${NBSP}: un petit serveur qui donne à Claude ou à ChatGPT un accès contrôlé aux données de votre logiciel métier, pour que votre équipe pose ses questions en langage courant («${NBSP}Claude, quelles commandes de la semaine sont en retard${NBSP}?${NBSP}») et reçoive des chiffres à jour. Le connecteur commence en lecture seule, chaque personne se connecte avec son propre compte et ne voit que ce qu’elle a le droit de voir, et chaque appel est noté dans un journal. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; un connecteur coûte à partir de 2${NBSP}500${NBSP}€, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Demander un premier avis',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Lecture seule pour commencer',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de votre logiciel et de ce que l’IA doit y faire',
    intro: `Je ne peux pas chiffrer un connecteur sans avoir vu votre logiciel, son API ou sa base, et les questions que votre équipe veut poser. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites quel logiciel vous utilisez, ce que l’équipe veut demander à l’IA, et avec quel abonnement Claude ou ChatGPT. Sous 48${NBSP}h, je vous dis par e-mail si un connecteur existe déjà, si votre logiciel peut être relié, et par où commencer. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Connecteur MCP sur mesure',
        price: `À partir de 2${NBSP}500${NBSP}€ HT`,
        description: `Un connecteur en lecture seule sur un logiciel, par son API ou sa base, avec la connexion de chaque personne et le journal des appels. C’est le prix de départ, pour un besoin bien délimité${NBSP}; les actions (créer, modifier) se chiffrent en options.`,
        isHighlighted: false,
      },
      {
        title: 'Maintenance',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Si vous le souhaitez${NBSP}: hébergement du connecteur, mises à jour quand le protocole ou votre logiciel change, corrections, et lecture du journal quand une réponse cloche. Sinon, le code et les accès sont à vous.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Les abonnements à Claude ou à ChatGPT ne sont pas compris dans ces prix${NBSP}: ils se paient directement à Anthropic ou à OpenAI, au nom de votre entreprise.`,
      `Si l’éditeur de votre logiciel publie déjà un connecteur qui répond à vos questions, je vous le dis au premier avis${NBSP}: vous n’avez pas besoin d’un développement.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre connecteur est écrit dans le devis par options, avant tout développement.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Demander un premier avis',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Voir l’offre pour relier deux logiciels, sans IA',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque connecteur',
    title: 'Ce qui ne change pas, quel que soit le logiciel',
    intro:
      'Un connecteur ouvre votre logiciel à une IA. Elle peut se tromper, et elle agit au nom de la personne connectée. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est développé avant votre accord',
        description:
          'Le premier avis et l’étude de votre logiciel ne coûtent rien et ne changent rien chez vous. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Lecture seule d’abord',
        description: `Le connecteur commence par lire. Les actions (créer un brouillon, changer un statut) s’ajoutent une par une, si vous le voulez, chacune avec une confirmation${NBSP}; rien n’est supprimé sans une personne.`,
      },
      {
        title: 'Chacun ne voit que ce qu’il a le droit de voir',
        description: `Chaque personne se connecte avec son propre compte, par OAuth, le même principe que les boutons «${NBSP}Se connecter avec Google${NBSP}». Le connecteur applique ses droits dans votre logiciel, et l’IA ne voit jamais son mot de passe.`,
      },
      {
        title: 'Un journal de chaque appel',
        description:
          'Qui a demandé quoi, quand, avec quel outil, et ce qui a été lu ou modifié. Quand une réponse vous étonne, on retrouve d’où elle vient.',
      },
      {
        title: 'Votre logiciel reste où il est',
        description:
          'Votre logiciel et sa base ne bougent pas. Le connecteur tourne sur un serveur en France ou en Europe, et il ne renvoie à l’IA que ce qui répond à la question posée.',
      },
      {
        title: 'Code, accès et compte rendu à vous',
        description: `Le code est rangé dans un dépôt à votre nom. Vous recevez un compte rendu écrit${NBSP}: ce que l’IA peut lire, ce qu’elle peut faire, comment donner ou retirer un accès.`,
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro: `Une TPE ou une PME qui utilise déjà Claude ou ChatGPT, et dont les chiffres sont dans un logiciel métier${NBSP}: commandes, stock, interventions, fichier clients, planning.`,
    items: [
      {
        title: 'Votre équipe colle des exports dans Claude ou ChatGPT',
        description:
          'Elle exporte un tableau, le colle dans la conversation, et la réponse est fausse dès le lendemain. Avec un connecteur, l’IA va chercher elle-même les données à jour, avec les droits de la personne qui pose la question.',
      },
      {
        title: 'Votre logiciel a une API, ou une base de données',
        description: `Une API, c’est une porte prévue par l’éditeur pour qu’un autre programme lise ou écrive des données sans passer par l’écran. Logiciel en ligne, logiciel fait sur mesure, base de données${NBSP}: le connecteur lit ce qu’il faut, et seulement ça.`,
      },
      {
        title: 'Votre logiciel tourne sur un serveur du bureau',
        description: `Claude se connecte au connecteur depuis les serveurs d’Anthropic${NBSP}: le connecteur doit donc être joignable sur internet, mais votre serveur, lui, n’a pas besoin de l’être. Un petit programme installé chez vous ouvre une connexion sortante, sans port ouvert ni VPN, le principe que j’utilise dans NightForge.`,
        link: { label: 'La fiche du projet NightForge', to: '/project/nightforge' },
      },
      {
        title: 'Vous voulez un assistant sur vos documents, pas sur un logiciel',
        description:
          'Procédures, fiches techniques, contrats types. Un assistant qui répond à vos salariés à partir de vos documents, en citant la source, se construit autrement.',
        link: { label: 'L’offre assistant IA sur vos documents internes', to: '/assistant-ia-documents-internes' },
      },
      {
        title: 'Vous voulez que l’IA fasse une tâche, sans conversation',
        description:
          'Trier des e-mails, ressaisir des factures, préparer des devis chaque matin. C’est une automatisation, pas un connecteur.',
        link: { label: 'L’offre pour automatiser une tâche avec l’IA', to: '/automatisation-ia-petite-entreprise' },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description: `Depuis avril 2026, je développe pour PrePeers, startup d’orientation, des chats IA en production, avec une intégration au CRM. Je développe des API depuis des années, pour Stockpme ou Gest-Time. Et NightForge fait travailler Claude Code et Cursor en autonomie, avec des garde-fous${NBSP}: arrêt d’urgence, arrêt automatique après plusieurs échecs, relecture du code par une personne.`,
      },
      {
        title: 'Formation et presse',
        description:
          'J’ai suivi le MSc Pro en intelligence artificielle et data d’Epitech (2022-2025). Bretagne Économique, le média des CCI de Bretagne, a publié mon portrait le 5 novembre 2026.',
      },
      {
        title: `Pas besoin de moi${NBSP}: l’éditeur a déjà son connecteur`,
        description: `L’annuaire des connecteurs de Claude (lu le 20${NBSP}décembre 2026) en propose pour beaucoup d’outils connus, comme HubSpot, Notion, Slack, Google Drive, Microsoft${NBSP}365 ou Shopify. Si c’est le cas de votre logiciel, je vous le dis au premier avis, et vous n’avez rien à me commander.`,
        isOutOfScope: true,
      },
      {
        title: `Pas possible${NBSP}: un logiciel fermé`,
        description:
          'Sans API, sans export et sans accès à la base, aucun connecteur fiable n’est possible. Je ne bricole pas un robot qui clique à votre place dans l’écran du logiciel.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: laisser l’IA agir seule, ni l’urgence`,
        description: `Je ne construis pas un connecteur qui supprime ou envoie quelque chose sans qu’une personne confirme. Je travaille uniquement à distance, par e-mail d’abord, par téléphone ensuite, et sans dépannage dans l’heure.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Cinq étapes, de votre question au connecteur en service',
    intro:
      'Vous pouvez vous arrêter après chaque étape. Votre logiciel continue de tourner comme avant pendant tout le projet.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me dites quel logiciel, quelles questions et quelle IA vous utilisez. Je vous réponds par e-mail${NBSP}: connecteur déjà prêt, connecteur sur mesure ou autre chose, et un ordre de prix.`,
      },
      {
        label: 'Inventaire',
        title: 'Les questions, les données, les droits',
        description:
          'On liste les questions que l’équipe veut poser, les données qu’il faut lire pour y répondre, et qui a le droit de voir quoi. Je vérifie l’API ou la base de votre logiciel.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `La lecture seule d’abord, les actions qui peuvent attendre, ce qui serait un plus${NBSP}: vous choisissez, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Lecture seule',
        title: 'Testé sur vos vraies questions',
        description:
          'Je construis et j’héberge le connecteur, puis vous le testez dans Claude ou ChatGPT avec vos vraies questions, avant de l’ouvrir à l’équipe.',
      },
      {
        label: 'Mise en service',
        title: 'L’équipe, puis les actions si vous le voulez',
        description:
          'Chaque personne se connecte avec son compte. Les actions s’ajoutent ensuite une par une, avec confirmation, et vous recevez un compte rendu écrit.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut créer un connecteur MCP pour que Claude ou ChatGPT lisent les données de mon logiciel${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, crée des connecteurs MCP sur mesure pour les TPE et PME, à distance, partout en France. Le connecteur donne à Claude ou à ChatGPT un accès contrôlé aux données de votre logiciel${NBSP}: lecture seule d’abord, connexion de chaque personne avec son propre compte, journal de chaque appel. Je suis formé à l’intelligence artificielle et à la data à Epitech (MSc Pro, 2022-2025) et je développe des chats IA en production pour PrePeers depuis avril 2026. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail, et un connecteur coûte à partir de 2${NBSP}500${NBSP}€, sur devis par options. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `C’est quoi, un connecteur MCP${NBSP}?`,
        answer: `MCP (Model Context Protocol) est un standard ouvert pour relier une IA à d’autres logiciels. Anthropic, l’éditeur de Claude, l’a publié en novembre 2024, puis l’a confié en décembre 2025 à l’Agentic AI Foundation, un fonds de la Linux Foundation cofondé par Anthropic, Block et OpenAI. D’après le site officiel du protocole (lu le 20${NBSP}décembre 2026), Claude, ChatGPT, Visual Studio Code et Cursor le prennent en charge. Un connecteur MCP est un petit serveur qui dit à l’IA ce qu’elle peut faire dans votre logiciel (chercher une commande, lister les retards) et qui le fait pour elle, avec les droits de la personne connectée.`,
      },
      {
        question: `Avec quel abonnement Claude ou ChatGPT ça marche${NBSP}?`,
        answer: `Voici ce que disent leurs pages d’aide, lues le 20${NBSP}décembre 2026. Chez Claude, les connecteurs personnalisés sont ouverts aux formules Free (un seul connecteur), Pro, Max, Ultra, Team et Enterprise, sur le web et dans l’application de bureau${NBSP}; en Team et Enterprise, le propriétaire du compte ajoute le connecteur une fois, puis chaque personne s’y connecte. Chez ChatGPT, la page d’aide d’OpenAI les annonce pour les formules Business, Enterprise et Edu, sur le web seulement, et c’est un administrateur qui les publie pour l’équipe. Vibe, l’assistant de Mistral AI (anciennement Le Chat), accepte aussi des connecteurs MCP, ajoutés par l’administrateur du compte. Ces offres changent souvent${NBSP}: je les revérifie au premier avis.`,
      },
      {
        question: `Un connecteur existe peut-être déjà pour mon logiciel${NBSP}?`,
        answer: `C’est la première chose que je vérifie. L’annuaire des connecteurs de Claude (lu le 20${NBSP}décembre 2026) en propose pour beaucoup d’outils connus, comme HubSpot, Notion, Slack, Google Drive, Microsoft${NBSP}365 ou Shopify. Si l’éditeur de votre logiciel en publie un qui répond à vos questions, utilisez-le${NBSP}: vous n’avez pas besoin de moi. Le sur mesure se justifie pour un logiciel sans connecteur, un logiciel fait sur mesure, ou quand vos règles (droits, calculs propres à votre métier) doivent s’appliquer aux réponses.`,
      },
      {
        question: `Claude ou ChatGPT pourront-ils modifier mes données${NBSP}?`,
        answer: `Seulement si vous le décidez. Le connecteur commence en lecture seule. Les actions (créer un devis en brouillon, changer le statut d’une commande) s’ajoutent ensuite une par une, et rien n’est supprimé sans une personne. D’après la documentation d’OpenAI (lue le 20${NBSP}décembre 2026), ChatGPT demande par défaut une confirmation avant une action qui écrit. Chez Claude, chaque outil d’un connecteur peut être désactivé, et Anthropic conseille de couper ceux qui écrivent quand Claude peut les utiliser sans demander. OpenAI prévient aussi qu’un texte piégé dans une donnée peut tenter de détourner l’IA${NBSP}: c’est pour ça que les actions restent peu nombreuses, choisies par vous, et notées dans le journal.`,
      },
      {
        question: `Où passent mes données, et qui y a accès${NBSP}?`,
        answer: `Votre logiciel et sa base restent où ils sont. Le connecteur tourne sur un serveur en France ou en Europe, et il ne renvoie que ce qui répond à la question posée, avec les droits de la personne connectée. Ces réponses entrent dans la conversation, chez Anthropic ou chez OpenAI, comme si la personne les avait copiées elle-même. Sur les formules professionnelles (Team et Enterprise chez Claude, Business, Enterprise et Edu chez ChatGPT), Anthropic et OpenAI écrivent qu’ils n’entraînent pas leurs modèles sur vos données par défaut (pages lues le 20${NBSP}décembre 2026)${NBSP}; sur les formules individuelles de Claude (Free, Pro, Max), c’est un réglage de confidentialité du compte, à vérifier. Chaque personne se connecte par OAuth, sans donner son mot de passe à l’IA.`,
      },
      {
        question: `Combien ça coûte ensuite, et qu’est-ce qui m’appartient${NBSP}?`,
        answer: `Le connecteur est payé une seule fois. Ensuite, si vous le souhaitez, la maintenance coûte de 100 à 300${NBSP}€ par mois${NBSP}: hébergement, sauvegardes, mises à jour (le protocole évolue, sa dernière version date du 28${NBSP}juillet 2026) et corrections. Les abonnements à Claude ou à ChatGPT se paient à part, directement à Anthropic ou à OpenAI. Le code est rangé dans un dépôt à votre nom, avec un compte rendu écrit${NBSP}: vous pouvez changer de développeur quand vous voulez, moi compris.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Ce que l’IA sur mesure peut faire sur vos données, logiciel du marché ou sur mesure, prix et étapes d’un logiciel métier${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Dites-moi quel logiciel vous voulez ouvrir à Claude ou ChatGPT',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est développé avant votre accord sur un prix.`,
    button: 'Demander un premier avis',
  },
  mobileContactBar: {
    text: `Claude ou ChatGPT sur votre logiciel${NBSP}?`,
    buttonLabel: 'Demander un premier avis',
  },
}
