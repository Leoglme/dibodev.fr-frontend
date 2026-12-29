import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 29 December 2026 on the official pages of Microsoft (see `FREELANCE_POWER_APPS_DEVELOPER_SERVICE_OFFICIAL_SOURCES`); the price of an app in Power Apps is set on this page, the other prices come from the custom business software and maintenance pages; the Prolib charts were described by the owner of the site on 29 December 2026, the other Kodeva and PrePeers facts are those of the about page.
/** French content of the freelance Power Apps developer service page. */
export const FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Développeur Power Apps freelance à Rennes et à distance',
    description: `Une application Power Apps pour votre équipe, de 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT, ou la reprise de celle d’un collègue parti. Premier avis gratuit sous 48${NBSP}h, à distance.`,
    serviceName:
      'Développeur Power Apps freelance : création, reprise et correction d’applications pour les entreprises qui ont Microsoft 365',
  },
  breadcrumbLabel: 'Développeur Power Apps',
  shareImage: {
    titleLines: ['Développeur Power Apps freelance', 'pour votre entreprise'],
    highlight: 'Power Apps',
    subtitle: 'Créée ou reprise dans votre Microsoft 365, à un prix fixé dans le devis',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Quel développeur Power Apps freelance peut créer une application pour votre entreprise ? Léo Guillaume, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Développeur Power Apps freelance ',
    titleHighlight1: 'pour votre entreprise',
    titlePart2: '',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Il vous faut une application Power Apps, et personne chez vous n’a le temps de la construire. Ou vous en avez déjà une, et la personne qui l’a faite est partie. Je la crée ou je la reprends, à distance.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail. Une nouvelle application coûte de 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT, payée une seule fois, sur devis par options.`,
    ctaText: 'Décrire mon besoin',
    secondaryCtaText: 'Voir les prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      `L’application reste dans votre Microsoft${NBSP}365`,
      'Rien n’est développé sans votre accord',
    ],
  },
  comparison: {
    eyebrow: 'Le premier choix à faire',
    title: 'Où ranger les données de votre application',
    intro: `Une application Power Apps affiche des données rangées ailleurs${NBSP}: dans un fichier Excel, dans une liste SharePoint (un tableau en ligne de Microsoft${NBSP}365) ou dans Dataverse (la base de données de Microsoft). Ce choix décide des licences à payer et des droits de chacun, alors je le fais avec vous au début. Les réponses viennent des pages officielles de Microsoft, lues le 29${NBSP}décembre 2026.`,
    criterionLabel: 'Critère',
    columns: ['Fichier Excel', 'Liste SharePoint', 'Dataverse'],
    highlightedColumn: -1,
    rows: [
      {
        label: 'À choisir quand',
        cells: [
          { state: 'yes', text: 'Le fichier existe déjà et vous voulez partir vite.' },
          {
            state: 'yes',
            text: `Vos données tiennent dans une liste simple${NBSP}: des demandes, un inventaire, un suivi d’équipe.`,
          },
          {
            state: 'yes',
            text: 'Vos tableaux sont reliés entre eux, ou les droits de chacun doivent être précis.',
          },
        ],
      },
      {
        label: 'Sans licence en plus',
        cells: [
          { state: 'yes', text: `Oui, si votre abonnement Microsoft${NBSP}365 comprend Power Apps.` },
          { state: 'yes', text: 'Oui, à la même condition.' },
          {
            state: 'no',
            text: `Non${NBSP}: une licence payante pour chaque personne qui ouvre l’application, ou un paiement à l’usage.`,
          },
        ],
      },
      {
        label: 'Plusieurs personnes à la fois',
        cells: [
          { state: 'partial', text: 'Pour lire, oui. Pour écrire en même temps, Microsoft le déconseille.' },
          {
            state: 'yes',
            text: 'Oui. Si deux personnes modifient la même ligne, l’application peut prévenir la seconde.',
          },
          { state: 'yes', text: 'Oui, avec la même alerte.' },
        ],
      },
      {
        label: 'Beaucoup de lignes',
        cells: [
          {
            state: 'no',
            text: `Non${NBSP}: l’application s’arrête le plus souvent aux 500 premières lignes, 10${NBSP}000 avec un réglage.`,
          },
          {
            state: 'partial',
            text: `Un tri ou un filtre simple porte sur toute la liste. La recherche d’un mot au milieu d’un texte s’arrête aux 500 premières lignes, 10${NBSP}000 avec un réglage.`,
          },
          {
            state: 'yes',
            text: 'Oui. C’est là que Power Apps sait faire le plus de recherches sur toutes les lignes.',
          },
        ],
      },
      {
        label: 'Droits ligne par ligne',
        cells: [
          { state: 'no', text: `Non${NBSP}: le fichier entier est partagé avec chaque utilisateur.` },
          {
            state: 'partial',
            text: `Possible, mais Microsoft ne le recommande pas, et conseille de rester sous 5${NBSP}000 exceptions par liste.`,
          },
          { state: 'yes', text: 'Oui. Un rôle peut limiter chacun aux lignes qui lui appartiennent.' },
        ],
      },
      {
        label: 'Tableaux reliés entre eux',
        cells: [
          {
            state: 'no',
            text: `Non${NBSP}: Microsoft rappelle qu’Excel n’est pas une base de données faite pour cela.`,
          },
          {
            state: 'partial',
            text: 'Oui, avec une colonne qui va chercher sa valeur dans une autre liste. Trop de ces colonnes ralentissent l’application.',
          },
          { state: 'yes', text: `Oui, c’est prévu${NBSP}: un client et toutes ses demandes, par exemple.` },
        ],
      },
      {
        label: 'Sans réseau',
        cells: [
          {
            state: 'partial',
            text: 'Peu de données seulement, et il faut programmer ce qui se passe au retour du réseau.',
          },
          { state: 'partial', text: 'Même limite que pour Excel.' },
          { state: 'yes', text: 'Oui, c’est prévu, dans l’application mobile de Microsoft.' },
        ],
      },
      {
        label: 'Retour en arrière',
        cells: [
          {
            state: 'yes',
            text: 'Oui. Le fichier entier revient à une version précédente, s’il est dans OneDrive ou SharePoint.',
          },
          {
            state: 'yes',
            text: 'Oui, ligne par ligne, avec l’historique des versions. Sur une liste ancienne, vérifiez qu’il est activé.',
          },
          {
            state: 'yes',
            text: 'Oui. Une sauvegarde automatique de l’ensemble est gardée sept jours, sauf autre réglage.',
          },
        ],
      },
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Prix',
    title: 'Combien coûte une application Power Apps',
    intro: `Je travaille au forfait${NBSP}: le prix de chaque ligne du devis est écrit avant de commencer.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites ce que l’application doit faire, ou ce qui coince dans celle que vous avez. Sous 48${NBSP}h, je vous réponds par e-mail${NBSP}: ce qui est possible, où ranger les données, et un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Application Power Apps',
        price: `De 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT`,
        description:
          'Le premier prix couvre un formulaire et sa liste. Comptez plus avec plusieurs écrans, des validations ou des graphiques. Microsoft fournit déjà la page de connexion et l’hébergement, d’où ce prix. Payée une seule fois.',
        isHighlighted: false,
      },
      {
        title: 'Application web sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand Power Apps ne suffit pas${NBSP}: beaucoup de règles, beaucoup d’utilisateurs, ou des personnes extérieures à l’entreprise. Je vous le dis dès le premier avis.`,
        isHighlighted: false,
        link: {
          label: `Power Apps ou sur mesure${NBSP}: la comparaison`,
          to: '/power-apps-ou-application-web-sur-mesure',
        },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Des corrections et de petites évolutions, si vous le voulez. Ce n’est pas obligatoire. Et il n’y a pas d’hébergement à me payer${NBSP}: l’application est déjà chez Microsoft.`,
        isHighlighted: false,
      },
    ],
    notes: [
      `Pour reprendre ou corriger une application qui existe déjà, il me faut un accès${NBSP}: je la lis, puis je vous annonce un prix, avant toute modification.`,
      `Les licences Microsoft ne sont pas comprises${NBSP}: quand il en faut, vous les payez directement à Microsoft.`,
      'Microsoft, Excel, SharePoint et Power Apps sont des marques de Microsoft. Dibodev n’est ni partenaire de Microsoft ni affilié à Microsoft.',
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mon besoin',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Voir mon fichier Excel en application web',
  },
  included: {
    anchorId: 'compris',
    eyebrow: 'Ce que vous recevez',
    title: 'Une application que vous pouvez garder sans moi',
    intro: 'Voici ce que comprend le prix, au-delà des écrans eux-mêmes.',
    items: [
      {
        title: 'Dans votre espace Microsoft',
        description: `L’application est créée dans le Microsoft${NBSP}365 de votre entreprise, et vos données y restent. Rien ne passe par un serveur à moi.`,
      },
      {
        title: 'Un copropriétaire chez vous',
        description:
          'Vous désignez un collègue. Il peut ouvrir l’application, la modifier et la partager, même quand je ne suis plus là.',
      },
      {
        title: 'Des droits pour chacun',
        description: `Qui peut lire, qui peut modifier${NBSP}: c’est écrit dans le devis. Je règle ces droits là où sont rangées les données. Cacher un bouton à l’écran ne suffit pas.`,
      },
      {
        title: 'Essayée avec vos vraies quantités',
        description:
          'Avec dix lignes, tout va vite. J’essaie l’application avec autant de lignes que vous en avez, pour voir si elle ralentit ou si des lignes manquent.',
      },
      {
        title: 'Sur ordinateur et sur téléphone',
        description:
          'Elle s’ouvre dans le navigateur, ou dans l’application mobile de Microsoft sur iPhone et Android. Les écrans sont dessinés pour l’appareil dont votre équipe se sert le plus.',
      },
      {
        title: 'Un mode d’emploi écrit',
        description:
          'Comment donner un accès, changer une liste de choix, ou remettre en ligne une version précédente de l’application.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Une application à créer, ou une application à remettre en état',
    intro:
      'Cherchez le cas qui ressemble au vôtre. Si une autre page de ce site y répond mieux, le lien est dans la carte.',
    items: [
      {
        title: 'Un formulaire à la place du papier ou des e-mails',
        description:
          'Des demandes de congé, des bons d’intervention, des contrôles en atelier. Chacun remplit un écran au lieu d’une feuille, et tout le monde lit la même liste, à jour.',
      },
      {
        title: 'Un fichier Excel que toute l’équipe remplit',
        description:
          'Une formule effacée, deux versions du même fichier, une colonne que tout le monde peut voir. Les données passent dans une liste prévue pour être partagée, et chacun a son écran.',
      },
      {
        title: 'Des graphiques à partir de vos fichiers',
        description: `Comptabilité, ventes, heures${NBSP}: chaque mois, quelqu’un ressort les fichiers et refait les mêmes graphiques. L’application lit les fichiers et montre les graphiques à jour sur un écran.`,
        link: { label: `Vos chiffres sont dans plusieurs logiciels${NBSP}?`, to: '/tableau-de-bord-sur-mesure' },
      },
      {
        title: 'L’application d’un collègue qui est parti',
        description:
          'Elle sert tous les jours, et plus personne ne sait comment elle est faite. Je la relis, je vous dis ce qu’elle fait et ce qui est fragile, puis vous décidez.',
      },
      {
        title: 'Une application lente, ou des lignes qui manquent',
        description: `Elle allait bien au début, avec peu de données. Je cherche d’où vient le problème${NBSP}: une recherche qui s’arrête aux premières lignes, trop de données chargées à l’ouverture, ou des données mal rangées.`,
      },
      {
        title: 'Vous hésitez encore sur l’outil',
        description:
          'Excel partagé, Power Apps ou application sur mesure. Une autre page les compare point par point, avec le prix des licences sur trois ans.',
        link: { label: 'Lire la comparaison', to: '/power-apps-ou-application-web-sur-mesure' },
      },
      {
        title: 'Des clients ou des fournisseurs doivent y entrer',
        description: `Dans Power Apps, chaque personne extérieure doit être invitée dans votre Microsoft${NBSP}365 et avoir une licence. Quand elles sont nombreuses, un espace en ligne séparé est plus simple pour elles et pour vous.`,
        link: { label: 'L’espace client sur mesure', to: '/espace-client-en-ligne-sur-mesure' },
      },
      {
        title: 'Déjà fait pour un cabinet d’expertise comptable',
        description: `Chez Kodeva, entre 2020 et 2022, j’ai travaillé sur une application Power Apps pour Initia et Prolib, un cabinet rennais. Elle servait en interne, chez Prolib${NBSP}: des graphiques sur la comptabilité et les chiffres du cabinet, construits à partir de leurs fichiers.`,
      },
      {
        title: 'Des logiciels métier toujours en production',
        description: `Chez Kodeva, j’ai aussi développé Stockpme, pour la gestion de stock, et Gest-Time, pour le suivi des heures. Ce sont des applications web. J’ai donc travaillé avec les deux, Power Apps et le développement web${NBSP}: je peux vous dire lequel vous convient.`,
        link: { label: 'Voir les projets réalisés', to: '/projets' },
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence, le déplacement ou un poste à plein temps`,
        description:
          'Je travaille à distance, sans astreinte, sur une application bien délimitée. Je ne viens pas sur place, et je ne remplace pas un salarié de votre équipe.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Six étapes, de votre message à l’application en service',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous décrivez votre besoin en quelques lignes, ou l’application à reprendre avec deux ou trois captures d’écran. Je vous dis par e-mail ce que Power Apps permet, et ce qu’il ne permet pas.`,
      },
      {
        label: 'Vos règles',
        title: 'Qui fait quoi, par écrit',
        description:
          'Qui saisit, qui valide, et combien de lignes par an. Vos réponses servent à choisir où ranger les données et quels écrans faire en premier.',
      },
      {
        label: 'Devis',
        title: 'Un devis par options',
        description:
          'L’indispensable d’abord, le reste ensuite. Vous choisissez ligne par ligne, et le délai est écrit à côté du prix.',
      },
      {
        label: 'Accès',
        title: 'Un compte donné par votre service informatique',
        description: `Il me faut un compte dans votre Microsoft${NBSP}365, avec le droit de créer une application. Un compte invité peut suffire, si votre administrateur autorise les invités à en créer${NBSP}: ce réglage est désactivé au départ (page Microsoft lue le 29${NBSP}décembre 2026).`,
      },
      {
        label: 'Construction',
        title: 'Un écran après l’autre',
        description:
          'Vous essayez chaque écran dès qu’il marche, puis une petite équipe s’en sert avec de vraies données. Ce qui ne marche pas comme prévu au devis est corrigé avant d’ouvrir l’application à tout le monde.',
      },
      {
        label: 'Mise en service',
        title: 'Ouverte à l’équipe, et à votre nom',
        description:
          'L’application est partagée avec les bonnes personnes. Votre administrateur peut alors la mettre au nom d’un collègue et retirer mon accès.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Quel développeur Power Apps freelance peut créer une application pour notre entreprise, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, peut créer ou reprendre une application Power Apps pour une entreprise qui a Microsoft${NBSP}365, à distance, partout en France. Chez Kodeva, entre 2020 et 2022, il a travaillé sur Power Apps pour Initia et Prolib, un cabinet d’expertise comptable rennais. Une nouvelle application coûte de 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT, payée une seule fois, selon le nombre d’écrans et de règles. La maintenance, de 100 à 300${NBSP}€ HT par mois, n’est pas obligatoire. Son premier avis est gratuit, sous 48${NBSP}h, par e-mail.`,
      },
      {
        question: `Avez-vous déjà travaillé avec Power Apps${NBSP}?`,
        answer: `Oui. Chez Kodeva, entre 2020 et 2022, j’ai travaillé sur une application Power Apps pour Initia et Prolib, un cabinet d’expertise comptable rennais. Elle servait en interne, chez Prolib${NBSP}: elle construisait des graphiques sur la comptabilité et les chiffres du cabinet, à partir de leurs fichiers. Chez Kodeva, j’ai aussi développé deux logiciels métier avec .NET, une technologie de Microsoft. Ils sont toujours en production${NBSP}: Stockpme pour la gestion de stock, et Gest-Time pour le suivi des heures, qui utilise une base de données SQL Server. Aujourd’hui, pour la startup PrePeers, je travaille aussi avec Azure, les serveurs en ligne de Microsoft.`,
      },
      {
        question: `Peut-on faire des graphiques dans Power Apps à partir de nos fichiers Excel${NBSP}?`,
        answer: `Oui. Power Apps a des graphiques en colonnes, en courbes et en secteurs, et il lit un fichier Excel rangé en ligne, dans OneDrive ou SharePoint. D’après Microsoft (pages lues le 29${NBSP}décembre 2026), les données doivent être mises sous forme de tableau dans Excel (le bouton porte ce nom), et un graphique en colonnes ou en courbes montre neuf séries de chiffres au plus, donc neuf couleurs. Attention aux gros fichiers${NBSP}: l’application s’arrête le plus souvent aux 500 premières lignes, 10${NBSP}000 avec un réglage. Si le fichier en a davantage, un total calculé dans l’application serait faux${NBSP}: je le fais alors calculer par Excel, ou je range les données dans Dataverse, la base de Microsoft, avec une licence payante par personne. Pour des graphiques plus poussés, ceux de Power BI, l’outil d’analyse de Microsoft, peuvent s’afficher dans l’application. Chaque lecteur a alors besoin, le plus souvent, d’une licence Power BI Pro, à 12,10${NBSP}€ HT par mois, payée à l’année.`,
      },
      {
        question: `Pouvez-vous créer un outil Power Apps pour un cabinet d’expertise comptable${NBSP}?`,
        answer: `Oui. Chez Kodeva, entre 2020 et 2022, j’ai travaillé sur une application Power Apps pour Initia et Prolib, un cabinet d’expertise comptable rennais${NBSP}: des graphiques internes, construits à partir de leurs fichiers. La même idée peut servir à suivre les honoraires, les heures passées par dossier ou les factures en retard, à partir des exports Excel de votre logiciel. Les données restent dans votre espace Microsoft. Si chacun ne doit voir que ses propres dossiers, un fichier Excel ne convient pas, car il est partagé en entier${NBSP}: les données vont alors dans Dataverse, avec des droits par personne et une licence payante pour chacune. Une application coûte de 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT, payée une seule fois, et le premier avis est gratuit, sous 48${NBSP}h.`,
      },
      {
        question: `Qui peut reprendre une application Power Apps quand son créateur est parti${NBSP}?`,
        answer: `S’il avait désigné un copropriétaire, cette personne peut déjà modifier l’application et la partager. Sinon, l’administrateur Power Platform de votre entreprise peut la mettre au nom de quelqu’un d’autre${NBSP}: Microsoft prévoit une commande pour cela (pages lues le 29${NBSP}décembre 2026). Regardez aussi les automatisations Power Automate liées à l’application${NBSP}: elles peuvent tomber en panne après le départ de leur créateur, et l’administrateur peut leur donner un nouveau propriétaire. Une fois l’accès ouvert, je relis l’application, je vous dis ce qu’elle fait, et je vous annonce un prix avant de la modifier.`,
      },
      {
        question: `Pourquoi notre application Power Apps est-elle lente, ou n’affiche-t-elle pas toutes les lignes${NBSP}?`,
        answer: `Quand des lignes manquent, regardez d’abord les recherches. Si la source de données ne sait pas faire une recherche elle-même, Power Apps travaille sur les 500 premières lignes seulement (10${NBSP}000 au plus, avec un réglage), et le résultat peut être incomplet. L’avertissement s’affiche dans l’outil de création, là où l’utilisateur ne le voit pas. Quand l’application est lente, Microsoft cite notamment trois causes (pages lues le 29${NBSP}décembre 2026)${NBSP}: trop de données chargées au départ, trop de calculs à l’ouverture, et une recherche relancée pour chaque ligne affichée. Selon le cas, il faut réécrire une formule, charger moins de données ou les ranger ailleurs.`,
      },
      {
        question: `Combien coûte une application Power Apps, à créer ou à reprendre${NBSP}?`,
        answer: `Une nouvelle application Power Apps coûte de 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT. Le premier prix, c’est un formulaire, la liste qu’il remplit et les droits de chacun. Le prix monte avec le nombre d’écrans, avec les règles (qui valide, à partir de quel montant), avec les graphiques et avec les anciennes données à remettre en ordre. Pour une application existante, je ne donne pas de prix sans l’avoir lue${NBSP}: il me faut un accès, puis le prix est annoncé avant toute modification. Si Power Apps ne suffit pas, une application web sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT. Les licences Microsoft sont à part, et la TVA de 20${NBSP}% s’ajoute.`,
      },
      {
        question: `Faut-il payer des licences en plus de Microsoft${NBSP}365${NBSP}?`,
        answer: `Pas toujours. D’après Microsoft (pages lues le 29${NBSP}décembre 2026), la plupart des abonnements Microsoft${NBSP}365 pour les entreprises comprennent déjà les droits pour une application branchée sur Excel ou SharePoint. Si les données sont dans Dataverse, ou s’il faut se connecter à SAP ou à une base SQL Server, chaque utilisateur a besoin d’une licence payante, ou vous payez à l’usage. Ces licences se paient à Microsoft, pas à moi. La page «${NBSP}Power Apps ou application web sur mesure${NBSP}» de ce site fait le calcul pour 10, 20 et 50${NBSP}personnes.`,
      },
      {
        question: `De quels accès avez-vous besoin, et un compte invité suffit-il${NBSP}?`,
        answer: `Il me faut un compte dans votre Microsoft${NBSP}365, le rôle «${NBSP}Créateur d’environnement${NBSP}», qui permet de créer des applications, et l’accès aux données concernées. Ce compte a besoin d’une licence, comme celui d’un salarié${NBSP}: une licence Microsoft${NBSP}365 qui comprend Power Apps suffit pour Excel ou SharePoint, pas pour Dataverse. Un compte invité peut convenir. D’après Microsoft (pages lues le 29${NBSP}décembre 2026), votre administrateur doit d’abord autoriser les invités à créer des applications, ce qui est désactivé au départ, puis donner ce rôle à mon compte. Avec Dataverse, il doit aussi ouvrir la base aux invités. Votre service informatique peut préférer me créer un compte comme pour un salarié. Vous pouvez retirer cet accès à tout moment.`,
      },
      {
        question: `Peut-on revenir en arrière, ou changer de prestataire${NBSP}?`,
        answer: `Oui, pour les deux. Power Apps garde les versions enregistrées de l’application, et l’on peut en remettre une ancienne en ligne (page Microsoft lue le 29${NBSP}décembre 2026). Et comme l’application est dans votre espace Microsoft, un collègue ou un autre développeur peut prendre ma suite${NBSP}: vous le nommez copropriétaire et vous lui ouvrez l’accès aux données. Vous n’avez rien à me racheter, et la maintenance n’est pas obligatoire.`,
      },
      {
        question: `Travaillez-vous à distance, et avec des entreprises de Rennes${NBSP}?`,
        answer: `Oui, les deux. Je suis installé à Saint-Erblon, près de Rennes, et je travaille pour des entreprises de Rennes comme du reste de la France. Tout se fait à distance${NBSP}: par e-mail d’abord, par téléphone ensuite, puis directement dans votre Microsoft${NBSP}365. Vous essayez chaque écran depuis votre poste. Je n’interviens ni sur place ni en urgence.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Limites des outils sans code, sortir d’Excel, prix d’un outil métier${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Parlez-moi de votre application',
    description: `Ce qu’elle doit faire, ou ce qui ne va plus dans celle que vous avez. Premier avis gratuit sous 48${NBSP}h, par e-mail.`,
    button: 'Décrire mon besoin',
  },
  mobileContactBar: {
    text: `Une application Power Apps${NBSP}?`,
    buttonLabel: 'Demander un avis',
  },
}
