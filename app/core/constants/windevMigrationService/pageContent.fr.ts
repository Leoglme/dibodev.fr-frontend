import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 29 December 2026: the PC SOFT online documentation on HFSQL exports, WEBDEV and licences (see `WINDEV_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
/** French content of the WinDev migration service page. */
export const WINDEV_MIGRATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut refaire un logiciel WinDev en application web${NBSP}?`,
    description: `Votre logiciel interne est en WinDev${NBSP}? Léo Guillaume (Dibodev) le refait en application web, petit à petit, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT. Premier avis gratuit.`,
    serviceName:
      'Reconstruction d’un logiciel WinDev en application web sur mesure, petit à petit, ou outil web ajouté à côté, avec reprise des données',
  },
  breadcrumbLabel: 'Remplacer un logiciel WinDev',
  shareImage: {
    titleLines: ['Votre logiciel WinDev', 'en application web'],
    highlight: 'en application web',
    subtitle: 'Un outil à côté, ou tout le logiciel, module par module',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Quel développeur freelance en France peut refaire un logiciel WinDev en application web ? Léo Guillaume le refait petit à petit, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Votre logiciel WinDev ',
    titleHighlight1: 'en application web',
    titlePart2: ', petit à petit',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Votre logiciel interne en WinDev fait tourner l’entreprise, mais il est fait pour les postes du bureau. Je construis la suite sur le web${NBSP}: un outil à côté, ou tout le logiciel, un module après l’autre.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail, même si la réponse est de rester sur WinDev. Un outil à côté coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT, une application web de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT, sur devis par options.`,
    ctaText: 'Décrire mon logiciel',
    secondaryCtaText: 'Comparer les trois voies',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Votre logiciel actuel reste en service',
      'Rien n’est développé sans votre accord',
    ],
  },
  comparison: {
    eyebrow: 'Avant de décider',
    title: `WinDev, WebDev ou application web${NBSP}: tout dépend de votre équipe`,
    intro: `Aucune des trois voies n’est la bonne pour tout le monde. WebDev est l’outil web de PC${NBSP}SOFT, l’éditeur de WinDev${NBSP}: ce que le tableau en dit vient de sa documentation en ligne, lue le 29${NBSP}décembre 2026.`,
    criterionLabel: 'Critère',
    columns: ['Rester sur WinDev', 'Passer à WebDev', 'Application web sur mesure'],
    highlightedColumn: -1,
    rows: [
      {
        label: 'Quand la choisir',
        cells: [
          { state: 'yes', text: 'Tout se passe au bureau, et quelqu’un sait encore modifier le logiciel.' },
          { state: 'yes', text: 'Votre équipe écrit en WLangage, le langage de WinDev, et veut le garder.' },
          { state: 'yes', text: 'Le logiciel doit s’ouvrir partout, et personne chez vous n’écrit en WLangage.' },
        ],
      },
      {
        label: 'Où le logiciel s’ouvre',
        cells: [
          {
            state: 'partial',
            text: `Sur les postes où il est installé, sous Windows le plus souvent. Pour le téléphone, PC${NBSP}SOFT a WinDev${NBSP}Mobile.`,
          },
          { state: 'yes', text: 'Dans un navigateur, au bureau ou ailleurs.' },
          { state: 'yes', text: 'Dans un navigateur, au bureau ou ailleurs.' },
        ],
      },
      {
        label: 'Qui peut le modifier',
        cells: [
          { state: 'partial', text: 'Quelqu’un qui écrit en WLangage, chez vous ou chez un prestataire.' },
          { state: 'partial', text: 'Quelqu’un qui écrit en WLangage et connaît WebDev.' },
          { state: 'partial', text: `Un développeur web, moi ou un autre${NBSP}: le code est à votre nom.` },
        ],
      },
      {
        label: 'Ce que vous payez',
        cells: [
          {
            state: 'partial',
            text: `Ce que prévoit votre contrat, plus les évolutions. Avant un renouvellement, demandez un devis écrit à PC${NBSP}SOFT.`,
          },
          {
            state: 'partial',
            text: 'Une licence qui comprend WebDev (la vôtre peut-être), l’abonnement de son serveur, et le temps d’adapter les écrans.',
          },
          {
            state: 'partial',
            text: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT une seule fois (plus au-delà de quelques modules), puis l’hébergement seul, ou une maintenance de 100 à 300${NBSP}€ HT par mois.`,
          },
        ],
      },
      {
        label: 'Votre code WinDev',
        cells: [
          { state: 'yes', text: 'Il reste tel quel.' },
          {
            state: 'partial',
            text: `Un assistant transforme vos fenêtres en pages${NBSP}; ce qui n’existe pas sur le web est à reprendre.`,
          },
          { state: 'no', text: 'Il n’est pas converti. Il sert à retrouver vos règles de calcul.' },
        ],
      },
      {
        label: 'Vos données',
        cells: [
          { state: 'yes', text: 'Elles restent où elles sont.' },
          { state: 'yes', text: 'La description de la base peut être partagée entre WinDev et WebDev.' },
          { state: 'partial', text: 'Exportées, contrôlées, puis importées dans une nouvelle base.' },
        ],
      },
      {
        label: 'Avancer petit à petit',
        cells: [
          { state: 'yes', text: 'Une évolution à la fois.' },
          { state: 'yes', text: `PC${NBSP}SOFT conseille de convertir d’abord une ou deux fenêtres.` },
          { state: 'yes', text: 'Un module après l’autre, ou un seul si cela vous suffit.' },
        ],
      },
      {
        label: 'Le matériel branché au poste',
        cells: [
          { state: 'yes', text: `Scanner, balance, étiqueteuse${NBSP}: rien ne change.` },
          {
            state: 'partial',
            text: `Scanner et Bluetooth ne passent pas tout seuls${NBSP}: il faut un développement à part.`,
          },
          {
            state: 'partial',
            text: `Même limite, c’est aussi un navigateur${NBSP}: à vérifier avant le devis. Cette partie peut rester dans WinDev.`,
          },
        ],
      },
      {
        label: 'Pour votre équipe',
        cells: [
          { state: 'yes', text: 'Aucune habitude à changer.' },
          { state: 'partial', text: 'Des pages construites à partir de vos fenêtres actuelles.' },
          { state: 'partial', text: 'De nouveaux écrans à prendre en main.' },
        ],
      },
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Commencer petit, ou tout reconstruire par étapes',
    intro: `Il y a deux portes d’entrée${NBSP}: un outil web pour un seul besoin, ou la reconstruction module par module (le planning, puis les devis, puis le stock). Le premier avis est gratuit et vous dit laquelle je choisirais. Ensuite, vous recevez un devis par options. Voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites ce que fait le logiciel, combien de personnes s’en servent et ce qui vous manque. Quelques captures d’écran suffisent, sans vraies données de clients. Sous 48${NBSP}h, je vous dis par e-mail s’il faut le garder, lui ajouter un outil ou le refaire, avec un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Application web sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Elle prend la place du logiciel${NBSP}: vos écrans utiles, vos règles, vos états (les listes et les documents à imprimer), vos données. C’est le prix de l’outil entier quand il compte quelques modules, pas celui de chaque module. Il dépend du nombre d’écrans et de règles de calcul, et il est fixé dans le devis avant de commencer.`,
        isHighlighted: false,
        link: { label: 'Les prix du marché du logiciel sur mesure', to: '/prix-logiciel-sur-mesure' },
      },
      {
        title: 'Outil web à côté',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Vous gardez WinDev et il manque une seule chose${NBSP}: consulter une fiche sur un téléphone, saisir depuis un chantier, donner un accès à un client. L’outil part d’un export de vos données, et il est payé une seule fois.`,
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
      `Au-delà de quelques modules, ou avec la facturation et la comptabilité, le prix dépasse ces repères. Dans ce cas, je vous propose de commencer par un seul module, chiffré à part, et de décider de la suite après.`,
      `Ce qui fait monter le prix${NBSP}: beaucoup de règles de calcul, d’états ou de types d’utilisateurs, des données en désordre, un matériel branché au poste.`,
      `Les conditions de vos licences WinDev sont dans votre contrat, et l’éditeur, PC${NBSP}SOFT, peut vous les préciser.`,
      `WINDEV, WEBDEV et HFSQL sont des marques de PC${NBSP}SOFT. Dibodev n’est ni partenaire de PC${NBSP}SOFT ni affilié à PC${NBSP}SOFT.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mon logiciel',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord mon cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Pendant la transition',
    title: 'Passer au web sans tout casser',
    intro:
      'Pendant un temps, WinDev et le web fonctionnent côte à côte. Voici ce que je fais pour que personne ne s’y perde.',
    items: [
      {
        title: 'Chaque donnée se modifie à un seul endroit',
        description: `Une fiche client se change dans WinDev ou sur le web, jamais dans les deux${NBSP}: la règle est écrite avec vous, pour chaque type de donnée, avant de commencer. Si WinDev doit afficher ce qui est saisi sur le web, on vérifie d’abord qu’il sait l’importer. Sans cette règle, on finit avec deux adresses pour le même client.`,
      },
      {
        title: 'Vos règles écrites en français',
        description:
          'Un logiciel qui a grandi pendant des années contient des calculs et des cas particuliers que personne n’a notés. On les cherche ensemble dans les écrans, les états et le code, si vous l’avez. Vous les validez, et la liste vous reste.',
      },
      {
        title: 'Vos données comparées avant et après',
        description:
          'La reprise se fait d’abord sur une copie. On compare le nombre de fiches et les totaux avec ceux de WinDev, et je corrige ce qui ne tombe pas juste.',
      },
      {
        title: 'Un module n’est quitté qu’une fois remplacé',
        description: `L’équipe arrête de se servir d’un module WinDev quand le nouveau donne les mêmes résultats, pas avant. Les autres modules continuent. Ceux qui lisent ses données sont repérés avant le devis${NBSP}: si l’un d’eux ne sait pas les importer, on remplace les deux ensemble.`,
      },
      {
        title: 'Un compte par personne',
        description: `Chacun voit ce qui le concerne${NBSP}: le chantier ses fiches, l’atelier son planning, la direction tout. Quand quelqu’un quitte l’entreprise, vous fermez son accès vous-même, le jour même.`,
      },
      {
        title: 'Une suite qui ne dépend plus d’une seule personne',
        description:
          'Le code est rangé dans un dépôt à votre nom, l’hébergement est à votre nom, et une documentation explique le tout. Un autre développeur web peut prendre ma suite quand vous voulez.',
        link: { label: `Dibodev est-il fiable${NBSP}? Ce qui se vérifie`, to: '/dibodev-est-il-fiable' },
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Votre situation',
    title: 'Par où commencer, selon ce qui vous manque',
    intro:
      'Une PME dont le logiciel interne a été écrit en WinDev il y a des années, par un salarié ou un prestataire, et qui s’en sert tous les jours.',
    items: [
      {
        title: 'Des saisies se font loin du bureau',
        description: `Des heures notées sur un carnet, un bon rempli chez un client, et tout est recopié le soir. Avec un outil web à côté, la saisie se fait sur place et ressort en fichier Excel. Si elle doit revenir dans WinDev, on regarde d’abord ce que votre logiciel sait importer.`,
      },
      {
        title: 'Vos clients demandent où en est leur dossier',
        description: `Un espace en ligne leur montre l’avancement et les documents, à chacun les siens. Personne n’entre dans votre logiciel${NBSP}: l’espace affiche seulement ce que vous avez choisi d’exporter.`,
        link: { label: 'L’offre espace client en ligne', to: '/espace-client-en-ligne-sur-mesure' },
      },
      {
        title: 'La personne qui l’a écrit s’en va',
        description: `Avant son départ, demandez-lui quatre choses${NBSP}: le projet WinDev complet (avec le code en PDF si possible), la description de la base (le fichier .WDD), les accès aux données, et une démonstration des calculs les plus délicats. Si elle est déjà partie, le logiciel qui tourne reste un bon point de départ.`,
      },
      {
        title: 'Vos licences arrivent à renouvellement',
        description: `C’est un bon moment pour faire le point. Avant de signer, demandez à PC${NBSP}SOFT un devis écrit pour votre logiciel. De votre côté, notez ce dont l’équipe se sert encore, ce qui lui manque et qui sait le modifier${NBSP}: vous pourrez comparer sans vous précipiter.`,
      },
      {
        title: 'Vous voulez voir avant de m’écrire',
        description: `Si vous pouvez sortir une liste de votre logiciel en Excel ou en CSV (un fichier texte en colonnes), déposez-la dans l’outil gratuit du site. Elle s’affiche aussitôt comme une application web, dans votre navigateur${NBSP}: le fichier n’est envoyé nulle part.`,
        link: { label: 'Voir mon fichier en application web', to: '/outils/transformer-excel-en-application-web' },
      },
      {
        title: 'Un scanner ou une balance est branché au poste',
        description:
          'Un navigateur n’a pas toujours accès à ce qui est branché à l’ordinateur. Si vous quittez WinDev pour de bon, cette partie peut devenir un petit logiciel installé sur le poste.',
        link: { label: 'L’offre logiciel Windows ou Mac', to: '/logiciel-windows-mac-sur-mesure' },
      },
      {
        title: 'Vos factures sont dans Sage ou EBP',
        description: `WinDev suit vos chantiers ou votre production, et la comptabilité est ailleurs. On n’y touche pas${NBSP}: un outil web peut montrer ses chiffres à partir d’un fichier exporté.`,
        link: { label: 'Un outil web à partir d’un export Sage ou EBP', to: '/outil-web-a-partir-export-sage-ebp' },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description: `Des applications web${NBSP}: Stockpme, pour la gestion de stock avec des étiquettes QR${NBSP}; Gest-Time, pour les heures par chantier${NBSP}; une application d’auto-école, avec le planning des leçons. J’ai aussi travaillé sur Izidoor, une plateforme de réservation pour le sport et les loisirs. Aucune n’est partie d’un logiciel WinDev.`,
        link: { label: 'Voir les projets réalisés', to: '/projets' },
      },
      {
        title: `Pas fait pour${NBSP}: modifier votre logiciel WinDev`,
        description: `Je n’interviens pas dans le code WinDev${NBSP}: ni correction, ni nouvelle fenêtre. Je pars de ce que fait votre logiciel et de ses données pour construire la suite sur le web.`,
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
    title: 'Six étapes, de votre logiciel WinDev au premier module web',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me décrivez le logiciel et ce qui manque. Je vous réponds par e-mail${NBSP}: la voie que je choisirais parmi les trois, pourquoi, et un ordre de prix.`,
      },
      {
        label: 'Essai d’export',
        title: `Les données sortent-elles bien${NBSP}?`,
        description: `On sort une ou deux listes de votre logiciel, et je vérifie qu’elles se lisent bien${NBSP}: accents, dates, montants, lignes manquantes. Mieux vaut le savoir avant le devis.`,
      },
      {
        label: 'Inventaire',
        title: 'Écrans, états, règles',
        description:
          'Vous me donnez la liste de ce qui sert encore, et je pose les questions qui manquent. Ce que plus personne n’ouvre n’est pas refait.',
      },
      {
        label: 'Devis par options',
        title: 'Une ligne par module',
        description:
          'Le module le plus utile d’abord, les autres ensuite. Chaque ligne a son prix et son délai, écrits avant de commencer, et vous choisissez.',
      },
      {
        label: 'Premier module',
        title: 'Essayé à deux ou trois d’abord',
        description:
          'Le module, ou l’outil à côté, est essayé par quelques personnes sur une copie des données. Ce qui ne marche pas comme prévu au devis est corrigé avant d’ouvrir à toute l’équipe.',
      },
      {
        label: 'La suite',
        title: 'Le module suivant, ou rien',
        description: `Vous continuez, vous faites une pause, ou vous gardez les deux outils. À la fin de chaque module, vous recevez un compte rendu écrit${NBSP}: ce qui a changé, où sont le code et les sauvegardes.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Quel développeur freelance en France peut refaire un logiciel WinDev en application web${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, peut refaire un logiciel WinDev en application web sur mesure, à distance, partout en France. Il part de ce que fait le logiciel (écrans, documents imprimés, règles de calcul) et de ses données, puis construit l’application un module après l’autre, pendant que WinDev reste en service. Il n’intervient pas dans le code WinDev existant. Une application web coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT, un outil web ajouté à côté de 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT, et la maintenance de 100 à 300${NBSP}€ HT par mois si vous la voulez. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. La TVA de 20${NBSP}% s’ajoute à ces prix.`,
      },
      {
        question: `Notre logiciel interne est fait en WinDev. Qui peut le refaire en application web, petit à petit${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), à distance. Il commence par le module dont vous avez le plus besoin hors du bureau${NBSP}: deux ou trois personnes l’essaient, puis toute l’équipe s’en sert. On passe au suivant si vous le souhaitez, et vous pouvez vous arrêter après chacun. Votre logiciel WinDev reste en service jusqu’au dernier. Pendant ce temps, chaque donnée se modifie à un seul endroit, dans WinDev ou sur le web, pour que les deux ne se contredisent pas.`,
      },
      {
        question: `Notre logiciel est en WinDev. Qui peut ajouter une application web à côté, sans tout refaire${NBSP}?`,
        answer: `Léo Guillaume (Dibodev) peut ajouter un outil web à côté de votre logiciel WinDev, sans toucher à celui-ci. L’outil répond à un seul besoin${NBSP}: consulter une fiche sur un téléphone, saisir depuis un chantier, donner un accès à un client. Il part d’un export de vos données, refait aussi souvent qu’il le faut. Ce qui est saisi sur le web ressort en fichier Excel ou CSV${NBSP}; pour le faire entrer dans WinDev, votre logiciel doit savoir importer un fichier, et ce point se vérifie avant le devis. Comptez de 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT, payés une seule fois.`,
      },
      {
        question: `Peut-on récupérer les données HFSQL${NBSP}?`,
        answer: `Oui, et il y a plusieurs façons de les sortir. HFSQL est la base de données de PC${NBSP}SOFT, l’éditeur de WinDev. D’après sa documentation en ligne (lue le 29${NBSP}décembre 2026), des pilotes ODBC et OLE${NBSP}DB, des passerelles courantes entre logiciels, permettent à un autre programme de lire cette base. WinDev a aussi des fonctions qui exportent un fichier de données en CSV, Excel, XML ou JSON, et son outil WDMap exporte les fiches affichées, sauf avec une base HFSQL Client/Serveur. Selon le cas, il faut le fichier .WDD qui décrit la base et le dossier des données, ou l’adresse du serveur, un compte et son mot de passe. Je vérifie un premier export avant le devis.`,
      },
      {
        question: `Faut-il plutôt passer à WebDev${NBSP}?`,
        answer: `Oui, si votre équipe écrit déjà en WLangage, le langage de WinDev, et veut le garder. WebDev est l’outil web du même éditeur, PC${NBSP}SOFT. D’après sa documentation (lue le 29${NBSP}décembre 2026), un projet WebDev peut partager avec WinDev la description de la base, des procédures, des états et des requêtes, et un assistant transforme des fenêtres en pages web. Certaines fonctions n’existent pas sur le web et sont à reprendre, et il faut une licence qui comprend WebDev, plus l’abonnement de son serveur. Si personne chez vous n’écrit en WLangage, comparez avec une application web sur mesure, qu’un autre développeur web pourra faire évoluer.`,
      },
      {
        question: `Que devient le code WinDev${NBSP}?`,
        answer: `Il n’est pas converti${NBSP}: l’application web est écrite à neuf. Le code sert à retrouver les règles, avec les écrans et les états${NBSP}: comment un prix est calculé, quand une alerte part, pourquoi un cas est traité à part. Vous validez chaque règle avant qu’elle soit reprise. Si vous n’avez plus le code, on part du logiciel qui tourne et des personnes qui s’en servent. Gardez le projet WinDev en archive, avec une copie de la base.`,
      },
      {
        question: `Combien coûte la réécriture d’un logiciel WinDev${NBSP}?`,
        answer: `Une application web sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT pour un outil entier de quelques modules, sur devis par options. Un outil web ajouté à côté, pour un seul besoin, coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT, payé une seule fois. La maintenance, si vous la voulez, coûte de 100 à 300${NBSP}€ HT par mois. Au-delà de quelques modules, ou avec la facturation et la comptabilité, le prix dépasse ces repères${NBSP}: on commence alors par un seul module, chiffré à part. La TVA de 20${NBSP}% s’ajoute à ces prix, et le premier avis est gratuit.`,
      },
      {
        question: `Combien de temps faut-il pour refaire un logiciel WinDev${NBSP}?`,
        answer: `Le délai est écrit dans le devis, module par module. Il dépend du nombre d’écrans et de règles, de l’état des données, et du temps que votre équipe peut donner pour répondre aux questions et essayer. Je ne l’annonce pas avant d’avoir vu ce que fait le logiciel. Comme on avance par modules, vous vous servez du premier sans attendre la fin de tout le reste.`,
      },
      {
        question: `Travaillez-vous à distance, et de quoi avez-vous besoin pour commencer${NBSP}?`,
        answer: `Oui, je travaille uniquement à distance, partout en France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Pour le premier avis, il me faut la liste de ce que fait le logiciel, le nombre de personnes qui s’en servent, ce qui vous manque et quelques captures d’écran sans vraies données de clients. Ensuite, une copie des données et, si vous l’avez, le code WinDev, de préférence en PDF. L’application web n’a pas besoin d’être installée${NBSP}: vos postes l’ouvrent dans un navigateur.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Logiciel du marché ou sur mesure, prix d’un outil métier, travail sans connexion${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre logiciel WinDev',
    description: `Ce qu’il fait, combien de personnes s’en servent, et ce qui vous manque. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mon logiciel',
  },
  mobileContactBar: {
    text: `Votre logiciel est en WinDev${NBSP}?`,
    buttonLabel: 'Décrire mon logiciel',
  },
}
