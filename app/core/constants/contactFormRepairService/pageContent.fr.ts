import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: the WordPress source code of `wp_mail()` (see `CONTACT_FORM_REPAIR_SERVICE_OFFICIAL_SOURCES`); prices come from the other service pages of the site.
export const CONTACT_FORM_REPAIR_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Formulaire de contact qui n’envoie plus${NBSP}: qui peut le réparer${NBSP}?`,
    description: `Votre formulaire de contact n’envoie plus rien${NBSP}? Léo Guillaume, freelance, le répare à distance. Avis gratuit sous 24${NBSP}h, réparation dès 190${NBSP}€.`,
    serviceName:
      'Réparation de formulaires de contact qui n’envoient plus les messages (WordPress, Joomla, sites en PHP)',
  },
  breadcrumbLabel: 'Formulaire de contact qui n’envoie plus',
  shareImage: {
    titleLines: ['Votre formulaire n’envoie plus ?', 'Je le répare'],
    highlight: 'Je le répare',
    subtitle: 'Message « envoyé » mais rien reçu, mails en spam, extension cassée',
    badge: 'Premier avis gratuit sous 24 h',
    alt: 'Votre formulaire de contact n’envoie plus ? Léo Guillaume le répare à distance, premier avis gratuit sous 24 h',
  },
  hero: {
    titlePart1: `Votre formulaire de contact n’envoie plus rien${NBSP}? `,
    titleHighlight1: `Je${NBSP}le${NBSP}répare`,
    titlePart2: ' à distance',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je répare les formulaires de contact qui n’envoient plus à distance, partout en France. Le visiteur voit «${NBSP}Message envoyé${NBSP}», mais rien n’arrive dans votre boîte${NBSP}: je cherche où le message se perd (le site, l’hébergeur, le réglage de votre nom de domaine, la boîte de réception), je corrige, puis je fais de vrais envois de test et je vous écris ce que j’ai trouvé. Ça commence par un premier avis gratuit sous 24${NBSP}h, par e-mail${NBSP}; la réparation commence à 190${NBSP}€, prix écrit dans un devis après le diagnostic.`,
    ctaText: 'Envoyer le lien de mon site',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [`Premier avis gratuit sous 24${NBSP}h`, 'Envois de test réels', 'Compte rendu écrit de la cause'],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'La réparation se chiffre après le diagnostic',
    intro: `Une réparation commence à 190${NBSP}€. Je ne peux pas donner le prix exact sans connaître la cause${NBSP}: une adresse d’expéditeur à corriger ne demande pas le même travail qu’une extension cassée par une mise à jour ou un envoi à refaire entièrement en SMTP. Le premier avis est gratuit. La réparation fait l’objet d’un devis par options, après le diagnostic. Pour vous situer, voici les prix que j’affiche pour les interventions les plus proches.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site et ce qui se passe quand vous envoyez un message. Sous 24${NBSP}h, je vous dis par e-mail ce que je vois de l’extérieur${NBSP}: avec quoi le site et le formulaire sont faits, ce que disent les réglages mail de votre nom de domaine, et la piste la plus probable. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Réparation du formulaire',
        price: `À partir de 190${NBSP}€ HT`,
        priceIncludingTax: `soit 228${NBSP}€ TTC`,
        description: `Recherche de l’endroit où le message se perd, correction (envoi par SMTP authentifié, adresse d’expéditeur, extension, reCAPTCHA), copie des messages gardée dans le site quand c’est possible, envois de test et compte rendu écrit.`,
        isHighlighted: false,
      },
      {
        title: 'Réglage de SPF, DKIM et DMARC',
        price: `90${NBSP}€ HT, prix fixe`,
        priceIncludingTax: `soit 108${NBSP}€ TTC`,
        description: `Quand les messages partent bien mais sont rejetés ou classés en spam${NBSP}: les trois réglages de votre nom de domaine, chez votre hébergeur et chez chaque logiciel qui envoie en votre nom, avec mails de test.`,
        isHighlighted: false,
        link: { label: 'L’offre mails en spam et ses prix', to: '/mails-en-spam-spf-dkim-dmarc' },
      },
      {
        title: 'Maintenance du site',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Mises à jour, sauvegardes, surveillance et corrections chaque mois, y compris un envoi de test du formulaire, pour que la panne ne revienne pas sans que personne ne s’en aperçoive.`,
        isHighlighted: false,
        link: { label: 'L’offre maintenance et ses prix', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Réparation d’un formulaire de contact${NBSP}: à partir de 190${NBSP}€. Le prix exact est écrit dans un devis après le diagnostic, parce qu’il dépend de la cause.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre intervention est écrit dans le devis par options, avant toute modification.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Envoyer le lien de mon site',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Vérifier d’abord mon domaine gratuitement',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque réparation',
    title: 'Ce qui ne change pas, quelle que soit la cause',
    intro: `Un formulaire qui n’envoie plus ne se voit pas${NBSP}: le site a l’air normal, ce sont les demandes qui manquent. D’où ces précautions.`,
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description:
          'Le premier avis et le diagnostic sont une lecture. La réparation commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Une sauvegarde avant tout',
        description:
          'Fichiers et base de données copiés hors du serveur avant de toucher à une extension ou à un réglage d’envoi.',
      },
      {
        title: 'Le trajet complet du message',
        description: `Du bouton «${NBSP}Envoyer${NBSP}» à votre boîte de réception${NBSP}: le formulaire, la façon dont le site envoie, le serveur d’envoi, les réglages du nom de domaine, la boîte qui reçoit. Je cherche à quelle étape il se perd.`,
      },
      {
        title: 'Une copie des messages dans le site',
        description:
          'Quand l’extension le permet, chaque message est aussi enregistré dans l’administration du site. Si un mail se perd un jour, la demande, elle, reste.',
      },
      {
        title: 'Des envois de test réels',
        description:
          'Plusieurs messages envoyés depuis le formulaire, vers votre adresse et vers d’autres messageries, en vérifiant qu’ils arrivent et dans quel dossier.',
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Où le message se perdait, pourquoi, ce que j’ai changé et ce qu’il faudra vérifier après une mise à jour, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise, un indépendant ou une association qui ne reçoit plus les demandes de son site, ou qui s’en doute, et qui n’a plus personne pour s’en occuper.',
    items: [
      {
        title: `Le formulaire affiche «${NBSP}envoyé${NBSP}», mais rien n’arrive`,
        description: `C’est le cas le plus courant, et le plus trompeur. Sur WordPress, la fonction d’envoi rend «${NBSP}réussi${NBSP}» dès que le mail est confié au serveur${NBSP}: le code source de WordPress (lu le 14${NBSP}décembre 2026) écrit lui-même que ce résultat ne veut pas dire que le destinataire l’a reçu.`,
      },
      {
        title: 'L’hébergeur bloque ou filtre les envois',
        description: `Par défaut, WordPress envoie avec la fonction mail() de PHP, sans compte ni mot de passe. Selon les hébergeurs, elle est limitée, filtrée ou coupée. La solution durable est un envoi par SMTP authentifié, depuis une vraie boîte de votre nom de domaine.`,
      },
      {
        title: 'Les messages partent en spam ou sont rejetés',
        description: `Sans réglage, WordPress envoie depuis une adresse «${NBSP}wordpress@${NBSP}» suivie de votre domaine, et certaines extensions utilisent l’adresse du visiteur comme expéditeur. Sans SPF, DKIM et DMARC en ordre, les messageries rejettent ces mails ou les classent en indésirables.`,
        link: { label: 'L’offre mails en spam et ses prix', to: '/mails-en-spam-spf-dkim-dmarc' },
      },
      {
        title: 'Le formulaire est cassé depuis une mise à jour',
        description: `Contact Form 7, WPForms, le formulaire d’Elementor ou celui d’un thème${NBSP}: après une mise à jour de l’extension, de WordPress ou de la version de PHP, le formulaire peut afficher une erreur, tourner sans fin, ou ne plus rien envoyer. Une clé reCAPTCHA expirée ou mal réglée donne le même symptôme.`,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Rien n’arrive dans la boîte qui reçoit',
        description: `Une boîte pleine, une adresse de destination supprimée ou changée, un transfert vers Gmail qui ne marche plus, un filtre qui range tout dans un dossier oublié${NBSP}: parfois le site envoie bien, et c’est la réception qui coince.`,
        link: { label: 'L’offre adresse pro dans Gmail', to: '/adresse-mail-professionnelle-gmail' },
      },
      {
        title: 'Le site entier ne s’affiche plus',
        description: `Si ce n’est pas seulement le formulaire, mais tout le site qui affiche une erreur ou une page blanche, c’est un dépannage de site, qui a sa propre page.`,
        link: { label: 'L’offre dépannage de site', to: '/depannage-site-internet' },
      },
      {
        title: `Pas fait pour${NBSP}: un site fait avec un créateur en ligne`,
        description: `Avec Wix, Jimdo ou Shopify, c’est l’éditeur qui gère l’envoi des formulaires. Si les messages n’arrivent plus, son support est le bon interlocuteur${NBSP}; je vous le dis dès le premier avis.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: la promesse de ne plus jamais finir en spam`,
        description: `Je règle l’envoi et je le teste, mais chaque messagerie garde ses propres filtres. Je ne promets pas que tous les messages arriveront toujours en boîte de réception${NBSP}: je vous montre ce qui est vérifié. Pas d’astreinte, pas de déplacement${NBSP}: e-mail d’abord, téléphone ensuite.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message aux demandes qui arrivent',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 24${NBSP}h`,
        description: `Vous m’envoyez le lien et ce qui se passe quand vous envoyez un message. Je regarde le formulaire et les réglages mail de votre domaine, et je vous réponds par e-mail${NBSP}: la piste la plus probable et par où commencer.`,
      },
      {
        label: 'Diagnostic',
        title: 'Trouver où le message se perd',
        description: `Avec vos accès, je fais une sauvegarde, puis je suis un message de test étape par étape${NBSP}: formulaire, envoi, serveur, nom de domaine, boîte qui reçoit. Vous recevez un devis par options.`,
      },
      {
        label: 'Réparation',
        title: 'Corriger l’envoi pour de bon',
        description: `Envoi par SMTP authentifié, adresse d’expéditeur à votre domaine, extension mise à jour ou remplacée, reCAPTCHA réglé, copie des messages dans le site${NBSP}: selon la cause.`,
      },
      {
        label: 'Vérification',
        title: 'Envois de test, puis le compte rendu écrit',
        description: `Plusieurs messages envoyés depuis le formulaire, vers plusieurs messageries. Vous recevez un compte rendu écrit de la cause et de ce qui a été fait.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Le formulaire de contact de mon site n’envoie plus les messages, je ne reçois plus rien${NBSP}: qui peut le réparer${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, répare les formulaires de contact à distance, partout en France. Je cherche où le message se perd (extension du formulaire, fonction d’envoi du site, hébergeur, réglages SPF, DKIM et DMARC du nom de domaine, boîte qui reçoit), je corrige, je fais de vrais envois de test et je vous remets un compte rendu écrit. Je travaille sur WordPress, Joomla et les sites en PHP. Le premier avis est gratuit, sous 24${NBSP}h, par e-mail.`,
      },
      {
        question: `Combien coûte la réparation d’un formulaire de contact${NBSP}?`,
        answer: `Le premier avis est gratuit. La réparation commence à 190${NBSP}€${NBSP}; le prix exact est écrit dans un devis après le diagnostic, parce qu’il dépend de la cause. Pour vous situer${NBSP}: le réglage de SPF, DKIM et DMARC coûte 90${NBSP}€, prix fixe, quand les messages partent mais arrivent en spam${NBSP}; la mise à jour de WordPress, du thème, des extensions et de PHP coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé${NBSP}; la maintenance coûte de 100 à 300${NBSP}€ par mois. Votre prix est écrit dans un devis par options, avant toute modification. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Comment savoir si mon formulaire marche encore${NBSP}?`,
        answer: `Envoyez-vous un message depuis le formulaire, avec une adresse qui n’est pas celle qui reçoit, par exemple une adresse personnelle. Regardez la boîte de réception, puis le dossier Spam ou Indésirables. Si rien n’arrive au bout d’une heure, le formulaire ne fonctionne pas, même s’il a affiché «${NBSP}Message envoyé${NBSP}». Notez l’heure de l’essai${NBSP}: elle aide à retrouver le message dans les journaux de l’hébergeur.`,
      },
      {
        question: `Pourquoi le formulaire dit «${NBSP}envoyé${NBSP}» alors que je ne reçois rien${NBSP}?`,
        answer: `Parce que le site ne sait pas ce qui se passe après. Sur WordPress, la fonction d’envoi rend «${NBSP}réussi${NBSP}» dès que le mail est confié au serveur${NBSP}; le code source de WordPress précise que ça ne veut pas dire que le destinataire l’a reçu. Ensuite, le mail peut être bloqué par l’hébergeur, rejeté par la messagerie qui reçoit, ou rangé en indésirables. C’est cette suite que je vérifie.`,
      },
      {
        question: `Qu’est-ce que le SMTP, et faut-il l’installer${NBSP}?`,
        answer: `Par défaut, WordPress envoie avec la fonction mail() de PHP, sans compte ni mot de passe, depuis le serveur du site. Avec le SMTP, le site se connecte à une vraie boîte de votre nom de domaine, avec son mot de passe, et envoie comme vous le feriez depuis votre messagerie. C’est en général plus fiable, et c’est souvent la réparation. Je le règle avec une extension reconnue, et je garde le mot de passe hors de la vue des visiteurs.`,
      },
      {
        question: `Ai-je perdu les messages envoyés pendant la panne${NBSP}?`,
        answer: `Ça dépend de l’extension. Certaines enregistrent chaque message dans l’administration du site${NBSP}: dans ce cas, je les retrouve et je vous les transmets. Sinon, les messages qui n’ont pas été envoyés sont perdus, et je ne peux pas les faire réapparaître. C’est pour ça que je propose de garder une copie des messages dans le site après la réparation.`,
      },
      {
        question: `Mes mails arrivent en spam, pas seulement ceux du formulaire${NBSP}: est-ce la même chose${NBSP}?`,
        answer: `C’est lié. Si les mails que vous écrivez vous-même arrivent aussi en spam chez vos clients, le problème vient des réglages SPF, DKIM et DMARC de votre nom de domaine, et le formulaire en souffre aussi. Le réglage coûte 90${NBSP}€, prix fixe, et a sa propre page${NBSP}; la vérification gratuite de ce site vous dit tout de suite ce qui manque.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: tout se fait avec les accès à l’administration du site, à l’hébergement et à la zone DNS.`,
      },
      {
        question: `Comment éviter que ça recommence${NBSP}?`,
        answer: `En testant le formulaire après chaque mise à jour, et au moins une fois par mois. Une copie des messages dans le site évite de perdre une demande si l’envoi casse à nouveau. Vous pouvez le faire vous-même avec le compte rendu, ou me le confier${NBSP}: la maintenance coûte de 100 à 300${NBSP}€ par mois, selon ce qu’il y a à suivre.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Adresse professionnelle et Gmail, mails OVH et o2switch, hébergeurs qui arrêtent les anciennes versions de PHP, site piraté${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre site',
    description: `Premier avis gratuit sous 24${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est modifié avant votre accord sur un prix.`,
    button: 'Envoyer le lien de mon site',
  },
  mobileContactBar: {
    text: `Votre formulaire n’envoie plus${NBSP}?`,
    buttonLabel: 'Envoyer le lien de mon site',
  },
}
