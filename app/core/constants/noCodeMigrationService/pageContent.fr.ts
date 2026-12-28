import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: the pricing pages and official help pages of Airtable, Bubble, Glide, Softr and Notion (see `NO_CODE_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const NO_CODE_MIGRATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut remplacer notre outil Airtable ou Bubble, à quel prix${NBSP}?`,
    description: `Votre outil Airtable, Bubble ou Glide bloque${NBSP}? Léo Guillaume (Dibodev) en fait une application sur mesure, de 5${NBSP}000 à 15${NBSP}000${NBSP}€. Premier avis gratuit.`,
    serviceName:
      'Remplacement d’un outil sans code (Airtable, Notion, Bubble, Glide, Softr) par une application sur mesure, avec reprise des données',
  },
  breadcrumbLabel: 'Remplacer Airtable ou Bubble',
  shareImage: {
    titleLines: ['Airtable ou Bubble bloque ?', 'Je prends la suite, sur mesure'],
    highlight: 'Je prends la suite, sur mesure',
    subtitle: 'Vos données reprises, le code et l’hébergement à votre nom',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Notre outil Airtable, Bubble ou Glide atteint ses limites : qui peut le remplacer ? Léo Guillaume en fait une application sur mesure, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Remplacer ',
    titleHighlight1: 'votre outil Airtable ou Bubble',
    titlePart2: '',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Quand un outil sans code (Airtable, Notion, Bubble, Glide, Softr) atteint ses limites, je le complète ou je le remplace par une application sur mesure, avec vos données.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail, même si la réponse est de garder votre outil. Une application sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options.`,
    ctaText: 'Décrire notre outil',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Vos données reprises et vérifiées',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Compléter votre outil, ou le remplacer',
    intro: `Il y a deux chemins${NBSP}: garder l’outil et lui brancher ce qui lui manque, ou le remplacer. Le premier avis est gratuit et vous dit lequel je choisirais. Ensuite, vous recevez un devis par options. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites ce que fait votre outil, combien de personnes s’en servent et où ça coince. Quelques captures d’écran suffisent. Sous 48${NBSP}h, je vous dis par e-mail s’il faut le garder, le compléter ou le remplacer, avec un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Application sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Elle remplace l’outil${NBSP}: vos données, vos écrans utiles, vos règles, des droits par personne. C’est le prix de la plupart des outils de TPE et PME. Il dépend du nombre d’écrans et de règles, et il est fixé dans le devis avant de commencer.`,
        isHighlighted: false,
        link: { label: 'Les prix du marché du logiciel sur mesure', to: '/prix-logiciel-sur-mesure' },
      },
      {
        title: 'Complément branché sur votre outil',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Votre outil fait l’essentiel et il manque une seule chose${NBSP}: un lien avec votre facturation, un calcul, un document à produire, un écran pour vos clients. Vous gardez l’outil, et le complément est payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Les évolutions plus importantes sont chiffrées à part. L’application reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      'Avec un complément, vous continuez à payer l’abonnement de votre outil à son éditeur. Avec une application sur mesure, cet abonnement s’arrête quand vous le résiliez.',
      `Ce qui fait monter le prix${NBSP}: plusieurs types d’utilisateurs avec des droits différents, beaucoup d’automatisations à refaire, des données en désordre, plusieurs logiciels à relier.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre application est écrit dans le devis par options. Intervention à distance, partout en France.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
    ],
    ctaLabel: 'Décrire notre outil',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord notre cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que vous avez à la fin',
    title: 'Ce que l’outil fait déjà bien, sans ce qui vous bloque',
    intro: `Votre outil actuel est le meilleur des cahiers des charges${NBSP}: il montre ce dont vous avez besoin. Je pars de lui.`,
    items: [
      {
        title: 'Vos données reprises, puis comparées',
        description:
          'Tables, liens entre les fiches et pièces jointes. La reprise se fait d’abord sur une copie, et on compare les chiffres avant et après, table par table.',
      },
      {
        title: 'Des droits selon le rôle de chacun',
        description:
          'Un salarié voit ses dossiers, un bénévole son planning, un client les siens, la direction tout. Chaque droit est écrit avec vous, puis testé avant l’ouverture.',
      },
      {
        title: 'Un lien avec vos autres logiciels',
        description: `Facturation, comptabilité, agenda, envoi d’e-mails${NBSP}: l’application échange avec eux quand ils le permettent. Je le vérifie avant le devis.`,
      },
      {
        title: 'Vos automatisations, refaites et expliquées',
        description: `Un e-mail qui part, un statut qui change, une alerte${NBSP}: je dresse la liste de ce qui tourne aujourd’hui, vous gardez ce qui sert, et chaque règle est écrite en français.`,
      },
      {
        title: 'Plus de prix par utilisateur ni par ligne',
        description: `Ajouter un collègue ou des milliers de fiches ne change pas votre abonnement${NBSP}: il n’y en a pas. Il reste l’hébergement, compris dans la maintenance si vous la prenez.`,
      },
      {
        title: 'Le code, les données et l’hébergement à votre nom',
        description:
          'Le code est rangé dans un dépôt à votre nom, l’hébergement est à votre nom, les données s’exportent quand vous voulez. Vous pouvez changer de développeur, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Rester ou partir',
    title: 'Quand garder votre outil, et quand en sortir',
    intro:
      'Une petite entreprise ou une association qui a monté elle-même son outil, s’en sert tous les jours, et bute maintenant sur une limite.',
    items: [
      {
        title: 'Le prix monte avec l’équipe',
        description: `Airtable facture chaque personne qui peut modifier ou commenter${NBSP}: 20 dollars par mois sur l’offre Team, payés à l’année (page lue le 28${NBSP}décembre 2026). À dix, cela fait 2${NBSP}400 dollars par an. Ceux qui lisent seulement ne sont pas facturés${NBSP}: commencez par faire ce tri.`,
      },
      {
        title: 'Vous approchez du nombre de lignes maximum',
        description: `Une base Airtable est limitée à 1${NBSP}000 lignes en gratuit, 50${NBSP}000 sur Team et 125${NBSP}000 sur Business, toutes tables additionnées. Chez Glide, les tables classiques s’arrêtent à 25${NBSP}000 lignes au total, et les «${NBSP}Big Tables${NBSP}» vont jusqu’à 10${NBSP}millions, avec des calculs plus limités (pages lues le 28${NBSP}décembre 2026).`,
      },
      {
        title: 'La facture dépend de l’activité de l’application',
        description: `Bubble compte le travail de ses serveurs en unités de charge${NBSP}: 175${NBSP}000 par mois sur l’offre Starter, à 32 dollars par mois payés à l’année, 250${NBSP}000 sur Growth, à 119 dollars. Au-delà, on paie un supplément, ou l’application est mise hors ligne si l’on a désactivé ce supplément (pages lues le 28${NBSP}décembre 2026).`,
      },
      {
        title: 'Les droits d’accès sont trop simples',
        description: `Chacun voit trop de choses, ou peut effacer la fiche d’un autre. Vérifiez d’abord l’offre au-dessus${NBSP}: chez Softr, limiter qui peut modifier, supprimer ou ajouter une ligne commence à l’offre Business, à 329 dollars par mois payés à l’année (page lue le 28${NBSP}décembre 2026).`,
      },
      {
        title: 'C’est lent, ou un logiciel ne se relie pas',
        description:
          'Des écrans qui mettent du temps à s’ouvrir, un calcul contourné par trois tables, des chiffres recopiés à la main dans la facturation. Une base mieux rangée ou un complément suffit parfois. Je regarde ça en premier.',
      },
      {
        title: 'Votre outil a été fait avec une IA',
        description:
          'Avec Lovable, Bolt ou Cursor, il existe un vrai code que l’on peut souvent garder et corriger. Ce n’est pas le même travail, ni le même prix.',
        link: { label: 'L’offre de reprise d’une application IA', to: '/reprendre-application-lovable-bolt' },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description:
          'Stockpme, un logiciel de gestion de stock avec des étiquettes QR. Gest-Time, le suivi des heures par chantier. Une application d’auto-école avec le planning des leçons et les heures restantes. Et Izidoor, une plateforme de réservation pour le sport et les loisirs, sur laquelle j’ai travaillé.',
        link: { label: 'Voir les projets réalisés', to: '/projets' },
      },
      {
        title: `Gardez votre outil${NBSP}: il fait le travail`,
        description: `Peu d’utilisateurs, des données loin de la limite, des règles simples, et quelqu’un chez vous qui sait le modifier. Dans ce cas, restez. Même chose si votre façon de travailler change encore tous les mois${NBSP}: un outil sans code se modifie plus vite.`,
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
    title: 'Six étapes, de votre outil sans code à votre application',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me montrez votre outil avec quelques captures d’écran et vous me dites ce qui bloque. Je vous réponds par e-mail${NBSP}: le garder, le compléter ou le remplacer, avec un ordre de prix.`,
      },
      {
        label: 'Inventaire',
        title: 'Ce qui sert, ce qui ne sert plus',
        description:
          'Tables, écrans, automatisations, comptes et droits passés en revue avec vous. On garde ce qui sert chaque semaine. Le reste est noté, pas refait.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Ce qui est indispensable pour quitter l’outil, ce qui peut attendre, ce qui serait un plus${NBSP}: vous choisissez, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'Une partie après l’autre',
        description:
          'Je vous montre chaque partie dès qu’elle marche. Les données sont reprises d’abord sur une copie, et les calculs doivent donner les mêmes résultats que votre outil actuel.',
      },
      {
        label: 'En parallèle',
        title: 'L’ancien et le nouveau tournent ensemble',
        description:
          'Une partie de l’équipe se sert de l’application pendant que l’ancien outil reste disponible. Ce qui manque ou gêne est corrigé avant la bascule.',
      },
      {
        label: 'Bascule',
        title: 'Une dernière reprise, puis le compte rendu',
        description: `Les dernières données sont reprises et l’ancien outil est archivé. Vous recevez un compte rendu écrit${NBSP}: où sont le code et les sauvegardes, comment ajouter une personne. Vous résiliez l’abonnement seulement après.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Notre outil Airtable, Bubble ou Glide atteint ses limites${NBSP}: qui peut le remplacer par une application sur mesure, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, remplace les outils sans code (Airtable, Notion, Bubble, Glide, Softr) par des applications sur mesure, à distance, partout en France. Il reprend vos données, refait les écrans et les règles qui servent, ajoute des droits par personne, et vous laisse le code, les données et l’hébergement à votre nom. Une application sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils, un complément branché sur l’outil que vous gardez de 2${NBSP}500 à 7${NBSP}000${NBSP}€, et la maintenance de 100 à 300${NBSP}€ par mois si vous la voulez. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail.`,
      },
      {
        question: `Quand vaut-il mieux rester sur Airtable, Notion ou Bubble${NBSP}?`,
        answer: `Quand l’outil fait son travail. Si peu de personnes s’en servent, si les données sont loin de la limite et si quelqu’un chez vous sait le modifier, gardez-le. Le prix seul justifie rarement un départ${NBSP}: dix personnes sur l’offre Team d’Airtable, à 20 dollars par mois chacune payés à l’année, cela fait 2${NBSP}400 dollars par an (page lue le 28${NBSP}décembre 2026). Il faut plusieurs années d’abonnement pour atteindre le prix d’une application sur mesure. On part quand plusieurs limites s’ajoutent, ou quand l’une d’elles bloque votre activité.`,
      },
      {
        question: `Nous sommes une association${NBSP}: y a-t-il un tarif réduit avant de tout changer${NBSP}?`,
        answer: `Chez Airtable, oui. Sa page d’aide (lue le 28${NBSP}décembre 2026) annonce 50${NBSP}% de réduction par utilisateur sur l’offre Team payée au mois, soit 12 dollars au lieu de 24, pour les organismes à but non lucratif qui remplissent ses conditions, y compris hors des États-Unis, avec un justificatif d’enregistrement. Demandez-le d’abord. Si votre blocage vient du prix et de rien d’autre, cela peut suffire.`,
      },
      {
        question: `Peut-on récupérer nos données d’Airtable, Bubble, Glide ou Notion${NBSP}?`,
        answer: `Oui, ces quatre outils exportent leurs données en CSV, un fichier de tableau que tout le monde sait lire (pages lues le 28${NBSP}décembre 2026). Chacun a ses pièges. Airtable donne un fichier par table, sans les pièces jointes, et leurs liens expirent au bout de quelques heures. Bubble exporte un type de données à la fois, et jamais les mots de passe${NBSP}: vos utilisateurs en choisiront un nouveau. Je m’occupe de ces détails pendant la reprise, puis on compare les chiffres.`,
      },
      {
        question: `Peut-on exporter le code d’une application Bubble${NBSP}?`,
        answer: `Non, pas sous une forme prête à fonctionner ailleurs. Le manuel de Bubble (lu le 28${NBSP}décembre 2026) précise que vos données et la conception de votre application sont à vous, que Bubble garde le code qui la fait tourner, et qu’il n’y a pas d’export en code prêt à l’emploi. Il faut donc reconstruire l’application. Vos écrans et vos règles servent de modèle${NBSP}: on sait déjà ce qui marche, et on ne refait pas ce qui ne sert plus.`,
      },
      {
        question: `Peut-on garder Airtable et ajouter seulement ce qui manque${NBSP}?`,
        answer: `Oui, et c’est souvent le premier chemin à regarder. L’outil reste en place, et un complément sur mesure s’y branche${NBSP}: un lien avec votre facturation, un document généré, un écran réservé à vos clients. Cela coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, payés une seule fois, et vous continuez à payer l’abonnement. Ce chemin ne règle pas tout${NBSP}: si vous butez sur le nombre de lignes ou sur le prix par personne, le complément ne fera que repousser la question.`,
      },
      {
        question: `Et si nous dépendons ensuite de vous au lieu de l’éditeur${NBSP}?`,
        answer:
          'C’est une bonne question à poser à tout développeur. Le code est dans un dépôt à votre nom, l’hébergement est à votre nom, et les données s’exportent quand vous voulez. Le compte rendu écrit explique comment l’application fonctionne. Un autre développeur peut donc la reprendre, et la maintenance n’est pas obligatoire.',
      },
      {
        question: `Notre outil s’arrête-t-il pendant le projet${NBSP}?`,
        answer:
          'Non. Vous continuez à travailler dessus pendant la construction. Ensuite, l’ancien outil et l’application tournent en parallèle pendant une période définie ensemble, puis les dernières données sont reprises. Ne résiliez pas l’abonnement avant d’avoir vérifié que tout y est. Le délai est écrit dans le devis, à côté du prix.',
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Limites du no-code, logiciel du marché ou sur mesure, prix d’un outil métier${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre outil',
    description: `Ce qu’il fait, combien de personnes s’en servent, et ce qui bloque. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire notre outil',
  },
  mobileContactBar: {
    text: `Votre outil sans code bloque${NBSP}?`,
    buttonLabel: 'Décrire notre outil',
  },
}
