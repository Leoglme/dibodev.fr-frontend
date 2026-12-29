import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Prices read on 6 December 2026 in the site's own pages (pricing page, llms.txt); no outside legal or publisher fact is stated.
export const BUSINESS_DASHBOARD_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut me créer un tableau de bord avec mes logiciels${NBSP}?`,
    description: `Vos chiffres sont dans la caisse, la comptabilité, la paie et le planning${NBSP}? Léo Guillaume (Dibodev) les regroupe dans un tableau de bord sur mesure, à distance.`,
    serviceName: 'Tableau de bord sur mesure qui regroupe les chiffres de plusieurs logiciels',
  },
  breadcrumbLabel: 'Tableau de bord sur mesure',
  shareImage: {
    titleLines: ['Vos chiffres sont dans 4 logiciels ?', 'Je les regroupe'],
    highlight: 'Je les regroupe',
    subtitle: 'Caisse, facturation, comptabilité, paie, planning : un seul tableau de bord',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Vos chiffres sont dans plusieurs logiciels ? Je les regroupe dans un tableau de bord sur mesure, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Qui peut regrouper les chiffres de tous vos logiciels${NBSP}? `,
    titleHighlight1: 'Je crée votre tableau de bord',
    titlePart2: ' sur mesure',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je travaille à distance partout en France. Je crée des tableaux de bord en ligne qui vont chercher tout seuls les chiffres de vos logiciels (caisse ou facturation, comptabilité, paie, planning), les rangent par établissement ou par activité et les comparent au mois dernier, à l’an dernier et à votre budget. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; un tableau de bord qui lit un ou deux logiciels coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Demander un premier avis',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Vous gardez vos logiciels',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend du nombre de logiciels et de ce qu’ils laissent lire',
    intro: `Je ne peux pas chiffrer un tableau de bord sans savoir d’où viennent vos chiffres${NBSP}: tout dépend de ce que chaque logiciel laisse lire. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’écrivez le nom de vos logiciels et les chiffres que vous recopiez aujourd’hui. Sous 48${NBSP}h, je vous dis par e-mail ce que chaque logiciel laisse lire, ce qui restera à exporter à la main, et si l’écran de statistiques que vous avez déjà ne suffit pas. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Tableau de bord branché sur un ou deux logiciels',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `C’est le prix d’un complément branché sur des logiciels existants. Par exemple, la facturation et la comptabilité réunies sur un écran${NBSP}: chiffre d’affaires, marge, trésorerie et factures en retard, comparés au mois dernier et à l’an dernier. Payé une seule fois, en plus de vos abonnements actuels.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
      {
        title: 'Outil de pilotage sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand les chiffres viennent de plusieurs logiciels et de plusieurs établissements${NBSP}: droits d’accès par personne, comparaison au budget, historique, alertes. C’est le prix d’une application métier, un logiciel de gestion sur mesure, pour la plupart des TPE et PME.`,
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
    ],
    notes: [
      `Si un tableur bien tenu ou l’écran de statistiques de votre logiciel suffit, je vous le dis au premier avis${NBSP}: vous n’avez rien à me commander.`,
      `Maintenance ensuite, si vous le souhaitez${NBSP}: de 100 à 300${NBSP}€ par mois.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre tableau de bord est écrit dans le devis par options, après avoir vu vos logiciels.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Demander un premier avis',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: `Vous ressaisissez d’un logiciel à l’autre${NBSP}? Relier deux logiciels`,
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque projet',
    title: 'Ce qui ne change pas, quels que soient vos logiciels',
    intro: 'Un tableau de bord ne sert que si on peut croire ses chiffres. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est développé avant votre accord',
        description:
          'Le premier avis et l’état des lieux sont une lecture. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Le tableau de bord lit, il n’écrit rien',
        description:
          'Vos logiciels ne changent pas. Votre équipe continue de saisir là où elle saisit aujourd’hui, et le tableau de bord se contente de lire.',
      },
      {
        title: 'Chaque chiffre a une définition écrite',
        description: `Ce que vous appelez marge, la période, hors taxes ou non, le logiciel qui fait foi${NBSP}: c’est écrit avant de développer, pour que tout le monde lise la même chose.`,
      },
      {
        title: 'Contrôle sur un mois déjà clos',
        description:
          'Avant la mise en service, le tableau de bord est comparé à vos chiffres d’un mois terminé. Il s’ouvre à votre équipe quand les deux tombent juste.',
      },
      {
        title: 'Les accès et le code restent à vous',
        description:
          'Les clés d’accès à vos logiciels sont créées à votre nom, le code est rangé dans un dépôt à votre nom, et vous décidez qui voit quoi. Vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
      {
        title: 'Compte rendu écrit',
        description:
          'D’où vient chaque chiffre, comment il est calculé, quand il est mis à jour et quoi faire si un logiciel ne répond plus, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite ou moyenne entreprise dont les chiffres dorment dans trois ou quatre logiciels, et où quelqu’un les recopie à la main pour les voir ensemble.',
    items: [
      {
        title: 'Le lundi matin passe à recopier des chiffres',
        description:
          'Quelqu’un ouvre la caisse ou la facturation, la comptabilité, la paie et le planning, et recopie des chiffres dans un tableur. Le tableau arrive tard, avec des erreurs, et ne se compare ni au budget ni à l’an dernier. C’est ce tableur que je remplace.',
      },
      {
        title: 'Plusieurs établissements, un total à refaire chaque semaine',
        description:
          'Trois boutiques, deux agences, plusieurs chantiers. Chacun a ses chiffres, et le total n’existe que dans le fichier de quelqu’un. Le tableau de bord range tout par établissement ou par activité, et fait le total seul.',
      },
      {
        title: 'Heures, masse salariale et chiffre d’affaires côte à côte',
        description:
          'Le planning dit combien d’heures ont été travaillées, la paie ce qu’elles ont coûté, la facturation ce qu’elles ont rapporté. Mis sur le même écran, ces trois chiffres montrent la part de la masse salariale dans votre chiffre d’affaires, semaine après semaine.',
      },
      {
        title: 'Trésorerie et retards de paiement',
        description:
          'Le solde attendu en fin de mois et les factures qui tardent à être payées sont dans la facturation et la comptabilité. Personne ne les regarde ensemble. Le tableau de bord les met en face, avec la liste des clients en retard.',
      },
      {
        title: 'Vos chiffres arrivent dans des fichiers Excel',
        description: `Un export de la comptabilité, un suivi des ventes, un relevé d’heures${NBSP}: chaque mois, quelqu’un ouvre les fichiers et refait les mêmes graphiques. Vous déposez le nouveau fichier, et le tableau de bord met les graphiques à jour.`,
        link: {
          label: `Avec Microsoft${NBSP}365${NBSP}: une application Power Apps`,
          to: '/developpeur-power-apps-freelance',
        },
      },
      {
        title: 'Déjà fait pour un cabinet d’expertise comptable',
        description: `Chez Kodeva, entre 2020 et 2022, j’ai travaillé sur une application Power Apps pour Initia et Prolib, un cabinet rennais${NBSP}: des graphiques sur la comptabilité et les chiffres du cabinet, construits à partir de leurs fichiers.`,
      },
      {
        title: 'Ce que j’ai déjà construit',
        description:
          'Gest-Time suit le temps de travail, avec des feuilles de temps, les heures par chantier et un reporting en temps réel. Stockpme suit les mouvements d’inventaire et en tire des statistiques. J’ai travaillé sur Izidoor, un logiciel de réservation dont le back-office gère le planning, les paiements et la facturation, adopté par une trentaine de structures. Trois applications métier que j’ai créées sont toujours en production chez des TPE et PME.',
      },
      {
        title: `Pas besoin de moi${NBSP}: un seul logiciel, une ou deux personnes`,
        description:
          'Si toute votre activité tient dans un seul logiciel, son écran de statistiques suffit souvent. Un tableur bien tenu aussi, quand le remplir ne prend que quelques minutes. Je vous le dis au premier avis.',
        isOutOfScope: true,
      },
      {
        title: `Pas possible${NBSP}: un logiciel sans API ni export`,
        description:
          'Si un logiciel n’a ni API ni export, on ne peut lire que ce que vous exportez vous-même à la main. Le tableau de bord peut accepter ce fichier, mais cette partie restera manuelle, et je vous le dis avant.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: les grands groupes ni la tenue des comptes`,
        description: `Un grand groupe qui a déjà une équipe de contrôle de gestion et un outil d’analyse en place n’a pas besoin de moi. Et le tableau de bord montre des chiffres de gestion${NBSP}: il ne remplace ni votre expert-comptable, ni la liasse fiscale.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message au premier tableau de bord',
    intro: 'Vous pouvez vous arrêter après chaque étape. Vos logiciels continuent de tourner comme avant.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’écrivez le nom de vos logiciels et les chiffres que vous suivez. Je lis ce que leurs éditeurs publient et je vous réponds par e-mail${NBSP}: ce qui peut se lire tout seul, ce qui restera manuel, et si un outil que vous avez déjà suffit.`,
      },
      {
        label: 'État des lieux',
        title: 'Vos chiffres d’aujourd’hui, et ce qu’ils veulent dire',
        description: `Vous me montrez le tableur actuel. On écrit ensemble la définition de chaque chiffre${NBSP}: ce que vous appelez marge, la période, hors taxes ou non, le logiciel qui fait foi.`,
      },
      {
        label: 'Devis',
        title: 'Les chiffres qui comptent d’abord',
        description:
          'Un tableau de bord qui lit un ou deux logiciels, ou un outil de pilotage avec plusieurs établissements et le budget. Chaque option a son prix, et vous choisissez.',
      },
      {
        label: 'Mise en route',
        title: 'Contrôle sur un mois clos, puis en ligne',
        description:
          'Le tableau de bord est comparé à un mois déjà terminé. Quand les chiffres tombent juste, il s’ouvre sur ordinateur et sur téléphone, et vous recevez un compte rendu écrit.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut me créer un tableau de bord qui regroupe les chiffres de mes logiciels${NBSP}?`,
        answer: `Un développeur qui sait lire ce que chacun de vos logiciels laisse sortir, puis ranger ces chiffres sur un seul écran. Je suis Léo Guillaume (Dibodev), développeur freelance près de Rennes, et je le fais à distance, partout en France, pour les TPE et PME. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Un tableau de bord qui lit un ou deux logiciels coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, un outil de pilotage qui en lit plusieurs, pour plusieurs établissements, de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options.`,
      },
      {
        question: `Comment un tableau de bord récupère-t-il les chiffres de plusieurs logiciels${NBSP}?`,
        answer: `Il y a trois cas. Le premier${NBSP}: le logiciel a une API, c’est-à-dire une porte prévue par l’éditeur pour qu’un autre programme lise les données sans passer par l’écran${NBSP}; le tableau de bord va alors chercher les chiffres tout seul, chaque nuit ou chaque heure. Le deuxième${NBSP}: le logiciel sait produire un export automatique, un fichier envoyé ou déposé à heure fixe, que le tableau de bord lit dès qu’il arrive. Le troisième${NBSP}: le logiciel n’a ni l’un ni l’autre, et quelqu’un dépose l’export à la main. Je vous dis au premier avis dans quel cas est chacun de vos logiciels.`,
      },
      {
        question: `Combien coûte un tableau de bord sur mesure pour une PME${NBSP}?`,
        answer: `Ça dépend du nombre de logiciels à lire et de ce qu’ils permettent, et je ne le sais qu’après les avoir vus. Le premier avis est gratuit. Pour vous situer, voici les prix affichés sur ce site${NBSP}: de 2${NBSP}500 à 7${NBSP}000${NBSP}€, payés une seule fois, pour un tableau de bord branché sur un ou deux logiciels, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour un outil de pilotage avec plusieurs sources, plusieurs établissements, des droits d’accès et le budget, puis de 100 à 300${NBSP}€ par mois de maintenance si vous la voulez. Votre prix est écrit dans un devis par options, avant tout développement.`,
      },
      {
        question: `Faut-il un tableau de bord sur mesure, ou un tableur suffit-il${NBSP}?`,
        answer: `Souvent, un tableur suffit. Si vous n’avez qu’un logiciel, son écran de statistiques donne déjà l’essentiel, et je vous le dis. Des outils d’analyse comme Excel, Power BI ou Looker Studio sont aussi des options${NBSP}; avec chacun, la question reste la même${NBSP}: comment les chiffres y arrivent, et qui les met à jour. Le sur mesure vaut la peine quand quelqu’un passe des heures chaque semaine à recopier, quand il faut additionner plusieurs établissements, ou quand chacun ne doit voir que ses propres chiffres.`,
      },
      {
        question: `Peut-on comparer les chiffres au budget et à l’année dernière${NBSP}?`,
        answer: `Oui. Le budget est saisi une fois, ou repris de votre tableur actuel, et le tableau de bord le met en face du réel, mois par mois. Pour l’année dernière, tout dépend de ce que vos logiciels ont gardé${NBSP}: s’ils conservent les ventes des années passées, on les reprend au démarrage${NBSP}; sinon, l’historique commence le jour de la mise en route et se construit ensuite tout seul.`,
      },
      {
        question: `Peut-on consulter le tableau de bord sur son téléphone${NBSP}?`,
        answer: `Oui. Le tableau de bord est une page web protégée par un identifiant, qui s’ouvre sur ordinateur comme sur téléphone, sans application à installer. Chaque personne a son compte, et vous choisissez ce qu’elle voit${NBSP}: tous les établissements, ou seulement le sien.`,
      },
      {
        question: `Mon logiciel n’a pas d’API${NBSP}: un tableau de bord est-il possible quand même${NBSP}?`,
        answer: `Souvent, oui, par un export. Cherchez dans les réglages ou dans l’aide de votre logiciel les mots «${NBSP}export${NBSP}», «${NBSP}API${NBSP}» ou «${NBSP}intégrations${NBSP}», et regardez si votre formule d’abonnement y donne droit. Si le logiciel sait envoyer un export à heure fixe, le tableau de bord le lit tout seul. S’il ne sait l’exporter qu’à la main, cette partie restera manuelle${NBSP}: je vous le dis avant, et vous décidez si elle vaut la peine.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour un tableau de bord, tout se fait avec des accès créés à votre nom.`,
      },
      {
        question: `Quelle différence avec relier deux logiciels entre eux${NBSP}?`,
        answer: `Relier deux logiciels sert à ne plus ressaisir${NBSP}: une vente entrée dans l’un arrive seule dans l’autre. Le tableau de bord, lui, ne modifie rien dans vos logiciels${NBSP}: il lit les chiffres qui dorment dans plusieurs d’entre eux et les montre au même endroit. Si vous avez les deux problèmes, je vous dis au premier avis par lequel commencer. La page «${NBSP}Relier deux logiciels${NBSP}» de ce site détaille le premier.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Quitter le tableur, suivre les heures, logiciel du marché ou sur mesure, prix d’un logiciel${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Écrivez-moi le nom de vos logiciels et les chiffres que vous suivez',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est développé avant votre accord sur un prix.`,
    button: 'Demander un premier avis',
  },
  mobileContactBar: {
    text: `Des chiffres dans plusieurs logiciels${NBSP}?`,
    buttonLabel: 'Demander un premier avis',
  },
}
