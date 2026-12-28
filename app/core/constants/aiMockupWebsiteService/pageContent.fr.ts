import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: the OpenAI, Claude, v0 and Lovable help pages on publishing, Google Search Central on mobile-first indexing and crawling, Entreprendre.Service-Public on the legal notice and cookies (see `AI_MOCKUP_WEBSITE_SERVICE_OFFICIAL_SOURCES`); the prices come from the pricing, trade websites and maintenance pages of the site.
export const AI_MOCKUP_WEBSITE_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Maquette de site faite avec une IA${NBSP}: qui en fait un vrai site${NBSP}?`,
    description: `Léo Guillaume (Dibodev) fait de votre maquette IA un vrai site en ligne, dès 1${NBSP}500${NBSP}€ sur mesure ou 290${NBSP}€ sur modèle. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Transformation d’une maquette de site faite avec une IA en site internet en ligne, modifiable et lisible par Google',
  },
  breadcrumbLabel: 'Maquette IA en vrai site',
  shareImage: {
    titleLines: ['Votre maquette faite avec une IA ?', 'J’en fais un vrai site'],
    highlight: 'J’en fais un vrai site',
    subtitle: 'Nom de domaine, téléphone, formulaire, mentions légales, Google',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Votre maquette de site faite avec une IA ? Léo Guillaume en fait un vrai site internet, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Maquette de site faite avec une IA${NBSP}: qui peut en faire `,
    titleHighlight1: 'un vrai site',
    titlePart2: `${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Je pars de votre maquette telle qu’elle est (une image, un fichier HTML ou un lien) et j’en fais un vrai site en ligne, à votre nom de domaine, que vous modifiez vous-même. À distance, partout en France.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail. Un site vitrine sur mesure commence à 1${NBSP}500${NBSP}€${NBSP}; un site sur modèle coûte 290${NBSP}€ une seule fois.`,
    ctaText: 'Montrer ma maquette',
    secondaryCtaText: 'Voir les prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Prix annoncé avant de commencer',
      'Site et nom de domaine à votre nom',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Deux façons d’avoir un vrai site, selon votre budget',
    intro: `Si vous tenez au dessin de votre maquette, c’est un site sur mesure. Si vous voulez surtout un site propre au plus petit prix, c’est un site sur modèle. Voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez la maquette${NBSP}: image, fichier ou lien. Sous 48${NBSP}h, je vous dis par e-mail ce qui se garde, ce qui manque, et si l’outil de votre IA ne suffirait pas. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Votre maquette en site sur mesure',
        price: `À partir de 1${NBSP}500${NBSP}€ HT`,
        description: `Un site vitrine de quelques pages, rapide, construit d’après votre maquette et que vous mettez à jour vous-même. Le code est à vous. Le prix exact est écrit dans un devis, avant de commencer.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
      {
        title: 'Site sur modèle, par métier',
        price: `290${NBSP}€ HT`,
        priceIncludingTax: `soit 348${NBSP}€ TTC`,
        description: `Payé une seule fois, nom de domaine et hébergement compris, en ligne sous 48${NBSP}h. Le dessin est celui du modèle, pas celui de votre maquette${NBSP}: vos textes, vos photos et votre couleur y sont repris.`,
        isHighlighted: false,
        link: { label: 'Les sites par métier', to: '/site-internet-par-metier' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Pour un site sur mesure${NBSP}: hébergement, sauvegardes, mises à jour et petites évolutions, selon le site. Elle est facultative${NBSP}: le site reste à vous, avec ou sans maintenance.`,
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Une boutique en ligne, une réservation ou un espace client dessinés dans la maquette demandent plus de travail${NBSP}: le prix est annoncé après le premier avis, avant de commencer.`,
      `Le site sur modèle n’a pas de maintenance mensuelle. Pour un site sur mesure, le nom de domaine et l’hébergement sont pris à votre nom, et leur coût est précisé dans le devis.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Travail à distance, partout en France.`,
    ],
    ctaLabel: 'Montrer ma maquette',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: `Déjà en ligne${NBSP}? Tester mon site gratuitement`,
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'De la maquette au site',
    title: 'Ce qui manque à une maquette pour être un site',
    intro: `Une maquette faite avec une IA montre un dessin, des couleurs, un ordre de lecture, souvent des textes d’exemple. C’est un bon départ, et je le garde. Voici ce que j’ajoute.`,
    items: [
      {
        title: 'Un nom de domaine à vous, et un hébergement',
        description: `Un fichier sur votre ordinateur n’est visible que par vous. Je mets le site en ligne à une adresse à vous, en HTTPS. Le site et le nom de domaine sont à votre nom, pas au mien.`,
      },
      {
        title: 'Un affichage vérifié sur téléphone',
        description: `Une image ne dit pas ce que devient la page sur un petit écran. Je le règle et je le vérifie. C’est aussi la version mobile que Google utilise pour classer un site (page lue le 28${NBSP}décembre 2026).`,
      },
      {
        title: 'Un formulaire qui envoie vraiment',
        description: `Dans une maquette, le bouton «${NBSP}Envoyer${NBSP}» est souvent un simple dessin. Je le branche sur votre boîte mail, et je fais un envoi de test réel avant la mise en ligne.`,
      },
      {
        title: 'Les mentions légales et les cookies',
        description: `Le site d’une entreprise doit dire qui le publie, comment vous joindre et qui l’héberge (Service-Public, page lue le 28${NBSP}décembre 2026). Je prépare cette page avec vous. Un bandeau de cookies n’est ajouté que si le site utilise des traceurs qui demandent un accord.`,
        link: { label: 'Le générateur gratuit de mentions légales', to: '/outils/mentions-legales-generateur' },
      },
      {
        title: 'Un site rapide et lisible par Google',
        description: `Images allégées, vrais textes au lieu de textes dans une image, un titre et une description par page, un plan du site déclaré à Google. Je ne promets pas une place${NBSP}: personne ne peut la garantir.`,
      },
      {
        title: 'Vos textes modifiables sans moi',
        description: `Vous changez un horaire, un prix ou une photo depuis un éditeur, sans toucher au code et sans redemander à l’IA. Le code est rangé dans un dépôt à votre nom${NBSP}: un autre développeur peut prendre la suite.`,
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro: `Un artisan, un commerçant ou un indépendant qui a dessiné son futur site avec une IA, et qui bloque au moment d’en faire un site.`,
    items: [
      {
        title: 'Vous avez une image de votre futur site',
        description: `ChatGPT ou un autre outil vous a dessiné une belle page d’accueil, mais c’est une image${NBSP}: rien ne se clique. Je la reconstruis en vraie page, avec de vrais textes et de vrais boutons.`,
      },
      {
        title: 'Vous avez un fichier HTML qui marche chez vous',
        description: `Il s’ouvre sur votre ordinateur, et c’est tout. Je lis le code, je garde ce qui est propre, je refais le reste, puis je le mets en ligne.`,
      },
      {
        title: 'Votre page est publiée, mais à l’adresse de l’outil',
        description: `D’après leurs pages d’aide (lues le 28${NBSP}décembre 2026), v0 publie par défaut sur une adresse en vercel.app et Lovable sur une adresse en lovable.app. On peut y relier son propre nom de domaine${NBSP}; chez Lovable, il faut un forfait payant.`,
      },
      {
        title: 'Vous avez dessiné votre site dans Canva ou un outil de dessin',
        description: `Envoyez-moi le lien ou un export. Les couleurs, les polices et l’ordre des blocs me servent de plan pour construire le site.`,
      },
      {
        title: 'Votre site fait avec une IA est en ligne, mais personne ne le trouve',
        description: `L’outil gratuit «${NBSP}Tester mon site internet${NBSP}» lit votre page d’accueil et vérifie huit points, dont l’affichage sur téléphone, le titre, la description et les mentions légales.`,
        link: { label: 'Tester mon site gratuitement', to: '/outils/tester-mon-site' },
      },
      {
        title: 'Ce n’est pas un site, c’est une application',
        description: `Des comptes, une base de données, des paiements, faits avec Lovable, Bolt ou Cursor${NBSP}: la reprise est un autre travail, avec ses propres prix.`,
        link: {
          label: 'L’offre pour reprendre une application faite avec une IA',
          to: '/reprendre-application-lovable-bolt',
        },
      },
      {
        title: `Pas fait pour${NBSP}: une seule page sans formulaire, ou un essai`,
        description: `Pour tester une idée ou montrer une page à quelques personnes, l’outil de votre IA ou un constructeur de sites suffit. Gardez votre argent${NBSP}: je vous le dirai au premier avis plutôt que de vous vendre un site.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence et l’intervention sur place`,
        description: `Je travaille uniquement à distance, sans astreinte. Je réponds sous 48${NBSP}h, par e-mail d’abord, par téléphone ensuite.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre maquette au site en ligne',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est construit avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez la maquette et deux lignes sur votre activité. Je vous réponds par e-mail${NBSP}: ce qui se garde, ce qui manque, et la voie la moins chère pour vous.`,
      },
      {
        label: 'Devis',
        title: 'Un prix écrit, avec des options',
        description: `Les pages indispensables, ce qui peut attendre, ce qui serait un plus${NBSP}: vous choisissez. Le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'Votre maquette devient un site',
        description: `Je construis les pages sur une adresse provisoire. Vous les regardez sur votre téléphone et sur votre ordinateur, on remplace les textes d’exemple par les vôtres, et vous validez.`,
      },
      {
        label: 'Mise en ligne',
        title: 'À votre adresse, tout vérifié',
        description: `Je relie votre nom de domaine, je teste le formulaire et je déclare le site à Google. Vous recevez les accès et un mode d’emploi écrit pour changer vos textes.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `J’ai fait la maquette de mon site avec une IA. Qui peut en faire un vrai site pour un petit budget${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, part de votre maquette telle qu’elle est (image, fichier HTML ou lien) et en fait un vrai site en ligne, à distance, partout en France. Un site vitrine sur mesure construit d’après la maquette commence à 1${NBSP}500${NBSP}€. Si le budget est plus petit, un site sur modèle coûte 290${NBSP}€ une seule fois, nom de domaine et hébergement compris, mais avec le dessin du modèle. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail, et le prix est annoncé avant de commencer. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `ChatGPT m’a fait le code de mon site, comment le mettre en ligne${NBSP}?`,
        answer: `Il faut un nom de domaine, un hébergement, puis y déposer les fichiers et vérifier la page sur téléphone. Avec un forfait Plus ou Pro, ChatGPT peut aussi publier un site lui-même avec ChatGPT Sites${NBSP}: d’après OpenAI (page lue le 28${NBSP}décembre 2026), ce n’est pas proposé dans les forfaits Free et Go, un nouveau site est privé par défaut, et le nom de domaine doit déjà vous appartenir. Pour une page simple, essayez d’abord. Si le formulaire n’envoie rien, si la page s’affiche mal ou si vous voulez changer vos textes seul, je m’en occupe${NBSP}: site sur mesure à partir de 1${NBSP}500${NBSP}€.`,
      },
      {
        question: `Mon site fait avec une IA n’apparaît pas dans Google, pourquoi${NBSP}?`,
        answer: `Souvent parce qu’il est trop récent, resté privé, ou parce que Google n’a pas grand-chose à y lire${NBSP}: textes dans des images, même titre partout, aucune page qui parle de votre métier et de votre ville. D’après Google (page lue le 28${NBSP}décembre 2026), la visite d’une page prend de quelques jours à quelques semaines, et la demander ne garantit pas d’apparaître dans les résultats. Je vérifie que Google peut lire le site, j’écris un titre et une description par page, et je déclare le plan du site. Je ne promets pas de place.`,
      },
      {
        question: `Combien coûte un site fait à partir d’une maquette IA${NBSP}?`,
        answer: `Un site vitrine sur mesure de quelques pages commence à 1${NBSP}500${NBSP}€, avec le prix exact écrit dans un devis. Un site sur modèle coûte 290${NBSP}€ une seule fois, nom de domaine et hébergement compris, en ligne sous 48${NBSP}h. La maintenance d’un site sur mesure est facultative, de 100 à 300${NBSP}€ par mois. Une maquette ne fait pas toujours baisser le prix${NBSP}: elle évite des allers-retours sur le dessin, mais le site reste à construire. Pour une boutique ou une réservation en ligne, le prix est annoncé après le premier avis, avant de commencer.`,
      },
      {
        question: `Allez-vous garder ma maquette, ou tout refaire${NBSP}?`,
        answer: `Je garde le dessin${NBSP}: couleurs, ordre des blocs, ton. Pour le code, cela dépend. S’il est propre, je pars de lui${NBSP}; si c’est une image, ou un code difficile à faire évoluer, je reconstruis les pages à l’identique ou presque. Quand un détail ne marche pas sur téléphone ou se lit mal, je vous le montre et je propose autre chose. Vous validez avant la mise en ligne.`,
      },
      {
        question: `Puis-je publier directement la page faite avec Claude, v0 ou Lovable${NBSP}?`,
        answer: `Oui, et pour un essai c’est souvent assez. D’après leurs pages d’aide (lues le 28${NBSP}décembre 2026), une création publiée depuis Claude s’ouvre avec un lien public, sans compte Claude${NBSP}; v0 publie sur une adresse en vercel.app et permet d’ajouter son nom de domaine${NBSP}; Lovable publie sur une adresse en lovable.app et demande un forfait payant pour relier le vôtre. Il reste à votre charge de vérifier le formulaire, les mentions légales, l’affichage sur téléphone et ce que Google peut lire.`,
      },
      {
        question: `Pourrai-je changer mes textes moi-même${NBSP}?`,
        answer: `Oui, avec le site sur mesure comme avec le site sur modèle${NBSP}: vous changez vos textes, vos photos et vos prix depuis un éditeur, sans toucher au code. Le site et le nom de domaine sont à votre nom, et vous pouvez confier la suite à quelqu’un d’autre quand vous voulez.`,
      },
      {
        question: `Que dois-je vous envoyer, et travaillez-vous à distance${NBSP}?`,
        answer: `Une image, un fichier ou le lien de la maquette, votre métier, votre ville, et ce que le site doit faire${NBSP}: appeler, demander un devis, montrer des réalisations. Si vous avez déjà un nom de domaine, dites-le. Je travaille uniquement à distance, depuis Saint-Erblon, près de Rennes, avec des entreprises de toute la France${NBSP}: par e-mail d’abord, par téléphone ensuite.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Site d’artisan qui attire des clients, site vitrine ou outil sur mesure, aides pour financer un site, être cité par ChatGPT, sortir de Lovable${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Montrez-moi votre maquette',
    description: `Une image, un fichier ou un lien, et ce que le site doit faire pour vous. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un prix écrit${NBSP}: rien n’est construit avant votre accord.`,
    button: 'Montrer ma maquette',
  },
  mobileContactBar: {
    text: `Une maquette faite avec une IA${NBSP}?`,
    buttonLabel: 'Montrer ma maquette',
  },
}
