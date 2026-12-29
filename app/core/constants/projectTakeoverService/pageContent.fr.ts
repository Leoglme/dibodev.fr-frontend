import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Legal facts read on 29 November 2026: Afnic holder guide (2024 edition), article L111-1 of the intellectual property code on Légifrance, "Contrat de cession de droits d'auteur" on Entreprendre.Service-Public.
export const PROJECT_TAKEOVER_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Reprise de site internet ou d’application par un freelance',
    description: `Votre développeur ne répond plus${NBSP}: qui peut reprendre votre site ou votre application${NBSP}? Léo Guillaume, freelance, à distance. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName: 'Reprise de sites internet et d’applications écrits par un autre développeur',
  },
  breadcrumbLabel: 'Reprise de site ou d’application',
  shareImage: {
    titleLines: ['Votre développeur ne répond plus ?', 'Je reprends votre site'],
    highlight: 'Je reprends votre site',
    subtitle: 'Accès, sauvegarde, état des lieux, puis un devis par options',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Votre développeur ne répond plus ? Je reprends votre site ou votre application à distance, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Votre développeur ne répond plus${NBSP}? `,
    titleHighlight1: 'Je reprends votre site',
    titlePart2: ' ou votre application',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je travaille à distance partout en France. Je reprends les sites et les applications écrits par quelqu’un d’autre${NBSP}: je récupère les accès, je fais une sauvegarde et un état des lieux, puis je corrige, je mets à jour ou je refais, selon ce qu’il faut. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; ensuite un devis par options, et rien n’est modifié avant votre accord sur un prix.`,
    ctaText: 'Demander un premier avis',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Rien n’est modifié sans votre accord',
      'Accès et code à votre nom',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de ce dont vous avez besoin',
    intro: `Je ne peux pas chiffrer une reprise sans avoir vu ce qu’il y a à reprendre. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site ou de votre application. Sous 48${NBSP}h, je vous dis par e-mail ce que je vois de l’extérieur${NBSP}: avec quoi c’est fait, où c’est hébergé, ce qui presse et ce qui peut attendre. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Site existant à mettre à jour',
        price: `De 190 à 390${NBSP}€ HT`,
        priceIncludingTax: `soit 228 à 468${NBSP}€ TTC`,
        description: `Un site WordPress ou Joomla, ou une version de PHP à changer${NBSP}: sauvegarde hors du serveur, test sur une copie, mise à jour, compte rendu écrit. Le prix dépend de la taille du site et de ce qui bloque.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Site vitrine à refaire',
        price: `À partir de 1${NBSP}500${NBSP}€ HT`,
        description: `Quand le site est trop ancien pour être réparé à un prix raisonnable, je le refais en gardant vos textes, vos photos, votre nom de domaine et les adresses de vos pages.`,
        isHighlighted: false,
      },
      {
        title: 'Application faite avec un outil d’IA',
        price: `De 900 à 1${NBSP}500${NBSP}€ HT`,
        description: `C’est le prix de la mise en sécurité d’une application faite avec Lovable, Bolt ou Cursor. La reprise complète et la mise en production coûtent de 2${NBSP}500 à 6${NBSP}000${NBSP}€.`,
        isHighlighted: false,
        link: { label: 'L’offre de reprise d’application IA', to: '/reprendre-application-lovable-bolt' },
      },
    ],
    notes: [
      `Outil ou application métier sur mesure, à reprendre ou à refaire${NBSP}: de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des TPE et PME.`,
      `Maintenance ensuite, si vous le souhaitez${NBSP}: de 100 à 300${NBSP}€ par mois.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre reprise est écrit dans le devis par options, avant toute modification.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Demander un premier avis',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Tester d’abord mon site gratuitement',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque reprise',
    title: 'Ce qui ne change pas, quel que soit le projet',
    intro:
      'Reprendre le travail de quelqu’un d’autre, c’est entrer dans une maison qu’on n’a pas construite. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description:
          'Le premier avis et l’état des lieux sont une lecture. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Sauvegarde avant toute intervention',
        description:
          'Fichiers et base de données copiés ailleurs que sur le serveur, avant de toucher à quoi que ce soit.',
      },
      {
        title: 'Les accès et le code restent à vous',
        description: `Nom de domaine, hébergement, administration, code${NBSP}: tout est à votre nom. Vous pouvez changer de développeur quand vous voulez, moi compris.`,
      },
      {
        title: 'Travail sur une copie',
        description: 'Les corrections sont faites et vérifiées sur une copie, puis mises en ligne quand tout passe.',
      },
      {
        title: 'Un devis par options',
        description: `Ce qui presse, ce qui peut attendre, ce qui serait un plus${NBSP}: chaque ligne a son prix, et vous choisissez.`,
      },
      {
        title: 'Compte rendu écrit',
        description: 'Ce qui a été fait, où se trouvent les accès et ce qu’il faudra surveiller, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise, un indépendant ou une association, avec un site ou un outil que la personne qui l’a fait ne suit plus.',
    items: [
      {
        title: 'Votre freelance ou votre agence ne répond plus',
        description:
          'Les messages restent sans réponse, ou on vous a dit qu’on ne s’en occupait plus. Le site tourne encore, mais plus personne ne le met à jour.',
      },
      {
        title: 'Un salarié ou un proche l’avait fait, et il est parti',
        description:
          'Un ancien salarié, un stagiaire, un neveu. Le site ou l’outil sert tous les jours, et personne ne sait où sont les accès.',
      },
      {
        title: 'Site WordPress piraté ou plus mis à jour',
        description: `En novembre 2026, j’ai repris un site WordPress piraté${NBSP}: une page de casino apparaissait dans Google, et le site tournait sur une version de PHP qui ne reçoit plus de correctifs. Sauvegarde, mise en sécurité avec un compte rendu écrit, puis refonte du site.`,
        link: { label: 'Vérifier si votre site WordPress est piraté', to: '/outils/site-wordpress-pirate-verifier' },
      },
      {
        title: 'Site Joomla ancien',
        description: `En novembre 2026, j’ai repris un site Joomla dont le modèle graphique avait été fait sur mesure en 2015${NBSP}: il est passé à Joomla 6 et PHP 8.3 sans changer d’apparence.`,
        link: { label: 'L’offre Joomla et ses prix', to: '/mise-a-jour-site-joomla' },
      },
      {
        title: 'Application faite avec Lovable, Bolt ou Cursor',
        description: `Un client avait construit lui-même son outil d’automatisation avec Base44 puis Lovable. Il plantait à chaque utilisation. Je l’ai refait avec des technologies répandues${NBSP}: il est stable et sert chaque jour.`,
        link: { label: 'Reprendre une application faite avec l’IA', to: '/reprendre-application-lovable-bolt' },
      },
      {
        title: 'Portail client, intranet ou logiciel écrit sur mesure',
        description:
          'Quelqu’un l’a écrit pour vous, et il faut le corriger ou le faire évoluer. Je travaille avec PHP, Nuxt et Vue.js, TypeScript et Node.js, Python et .NET. Dans ma mission en cours, je passe mes journées dans du code que je n’ai pas écrit, et trois applications métier que j’ai créées entre 2020 et 2022 sont toujours en production.',
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence dans l’heure, ni le déplacement`,
        description:
          'Je ne fais pas de dépannage dans l’heure et je n’interviens pas sur place. Tout se passe à distance, par e-mail d’abord, par téléphone ensuite.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: les gros progiciels`,
        description:
          'Je ne reprends pas un progiciel d’entreprise comme SAP, ni une technologie que je ne pratique pas. Si c’est votre cas, je vous le dis dès le premier avis, plutôt que d’apprendre à vos frais. À côté de SAP, je peux en revanche créer un outil web, à partir des fichiers que vous en exportez.',
        link: { label: 'Un outil web à partir d’un export SAP', to: '/outil-web-a-partir-export-sap' },
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message à la mise en ligne',
    intro: 'Vous pouvez vous arrêter après chaque étape. Votre site reste en ligne pendant tout le travail.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez le lien. Je regarde ce qui se voit de l’extérieur et je vous réponds par e-mail${NBSP}: avec quoi c’est fait, ce qui presse, par où commencer.`,
      },
      {
        label: 'Accès',
        title: 'Récupérer les accès, à votre nom',
        description:
          'Nom de domaine, hébergement, administration du site, code. On fait la liste de ce que vous avez, on récupère ce qui manque, et tout est mis à votre nom.',
      },
      {
        label: 'État des lieux',
        title: 'Sauvegarde, puis lecture de l’intérieur',
        description: `Une sauvegarde hors du serveur d’abord. Ensuite je lis le site ou le code${NBSP}: ce qui est sain, ce qui est fragile, ce qui est à refaire.`,
      },
      {
        label: 'Travail',
        title: 'Devis par options, copie, mise en ligne',
        description:
          'Vous choisissez les options. Je travaille sur une copie, je mets en ligne quand tout passe, et vous recevez un compte rendu écrit.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Mon développeur ne répond plus${NBSP}: que faire en premier${NBSP}?`,
        answer: `Ne touchez à rien sur le site, et faites la liste de ce que vous avez encore${NBSP}: l’accès au nom de domaine, à l’hébergement, à l’administration du site, au code. Regardez aussi les factures${NBSP}: elles disent chez qui le nom de domaine et l’hébergement sont payés, et jusqu’à quand. Ensuite, envoyez-moi le lien. Sous 48${NBSP}h, je vous dis gratuitement ce que je vois de l’extérieur et par où commencer.`,
      },
      {
        question: `Comment récupérer mon nom de domaine et mes accès${NBSP}?`,
        answer: `On commence par le nom de domaine, parce que tout en dépend. Pour une adresse en .fr, l’Afnic, qui gère cette extension, écrit dans son guide du titulaire (édition 2024, lu le 29 novembre 2026) que le titulaire est la personne inscrite comme telle dans sa base, et qu’il peut changer de bureau d’enregistrement à tout moment${NBSP}: le bureau actuel doit lui communiquer un code «${NBSP}auth-info${NBSP}», à donner au nouveau. Si le nom est à votre nom ou à celui de votre entreprise, vous pouvez donc le déplacer sans votre ancien développeur. S’il l’a inscrit à son nom, il faut qu’il vous le transmette${NBSP}: l’Afnic cite ce cas parmi ceux qu’elle rencontre souvent, et son site a une rubrique «${NBSP}Résoudre un litige${NBSP}». Pour l’hébergement et l’administration du site, je regarde avec vous ce qui est à votre nom et je vous dis à qui écrire. Les nouveaux accès sont créés à votre nom, pas au mien.`,
      },
      {
        question: `Pouvez-vous reprendre un site ou une application faits par quelqu’un d’autre${NBSP}?`,
        answer: `Oui, c’est le quotidien de mon métier. En novembre 2026, j’ai repris un site WordPress piraté, mis en sécurité puis refait, et un site Joomla dont le modèle datait de 2015, passé à Joomla 6 et PHP 8.3 sans changer d’apparence. J’ai aussi refait l’outil d’automatisation qu’un client avait construit avec Base44 puis Lovable. Je pratique WordPress, Joomla, PHP, Nuxt et Vue.js, TypeScript et Node.js, Python, .NET, et les applications faites avec Lovable, Bolt ou Cursor. Un portail client ou un intranet écrit avec ces technologies se reprend de la même façon. Si votre projet est écrit avec autre chose, je vous le dis au premier avis.`,
      },
      {
        question: `Faut-il tout refaire${NBSP}?`,
        answer: `Rarement. Refaire efface ce qui marche déjà, et ça coûte plus cher. Je garde ce qui est sain et je reprends ce qui lâche. Je propose de refaire quand la réparation coûterait plus que du neuf${NBSP}: un site trop ancien, des extensions abandonnées, un code que personne ne peut faire évoluer. Dans ce cas, le devis montre les deux options, avec leur prix, et vous choisissez.`,
      },
      {
        question: `Combien coûte la reprise d’un site internet ou d’une application${NBSP}?`,
        answer: `Ça dépend de ce dont vous avez besoin, et je ne le sais qu’après avoir regardé. Le premier avis est gratuit. Pour vous situer, voici les prix affichés sur ce site${NBSP}: de 190 à 390${NBSP}€ pour mettre à jour un site existant (PHP, WordPress, Joomla), à partir de 1${NBSP}500${NBSP}€ pour refaire un site vitrine, de 900 à 1${NBSP}500${NBSP}€ pour mettre en sécurité une application faite avec un outil d’IA et de 2${NBSP}500 à 6${NBSP}000${NBSP}€ pour la reprendre et la mettre en production, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils métier sur mesure. Votre prix est écrit dans un devis par options, avant toute modification.`,
      },
      {
        question: `À qui appartient le code de mon site${NBSP}?`,
        answer: `Ça dépend de ce qui a été écrit entre vous et la personne qui l’a fait. D’après l’article L111-1 du Code de la propriété intellectuelle (lu sur Légifrance le 29 novembre 2026), l’auteur d’une œuvre a des droits sur elle du seul fait de l’avoir créée, et un contrat de commande ne les lui retire pas à lui seul. D’après la fiche «${NBSP}Contrat de cession de droits d’auteur${NBSP}» du site officiel Entreprendre.Service-Public (vérifiée le 3 mai 2024), une cession doit être écrite et énumérer les droits cédés${NBSP}; pour un logiciel créé par un salarié dans l’exercice de ses fonctions, les droits patrimoniaux reviennent automatiquement à l’employeur. Relisez donc le devis, le contrat ou les conditions de votre ancien prestataire, et en cas de désaccord, voyez un juriste${NBSP}: je n’en suis pas un. De mon côté, le code que j’écris est rangé dans un dépôt à votre nom, avec les accès.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour un site ou une application, tout se fait avec les accès.`,
      },
      {
        question: `Et si mon site a été piraté${NBSP}?`,
        answer: `Alors on commence par là. Je fais une sauvegarde de l’état actuel, je mets le site en sécurité et je vous écris ce que j’ai trouvé. C’est ce que j’ai fait en novembre 2026 pour un site WordPress où une page de casino apparaissait dans Google${NBSP}: le site tournait sur une version de PHP qui ne reçoit plus de correctifs. Si votre site est sous WordPress, l’outil gratuit «${NBSP}Mon site WordPress est-il piraté${NBSP}?${NBSP}» de ce site vous donne déjà une première réponse. Le nettoyage se chiffre sur devis, après le premier avis gratuit.`,
      },
      {
        question: `Et après la reprise, qui s’en occupe${NBSP}?`,
        answer: `Vous, un autre développeur ou moi${NBSP}: les accès et le code sont à votre nom, et le compte rendu écrit dit où tout se trouve. Si vous voulez que je continue, la maintenance coûte de 100 à 300${NBSP}€ par mois, selon ce qu’il y a à suivre.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Site piraté, version de PHP abandonnée, passage à Joomla 6, application faite avec l’IA, freelance ou agence${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre site ou de votre application',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est modifié avant votre accord sur un prix.`,
    button: 'Demander un premier avis',
  },
  mobileContactBar: {
    text: `Un site ou une application à reprendre${NBSP}?`,
    buttonLabel: 'Demander un premier avis',
  },
}
