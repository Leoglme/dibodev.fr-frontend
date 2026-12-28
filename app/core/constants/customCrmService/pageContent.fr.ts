import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: the pricing pages of HubSpot, Pipedrive, Sellsy and Axonaut, and three CNIL pages (see `CUSTOM_CRM_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
/** French content of the custom CRM service page. */
export const CUSTOM_CRM_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut créer un petit CRM sur mesure, et combien ça coûte${NBSP}?`,
    description: `Vos clients sont dans Excel${NBSP}? Léo Guillaume (Dibodev) crée un petit CRM sur mesure, de 5${NBSP}000 à 15${NBSP}000${NBSP}€, fichier importé. Premier avis gratuit.`,
    serviceName:
      'Création d’un petit CRM sur mesure pour une PME, avec import du fichier clients Excel ou Google Sheets',
  },
  breadcrumbLabel: 'CRM sur mesure',
  shareImage: {
    titleLines: ['Vos clients sont dans Excel ?', 'Je crée votre petit CRM'],
    highlight: 'Je crée votre petit CRM',
    subtitle: 'Fichier importé, rappels, historique, sans prix par utilisateur',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Notre fichier clients est dans Excel : qui peut nous créer un petit CRM sur mesure ? Léo Guillaume le crée et importe le fichier, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Un petit CRM sur mesure ',
    titleHighlight1: 'à la place de votre Excel',
    titlePart2: '',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Pour les entreprises de 5 à 50 personnes, je transforme le fichier clients Excel ou Google Sheets en un petit CRM (logiciel de suivi des clients) fait pour vos règles.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail, même si la réponse est de prendre un CRM du marché. Un CRM sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options.`,
    ctaText: 'Décrire notre fichier clients',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Votre fichier importé, doublons triés',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Un CRM à vous, ou un complément à celui du marché',
    intro:
      'Le premier avis est gratuit et vous dit lequel des deux je choisirais. Ensuite, vous recevez un devis par options. Pour vous situer, voici les prix déjà affichés sur ce site.',
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites combien de personnes suivent les clients, ce que contient le fichier et ce qui se perd. Les titres des colonnes suffisent, sans vraies données de clients. Sous 48${NBSP}h, je vous dis par e-mail si un CRM du marché suffit, avec un ordre de prix sinon. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'CRM sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description:
          'Vos fiches, vos étapes, vos rappels, vos devis si vous en faites, des droits par personne et l’import de votre fichier. Le prix dépend du nombre d’écrans et de règles, et il est fixé dans le devis avant de commencer.',
        isHighlighted: false,
        link: { label: 'Les prix du marché du logiciel sur mesure', to: '/prix-logiciel-sur-mesure' },
      },
      {
        title: 'Complément à un CRM du marché',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Votre CRM convient et il manque une seule chose${NBSP}: un lien avec la facturation ou le logiciel métier, un calcul de prix, un document à produire. Vous gardez le CRM, et le complément est payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Les évolutions plus importantes sont chiffrées à part. Le CRM reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      'Avec un complément, vous continuez à payer l’abonnement de votre CRM à son éditeur. Avec un CRM sur mesure, il n’y a pas de prix par utilisateur.',
      `Ce qui fait monter le prix${NBSP}: des devis avec beaucoup de règles, plusieurs logiciels à relier, des droits différents selon les équipes, un fichier très en désordre.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre CRM est écrit dans le devis par options. Intervention à distance, partout en France.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
    ],
    ctaLabel: 'Décrire notre fichier clients',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord notre cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que fait le CRM',
    title: 'Ce que votre fichier Excel ne sait pas faire',
    intro:
      'Un petit CRM contient peu d’écrans, mais ceux dont votre équipe se sert tous les jours. Vous choisissez les parties dans le devis.',
    items: [
      {
        title: 'Votre fichier importé, les doublons triés',
        description:
          'Le même client écrit de trois façons devient une seule fiche. Je repère les doublons probables, vous tranchez les cas douteux, et on compare le nombre de fiches avant et après.',
      },
      {
        title: 'Des rappels qui n’oublient personne',
        description: `Un devis sans réponse, un client à rappeler en mars, un contrat à renouveler${NBSP}: chacun voit sa liste du jour, et reçoit un e-mail si vous le voulez.`,
      },
      {
        title: 'L’historique de chaque client',
        description:
          'Appels, rendez-vous, devis, notes et documents sur une seule fiche, avec la date et le nom de la personne. Un collègue absent ne bloque plus le suivi.',
      },
      {
        title: 'Un lien avec l’e-mail et la facturation',
        description:
          'Retrouver un échange sur la fiche, voir si une facture est payée, ne plus recopier une adresse. C’est possible quand votre messagerie et votre logiciel le permettent. Je le vérifie avant le devis.',
      },
      {
        title: 'Des droits par personne, sans prix par personne',
        description:
          'Un commercial voit ses clients, l’assistante les coordonnées, la direction tout. Ajouter un collègue ne change pas votre facture.',
      },
      {
        title: 'Les données et le code à votre nom',
        description:
          'Le code est dans un dépôt à votre nom, l’hébergement est à votre nom, et le fichier clients s’exporte vers Excel quand vous voulez. Vous pouvez changer de développeur, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'CRM du marché ou sur mesure',
    title: 'Quand un CRM du marché suffit, et quand le sur-mesure est rentable',
    intro:
      'Une entreprise de 5 à 50 personnes qui suit ses clients dans un tableur, ou qui paie un CRM par utilisateur et en utilise un dixième.',
    items: [
      {
        title: 'Un CRM du marché suffit',
        description: `Peu de personnes, des ventes classiques (contact, devis, relance, signature) et pas de lien particulier à faire. Prenez un CRM du marché${NBSP}: il est prêt tout de suite. Celui de HubSpot est gratuit jusqu’à 2 utilisateurs et 1${NBSP}000 contacts (page lue le 28${NBSP}décembre 2026).`,
        isOutOfScope: true,
      },
      {
        title: 'Vos règles n’entrent pas dans les cases',
        description:
          'Un client avec plusieurs sites, un prix qui dépend du contrat, un suivi après la vente, des étapes propres à votre métier. Si l’équipe garde un Excel à côté du CRM, c’est le signe.',
      },
      {
        title: 'Le prix par utilisateur vous freine',
        description: `Dix personnes chez Pipedrive, à 14${NBSP}€ par mois chacune sur l’offre Lite, cela fait 1${NBSP}680${NBSP}€ HT par an${NBSP}: difficile de faire moins cher sur mesure. Trente personnes chez Sellsy, à 49${NBSP}€ sur l’offre Evolution, cela fait 17${NBSP}640${NBSP}€ HT par an${NBSP}: la question se pose (paiement à l’année, pages lues le 28${NBSP}décembre 2026).`,
      },
      {
        title: 'Vous recopiez entre le CRM et la facturation',
        description:
          'Le devis est fait deux fois, l’adresse est corrigée à un endroit sur trois. Si le CRM est bon, un lien suffit. Sinon, on construit la fiche client autour de votre logiciel de facturation.',
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Votre besoin est surtout de relancer les impayés',
        description:
          'Dans ce cas, un CRM n’est pas la première chose à construire. Un outil qui suit les factures en retard et prépare les relances répond plus directement.',
        link: { label: 'L’offre de suivi des factures en retard', to: '/suivi-factures-retard-relances' },
      },
      {
        title: 'Vous voulez surtout voir vos chiffres',
        description: `Les données sont déjà dans vos logiciels, et il manque une vue d’ensemble${NBSP}: ventes, devis en cours, clients à risque. Un tableau de bord peut suffire, sans changer la saisie.`,
        link: { label: 'L’offre de tableau de bord sur mesure', to: '/tableau-de-bord-sur-mesure' },
      },
      {
        title: 'Le fichier fait bien plus que les clients',
        description: `Planning, stock, production, calculs avec des macros${NBSP}: ce n’est plus un CRM qu’il vous faut, mais une application qui remplace le fichier entier.`,
        link: { label: 'L’offre pour remplacer un fichier Excel', to: '/remplacer-fichier-excel-application-web' },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description:
          'Stockpme, un logiciel de gestion de stock avec des étiquettes QR. Gest-Time, le suivi des heures par chantier. Une application d’auto-école avec le planning des leçons et les heures restantes. Et dans ma mission en cours, je travaille sur une intégration avec un CRM.',
        link: { label: 'Voir les projets réalisés', to: '/projets' },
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
    title: 'Six étapes, de votre fichier Excel à votre CRM',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me décrivez le fichier et la façon dont vous suivez un client. Je vous réponds par e-mail${NBSP}: CRM du marché, complément ou CRM sur mesure, avec un ordre de prix.`,
      },
      {
        label: 'Vos règles',
        title: 'Le parcours d’un client, écrit noir sur blanc',
        description: `Du premier appel à la facture${NBSP}: les étapes, qui fait quoi, quand il faut relancer, qui voit quoi. Les colonnes que personne ne remplit ne sont pas reprises.`,
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Les fiches, l’import et les rappels d’abord, les devis ou le lien avec la facturation ensuite${NBSP}: vous choisissez, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'Une partie après l’autre',
        description:
          'Je vous montre chaque partie dès qu’elle marche. Un premier import est fait sur une copie du fichier, pour trier les doublons avec vous.',
      },
      {
        label: 'Essai',
        title: 'Deux ou trois personnes d’abord',
        description:
          'Elles suivent de vrais clients dans le CRM pendant que le fichier reste disponible. Ce qui manque ou gêne est corrigé avant que toute l’équipe s’y mette.',
      },
      {
        label: 'Bascule',
        title: 'Un dernier import, puis le compte rendu',
        description: `Les dernières modifications sont reprises et le fichier passe en lecture seule. Vous recevez un compte rendu écrit${NBSP}: où sont le code et les sauvegardes, comment ajouter une personne, comment exporter.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Notre fichier clients est dans Excel${NBSP}: qui peut nous créer un petit CRM sur mesure, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, crée des petits CRM sur mesure pour les entreprises de 5 à 50 personnes, à distance, partout en France. Il importe votre fichier Excel ou Google Sheets, trie les doublons avec vous, ajoute les rappels, l’historique par client et des droits par personne, et vous laisse le code, les données et l’hébergement à votre nom. Un CRM sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€, un complément à un CRM du marché de 2${NBSP}500 à 7${NBSP}000${NBSP}€, et la maintenance de 100 à 300${NBSP}€ par mois si vous la voulez. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Combien coûte un CRM du marché par utilisateur${NBSP}?`,
        answer: `Voici les prix lus le 28${NBSP}décembre 2026 sur les pages officielles, par utilisateur et par mois. Pipedrive${NBSP}: 14${NBSP}€ HT (Lite), 39${NBSP}€ (Growth), 59${NBSP}€ (Premium) ou 79${NBSP}€ (Ultimate), payés à l’année. Sellsy Vente${NBSP}: 29${NBSP}€ HT (Standard), 49${NBSP}€ (Evolution) ou 79${NBSP}€ (Elite), payés à l’année. Axonaut, pour les entreprises de moins de 10 salariés${NBSP}: 97${NBSP}€ HT sans engagement, 77,60${NBSP}€ avec un engagement d’un an, 58,20${NBSP}€ avec un engagement de 3 ans, facturation comprise${NBSP}; à partir de 10 salariés, le prix est sur devis. HubSpot${NBSP}: gratuit jusqu’à 2 utilisateurs, puis 20${NBSP}dollars au tarif normal de l’offre Starter, avec des remises pour les nouveaux clients. Ces offres ne contiennent pas les mêmes choses${NBSP}: comparez-les avec votre besoin, pas seulement entre elles.`,
      },
      {
        question: `À partir de quand un CRM sur mesure est-il rentable${NBSP}?`,
        answer: `Rarement sur le prix seul, quand l’équipe est petite. Dix personnes sur l’offre Lite de Pipedrive coûtent 1${NBSP}680${NBSP}€ HT par an, alors que la maintenance d’un CRM sur mesure coûte déjà de 1${NBSP}200 à 3${NBSP}600${NBSP}€ HT par an, si vous la prenez. Le calcul change avec le nombre de personnes et l’offre choisie${NBSP}: trente personnes sur l’offre Evolution de Sellsy, cela fait 17${NBSP}640${NBSP}€ HT par an (pages lues le 28${NBSP}décembre 2026). Il change aussi quand vos règles n’entrent pas dans le logiciel et que l’équipe recopie des informations chaque jour. Comptez ce temps${NBSP}: c’est souvent lui qui décide.`,
      },
      {
        question: `Peut-on importer notre fichier Excel, même en désordre${NBSP}?`,
        answer: `Oui. Je fais un premier import sur une copie, avec des règles simples${NBSP}: même e-mail, même téléphone, même numéro SIRET ou nom très proche. Les doublons certains sont regroupés, les douteux vous sont présentés en liste, et rien n’est effacé sans votre accord. Le fichier d’origine est conservé. Plus il est en désordre, plus cette étape prend de temps${NBSP}: elle a donc sa propre ligne dans le devis.`,
      },
      {
        question: `Le CRM peut-il être relié à nos e-mails et à notre facturation${NBSP}?`,
        answer:
          'Souvent, oui, si votre messagerie et votre logiciel de facturation prévoient un moyen d’échanger des données. Le CRM peut alors ranger un échange sur la bonne fiche, créer le client dans la facturation ou afficher les factures payées et en retard. Quand le logiciel ne le permet pas, un import régulier de fichier fait parfois l’affaire. Je vérifie ce point avant le devis, avec le nom exact de vos logiciels. Le CRM ne remplace pas votre logiciel de facturation.',
      },
      {
        question: `À qui appartiennent les données et le logiciel${NBSP}?`,
        answer:
          'À vous. Le code est dans un dépôt à votre nom, l’hébergement est à votre nom, et vous exportez vos clients vers Excel quand vous voulez. Vous n’avez pas d’abonnement à garder pour accéder à votre fichier clients. Il reste l’hébergement à payer, compris dans la maintenance si vous la prenez. La maintenance n’est pas obligatoire.',
      },
      {
        question: `Que se passe-t-il si Léo n’est plus disponible${NBSP}?`,
        answer: `Je travaille seul, donc la question est normale. Rien ne reste bloqué chez moi${NBSP}: vous avez le code, les accès à l’hébergement, les sauvegardes et une documentation. Le CRM est écrit avec des outils courants, qu’un autre développeur peut reprendre. Et il continue de fonctionner pendant que vous en cherchez un, puisqu’il est sur un hébergement à votre nom.`,
      },
      {
        question: `Que demande le RGPD pour un fichier clients${NBSP}?`,
        answer: `Votre entreprise en est responsable, dans Excel comme dans un CRM. La CNIL (pages lues le 28${NBSP}décembre 2026) recommande de garder les données d’un prospect trois ans après la collecte ou son dernier contact, et celles d’un client utilisées pour la prospection pendant la relation, puis trois ans. Ce repère n’est pas obligatoire, mais un autre choix doit se justifier. La gestion des clients doit aussi figurer dans votre registre, même avec moins de 250 salariés, et un contrat doit encadrer le travail du prestataire qui accède aux données. Le CRM aide${NBSP}: droits par personne, liste des fiches trop anciennes, export ou suppression d’une personne qui le demande. Pour un cas particulier, posez la question à la CNIL ou à votre conseil habituel.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Quitter Excel, logiciel du marché ou sur mesure, prix d’un outil métier${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre fichier clients',
    description: `Combien de personnes s’en servent, ce qu’il contient, et ce qui se perd. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire notre fichier',
  },
  mobileContactBar: {
    text: `Vos clients sont dans Excel${NBSP}?`,
    buttonLabel: 'Décrire notre fichier',
  },
}
