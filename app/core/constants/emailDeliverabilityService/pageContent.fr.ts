import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Mail provider rules taken from the free checker, read on 27 October 2026 (see `EMAIL_DELIVERABILITY_SERVICE_OFFICIAL_SOURCES`); Google Workspace prices from the Gmail service page, read on 19 November 2026.
export const EMAIL_DELIVERABILITY_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Mails pro en spam${NBSP}: qui règle SPF, DKIM et DMARC${NBSP}?`,
    description: `Vos mails pro arrivent en spam chez vos clients${NBSP}? Léo Guillaume, freelance, règle SPF, DKIM et DMARC à distance. Avis gratuit, adresse pro dès 90${NBSP}€.`,
    serviceName: 'Réglage de SPF, DKIM et DMARC pour les mails professionnels qui arrivent en spam',
  },
  breadcrumbLabel: `Mails en spam${NBSP}: SPF, DKIM et DMARC`,
  shareImage: {
    titleLines: ['Vos mails pro en spam ?', 'Je règle SPF, DKIM, DMARC'],
    highlight: 'Je règle SPF, DKIM, DMARC',
    subtitle: 'Boîte mail, logiciel de factures, formulaire du site : tous vos envois',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Vos mails professionnels arrivent en spam ? Léo Guillaume règle SPF, DKIM et DMARC à distance, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Vos mails professionnels arrivent en spam${NBSP}? `,
    titleHighlight1: 'Je règle SPF, DKIM et DMARC',
    titlePart2: ' à distance',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je règle l’envoi des mails professionnels à distance, partout en France. Quand vos devis arrivent en spam chez vos clients, ou ne sont plus reçus du tout, je regarde trois réglages de votre nom de domaine (SPF, DKIM et DMARC), je les corrige chez votre hébergeur et chez chaque logiciel qui envoie en votre nom, puis j’envoie des mails de test. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; le réglage se chiffre sur devis après le diagnostic, et l’adresse professionnelle se règle à partir de 90${NBSP}€.`,
    ctaText: 'Envoyer mon nom de domaine',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [`Premier avis gratuit sous 48${NBSP}h`, 'Tous vos envois listés', 'Mails de test avant de clore'],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le réglage se chiffre après le diagnostic',
    intro: `Je ne peux pas donner le prix d’un réglage sans savoir ce qui est en place${NBSP}: un domaine avec une seule boîte mail ne demande pas le même travail qu’un domaine où envoient la boîte, le logiciel de factures, la newsletter et le formulaire du site. Le premier avis est gratuit. Le réglage de SPF, DKIM et DMARC fait l’objet d’un devis par options, après le diagnostic. Pour vous situer, voici les prix que j’affiche pour les interventions les plus proches.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez votre nom de domaine. Sous 48${NBSP}h, je vous dis par e-mail ce que je lis dans votre DNS${NBSP}: votre fournisseur de boîte mail, ce que disent SPF, DKIM et DMARC, ce qui manque et dans quel ordre le corriger. La vérification en ligne de ce site, elle, répond tout de suite. Sans engagement.`,
        isHighlighted: true,
        link: { label: 'Vérifier mon domaine tout de suite', to: '/outils/mes-mails-arrivent-en-spam' },
      },
      {
        title: 'Garder votre Gmail gratuit',
        price: `À partir de 90${NBSP}€`,
        description: `Je crée chez votre hébergeur le transfert de votre adresse professionnelle vers votre Gmail, je vérifie que les mails arrivent et ne partent pas en spam, et je vous montre où écrire avec votre adresse professionnelle. Aucun abonnement.`,
        isHighlighted: false,
        link: { label: 'L’offre adresse pro dans Gmail', to: '/adresse-mail-professionnelle-gmail' },
      },
      {
        title: 'Passer en Google Workspace',
        price: `À partir de 190${NBSP}€`,
        description: `Votre Gmail devient professionnel et vous écrivez avec votre adresse professionnelle. Je valide votre nom de domaine, je recrée vos adresses, je bascule la réception chez Google, je règle l’authentification des envois et je teste. L’abonnement Google (6,80 à 8,10${NBSP}€ HT par mois et par boîte, prix lus le 19 novembre 2026) se paie à Google, à votre nom.`,
        isHighlighted: false,
        link: { label: 'L’offre adresse pro dans Gmail', to: '/adresse-mail-professionnelle-gmail' },
      },
    ],
    notes: [
      `Réglage de SPF, DKIM et DMARC${NBSP}: sur devis, après le diagnostic, parce que le prix dépend de votre hébergeur, du nombre de logiciels qui envoient en votre nom et de ce qui est déjà en place.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre intervention est écrit dans le devis par options, avant toute modification.`,
      'Prix nets, TVA non applicable (art. 293 B du CGI). Intervention à distance, partout en France.',
    ],
    ctaLabel: 'Envoyer mon nom de domaine',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Vérifier d’abord mon domaine gratuitement',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque réglage',
    title: 'Ce qui ne change pas, quel que soit votre hébergeur',
    intro: `Un réglage DNS mal fait peut bloquer tous vos mails d’un coup. D’où ces précautions.`,
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description:
          'Le premier avis et le diagnostic sont une lecture. Les réglages commencent quand vous avez dit oui à un prix.',
      },
      {
        title: 'Tous vos envois listés',
        description: `La boîte mail, le logiciel de devis et de factures, la newsletter, le formulaire du site${NBSP}: tout ce qui envoie en votre nom est listé avant de toucher au SPF.`,
      },
      {
        title: 'Un seul SPF, qui reste lisible',
        description: `Un seul enregistrement SPF pour le domaine, avec tous vos services, et sous la limite de 10 consultations DNS que fixe la RFC 7208. Au-delà, les destinataires l’ignorent.`,
      },
      {
        title: 'DMARC durci pas à pas',
        description: `D’abord une politique p=none avec une adresse de rapports, pour voir sans rien bloquer. Ensuite, après lecture des rapports, quarantine puis reject.`,
      },
      {
        title: 'Envois testés',
        description: `Des mails de test vers plusieurs messageries, en vérifiant que SPF, DKIM et DMARC affichent PASS dans l’en-tête du message.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Ce qui a été changé dans votre DNS et chez chaque logiciel, et ce qu’il faudra faire si vous en ajoutez un, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise, un indépendant ou une association qui envoie ses devis, ses factures et ses réponses depuis une adresse à son nom de domaine.',
    items: [
      {
        title: 'Vos devis arrivent en spam chez vos clients',
        description: `Orange exige désormais SPF, DKIM et DMARC de tous les expéditeurs, quel que soit le volume (règles mises à jour le 1er septembre 2026)${NBSP}; laposte.net le demande depuis septembre 2025. Un artisan qui écrit à des clients en @orange.fr est concerné dès son premier devis.`,
        link: { label: 'Tester si mes mails arrivent en spam', to: '/outils/mes-mails-arrivent-en-spam' },
      },
      {
        title: 'Vos mails reviennent avec un message d’erreur',
        description: `Gmail renvoie l’erreur 5.7.26 à un mail sans SPF ni DKIM, Orange les codes 515 (DMARC), 519 (SPF) et 535 (DKIM), Outlook.com l’erreur 550 5.7.515. Chacun de ces codes pointe vers un réglage précis.`,
      },
      {
        title: 'Votre site ou votre logiciel envoie en votre nom',
        description: `Le SPF posé par l’hébergeur ne couvre que sa boîte mail. Le formulaire du site, le logiciel de factures ou la newsletter qui envoient en votre nom n’y figurent pas, et leurs mails échouent.`,
      },
      {
        title: 'Votre adresse professionnelle est lue dans Gmail',
        description: `D’après Google, un Gmail gratuit ne pourra plus envoyer avec une adresse hébergée ailleurs à partir de janvier 2027. Le transfert ou le passage à Google Workspace ont leur propre page.`,
        link: { label: 'L’offre adresse pro dans Gmail', to: '/adresse-mail-professionnelle-gmail' },
      },
      {
        title: 'Webmasters et agences',
        description: `Vous avez installé l’adresse de vos clients et leurs mails partent en spam${NBSP}: vous pouvez me les envoyer pour la partie technique, je vois directement avec eux.`,
      },
      {
        title: `Pas fait pour${NBSP}: une adresse @gmail.com ou @orange.fr`,
        description: `Avec une messagerie grand public, c’est elle qui gère SPF, DKIM et DMARC${NBSP}: vous n’avez accès à aucun de ces réglages. Une adresse à votre nom de domaine, elle, se règle entièrement.`,
      },
      {
        title: `Pas fait pour${NBSP}: la promesse de ne plus jamais finir en spam`,
        description: `SPF, DKIM et DMARC ne sont qu’une partie du filtrage. La réputation de l’adresse IP d’envoi, le contenu des messages et les signalements des destinataires comptent aussi${NBSP}: je vous dis ce que je vois, sans garantie que je ne peux pas tenir.`,
      },
      {
        title: `Pas fait pour${NBSP}: le déplacement`,
        description:
          'Je n’interviens pas sur place. Tout se passe à distance, avec un accès à votre zone DNS, par e-mail d’abord, par téléphone ensuite.',
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message aux mails qui arrivent',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez votre nom de domaine. Je lis votre DNS et je vous réponds par e-mail${NBSP}: ce qui est en place, ce qui manque, par où commencer.`,
      },
      {
        label: 'Liste des envois',
        title: 'Tout ce qui envoie en votre nom',
        description: `Avec vous, je liste la boîte mail et chaque logiciel qui envoie en votre nom. Vous recevez un devis par options.`,
      },
      {
        label: 'Réglages',
        title: 'SPF, DKIM, puis DMARC',
        description: `Un seul SPF avec tous vos services, DKIM activé chez chacun et sa clé publiée, puis DMARC en p=none avec une adresse de rapports, 48${NBSP}heures après SPF et DKIM comme Google le demande.`,
      },
      {
        label: 'Tests et suite',
        title: 'Mails de test, compte rendu, puis durcissement',
        description: `Des mails de test, un compte rendu écrit, puis, après quelques semaines de rapports propres, le passage de DMARC en quarantine et en reject.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Mes mails professionnels arrivent en spam chez mes clients${NBSP}: qui peut régler SPF, DKIM et DMARC${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, le fait à distance, partout en France. Je lis ce qui est en place dans le DNS de votre nom de domaine, je liste tout ce qui envoie en votre nom (boîte mail, logiciel de factures, newsletter, formulaire du site), je règle SPF, DKIM et DMARC chez votre hébergeur et chez chaque logiciel, puis j’envoie des mails de test et je vous remets un compte rendu écrit. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail.`,
      },
      {
        question: `Combien coûte le réglage de SPF, DKIM et DMARC${NBSP}?`,
        answer: `Le premier avis est gratuit. Le réglage se chiffre sur devis après le diagnostic, parce que le prix dépend de votre hébergeur, du nombre de logiciels qui envoient en votre nom et de l’état du SPF existant. Pour vous situer, voici les prix que j’affiche pour les interventions les plus proches${NBSP}: à partir de 90${NBSP}€ pour transférer votre adresse professionnelle vers Gmail en vérifiant que les mails arrivent et ne partent pas en spam${NBSP}; à partir de 190${NBSP}€ pour passer à Google Workspace, authentification des envois réglée, plus l’abonnement payé à Google. Votre prix est écrit dans un devis par options, avant toute modification. Prix nets, TVA non applicable (art. 293 B du CGI).`,
      },
      {
        question: `J’envoie peu de mails${NBSP}: suis-je concerné${NBSP}?`,
        answer: `Oui. Le seuil de 5${NBSP}000 messages par jour n’existe que chez Google et Microsoft, et ne concerne que leurs boîtes. Orange exige SPF, DKIM et DMARC de tous les expéditeurs (règles mises à jour le 1er septembre 2026), laposte.net depuis septembre 2025, iCloud sans seuil. Et même chez Gmail, un mail sans SPF ni DKIM peut être refusé avec l’erreur 5.7.26 dès le premier envoi.`,
      },
      {
        question: `Mon hébergeur a déjà mis le SPF${NBSP}: pourquoi mes mails partent-ils en spam${NBSP}?`,
        answer: `Parce que le SPF seul ne suffit plus${NBSP}: Orange, laposte.net et iCloud veulent aussi DKIM et DMARC. Et le SPF posé par l’hébergeur ne couvre que sa boîte mail${NBSP}: le logiciel de devis, la newsletter ou le formulaire du site qui envoient en votre nom n’y figurent pas. Enfin, l’authentification n’est qu’une partie du filtrage${NBSP}: la réputation de l’IP, le contenu et les plaintes comptent aussi.`,
      },
      {
        question: `Mes mails ne sont plus reçus du tout${NBSP}: que faire${NBSP}?`,
        answer: `Lisez le message d’erreur qui vous revient${NBSP}: 5.7.26 chez Gmail, 515, 519 ou 535 chez Orange, 550 5.7.515 chez Outlook.com. Chacun pointe vers un réglage (DMARC, SPF ou DKIM). Lancez ensuite la vérification gratuite de ce site sur votre nom de domaine${NBSP}: un SPF cassé, une clé DKIM révoquée ou un DMARC mal formé expliquent un changement brutal. Puis envoyez-moi le domaine et le message d’erreur.`,
      },
      {
        question: `DMARC en p=none, est-ce que ça suffit${NBSP}?`,
        answer: `Pour être accepté, souvent oui${NBSP}: Gmail et Outlook.com acceptent p=none pour les gros expéditeurs, et Orange demande un DMARC sans préciser la politique. Mais p=none n’arrête rien${NBSP}: un mail usurpé passe comme les vôtres. C’est le point de départ, avec une adresse de rapports. Après quelques semaines sans échec sur vos envois légitimes, on passe en quarantine, puis en reject.`,
      },
      {
        question: `Pouvez-vous garantir que mes mails n’iront plus en spam${NBSP}?`,
        answer: `Non, et personne ne le peut. SPF, DKIM et DMARC font que vos mails sont reconnus comme venant de vous. Ensuite, chaque messagerie regarde aussi la réputation de l’adresse IP d’envoi, le contenu et les signalements des destinataires. Ce que je vérifie avant de clore, c’est le réglage${NBSP}: SPF, DKIM et DMARC affichent PASS dans l’en-tête des mails de test, et le compte rendu le montre.`,
      },
      {
        question: `Dois-je vous donner le mot de passe de ma boîte mail${NBSP}?`,
        answer: `Non. J’ai besoin d’un accès à la zone DNS de votre nom de domaine (chez votre hébergeur ou là où le domaine est enregistré) et, pour DKIM, à l’espace d’administration de chaque logiciel qui envoie en votre nom. Les étapes côté Google se font avec vous, pas à pas par écrit. Les accès restent à votre nom.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: tout se règle dans votre zone DNS et dans vos logiciels.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Gmail et les adresses professionnelles en janvier 2027, le passage à Google Workspace, les mails OVH et o2switch${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi votre nom de domaine',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est modifié avant votre accord sur un prix.`,
    button: 'Envoyer mon nom de domaine',
  },
  mobileContactBar: {
    text: `Vos mails partent en spam${NBSP}?`,
    buttonLabel: 'Envoyer mon nom de domaine',
  },
}
