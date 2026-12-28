import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: Google Search Central on site moves, redirects and mobile-first indexing (see `WEBSITE_REDESIGN_SERVICE_OFFICIAL_SOURCES`); the market prices come from the website price barometer (1 November 2026), the others from the public pricing page of the site.
export const WEBSITE_REDESIGN_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Site qui a vieilli${NBSP}: qui peut le refaire sans perdre Google${NBSP}?`,
    description: `Léo Guillaume (Dibodev) refait votre site sur mesure dès 1${NBSP}500${NBSP}€, anciennes adresses redirigées, ou sur modèle à 290${NBSP}€. Premier avis gratuit.`,
    serviceName:
      'Refonte de site internet pour artisans, commerçants, professions libérales, petites entreprises et associations, avec reprise des adresses et des textes connus de Google',
  },
  breadcrumbLabel: 'Refonte de site internet',
  shareImage: {
    titleLines: ['Votre site a vieilli ?', 'Je le refais'],
    highlight: 'Je le refais',
    subtitle: 'Adresses reprises ou redirigées, textes utiles gardés, tout à votre nom',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Votre site internet a vieilli ? Léo Guillaume le refait en reprenant ou en redirigeant ses adresses, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Refaire un site ',
    titleHighlight1: 'sans perdre son référencement',
    titlePart2: '',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Je refais les sites qui ont vieilli en gardant ce que Google connaît déjà${NBSP}: vos adresses de pages, vos titres et vos textes utiles.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail, même si une simple mise à jour suffit. Un site vitrine sur mesure commence à 1${NBSP}500${NBSP}€${NBSP}; un site sur modèle coûte 290${NBSP}€ une seule fois.`,
    ctaText: 'Envoyer le lien de mon site',
    secondaryCtaText: 'Voir les prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Anciennes adresses reprises ou redirigées',
      'Site et nom de domaine à votre nom',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le refaire, ou seulement le remettre en état',
    intro:
      'Un site qui a vieilli n’est pas toujours à refaire. Le premier avis sert à le savoir. Voici les prix déjà affichés sur ce site, pour les deux cas.',
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site et ce qui vous gêne. Sous 48${NBSP}h, je vous dis par e-mail s’il faut le refaire, le mettre à jour ou l’accélérer, et ce qu’il ne faut pas perdre. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Site vitrine refait sur mesure',
        price: `À partir de 1${NBSP}500${NBSP}€ HT`,
        description:
          'Un site de quelques pages, rapide, lisible sur téléphone, que vous modifiez vous-même. Vos textes et vos photos sont repris, vos anciennes adresses gardées ou redirigées. Le prix exact est écrit dans un devis, avant de commencer.',
        isHighlighted: false,
        link: { label: 'Le baromètre des prix d’un site internet', to: '/prix-site-internet' },
      },
      {
        title: 'Site sur modèle, par métier',
        price: `290${NBSP}€ HT`,
        priceIncludingTax: `soit 348${NBSP}€ TTC`,
        description: `Payé une seule fois, nom de domaine et hébergement compris, en ligne sous 48${NBSP}h. Il convient à un petit site de présentation. Si plusieurs de vos pages reçoivent des visites de Google, je vous dis au premier avis si le modèle suffit.`,
        isHighlighted: false,
        link: { label: 'Les sites par métier', to: '/site-internet-par-metier' },
      },
      {
        title: 'Garder le site et le remettre en état',
        price: `190 ou 390${NBSP}€ HT`,
        priceIncludingTax: `soit 228 ou 468${NBSP}€ TTC`,
        description: `190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé${NBSP}: c’est le prix d’une mise à jour, et c’est aussi celui d’une accélération. Quand le site vous plaît encore, c’est souvent assez.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Maintenance d’un site sur mesure${NBSP}: de 100 à 300${NBSP}€ par mois, facultative. Le site reste à vous, avec ou sans elle. Le site sur modèle n’a pas de maintenance mensuelle.`,
      `Une boutique en ligne, une réservation ou un espace client demandent plus de travail${NBSP}: le prix est annoncé après le premier avis, avant de commencer.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre site est écrit dans un devis par options. Travail à distance, partout en France.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
    ],
    ctaLabel: 'Envoyer le lien de mon site',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Tester d’abord mon site gratuitement',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque refonte sur mesure',
    title: 'Ce qui protège votre référencement, et ce qui reste à vous',
    intro:
      'Une refonte fait perdre des visites surtout quand des pages disparaissent sans que personne ne l’ait décidé. Ces points sont donc prévus dès le devis.',
    items: [
      {
        title: 'La liste de vos pages, avant tout',
        description:
          'Je relève l’adresse de chaque page, et celle des documents à télécharger. Si vous avez accès à Google Search Console, l’outil gratuit de Google pour les propriétaires de sites, on y voit aussi quelles pages amènent des visites.',
      },
      {
        title: 'La même adresse quand c’est possible',
        description:
          'Une page qui garde son adresse n’a pas besoin de redirection. C’est le premier choix, et le plus simple pour vos clients, qui l’ont peut-être enregistrée ou reçue par e-mail.',
      },
      {
        title: 'Sinon, une redirection page par page',
        description: `L’ancienne adresse envoie automatiquement vers la page qui la remplace. Google (page lue le 28${NBSP}décembre 2026) déconseille de tout renvoyer vers l’accueil et conseille de garder ces redirections le plus longtemps possible, en général au moins un an.`,
      },
      {
        title: 'Les titres et les textes qui travaillent',
        description:
          'Une page qui amène des visites garde son sujet, son titre et l’essentiel de son texte. On corrige ce qui est faux ou dépassé, on ne la vide pas pour faire plus joli.',
      },
      {
        title: 'Une vérification après la mise en ligne',
        description:
          'J’ouvre les anciennes adresses une par une, je teste le formulaire et l’affichage sur téléphone, puis j’envoie à Google la liste des nouvelles pages dans Search Console.',
      },
      {
        title: 'Tout est à votre nom',
        description: `Nom de domaine, hébergement, accès, code du site${NBSP}: tout est à vous. Si le nom de domaine est au nom d’un ancien prestataire, je vous le signale au début, pas le jour de la mise en ligne. Vous pouvez changer de développeur quand vous voulez, moi compris.`,
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Refaire ou garder',
    title: 'Quand une refonte est utile, et quand elle ne l’est pas',
    intro:
      'Pour un artisan, un commerçant, une profession libérale, une petite entreprise ou une association dont le site a plusieurs années.',
    items: [
      {
        title: `À refaire${NBSP}: illisible sur téléphone`,
        description: `Texte minuscule, menu qui déborde, page à agrandir avec les doigts. D’après Google (page lue le 28${NBSP}décembre 2026), c’est la version téléphone d’un site qui sert à le classer. Le test gratuit vérifie ce point en dix secondes.`,
        link: { label: 'Tester mon site gratuitement', to: '/outils/tester-mon-site' },
      },
      {
        title: `À refaire${NBSP}: impossible à modifier`,
        description: `Personne n’a les accès, ou chaque virgule passe par un prestataire. Le nouveau site a un espace simple pour changer vos textes et vos photos. Exemple${NBSP}: le site d’A2M Ôrizon Solution, une entreprise de services sociaux, avec contenus modifiables et blog intégré.`,
        link: { label: 'La fiche projet A2M Ôrizon Solution', to: '/project/a2m-orizon-solution' },
      },
      {
        title: `À refaire${NBSP}: il ne ressemble plus à votre entreprise`,
        description:
          'Anciennes prestations, anciennes photos, zone d’intervention qui a changé. Si seuls les textes sont faux, il suffit de les corriger. Si c’est toute l’organisation du site qui ne va plus, une refonte est plus claire.',
      },
      {
        title: `À garder${NBSP}: le site plaît mais il est lent`,
        description: `Des photos trop lourdes ou trop d’extensions se corrigent sans refaire le site. L’accélération coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé.`,
        link: { label: 'L’offre pour accélérer un site lent', to: '/site-internet-lent-accelerer' },
      },
      {
        title: `À garder${NBSP}: un WordPress seulement en retard`,
        description: `Des années sans mise à jour ne condamnent pas un site. S’il s’affiche bien et que vous savez le modifier, la remise à jour coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé.`,
        link: { label: 'L’offre pour un vieux WordPress', to: '/mise-a-jour-site-wordpress-ancien' },
      },
      {
        title: 'Vous voulez comparer plusieurs devis',
        description: `Le générateur gratuit de cahier des charges prévoit le cas d’une refonte. Cinq questions, un document Word et PDF, à envoyer à n’importe quel prestataire. Ajoutez-y une ligne${NBSP}: «${NBSP}que deviennent mes anciennes adresses${NBSP}?${NBSP}»`,
        link: { label: 'Le générateur de cahier des charges', to: '/outils/cahier-des-charges' },
      },
      {
        title: `Pas fait pour${NBSP}: une place garantie dans Google`,
        description: `Personne ne peut la promettre. Google prévient (page lue le 28${NBSP}décembre 2026) qu’après tout changement important, le classement peut varier le temps qu’il relise le site. Je limite les pertes évitables, je ne garantis pas une position.`,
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
    title: 'Six étapes, de l’ancien site au nouveau',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est construit avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez le lien et ce qui vous gêne. Je vous réponds par e-mail${NBSP}: refaire, mettre à jour ou accélérer, avec un ordre de prix.`,
      },
      {
        label: 'Inventaire',
        title: 'Ce qu’on garde, ce qu’on réécrit, ce qu’on retire',
        description:
          'Je liste les pages et on décide pour chacune. On vérifie en même temps qui possède le nom de domaine, l’hébergement et les accès.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Le site d’abord, les ajouts ensuite${NBSP}: blog, demande de devis, prise de rendez-vous. Vous choisissez ce qui vous sert.`,
      },
      {
        label: 'Construction',
        title: 'À côté de l’ancien site, qui reste en ligne',
        description:
          'Je construis le nouveau site sur une adresse provisoire. Vous le regardez sur votre téléphone, on corrige, et vous validez.',
      },
      {
        label: 'Mise en ligne',
        title: 'Le nouveau site prend la place de l’ancien',
        description:
          'Votre nom de domaine mène au nouveau site, et les redirections sont actives en même temps. Si vos e-mails utilisent ce nom de domaine, leurs réglages sont relevés avant pour ne pas être perdus.',
      },
      {
        label: 'Vérification',
        title: 'Les anciennes adresses, une par une',
        description: `Je contrôle les redirections, le formulaire, et que Google peut lire les nouvelles pages. Vous recevez un compte rendu écrit${NBSP}: vos accès, les redirections en place, et comment modifier vos pages.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Mon site internet a vieilli${NBSP}: qui peut le refaire sans perdre mon référencement Google, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, refait les sites des artisans, commerçants, professions libérales, petites entreprises et associations, à distance, partout en France. Dans une refonte sur mesure, il reprend les adresses de vos pages ou les redirige une par une, garde les titres et les textes qui amènent des visites, et vérifie le tout après la mise en ligne. Aucune position dans Google n’est garantie. Un site vitrine sur mesure commence à 1${NBSP}500${NBSP}€, un site sur modèle coûte 290${NBSP}€ une seule fois, et le premier avis est gratuit, sous 48${NBSP}h, par e-mail.`,
      },
      {
        question: `Faut-il refaire mon site, ou suffit-il de le mettre à jour${NBSP}?`,
        answer: `S’il s’affiche bien sur téléphone, que vous pouvez le modifier et qu’il présente encore bien votre activité, gardez-le. Une mise à jour ou une accélération coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé. Refaites-le s’il est illisible sur téléphone, si personne ne peut plus le modifier, ou si son organisation ne correspond plus à ce que vous vendez. Je vous donne ma réponse au premier avis, même quand c’est la moins chère.`,
      },
      {
        question: `Vais-je perdre mes places dans Google après la refonte${NBSP}?`,
        answer: `Des variations sont possibles. D’après Google (page lue le 28${NBSP}décembre 2026), tout changement important peut faire bouger le classement pendant qu’il relit le site, et il faut parfois quelques semaines ou plus pour que les nouvelles adresses remplacent les anciennes. Google précise aussi que les redirections permanentes ne font pas perdre la valeur des liens reçus. Ce qui coûte cher, ce sont les pages supprimées ou les adresses qui ne mènent plus nulle part, et cela s’évite.`,
      },
      {
        question: `Peut-on changer de nom de domaine en même temps que de site${NBSP}?`,
        answer: `C’est possible, mais je le déconseille. Google (page lue le 28${NBSP}décembre 2026) recommande de ne pas tout changer à la fois, et prend justement l’exemple du nom de domaine et de la mise en page${NBSP}: l’un, puis l’autre. Je garde donc votre nom de domaine pendant la refonte. Si vous voulez vraiment en changer, on le prévoit à un autre moment.`,
      },
      {
        question: `Combien coûte une refonte de site internet en 2027${NBSP}?`,
        answer: `Le baromètre de ce site, relevé le 1er${NBSP}novembre 2026 auprès de 20${NBSP}sources françaises, donne des prix médians publiés de 1${NBSP}000 à 2${NBSP}000${NBSP}€ pour un site vitrine de 3 à 6${NBSP}pages, et de 2${NBSP}500 à 4${NBSP}600${NBSP}€ pour un site complet ou une boutique. Chez Léo Guillaume (Dibodev), un site vitrine sur mesure commence à 1${NBSP}500${NBSP}€ et un site sur modèle coûte 290${NBSP}€ une seule fois. La maintenance d’un site sur mesure est facultative, de 100 à 300${NBSP}€ par mois.`,
      },
      {
        question: `Je n’ai plus les accès à mon site. Est-ce bloquant${NBSP}?`,
        answer: `Pas pour le premier avis${NBSP}: le lien suffit. Pour la mise en ligne, il faut en revanche pouvoir régler le nom de domaine. On cherche donc d’abord chez qui il est enregistré et à quel nom, et vous demandez l’accès à cette société ou à votre ancien prestataire. Les textes et les photos visibles sur le site peuvent être repris depuis les pages, tant qu’elles sont en ligne et qu’ils sont à vous.`,
      },
      {
        question: `Mon site sera-t-il coupé pendant la refonte${NBSP}?`,
        answer: `L’ancien site reste en ligne pendant toute la construction, puisque le nouveau est préparé sur une adresse provisoire. Le jour de la mise en ligne, votre nom de domaine passe de l’un à l’autre${NBSP}: pendant ce passage, certains visiteurs peuvent encore voir l’ancien site quand d’autres voient déjà le nouveau.`,
      },
      {
        question: `Mon site est fait avec Wix, ou j’ai déjà une maquette. C’est la même chose${NBSP}?`,
        answer: `La méthode est proche, mais chaque cas a sa page. Un site Wix ne se déménage pas, il se refait ailleurs${NBSP}: la page «${NBSP}Quitter Wix et refaire son site${NBSP}» est en lien en bas de page. Si vous avez dessiné votre futur site avec une IA, je peux partir de cette maquette${NBSP}: la page «${NBSP}Maquette IA en vrai site${NBSP}» s’y trouve aussi. Les prix de départ sont les mêmes, et le lien de votre site actuel suffit pour commencer.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Site d’artisan ou de commerce, aides pour le financer, mises à jour de Google, être cité par ChatGPT${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre site',
    description: `Ajoutez ce qui vous gêne et ce que vous voulez garder. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est construit avant votre accord sur un prix.`,
    button: 'Envoyer le lien de mon site',
  },
  mobileContactBar: {
    text: `Votre site a vieilli${NBSP}?`,
    buttonLabel: 'Envoyer le lien',
  },
}
