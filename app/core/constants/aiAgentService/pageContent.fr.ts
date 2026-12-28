import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 6 December 2026: CNIL "Chatbots : les conseils de la CNIL" (19 February 2021) and its generative AI Q&A (18 July 2024), article 50 of regulation (EU) 2024/1689 on EUR-Lex, the European Commission AI Act page (updated 27 November 2026), the WhatsApp Business Platform pricing documentation.
export const AI_AGENT_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut créer un chatbot IA qui répond à mes clients${NBSP}?`,
    description: `Un agent IA qui répond à vos clients sur votre site, par e-mail ou WhatsApp${NBSP}? Léo Guillaume (Dibodev) le crée, dès 2${NBSP}500${NBSP}€. Avis gratuit sous 48${NBSP}h.`,
    serviceName: 'Agent IA ou chatbot sur mesure qui répond aux clients et à l’équipe des TPE et PME',
  },
  breadcrumbLabel: 'Agent IA ou chatbot',
  shareImage: {
    titleLines: ['Un agent IA qui répond à vos clients ?', 'Site, e-mail, WhatsApp'],
    highlight: 'Site, e-mail, WhatsApp',
    subtitle: 'Il répond à ce qu’il sait, passe la main quand il ne sait pas, et une personne valide ce qui engage',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Un agent IA ou un chatbot sur mesure qui répond à vos clients sur votre site, par e-mail ou sur WhatsApp, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut créer un agent IA ou un chatbot ',
    titleHighlight1: 'qui répond à vos clients',
    titlePart2: `, et combien ça coûte${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je travaille à distance partout en France. Je crée des agents IA et des chatbots sur mesure qui dialoguent avec vos clients (chat de votre site, réponses aux e-mails, WhatsApp, prise de rendez-vous, suivi de commande) ou avec votre équipe, à partir des documents de l’entreprise${NBSP}: l’assistant répond à ce qu’il sait, dit quand il ne sait pas et passe la main à une personne. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; un assistant IA coûte à partir de 2${NBSP}500${NBSP}€, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Demander un premier avis',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Il passe la main quand il ne sait pas',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce que l’assistant doit savoir et faire',
    intro: `Je ne peux pas chiffrer un assistant sans avoir vu les questions qu’on vous pose, les canaux par où elles arrivent et les logiciels qu’il doit consulter. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me décrivez les questions qui reviennent, d’où elles arrivent (site, e-mail, WhatsApp) et les logiciels que vous utilisez. Sous 48${NBSP}h, je vous dis par e-mail si un assistant IA vaut la peine, ou si un formulaire ou le chat de votre logiciel suffit. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Agent IA ou chatbot sur mesure',
        price: `À partir de 2${NBSP}500${NBSP}€ HT`,
        description: `Un assistant qui répond à partir de vos documents et de vos règles, sur un canal (chat du site, boîte mail ou WhatsApp), et qui passe la main à une personne quand il ne sait pas. C’est le prix de départ, pour un besoin bien délimité.`,
        isHighlighted: false,
      },
      {
        title: 'Maintenance',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Si vous le souhaitez${NBSP}: je relis les conversations où l’assistant a calé, je mets à jour ce qu’il sait, je corrige ce qui casse et je l’adapte quand un modèle d’IA change. Sinon, le code et les accès sont à vous.`,
        isHighlighted: false,
      },
    ],
    notes: [
      `L’usage du modèle d’IA n’est pas compris dans ces prix${NBSP}: il se paie directement au fournisseur du modèle, sur un compte à votre nom, selon le nombre de conversations.`,
      `Sur WhatsApp, les messages envoyés par l’entreprise se paient aussi en plus, à Meta, selon le type de message et le pays du destinataire (documentation officielle de WhatsApp Business Platform, lue le 6 décembre 2026).`,
      `Si un formulaire ou le chat d’un logiciel que vous avez déjà suffit, je vous le dis au premier avis${NBSP}: vous n’avez pas besoin d’un développement.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre assistant est écrit dans le devis par options, avant tout développement.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Demander un premier avis',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Voir l’offre pour une tâche interne',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque assistant',
    title: 'Ce qui ne change pas, quel que soit le canal',
    intro:
      'Un assistant qui parle à vos clients parle en votre nom. Il peut se tromper, et il lit ce qu’ils écrivent. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est développé avant votre accord',
        description:
          'Le premier avis et la lecture de vos exemples ne coûtent rien et ne changent rien chez vous. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Il dit qu’il est une IA',
        description:
          'Dès son premier message, l’assistant se présente comme une IA. Vos clients savent à qui ils parlent, et comment joindre une personne.',
      },
      {
        title: 'Il dit quand il ne sait pas',
        description: `L’assistant répond à partir de ce que vous lui avez donné. Quand la réponse n’y est pas, il le dit et passe la main à une personne de votre équipe, avec la conversation, au lieu d’inventer.`,
      },
      {
        title: 'Une personne valide ce qui engage l’entreprise',
        description: `Un devis, un remboursement, un rendez-vous ferme, un geste commercial${NBSP}: l’assistant prépare la demande, une personne de votre équipe la confirme.`,
      },
      {
        title: 'Vos données, votre serveur si besoin',
        description: `J’écris l’assistant en Python et je choisis le modèle d’IA selon le besoin. Il ne lit que ce qu’il lui faut, et je peux l’héberger sur un serveur dédié quand vos données le demandent.`,
      },
      {
        title: 'Accès, code et compte rendu à vous',
        description: `Le compte chez le fournisseur du modèle et le code sont à votre nom. Vous recevez un compte rendu écrit${NBSP}: ce que l’assistant sait, ce qu’il ne fait jamais seul, où relire les conversations.`,
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une TPE ou une PME qui reçoit chaque jour les mêmes questions, par plusieurs canaux, et qui y passe des heures, ou une équipe qui cherche sans cesse la même information dans ses documents.',
    items: [
      {
        title: 'Les mêmes questions arrivent sur votre site',
        description:
          'Horaires, tarifs, délais, zone d’intervention, questions avant d’acheter. Un chat sur votre site répond à partir de vos pages et de vos documents, à toute heure, et transmet la demande à votre équipe quand il faut une personne.',
      },
      {
        title: 'Les e-mails des clients s’accumulent',
        description:
          'L’assistant lit chaque e-mail reçu, retrouve la réponse dans vos documents et prépare un brouillon dans votre boîte. Vous relisez et vous envoyez. Les réponses simples et sans enjeu peuvent partir seules, si vous le décidez.',
      },
      {
        title: 'Vos clients vous écrivent sur WhatsApp',
        description:
          'J’utilise l’API WhatsApp Business en production depuis plusieurs années. L’assistant répond sur votre numéro professionnel, garde l’historique et passe la conversation à une personne quand il le faut.',
      },
      {
        title: 'Prise de rendez-vous et suivi de commande',
        description:
          'Branché sur votre agenda ou votre logiciel, l’assistant propose des créneaux, donne l’état d’une commande ou d’un dossier, et enregistre la demande. Le rendez-vous ferme et tout ce qui engage restent confirmés par votre équipe.',
      },
      {
        title: 'Un assistant pour votre équipe',
        description:
          'Procédures, fiches produits, conditions, anciens devis. L’assistant cherche dans les documents de l’entreprise et répond en disant d’où vient l’information, pour que personne ne cherche plus la même chose dix fois.',
        link: { label: 'Pour une tâche interne à préparer par l’IA', to: '/automatisation-ia-petite-entreprise' },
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
        title: `Pas besoin de moi${NBSP}: peu de demandes, ou un chat déjà prêt`,
        description:
          'Si vous recevez trois demandes par semaine, un bon formulaire de contact suffit. Si le chat intégré à un logiciel que vous utilisez déjà couvre votre besoin, je vous le dis dès le premier avis, et vous n’avez rien à me commander.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: un conseil réglementé sans personne pour valider`,
        description:
          'Je ne construis pas un assistant qui donne seul un conseil de santé ou un conseil juridique. Dans ces métiers, il peut orienter, prendre une demande ou répondre sur l’organisation, mais une personne qualifiée valide le reste.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: laisser l’IA engager l’entreprise, ni l’urgence`,
        description:
          'Je ne construis pas un assistant qui accorde seul un remboursement, fixe un prix ou confirme un engagement. Je ne fais pas de dépannage dans l’heure et je n’interviens pas sur place.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message au premier client servi',
    intro:
      'Vous pouvez vous arrêter après chaque étape. Vos clients continuent de vous joindre comme avant pendant tout le projet.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me décrivez les questions qui reviennent et vos canaux. Je vous réponds par e-mail${NBSP}: assistant IA, formulaire ou outil déjà prêt, et par où commencer.`,
      },
      {
        label: 'Exemples',
        title: 'Vos vraies questions, vos vraies réponses',
        description: `Vous m’envoyez des messages reçus, les réponses que vous avez faites et vos documents. On fixe ensemble ce que l’assistant sait, ce qu’il ne dit jamais et quand il passe la main.`,
      },
      {
        label: 'Devis',
        title: 'Un devis par options',
        description: `Le canal qui vous prend le plus de temps, ceux qui peuvent attendre, ce qui serait un plus${NBSP}: chaque ligne a son prix, et vous choisissez.`,
      },
      {
        label: 'Mise en route',
        title: 'Essai interne, puis vos clients',
        description:
          'L’assistant répond d’abord à votre équipe, sur vos exemples. Quand ses réponses sont justes, il s’ouvre à vos clients, et vous recevez un compte rendu écrit.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut créer un agent IA ou un chatbot qui répond à mes clients${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, crée des agents IA et des chatbots sur mesure pour les TPE et PME, à distance, partout en France. L’assistant répond à vos clients sur votre site, par e-mail ou sur WhatsApp, à partir de vos documents, et passe la main à une personne quand il ne sait pas. Je suis formé à l’intelligence artificielle et à la data à Epitech (MSc Pro, 2022-2025) et je développe des chats IA en production pour PrePeers depuis avril 2026. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail, et un assistant coûte à partir de 2${NBSP}500${NBSP}€, sur devis par options.`,
      },
      {
        question: `Combien coûte un chatbot IA sur mesure pour une petite entreprise${NBSP}?`,
        answer: `Ça dépend de ce que l’assistant doit savoir, des canaux et des logiciels qu’il consulte, et je ne le sais qu’après avoir vu vos exemples. Le premier avis est gratuit. Pour vous situer, voici les prix affichés sur ce site${NBSP}: à partir de 2${NBSP}500${NBSP}€ pour un assistant IA, puis de 100 à 300${NBSP}€ par mois de maintenance si vous la voulez. L’usage du modèle d’IA et, sur WhatsApp, les messages envoyés par l’entreprise se paient en plus, directement aux fournisseurs. Votre prix est écrit dans un devis par options, avant tout développement.`,
      },
      {
        question: `Quelle différence entre un chatbot, un agent IA et l’automatisation d’une tâche${NBSP}?`,
        answer: `Un chatbot répond aux questions dans une conversation. Un agent IA va un peu plus loin${NBSP}: il peut aussi consulter un agenda ou un logiciel pour donner l’état d’une commande ou proposer un créneau. L’automatisation d’une tâche, elle, se passe en interne, sans conversation${NBSP}: trier des e-mails, ressaisir des factures, préparer des devis. Cette page parle d’un assistant qui dialogue${NBSP}; pour une tâche interne, voyez la page «${NBSP}Automatiser une tâche répétitive avec l’IA${NBSP}» de ce site.`,
      },
      {
        question: `Peut-on brancher un assistant IA sur WhatsApp${NBSP}?`,
        answer: `Oui, par l’API officielle de WhatsApp Business, que j’utilise en production depuis plusieurs années. D’après la documentation officielle de WhatsApp Business Platform (page sur les prix, lue le 6 décembre 2026), Meta facture l’entreprise pour chaque message qu’elle envoie et qui est délivré, selon le type de message et le pays du destinataire${NBSP}; les messages de vos clients ne sont pas facturés. Quand un client vous écrit, une fenêtre de 24${NBSP}heures s’ouvre, pendant laquelle l’assistant peut lui répondre librement. En dehors de cette fenêtre, l’entreprise ne peut envoyer que des modèles de messages, et seulement aux personnes qui ont accepté d’en recevoir.`,
      },
      {
        question: `Faut-il dire à mes clients qu’ils parlent à une IA${NBSP}?`,
        answer: `Oui. L’article 50 du règlement européen sur l’IA (règlement (UE) 2024/1689, lu sur EUR-Lex le 6 décembre 2026) demande que les systèmes d’IA destinés à échanger directement avec des personnes soient conçus pour que ces personnes sachent qu’elles parlent à une IA, sauf si c’est évident vu le contexte, au plus tard lors du premier échange. D’après la page de la Commission européenne sur ce règlement (mise à jour le 27 novembre 2026), ces règles de transparence s’appliquent depuis août 2026. Concrètement, l’assistant que j’écris se présente comme une IA dès son premier message. Je ne suis pas juriste${NBSP}: pour un cas précis, voyez un conseil.`,
      },
      {
        question: `Que fait le chatbot quand il ne connaît pas la réponse${NBSP}?`,
        answer: `Il le dit, et il passe la main à une personne de votre équipe, avec la conversation. D’après les questions-réponses de la CNIL sur l’IA générative (publiées le 18 juillet 2024, lues le 6 décembre 2026), ces systèmes peuvent produire des résultats inexacts qui paraissent pourtant plausibles. C’est pour ça que l’assistant ne répond qu’à partir de ce que vous lui avez donné, que tout ce qui engage l’entreprise est validé par une personne, et que les conversations restent lisibles pour retrouver une erreur.`,
      },
      {
        question: `Que deviennent les conversations et les données de mes clients${NBSP}?`,
        answer: `D’après les conseils de la CNIL sur les chatbots (publiés le 19 février 2021, lus le 6 décembre 2026), un cookie déposé seulement quand la personne ouvre le chat, et qui ne sert qu’au chat, ne demande pas de consentement${NBSP}; les conversations ne se gardent que le temps nécessaire à leur but${NBSP}; et quand les gens écrivent librement, il faut les prévenir de ne pas confier de données sensibles et purger celles qui arrivent quand même. La CNIL précise aussi qu’une conversation avec un chatbot ne peut pas mener seule à une décision importante pour la personne. Dans ses questions-réponses sur l’IA générative, elle recommande d’éviter autant que possible d’y saisir des données personnelles. Je règle l’assistant dans ce sens, et je peux l’héberger sur un serveur dédié.`,
      },
      {
        question: `Faut-il du sur mesure, ou le chat d’un logiciel du marché suffit-il${NBSP}?`,
        answer: `Souvent, le chat intégré à un logiciel que vous utilisez déjà suffit, et je vous le dis au premier avis. Le sur mesure se justifie quand l’assistant doit suivre vos règles à vous, répondre sur plusieurs canaux avec les mêmes informations, consulter votre logiciel métier ou garder vos données sur un serveur que vous choisissez. Je l’écris alors en code (Python), pour qu’il dure et reste modifiable, par moi ou par un autre développeur.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour un assistant IA, tout se fait avec vos exemples et des accès créés à votre nom.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Ce que l’IA sur mesure peut faire sur vos données, logiciel du marché ou sur mesure, limites du no-code, aides qui existent vraiment${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Dites-moi quelles questions vos clients vous posent',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est développé avant votre accord sur un prix.`,
    button: 'Demander un premier avis',
  },
  mobileContactBar: {
    text: `Un assistant IA pour vos clients${NBSP}?`,
    buttonLabel: 'Demander un premier avis',
  },
}
