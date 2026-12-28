import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: web.dev "Web Vitals", the Search Console help on the Core Web Vitals report, Google Search Central on page experience and Core Web Vitals, the PageSpeed Insights documentation, wordpress.org "Update PHP" (see `WEBSITE_SPEED_SERVICE_OFFICIAL_SOURCES`); the speed-up prices were set on 21 December 2026, the others come from the PHP update, showcase website and maintenance offers of the site.
export const WEBSITE_SPEED_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Site très lent sur téléphone${NBSP}: qui peut l’accélérer${NBSP}?`,
    description: `Site lent sur téléphone${NBSP}? Léo Guillaume (Dibodev) l’accélère à distance${NBSP}: diagnostic gratuit sous 24${NBSP}h, puis 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique.`,
    serviceName: 'Accélération des sites internet trop lents sur téléphone (Core Web Vitals, PageSpeed Insights)',
  },
  breadcrumbLabel: 'Accélérer un site lent',
  shareImage: {
    titleLines: ['Votre site est lent sur téléphone ?', 'Je l’accélère'],
    highlight: 'Je l’accélère',
    subtitle: 'Images, extensions, hébergement, version de PHP, cache, mesurés avant et après',
    badge: 'Diagnostic gratuit sous 24 h',
    alt: 'Votre site est lent sur téléphone ? Léo Guillaume l’accélère à distance, diagnostic gratuit sous 24 h',
  },
  hero: {
    titlePart1: `Mon site est très lent sur téléphone et Google le signale${NBSP}: `,
    titleHighlight1: 'qui peut l’accélérer',
    titlePart2: `, et combien ça coûte${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et j’accélère à distance, partout en France, les sites trop lents sur téléphone. Je mesure d’abord vos pages avec PageSpeed Insights, l’outil de Google, je cherche ce qui les ralentit (images trop lourdes, extensions, hébergement, vieille version de PHP, absence de cache), je corrige après une copie complète du site, puis je mesure à nouveau les mêmes pages. Ça commence par un diagnostic gratuit sous 24${NBSP}h, par e-mail${NBSP}; l’accélération coûte ensuite 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé, un prix fixe annoncé avant toute modification.`,
    ctaText: 'Envoyer le lien de mon site',
    secondaryCtaText: 'Voir les prix',
    reassurances: [`Diagnostic gratuit sous 24${NBSP}h`, 'Copie du site avant tout', 'Mesure avant et après'],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Offres et prix',
    title: `Un prix fixe${NBSP}: 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique`,
    intro: `Le diagnostic est gratuit. Ensuite, l’accélération a un prix fixe, annoncé avant toute modification${NBSP}: 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé. Ce qui demande un autre travail a son propre prix, annoncé dès le diagnostic${NBSP}: une vieille version de PHP, un thème ou un constructeur de pages à remplacer, un changement d’hébergeur.`,
    cards: [
      {
        title: 'Diagnostic',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site. Sous 24${NBSP}h, je vous dis par e-mail ce que mesure PageSpeed Insights sur téléphone pour vos pages principales, avec quoi le site est fait, ce qui pèse le plus et par où commencer. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Accélération',
        price: `190 ou 390${NBSP}€ HT`,
        priceIncludingTax: `soit 228 ou 468${NBSP}€ TTC`,
        description: `190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé, prix fixe annoncé après le diagnostic. Compris${NBSP}: la mesure avant et après, les images compressées, le cache, les extensions lourdes retirées ou remplacées, une copie du site et le compte rendu écrit. La mise à jour de PHP, si elle est nécessaire, a son propre prix.`,
        isHighlighted: false,
        link: { label: 'La mise à jour de PHP et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Site vitrine à refaire',
        price: `À partir de 1${NBSP}500${NBSP}€ HT`,
        description:
          'Quand le site est trop ancien ou trop lourd pour être accéléré à un prix raisonnable, je le refais en gardant vos textes, vos photos, votre nom de domaine et les adresses de vos pages.',
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
      {
        title: 'Suivi et maintenance',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Après l’accélération, si vous le souhaitez${NBSP}: les mises à jour faites chaque mois et une surveillance du site, pour qu’il reste rapide. Le prix dépend de ce qu’il y a à suivre.`,
        isHighlighted: false,
      },
    ],
    notes: [
      `Accélération${NBSP}: prix fixe, annoncé après le diagnostic gratuit et avant toute modification. Une licence payante, par exemple pour une extension de cache, reste à votre charge.`,
      `À part, avec un prix annoncé dès le diagnostic${NBSP}: la mise à jour de PHP (190 ou 390${NBSP}€), et sur devis un thème ou un constructeur de pages à remplacer, du code sur mesure ou un changement d’hébergeur.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Envoyer le lien de mon site',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Vérifier d’abord mon site gratuitement (PHP, affichage sur téléphone)',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque intervention',
    title: 'Ce qui ne change pas, quoi qu’on accélère',
    intro:
      'Pour gagner quelques secondes, on est tenté d’empiler les extensions de cache ou de tout supprimer d’un coup. C’est souvent comme ça qu’on casse une page ou un formulaire. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description: 'Le diagnostic est une lecture. L’intervention commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Une copie complète avant tout',
        description:
          'Fichiers et base de données copiés hors du serveur, dans l’état où ils sont. Si un réglage tourne mal, on revient à cette copie.',
      },
      {
        title: 'Mesuré avant et après, sur les mêmes pages',
        description: `Les mêmes pages, le même outil, la version téléphone${NBSP}: je note les chiffres avant de toucher à quoi que ce soit, puis après. Vous voyez ce qui a changé, page par page.`,
      },
      {
        title: 'Les changements de version testés sur une copie',
        description:
          'Quand l’intervention touche aux versions de PHP, de WordPress ou des extensions, elle passe d’abord sur une copie du site.',
      },
      {
        title: 'Les accès restent à vous',
        description: `Hébergement, nom de domaine, administration${NBSP}: tout reste à votre nom. Vous pouvez changer de prestataire quand vous voulez, moi compris.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Ce qui ralentissait le site, ce que j’ai changé, les chiffres avant et après, et ce qu’il faudra surveiller, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise, un indépendant ou une association dont le site met trop de temps à s’afficher sur téléphone, ou que Google signale comme lent.',
    items: [
      {
        title: `Search Console classe vos pages en «${NBSP}Médiocre${NBSP}»`,
        description: `D’après l’aide de Google (lue le 20${NBSP}décembre 2026), le rapport Core Web Vitals de Search Console classe les pages en «${NBSP}Bon${NBSP}», «${NBSP}Amélioration nécessaire${NBSP}» ou «${NBSP}Médiocre${NBSP}», sur téléphone et sur ordinateur séparément, à partir des visites réelles. Une page passe en «${NBSP}Médiocre${NBSP}» dès qu’un des trois indicateurs dépasse son seuil, par exemple quand le plus grand élément visible met plus de 4${NBSP}secondes à s’afficher.`,
      },
      {
        title: 'Des photos trop lourdes',
        description:
          'Une photo envoyée telle qu’elle sort de l’appareil est bien plus lourde que ce qu’affiche un écran de téléphone. Redimensionnée et compressée, elle s’affiche aussi bien, et plus vite.',
      },
      {
        title: 'Trop d’extensions, ou un constructeur de pages lourd',
        description:
          'Chaque extension WordPress peut ajouter ses propres fichiers à chaque page. Un constructeur de pages peut charger beaucoup de code pour une mise en page simple. Je repère ce qui pèse et ce qui ne sert plus.',
      },
      {
        title: 'Le site est devenu lent quand l’hébergeur a changé de serveur',
        description: `Je compare ce qui a changé avant et après le déménagement${NBSP}: version de PHP, cache, limites de l’offre (mémoire, nombre de processus). Si la cause est chez l’hébergeur, je vous écris ce qu’il faut lui demander${NBSP}; si l’offre ne suffit plus, changer d’hébergeur a sa propre page.`,
        link: { label: 'L’offre pour changer d’hébergeur', to: '/changer-hebergeur-site-internet' },
      },
      {
        title: 'Une vieille version de PHP',
        description: `D’après WordPress.org (page lue le 20${NBSP}décembre 2026), un site peut être plus rapide avec une version récente de PHP, et la version recommandée pour WordPress est aujourd’hui PHP${NBSP}8.3 ou plus. La mise à jour coûte 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé.`,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Chaque page recalculée à chaque visite',
        description: `Sans cache, WordPress refait tout le travail pour chaque visiteur${NBSP}: lire la base de données, assembler la page, l’envoyer. Avec un cache, la page est préparée une fois, puis resservie. Je vérifie que les pages qui doivent rester à jour, comme un panier ou un formulaire, le restent.`,
      },
      {
        title: `Pas fait pour${NBSP}: un site Wix ou fait avec un créateur en ligne`,
        description:
          'Avec Wix, Jimdo ou Shopify, c’est l’éditeur qui gère la technique, serveur compris. Si le site est trop lent ou trop limité, le refaire ailleurs a sa propre page.',
        link: { label: 'Quitter Wix en gardant les adresses de vos pages', to: '/quitter-wix-refaire-site-internet' },
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: la promesse d’une note de 100`,
        description: `D’après la documentation de PageSpeed Insights (lue le 20${NBSP}décembre 2026), la note vient d’un test en laboratoire et varie d’une mesure à l’autre. Je promets une mesure honnête avant et après, pas une note.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, du lien de votre site aux pages plus rapides',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant votre accord sur un prix.',
    steps: [
      {
        label: 'Diagnostic',
        title: `Gratuit, sous 24${NBSP}h`,
        description: `Vous m’envoyez le lien. Je passe vos pages principales dans PageSpeed Insights, version téléphone, et je regarde avec quoi le site est fait. Je vous réponds par e-mail${NBSP}: ce qui pèse le plus, par où commencer.`,
      },
      {
        label: 'Copie et prix',
        title: 'Une copie hors du serveur, puis les causes',
        description: `Avec vos accès, je copie les fichiers et la base de données. Ensuite je regarde les extensions, l’hébergement, la version de PHP et le cache. Vous recevez le prix fixe, 190 ou 390${NBSP}€, et à part celui de ce qui demande un autre travail.`,
      },
      {
        label: 'Accélération',
        title: 'Corriger, d’abord sur une copie',
        description:
          'Je redimensionne les images, je retire ce qui ne sert plus, je règle le cache, je mets à jour ce qui doit l’être. Ce qui touche aux versions passe d’abord sur une copie.',
      },
      {
        label: 'Mesure après',
        title: 'Les mêmes pages mesurées, puis le compte rendu écrit',
        description: `Je mesure les mêmes pages avec le même outil, et je vérifie les formulaires et l’administration. Les chiffres des vraies visites portent sur les 28${NBSP}derniers jours${NBSP}: leur effet complet se voit au bout de quatre semaines.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Mon site est très lent sur téléphone${NBSP}: qui peut l’accélérer${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, accélère les sites trop lents à distance, partout en France${NBSP}: WordPress, Joomla et sites en PHP. Je mesure vos pages avec PageSpeed Insights, je cherche ce qui les ralentit (images, extensions, hébergement, version de PHP, cache), je corrige après une copie complète du site, puis je mesure à nouveau les mêmes pages. Le diagnostic est gratuit, sous 24${NBSP}h, par e-mail, puis l’accélération coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé.`,
      },
      {
        question: `Combien coûte l’accélération d’un site lent${NBSP}?`,
        answer: `L’accélération coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé${NBSP}: un prix fixe, annoncé après le diagnostic gratuit et avant toute modification. Il comprend la mesure avant et après, les images compressées, le cache, les extensions lourdes retirées ou remplacées, une copie du site avant tout et le compte rendu écrit. Si la lenteur vient aussi d’une vieille version de PHP, la mise à jour a son propre prix, 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé${NBSP}; un site vitrine refait commence à 1${NBSP}500${NBSP}€, et la maintenance coûte ensuite de 100 à 300${NBSP}€ par mois, si vous le souhaitez. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Mon site est devenu très lent depuis que mon hébergeur a changé de serveur. Qui peut regarder${NBSP}?`,
        answer: `Léo Guillaume (Dibodev) peut regarder, à distance, avec un diagnostic gratuit sous 24${NBSP}h. Je compare ce qui a changé avec le déménagement${NBSP}: la version de PHP, le cache, les limites de l’offre comme la mémoire. Si la cause est chez l’hébergeur, je vous écris ce qu’il faut lui demander${NBSP}; si l’offre ne suffit plus, je peux déménager le site chez un autre hébergeur.`,
      },
      {
        question: `Que veulent dire LCP, INP et CLS${NBSP}?`,
        answer: `Ce sont les trois Core Web Vitals, les mesures de Google pour l’expérience d’une page. D’après web.dev (lu le 20${NBSP}décembre 2026), le LCP mesure le temps d’affichage du plus grand élément visible (bon jusqu’à 2,5${NBSP}secondes), l’INP la rapidité de réaction quand on touche ou clique (bon jusqu’à 200${NBSP}millisecondes), et le CLS la stabilité de la page, ce qui bouge pendant le chargement (bon jusqu’à 0,1). Google les mesure sur les visites réelles, sur téléphone et sur ordinateur séparément, et une page est jugée bonne quand au moins trois visites sur quatre restent sous ces seuils.`,
      },
      {
        question: `Faut-il viser une note de 100 sur PageSpeed Insights${NBSP}?`,
        answer: `Non. D’après la documentation de PageSpeed Insights (lue le 20${NBSP}décembre 2026), la note vient d’un test en laboratoire, sur un appareil et une connexion simulés, et elle varie d’une mesure à l’autre${NBSP}; pour la recherche, Google parle des Core Web Vitals, mesurés sur les visites réelles. Je ne promets donc pas de note${NBSP}: je mesure les mêmes pages avant et après, et je vous montre ce qui a changé.`,
      },
      {
        question: `Un site plus rapide sera-t-il mieux classé dans Google${NBSP}?`,
        answer: `Ça peut aider, sans garantie. D’après Google Search Central (lu le 20${NBSP}décembre 2026), les Core Web Vitals sont utilisés par ses systèmes de classement, mais Google cherche toujours à montrer le contenu le plus pertinent, même quand l’expérience de la page est moins bonne. Je ne promets donc pas de places dans Google${NBSP}: je promets des pages plus rapides, mesurées avant et après.`,
      },
      {
        question: `Faut-il refaire mon site pour qu’il soit rapide${NBSP}?`,
        answer: `Pas forcément, et je regarde toujours d’abord si on peut l’accélérer. Le refaire ne se justifie que s’il est trop ancien ou trop lourd pour être accéléré à un prix raisonnable${NBSP}: thème abandonné, constructeur de pages qui charge beaucoup de code, version de PHP qui n’est plus suivie. Dans ce cas, le devis montre les deux options avec leur prix, et vous choisissez${NBSP}; un site vitrine refait commence à 1${NBSP}500${NBSP}€.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour accélérer un site, tout se fait avec les accès à l’hébergement et à l’administration.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Versions de PHP, hébergeurs qui retirent les anciennes, mises à jour de Google, sites d’artisans et de restaurants${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre site',
    description: `Diagnostic gratuit sous 24${NBSP}h, par e-mail. Ensuite 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique, et rien n’est modifié avant votre accord.`,
    button: 'Envoyer le lien de mon site',
  },
  mobileContactBar: {
    text: `Votre site est lent sur téléphone${NBSP}?`,
    buttonLabel: 'Envoyer le lien de mon site',
  },
}
