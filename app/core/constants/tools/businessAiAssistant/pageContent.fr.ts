import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  BUSINESS_AI_ASSISTANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  BUSINESS_AI_ASSISTANT_PAGE_PROJECT_SLUG,
  BUSINESS_AI_ASSISTANT_PAGE_RELATED_ARTICLE_SLUGS,
  BUSINESS_AI_ASSISTANT_PAGE_SCREENSHOT_URL,
  BUSINESS_AI_ASSISTANT_PAGE_UPDATED_AT,
  CHATGPT_BUSINESS_DATA_SOURCE,
  CLAUDE_DATA_LOCATION_SOURCE,
  CNIL_GENERATIVE_AI_SOURCE,
  GOOGLE_WORKSPACE_DATA_REGIONS_SOURCE,
  MICROSOFT_COPILOT_DATA_SOURCE,
  MISTRAL_DATA_LOCATION_SOURCE,
} from '~/core/constants/tools/businessAiAssistant/pageShared'
import { NBSP } from '~/core/constants/typography'

/** French content of the "which AI for my business" page. */
export const BUSINESS_AI_ASSISTANT_PAGE_CONTENT_FR: DibodevSoftwareToolPageContent = {
  meta: {
    title: `Quelle IA pour mon entreprise en 2027${NBSP}? Test gratuit, prix`,
    description: `Quelle IA pour une petite entreprise${NBSP}? ChatGPT, Copilot, Gemini, Claude ou Mistral, dès 6,80${NBSP}€ HT par mois${NBSP}: le test gratuit de Léo Guillaume (Dibodev).`,
    inLanguage: 'fr-FR',
    schemaAbout:
      'Choix d’un assistant IA pour une petite entreprise (ChatGPT, Microsoft Copilot, Gemini, Claude, Mistral Vibe, ex Le Chat)',
  },
  breadcrumbLabel: 'Quelle IA pour mon entreprise',
  shareImage: {
    titleLines: ['Quelle IA pour', `mon entreprise${NBSP}?`],
    highlight: 'mon entreprise',
    subtitle: 'Sept questions et les prix de ChatGPT, Copilot, Gemini, Claude et Mistral',
    badge: 'Test gratuit, en 2 minutes',
    icon: 'sparkles',
    alt: `Quelle IA pour mon entreprise${NBSP}? Test gratuit en 7 questions et prix de ChatGPT, Copilot, Gemini, Claude et Mistral, sur dibodev.fr`,
  },
  hero: {
    titleBefore: 'Quelle IA pour ',
    titleHighlight: 'mon entreprise',
    titleAfter: `${NBSP}: ChatGPT, Copilot, Gemini, Claude ou Mistral${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et j’ai conçu ce test pour les patrons de petites entreprises. Sept questions sur ce que vous voulez confier à l’IA, vos outils et vos données${NBSP}: le test vous dit quel assistant regarder en premier, combien prévoir, et si un abonnement suffit. C’est souvent le cas. Sinon, il faut relier l’IA à vos logiciels, et vous voyez aussi ce que ça coûte.`,
    reassurances: ['2 minutes', 'Sans inscription ni e-mail', 'Résultat immédiat'],
    authorIntro: 'Test conçu par',
    authorBio:
      'développeur d’applications métier près de Rennes, formé à l’intelligence artificielle et à la data à Epitech (MSc Pro, 2022-2025). Depuis avril 2026, je développe des chats IA en production pour PrePeers, startup d’orientation.',
    updatedAt: BUSINESS_AI_ASSISTANT_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'abonnements',
    eyebrow: 'Prix publics, décembre 2026',
    title: `ChatGPT, Copilot, Gemini, Claude, Mistral${NBSP}: les formules et leurs prix`,
    intro: `Les tarifs affichés par chaque éditeur sur son propre site, par personne et par mois. Attention en comparant${NBSP}: Microsoft et Google affichent des prix hors taxes, Mistral et Claude Pro des prix TVA comprise, et OpenAI ne le précise pas.`,
    productColumnLabel: 'Formule',
    coverageColumnLabel: 'Ce qu’elle comprend, et où vont les données',
    priceColumnLabel: 'Prix public',
    products: [
      {
        name: 'ChatGPT Plus (OpenAI)',
        coverage: `Pour une personne${NBSP}: textes, images, recherche approfondie, tâches planifiées, aide dans Excel, Word, PowerPoint et Google Sheets. Vos échanges peuvent servir à entraîner les modèles, sauf si vous le refusez`,
        price: `23${NBSP}€ par mois`,
        priceCondition: `Sans engagement annuel affiché${NBSP}; HT ou TTC non précisé${NBSP}; il existe aussi une version gratuite et la formule Go à 8${NBSP}€, qui peut contenir des publicités`,
      },
      {
        name: 'ChatGPT Business (OpenAI)',
        coverage: `De 1 à 200 personnes${NBSP}: espace commun, facturation et administration réunies, liens avec Google Workspace, Microsoft 365 et Slack. Pas d’entraînement sur vos données par défaut. Région de stockage à choisir à la création, là où l’option est proposée, avec une copie gardée un temps aux États-Unis`,
        price: `21 ou 26${NBSP}€ par mois`,
        priceCondition: `Poste Standard${NBSP}: 21${NBSP}€ à l’année, 26${NBSP}€ au mois${NBSP}; poste Premium 105 ou 130${NBSP}€${NBSP}; HT ou TTC non précisé`,
      },
      {
        name: 'Microsoft 365 Copilot Business',
        coverage:
          'L’IA dans Word, Excel, PowerPoint, Outlook et Teams, à partir de vos fichiers et de vos e-mails. À ajouter à vos applications Microsoft 365, qui ne sont pas comprises. Dans l’Union européenne, les échanges restent dans la zone européenne de Microsoft',
        price: `18,20 ou 21,84${NBSP}€ HT par mois`,
        priceCondition: `18,20${NBSP}€ HT à l’année, 21,84${NBSP}€ HT au mois${NBSP}; certaines fonctions avancées sont facturées en plus, à l’usage`,
      },
      {
        name: 'Microsoft 365 Business Standard avec Copilot',
        coverage:
          'Word, Excel, PowerPoint, Outlook, Teams et la messagerie professionnelle, avec Copilot déjà dedans, jusqu’à 300 personnes. Mêmes règles sur les données que Copilot Business',
        price: `20,36 ou 24,43${NBSP}€ HT par mois`,
        priceCondition: `20,36${NBSP}€ HT à l’année, 24,43${NBSP}€ HT au mois${NBSP}; un mois d’essai gratuit avec carte bancaire${NBSP}; certaines fonctions avancées sont facturées en plus, à l’usage`,
      },
      {
        name: 'Google Workspace avec Gemini',
        coverage: `Starter${NBSP}: Gemini dans Gmail et en conversation. Standard${NBSP}: Gemini aussi dans Docs, Sheets, Slides, Drive et Meet. Messagerie professionnelle comprise. Pas d’entraînement sur vos données sans votre accord. Stockage dans l’Union européenne au choix dès la formule Standard`,
        price: `6,80 ou 13,60${NBSP}€ HT par mois`,
        priceCondition: `Starter 6,80${NBSP}€ HT, Standard 13,60${NBSP}€ HT avec un engagement d’un an${NBSP}; 8,10 et 16,20${NBSP}€ HT sans engagement${NBSP}; 14 jours d’essai${NBSP}; remises de lancement pour les nouveaux clients non comptées`,
      },
      {
        name: 'Claude Pro (Anthropic)',
        coverage: `Pour une personne${NBSP}: textes, documents, tableaux et présentations, projets, recherche, aide dans Microsoft 365, Outlook et Google Workspace (bêta). Vos échanges peuvent servir à entraîner les modèles, sauf si vous le refusez`,
        price: `18 ou 21,60${NBSP}€ TTC par mois`,
        priceCondition: `18${NBSP}€ TTC par mois payés à l’année (216${NBSP}€ d’avance), 21,60${NBSP}€ TTC au mois${NBSP}; il existe aussi une version gratuite`,
      },
      {
        name: 'Claude Team (Anthropic)',
        coverage: `De 2 à 150 personnes${NBSP}: tout Claude Pro, administration et facturation réunies, liens avec Microsoft 365, Google Drive, Gmail et Slack. Pas d’entraînement sur vos données par défaut. Données stockées aux États-Unis`,
        price: `20 ou 25${NBSP}$ HT par mois`,
        priceCondition: `Poste Standard${NBSP}: 20${NBSP}$ HT à l’année, 25${NBSP}$ HT au mois${NBSP}; tarif publié en dollars, le prix en euros s’affiche au moment de souscrire`,
      },
      {
        name: 'Mistral Vibe Pro (ex Le Chat)',
        coverage: `Pour une personne${NBSP}: conversation, recherche sur le web, documents, tableaux, présentations et plus de 100 connecteurs. Données hébergées dans l’Union européenne par défaut. Entraînement des modèles à désactiver dans les réglages`,
        price: `17,99${NBSP}€ TTC par mois`,
        priceCondition: `Prix au mois pour la France${NBSP}; il existe aussi une version gratuite`,
      },
      {
        name: 'Mistral Vibe Team (ex Le Chat)',
        coverage: `Pour une équipe${NBSP}: espace de travail commun, limites plus élevées, jusqu’à 30${NBSP}Go par personne, export des données. Données hébergées dans l’Union européenne par défaut. Entraînement des modèles à désactiver dans les réglages`,
        price: `29,99${NBSP}€ TTC par mois`,
        priceCondition: `Prix au mois et par personne, pour la France${NBSP}; offre Enterprise sur devis`,
      },
    ],
    calloutEmphasizedIntro: `Avant de payer pour toute l’équipe${NBSP}:`,
    calloutText:
      'faites l’essai avec une ou deux personnes pendant deux semaines, sur trois vraies tâches de votre entreprise. Un devis à rédiger, un long document à résumer, un tableau à analyser. Si le temps gagné se voit, ouvrez les autres comptes. Sinon, arrêtez là.',
    calloutFootnote: `Tarifs relevés le 27 décembre 2026 sur les pages des éditeurs. Ces formules changent souvent${NBSP}: vérifiez le prix sur leur site avant de souscrire. Liste non exhaustive.`,
  },
  rules: {
    anchorId: 'donnees',
    eyebrow: 'Vos données',
    title: `Où vont les données que vous donnez à l’IA${NBSP}?`,
    intro:
      'C’est la question à poser avant celle du prix. Voici ce que chaque éditeur écrit pour ses offres aux entreprises, et ce que conseille la CNIL.',
    facts: [
      {
        contextLabel: 'ChatGPT Business',
        title: 'Une région de stockage au choix, et une copie aux États-Unis',
        text: 'Là où l’option est proposée, vous choisissez la région de stockage à la création de l’espace. Vous ne pouvez plus la changer ensuite. Ce choix ne dit pas où les demandes sont traitées. Et si vous choisissez une région hors des États-Unis, une copie de chaque question et de chaque réponse y est quand même gardée pour un temps limité, pour la sécurité.',
        sourceName: CHATGPT_BUSINESS_DATA_SOURCE.name,
        sourceUrl: CHATGPT_BUSINESS_DATA_SOURCE.url,
      },
      {
        contextLabel: 'Microsoft Copilot',
        title: 'Les échanges de l’Union européenne y restent',
        text: 'Microsoft écrit que le trafic des utilisateurs de l’Union européenne reste dans sa zone européenne de données, et que vos questions n’entraînent pas les modèles. Copilot peut aussi utiliser les modèles d’Anthropic. Dans ce cas, votre administrateur peut choisir ceux qui sont hébergés dans l’Union.',
        sourceName: MICROSOFT_COPILOT_DATA_SOURCE.name,
        sourceUrl: MICROSOFT_COPILOT_DATA_SOURCE.url,
      },
      {
        contextLabel: 'Gemini dans Google Workspace',
        title: 'Stockage en Europe au choix, dès la formule Standard',
        text: 'Avec Business Standard ou Business Plus, l’administrateur peut demander que les données soient stockées dans l’Union européenne. Les questions posées à Gemini et ses réponses sont couvertes. La formule Starter n’est pas dans la liste. Garder aussi le traitement en Europe dépend de l’édition.',
        sourceName: GOOGLE_WORKSPACE_DATA_REGIONS_SOURCE.name,
        sourceUrl: GOOGLE_WORKSPACE_DATA_REGIONS_SOURCE.url,
      },
      {
        contextLabel: 'Claude',
        title: 'Des données stockées aux États-Unis',
        text: 'Pour ses offres aux entreprises, Anthropic écrit que les données sont stockées aux États-Unis, et que les demandes peuvent être traitées aux États-Unis, en Europe, en Asie ou en Australie. Si vos données doivent rester en Europe, ce point est à régler avant de souscrire.',
        sourceName: CLAUDE_DATA_LOCATION_SOURCE.name,
        sourceUrl: CLAUDE_DATA_LOCATION_SOURCE.url,
      },
      {
        contextLabel: 'Mistral',
        title: 'Un hébergement dans l’Union européenne par défaut',
        text: 'Mistral, éditeur français, héberge vos données dans l’Union européenne par défaut. Selon la fonction utilisée, elles peuvent en sortir pour un temps, vers les pays listés par l’éditeur. Les clients de l’offre Enterprise peuvent désactiver certaines de ces fonctions.',
        sourceName: MISTRAL_DATA_LOCATION_SOURCE.name,
        sourceUrl: MISTRAL_DATA_LOCATION_SOURCE.url,
      },
      {
        contextLabel: 'Conseils de la CNIL',
        title: 'Une liste écrite de ce qui est permis et interdit',
        text: 'La CNIL conseille de partir d’un besoin concret, d’écrire la liste des usages permis et interdits (par exemple, ne pas donner de données personnelles à l’IA), de vérifier si l’éditeur peut réutiliser ce que vous lui donnez, et de former les personnes qui s’en servent. Elle rappelle qu’une réponse fausse peut paraître vraie.',
        sourceName: CNIL_GENERATIVE_AI_SOURCE.name,
        sourceUrl: CNIL_GENERATIVE_AI_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: `Dans tous les cas${NBSP}:`,
    calloutText: `l’IA prépare, une personne relit. Un devis, un e-mail à un client, un chiffre${NBSP}: rien ne part sans qu’un humain l’ait vérifié. C’est vrai avec un abonnement à 20${NBSP}€ comme avec un outil sur mesure.`,
  },
  comparison: {
    eyebrow: 'Les trois options',
    title: `Abonnement, complément ou outil sur mesure${NBSP}?`,
    intro:
      'Chacune a sa place, et la plupart des petites entreprises peuvent commencer par la première. Ce tableau montre ce que vous gagnez et ce que vous acceptez avec chacune.',
    criterionLabel: 'Critère',
    columns: ['Un abonnement', 'Un abonnement + un complément', 'Un outil sur mesure'],
    rows: [
      {
        label: 'Prix',
        cells: [
          { state: 'yes', text: `Dès 6,80${NBSP}€ HT par personne et par mois, selon l’assistant et la formule` },
          { state: 'partial', text: `Votre abonnement, plus 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois` },
          {
            state: 'partial',
            text: `5${NBSP}000 à 15${NBSP}000${NBSP}€ une seule fois, plus 100 à 300${NBSP}€ par mois de maintenance`,
          },
        ],
      },
      {
        label: 'Écrire, résumer, traduire, analyser un tableau',
        cells: [
          { state: 'yes', text: 'C’est ce qu’il fait le mieux, dès le premier jour' },
          { state: 'yes', text: 'Reste dans votre abonnement' },
          { state: 'partial', text: `Seulement pour les tâches prévues${NBSP}; gardez un abonnement pour le reste` },
        ],
      },
      {
        label: `Lire et remplir vos logiciels${NBSP}: facturation, fichier clients, planning`,
        cells: [
          { state: 'partial', text: `Pour les logiciels connus de l’éditeur${NBSP}; sinon, il faut copier-coller` },
          { state: 'yes', text: 'Le complément relie l’IA au logiciel que vous utilisez' },
          { state: 'yes', text: 'Tous vos logiciels, avec vos règles' },
        ],
      },
      {
        label: 'Répondre à partir de vos documents',
        cells: [
          { state: 'partial', text: 'Oui pour les fichiers que vous lui donnez ou que vous reliez' },
          { state: 'yes', text: 'Sur le dossier relié par le complément' },
          { state: 'yes', text: 'Avec la source citée et les droits de chacun' },
        ],
      },
      {
        label: 'Mise en route',
        cells: [
          { state: 'yes', text: 'Le jour même' },
          { state: 'partial', text: '2 à 6 semaines' },
          { state: 'partial', text: '5 à 20 semaines, par étapes' },
        ],
      },
      {
        label: 'Vos données',
        cells: [
          { state: 'partial', text: 'Chez l’éditeur, selon ses règles et vos réglages' },
          { state: 'partial', text: 'Entre votre logiciel et l’éditeur de l’IA, avec un accès limité au nécessaire' },
          {
            state: 'partial',
            text: `L’outil et son code sont à vous${NBSP}; l’éditeur de l’IA reçoit ce que l’outil lui envoie`,
          },
        ],
      },
    ],
    rowsShownOnSmallScreens: BUSINESS_AI_ASSISTANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: BUSINESS_AI_ASSISTANT_PAGE_PROJECT_SLUG,
    screenshotUrl: BUSINESS_AI_ASSISTANT_PAGE_SCREENSHOT_URL,
    showBrowserFrame: true,
    eyebrow: 'Déjà réalisé',
    title: 'Des IA qui travaillent seules, avec des garde-fous',
    description: `NightForge est une application que j’ai créée pour mes propres projets. Elle fait travailler deux assistants IA, Claude Code et Cursor, sur mes ordinateurs pendant la nuit, à partir d’une liste de tâches, et se pilote depuis un téléphone. C’est un outil de développeur, pas un outil de bureau. Mais la règle est la même dans une entreprise${NBSP}: des tâches claires, un bouton d’arrêt, et une personne qui relit au réveil.`,
    highlights: [
      'Une liste de tâches préparée à l’avance, projet par projet',
      'Arrêt d’urgence, et arrêt automatique après plusieurs échecs',
      'Chaque changement relu par une personne',
    ],
    linkLabel: 'Voir le projet NightForge',
    imageAlt: 'Tableau de bord de NightForge, l’application qui fait travailler des assistants IA la nuit',
    browserBarCaption: 'NightForge · tableau de bord',
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Quelle IA pour une petite entreprise${NBSP}: vos questions`,
    questions: [
      {
        question: `Quelle IA choisir pour une petite entreprise${NBSP}?`,
        answer:
          'Partez de vos outils. Si vous travaillez dans Word, Excel et Outlook, regardez d’abord Microsoft Copilot. Si vous êtes sur Gmail et Google Docs, Gemini est déjà compris dans Google Workspace. Si vous n’avez ni l’un ni l’autre, essayez ChatGPT, Claude ou Mistral avec leur version gratuite. Si vos données doivent rester en Europe, commencez par Mistral, qui les héberge dans l’Union européenne par défaut, ou par Copilot. Aucun n’est le meilleur pour tout le monde.',
      },
      {
        question: `Combien coûte une IA pour une entreprise${NBSP}?`,
        answer: `De 6,80 à 30${NBSP}€ environ par personne et par mois pour les formules courantes. Google Workspace avec Gemini démarre à 6,80${NBSP}€ HT, Microsoft 365 Copilot Business est à 18,20${NBSP}€ HT, Claude Pro à 18${NBSP}€ TTC, ChatGPT Business à 21${NBSP}€ et Mistral Vibe Team à 29,99${NBSP}€ TTC (tarifs relevés le 27 décembre 2026, souvent avec un engagement d’un an). Relier l’IA à un logiciel coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois, un outil sur mesure de 5${NBSP}000 à 15${NBSP}000${NBSP}€, puis 100 à 300${NBSP}€ par mois de maintenance.`,
      },
      {
        question: `ChatGPT ou Copilot${NBSP}: que choisir pour mon entreprise${NBSP}?`,
        answer: `Copilot travaille à l’intérieur de Word, Excel, Outlook et Teams, avec vos fichiers et vos e-mails${NBSP}: il est plus simple si votre journée se passe là. ChatGPT s’ouvre à part, et la formule Business se relie aussi à Microsoft 365 et à Google Workspace${NBSP}: il est plus simple si vous n’avez pas de suite Microsoft. Copilot Business coûte 18,20${NBSP}€ HT par mois à l’année, sans les applications Microsoft 365. ChatGPT Business coûte 21${NBSP}€ par mois à l’année.`,
      },
      {
        question: `Existe-t-il une IA gratuite pour les entreprises${NBSP}?`,
        answer: `Oui, pour essayer. ChatGPT, Claude et Mistral Vibe ont une version gratuite, avec des limites d’usage. Avant d’y mettre des informations de l’entreprise, ouvrez les réglages${NBSP}: chez ces trois éditeurs, vos échanges peuvent servir à entraîner les modèles, et vous pouvez le refuser. Pour un usage de tous les jours en équipe, prenez une formule prévue pour les entreprises.`,
      },
      {
        question: `Quelle IA garde mes données en Europe${NBSP}?`,
        answer:
          'Mistral héberge les données dans l’Union européenne par défaut, avec des transferts temporaires possibles selon la fonction. Microsoft écrit que les échanges Copilot de l’Union restent dans sa zone européenne. Google permet de choisir un stockage dans l’Union dès Business Standard. ChatGPT Business propose une région de stockage, mais garde une copie un temps aux États-Unis. Claude stocke les données aux États-Unis.',
      },
      {
        question: `Puis-je donner des données de clients à ChatGPT ou à une autre IA${NBSP}?`,
        answer:
          'Avec prudence. La CNIL conseille d’écrire ce qui est permis et ce qui est interdit, et donne comme exemple d’interdit le fait de fournir des données personnelles à l’IA. En pratique, retirez les noms, les adresses et les numéros quand ils ne servent à rien, et n’utilisez pas de compte personnel. Pour des données de santé ou un dossier juridique, demandez un avis à votre conseil avant de commencer.',
      },
      {
        question: `Un abonnement suffit-il, ou faut-il du sur mesure${NBSP}?`,
        answer: `Pour écrire, résumer, traduire ou analyser un fichier, un abonnement suffit. Le sur mesure devient utile quand quelqu’un passe son temps à copier des informations entre l’IA et vos logiciels, ou quand les réponses doivent suivre vos propres règles. Commencez toujours par l’abonnement${NBSP}: au bout de quelques semaines, vous saurez quelle tâche vaut la peine d’être reliée.`,
      },
      {
        question: `L’IA peut-elle lire mon logiciel de facturation ou mon fichier clients${NBSP}?`,
        answer: `Oui, si votre logiciel le permet. ChatGPT Business, Claude Team, Copilot et Mistral ont des connecteurs prêts pour des outils connus. Si le vôtre n’y est pas, je crée un complément qui relie l’IA à votre logiciel, d’abord en lecture seule. Comptez de 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois, en plus de votre abonnement.`,
      },
      {
        question: `Faut-il former mes salariés à l’IA${NBSP}?`,
        answer: `Oui. Le règlement européen sur l’IA demande aux entreprises qui l’utilisent de prendre des mesures pour que leur personnel sache s’en servir. La Commission européenne précise que ça vaut aussi pour une entreprise dont les salariés écrivent des textes avec ChatGPT${NBSP}: ils doivent connaître les risques, comme les réponses inventées. Aucun certificat n’est exigé, une trace écrite de ce que vous avez fait suffit.`,
      },
      {
        question: `Faut-il prendre plusieurs IA en même temps${NBSP}?`,
        answer: `Rarement. Essayez-en deux pendant deux semaines avec les mêmes tâches, gardez celle que l’équipe ouvre vraiment, et arrêtez l’autre. Prenez d’abord une formule au mois${NBSP}: elle coûte un peu plus cher, mais vous pouvez partir. Passez à l’année quand l’habitude est prise.`,
      },
    ],
  },
  relatedArticles: {
    title: 'À lire aussi',
    slugs: BUSINESS_AI_ASSISTANT_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: `Un doute sur la bonne IA pour votre entreprise${NBSP}?`,
    description: `Dites-moi en quelques lignes ce que vous voulez lui confier et les logiciels que vous utilisez. Je vous réponds sous 24${NBSP}h, et si un abonnement vous suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
  },
}
