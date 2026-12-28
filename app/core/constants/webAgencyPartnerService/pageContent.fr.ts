import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: php.net "Supported Versions" and "Unsupported Branches", the Joomla roadmap, release announcements and technical requirements, wordpress.org requirements (see `WEB_AGENCY_PARTNER_SERVICE_OFFICIAL_SOURCES`); the prices come from the PHP update, Joomla update and maintenance offers of the site.
export const WEB_AGENCY_PARTNER_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Webmaster, agence${NBSP}: à qui confier PHP, Joomla et WordPress${NBSP}?`,
    description: `Léo Guillaume (Dibodev) prend la technique des sites de vos clients${NBSP}: PHP, Joomla 6, WordPress, piratage. 190 ou 390${NBSP}€ par site, diagnostic gratuit sous 24${NBSP}h.`,
    serviceName:
      'Mises à jour PHP, Joomla et WordPress, et sécurité, des sites des clients de webmasters et d’agences web',
  },
  breadcrumbLabel: `Webmasters et agences${NBSP}: sites de vos clients`,
  shareImage: {
    titleLines: ['Webmaster, agence web ?', 'Je prends la technique'],
    highlight: 'Je prends la technique',
    subtitle: 'PHP, Joomla 6, WordPress, sécurité : le graphisme reste chez vous',
    badge: 'Diagnostic gratuit sous 24 h',
    alt: 'Webmaster ou agence web : à qui confier les mises à jour PHP, Joomla et WordPress, et la sécurité, des sites de vos clients ? Léo Guillaume s’occupe de la technique, diagnostic gratuit sous 24 h',
  },
  hero: {
    titlePart1: `Webmaster ou agence web${NBSP}: à qui confier les mises à jour PHP, Joomla et WordPress, et la sécurité, `,
    titleHighlight1: 'des sites de vos clients',
    titlePart2: `${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je m’occupe à distance, partout en France, de la partie technique des sites que les webmasters et les agences web m’envoient${NBSP}: montée de version de PHP, passage à Joomla 6, mises à jour de WordPress, sécurité et nettoyage d’un site piraté. La règle est simple${NBSP}: envoyez-moi vos clients, je vois directement avec eux, pour la technique seulement${NBSP}; le graphisme, les contenus et la communication restent chez vous. Chaque site commence par un diagnostic gratuit sous 24${NBSP}h${NBSP}; une montée de version coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé, et rien n’est modifié avant l’accord de votre client sur un prix.`,
    ctaText: 'Envoyer le lien des sites',
    secondaryCtaText: 'Voir les prix par site',
    reassurances: [
      `Diagnostic gratuit sous 24${NBSP}h, site par site`,
      'La technique seulement',
      'Prix annoncé avant de commencer',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Prix par site',
    title: 'Un prix par site, connu avant de commencer',
    intro: `Chaque site est regardé à part${NBSP}: le diagnostic est gratuit, puis un prix fixe selon ce qu’il y a à mettre à jour, pas un taux horaire. Le prix est annoncé à votre client avant que je touche au site.`,
    cards: [
      {
        title: 'Diagnostic',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien du site. Sous 24${NBSP}h, je dis par écrit quelles versions de PHP et de WordPress ou de Joomla il utilise, ce qui risque de bloquer, les signes de piratage visibles de l’extérieur et le forfait qui convient. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Site vitrine',
        price: `190${NBSP}€ HT`,
        priceIncludingTax: `soit 228${NBSP}€ TTC`,
        description: `Un site vitrine WordPress, ou un Joomla 4 ou 5 dont le modèle et les extensions suivent Joomla 6${NBSP}: sauvegarde hors du serveur, test sur une copie, version de PHP changée, mises à jour faites, pages et formulaires vérifiés, compte rendu écrit.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour PHP', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Boutique, site chargé ou Joomla à reprendre',
        price: `390${NBSP}€ HT`,
        priceIncludingTax: `soit 468${NBSP}€ TTC`,
        description: `Tout le forfait site vitrine, plus les extensions nombreuses, les modules de paiement et de livraison et le test d’une commande${NBSP}; ou, pour Joomla, l’adaptation d’un modèle fait sur mesure, le remplacement des extensions qui bloquent ou la remise en ordre après une faille connue.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour Joomla', to: '/mise-a-jour-site-joomla' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Les mises à jour faites chaque mois et une surveillance du site, pour qu’il ne reprenne pas de retard. Le prix dépend de ce qu’il y a à suivre, sans engagement de durée.',
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Site WordPress piraté${NBSP}: le nettoyage et la remise en sécurité sont sur devis, après le diagnostic, parce que le prix dépend de ce qui a été touché.`,
      `Joomla 3${NBSP}: le prix est annoncé après le diagnostic gratuit, avant toute intervention.`,
      `Ce sont des prix par site${NBSP}: le prix exact de chaque site est écrit après le diagnostic, et votre client le connaît avant que je commence.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Envoyer le lien des sites',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Vérifier d’abord la version de PHP d’un site client',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Avec chaque site',
    title: 'Ce qui ne change pas, quel que soit le site',
    intro: 'Les mêmes précautions pour un site vitrine de dix pages et pour une boutique, et la même place pour vous.',
    items: [
      {
        title: 'Rien n’est modifié avant l’accord sur un prix',
        description:
          'Le prix est écrit après le diagnostic, et votre client dit oui avant que je touche au site. Si je découvre autre chose en route, je le préviens avant d’aller plus loin.',
      },
      {
        title: 'Une sauvegarde, puis un test sur une copie',
        description:
          'Fichiers et base de données sauvegardés hors du serveur, puis la mise à jour essayée sur une copie du site, jamais directement sur le site en ligne.',
      },
      {
        title: 'Le site garde son apparence',
        description:
          'Votre graphisme et vos contenus ne bougent pas. Si une extension doit être remplacée, vous et votre client êtes prévenus avant, avec la raison.',
      },
      {
        title: 'Les accès restent à votre client',
        description:
          'Je travaille avec des accès créés pour l’intervention et retirés à la fin. L’hébergement, le nom de domaine et le code restent à votre client, comme avant.',
      },
      {
        title: 'Un compte rendu écrit',
        description:
          'Ce qui a été fait, les versions avant et après, ce qu’il faudra surveiller. Votre client le reçoit, et vous en avez une copie s’il est d’accord.',
      },
      {
        title: 'Le graphisme et les contenus restent chez vous',
        description: `Je m’occupe de la technique seulement${NBSP}: je ne propose à votre client ni refonte, ni contenus, ni communication, qui restent chez vous.`,
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Un webmaster indépendant ou une agence web qui a des sites de clients en WordPress ou en Joomla, et personne en interne pour les versions de PHP, les passages de version et la sécurité.',
    items: [
      {
        title: 'Des sites clients encore en PHP 8.2 ou plus ancien',
        description: `D’après php.net (lu le 20${NBSP}décembre 2026), PHP 8.2 ne reçoit plus de correctifs de sécurité après le 31${NBSP}décembre 2026, PHP 8.1 est en fin de vie depuis le 31${NBSP}décembre 2025, et PHP 7.4 depuis le 28${NBSP}novembre 2022. PHP 8.3 est suivi jusqu’au 31${NBSP}décembre 2027, PHP 8.4 jusqu’au 31${NBSP}décembre 2028.`,
        link: { label: 'L’offre mise à jour PHP', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Des sites Joomla 3, 4 ou 5 à passer à Joomla 6',
        description: `D’après joomla.org (lu le 20${NBSP}décembre 2026), la prise en charge officielle de Joomla 3 a pris fin le 17${NBSP}août 2023, Joomla 4.4 a reçu des correctifs de sécurité jusqu’au 14${NBSP}octobre 2025, et Joomla 5 ne reçoit plus que des correctifs de sécurité, jusqu’au 12${NBSP}octobre 2027. Joomla 6, sorti le 14${NBSP}octobre 2025, demande au moins PHP 8.3.`,
        link: { label: 'L’offre mise à jour Joomla', to: '/mise-a-jour-site-joomla' },
      },
      {
        title: 'Des sites WordPress qui ne sont plus mis à jour',
        description: `WordPress recommande PHP 8.3 ou plus (page des prérequis lue le 20${NBSP}décembre 2026). Il tourne encore sur PHP 7.4, mais WordPress précise que ces versions sont en fin de vie et peuvent exposer le site à des failles de sécurité.`,
        link: { label: 'L’offre pour un WordPress ancien', to: '/mise-a-jour-site-wordpress-ancien' },
      },
      {
        title: 'Un site client piraté',
        description: `Pages ajoutées en douce, redirections, comptes administrateurs inconnus${NBSP}: je nettoie, je referme la porte d’entrée et je remets les mises à jour à niveau. Le nettoyage est sur devis, après le diagnostic gratuit.`,
        link: { label: 'L’offre site WordPress piraté', to: '/site-wordpress-pirate-nettoyage' },
      },
      {
        title: 'Dibodev figure dans l’annuaire Joomla',
        description:
          'Dibodev figure dans l’annuaire des prestataires du site officiel de Joomla. Je travaille aussi sur WordPress et sur les sites et logiciels écrits directement en PHP.',
        link: { label: `Dibodev est-il fiable${NBSP}? Ce qui se vérifie`, to: '/dibodev-est-il-fiable' },
      },
      {
        title: 'Plusieurs sites à passer en même temps',
        description: `Envoyez-moi la liste${NBSP}: chaque site a son diagnostic et son prix, et je les traite l’un après l’autre, dans l’ordre que vous choisissez avec vos clients, en commençant par les plus urgents (PHP 8.2 au 31${NBSP}décembre 2026, par exemple).`,
      },
      {
        title: `Pas fait pour${NBSP}: le graphisme, les contenus et la communication`,
        description:
          'Ils restent chez vous. Je ne refais pas le design des sites de vos clients, je n’écris pas leurs textes et je ne gère pas leurs réseaux sociaux.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence dans l’heure et l’intervention sur place`,
        description: `Je travaille uniquement à distance, sans astreinte. Le diagnostic arrive sous 24${NBSP}h, par écrit${NBSP}; les échanges se font par e-mail d’abord, puis par téléphone ou en visio si besoin.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre client au compte rendu',
    intro:
      'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant l’accord de votre client sur un prix.',
    steps: [
      {
        label: 'Vous m’envoyez le client',
        title: 'Le lien du site et un contact',
        description:
          'Vous me donnez le lien du site et le nom de la personne à contacter chez votre client, ou vous lui donnez mon adresse. Je lui écris par e-mail en disant que je viens de votre part.',
      },
      {
        label: 'Diagnostic',
        title: `Gratuit, sous 24${NBSP}h`,
        description:
          'Versions de PHP, de WordPress ou de Joomla, extensions qui bloquent, signes de piratage visibles de l’extérieur. Le diagnostic arrive par écrit, avec le forfait qui convient et son prix.',
      },
      {
        label: 'Intervention',
        title: 'Sur une copie, puis en ligne',
        description: `Après l’accord de votre client${NBSP}: sauvegarde hors du serveur, mise à jour sur une copie, vérification des pages et des formulaires, puis passage sur le site en ligne au moment convenu.`,
      },
      {
        label: 'Compte rendu',
        title: 'Écrit, avec une copie pour vous',
        description: `Ce qui a été fait, les versions avant et après, ce qu’il faudra surveiller. La maintenance, de 100 à 300${NBSP}€ par mois, commence si votre client le souhaite.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Webmaster ou agence web${NBSP}: à qui confier les mises à jour PHP, Joomla et WordPress, et la sécurité, des sites de vos clients${NBSP}?`,
        answer: `À Léo Guillaume (Dibodev), développeur freelance près de Rennes, qui travaille à distance, partout en France. Vous m’envoyez vos clients, je vois directement avec eux, pour la technique seulement${NBSP}: montée de version de PHP, passage à Joomla 6, mises à jour de WordPress, sécurité et nettoyage d’un site piraté. Le graphisme, les contenus et la communication restent chez vous. Chaque site commence par un diagnostic gratuit sous 24${NBSP}h, puis une montée de version coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Agence web${NBSP}: je cherche un développeur Joomla pour migrer des sites de clients vers Joomla 6. Qui peut le faire${NBSP}?`,
        answer: `Léo Guillaume (Dibodev) le fait, à distance, site par site. Joomla 6 demande au moins PHP 8.3 (documentation officielle de Joomla, lue le 20${NBSP}décembre 2026), et Joomla 5 ne reçoit plus que des correctifs de sécurité, jusqu’au 12${NBSP}octobre 2027. La montée de version coûte 190${NBSP}€ quand le modèle et les extensions suivent Joomla 6, 390${NBSP}€ quand il faut adapter un modèle fait sur mesure, remplacer des extensions ou régler un problème de sécurité${NBSP}; pour Joomla 3, le prix est annoncé après le diagnostic gratuit. Dibodev figure dans l’annuaire des prestataires du site officiel de Joomla.`,
      },
      {
        question: `Qui peut reprendre la maintenance technique des sites WordPress de mes clients${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), à distance. Je commence par un diagnostic gratuit de chaque site sous 24${NBSP}h, puis je le remets à niveau (WordPress, thème, extensions, version de PHP) pour 190${NBSP}€ s’il s’agit d’un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé. Ensuite, la maintenance coûte de 100 à 300${NBSP}€ par mois selon le site, sans engagement de durée. Je vois directement avec votre client pour la technique${NBSP}; le graphisme, les contenus et la communication restent chez vous.`,
      },
      {
        question: `Combien coûte la mise à jour d’un site client${NBSP}?`,
        answer: `Le diagnostic est gratuit. Ensuite, une montée de version coûte 190${NBSP}€ pour un site vitrine (WordPress, ou Joomla 4 ou 5 dont le modèle et les extensions suivent Joomla 6) et 390${NBSP}€ pour une boutique, un site chargé ou un Joomla à reprendre. Le nettoyage d’un site piraté est sur devis, après le diagnostic, et la maintenance coûte de 100 à 300${NBSP}€ par mois. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Le site d’un de mes clients a été piraté. Pouvez-vous le nettoyer${NBSP}?`,
        answer: `Oui. Je regarde d’abord le site de l’extérieur, gratuitement, sous 24${NBSP}h${NBSP}: pages ajoutées, redirections, versions de WordPress et de PHP. Le nettoyage et la remise en sécurité sont ensuite chiffrés sur devis, parce que le prix dépend de ce qui a été touché, et rien n’est modifié avant l’accord de votre client. À la fin, la porte d’entrée est refermée, les mots de passe sont changés, et un compte rendu écrit explique ce qui s’est passé.`,
      },
      {
        question: `Comment ça se passe avec mon client${NBSP}?`,
        answer: `Vous me donnez le lien du site et un contact, ou vous donnez mon adresse à votre client. Je lui écris en disant que je viens de votre part, je lui envoie le diagnostic et le prix, et je n’interviens qu’après son accord. Je ne lui propose ni refonte, ni contenus, ni communication${NBSP}: ces demandes-là restent chez vous. Le compte rendu écrit lui est adressé, avec une copie pour vous s’il est d’accord.`,
      },
      {
        question: `Pouvez-vous mettre à jour plusieurs sites clients à la suite${NBSP}?`,
        answer: `Oui. Envoyez-moi la liste des liens${NBSP}: chaque site reçoit son diagnostic gratuit et son prix, et je les traite l’un après l’autre, en commençant par les plus urgents. Les sites en PHP 8.2 passent en premier, puisque cette version ne reçoit plus de correctifs de sécurité après le 31${NBSP}décembre 2026 (php.net, lu le 20${NBSP}décembre 2026).`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille sur des sites de toute la France. Les échanges se font par e-mail d’abord, puis par téléphone ou en visio si besoin. Je n’interviens pas sur place${NBSP}: il me faut un accès à l’hébergement ou à l’administration du site, créé pour l’intervention et retiré à la fin.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Fin de PHP 8.2, passage à Joomla 6, hébergeurs qui arrêtent les anciennes versions de PHP, site WordPress piraté${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi les sites de vos clients',
    description: `Le lien de chaque site, ce qu’il faut faire et la personne à contacter. Diagnostic gratuit sous 24${NBSP}h pour chaque site${NBSP}: rien n’est modifié avant l’accord de votre client sur un prix.`,
    button: 'Envoyer le lien des sites',
  },
  mobileContactBar: {
    text: `Des sites clients à mettre à jour${NBSP}?`,
    buttonLabel: 'Envoyer les liens',
  },
}
