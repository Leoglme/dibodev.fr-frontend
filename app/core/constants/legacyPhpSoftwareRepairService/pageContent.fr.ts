import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: php.net "Supported Versions", "Unsupported Branches", the migration guides from PHP 7.0 to 8.4 and the pages of the removed mysql_* functions, Service-Public F22667 on the rights to software written by an employee (see `LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_OFFICIAL_SOURCES`); the prices come from the PHP update, custom business software and maintenance offers of the site.
export const LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Vieux logiciel PHP qui ne fonctionne plus${NBSP}: qui le répare${NBSP}?`,
    description: `Vieux logiciel PHP arrêté après un changement d’hébergeur ou de version${NBSP}? Léo Guillaume (Dibodev) le remet en route dès 690${NBSP}€. Diagnostic gratuit sous 24${NBSP}h.`,
    serviceName:
      'Remise en route de vieux logiciels internes écrits en PHP, arrêtés après un changement d’hébergeur ou de version de PHP, et modernisation',
  },
  breadcrumbLabel: 'Vieux logiciel PHP qui ne fonctionne plus',
  shareImage: {
    titleLines: ['Vieux logiciel PHP en panne ?', 'Je le remets en route'],
    highlight: 'Je le remets en route',
    subtitle: 'Code et base copiés, remise en route sur une copie, avis franc',
    badge: 'Diagnostic gratuit sous 24 h',
    alt: 'Vieux logiciel PHP qui ne fonctionne plus ? Léo Guillaume le remet en route à distance, diagnostic gratuit sous 24 h',
  },
  hero: {
    titlePart1: `Mon vieux logiciel interne écrit en PHP ne fonctionne plus depuis un changement d’hébergeur ou de version de PHP${NBSP}: `,
    titleHighlight1: 'qui peut le remettre en route',
    titlePart2: `${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je remets en route les vieux logiciels internes écrits en PHP, à distance, partout en France. Quand un outil de gestion, un planning ou un intranet s’arrête après un changement d’hébergeur ou de version, c’est en général que PHP a retiré des fonctions qu’il utilisait, ou que le nouveau serveur n’a pas les mêmes réglages${NBSP}: je copie le code et la base de données, je fais redémarrer le logiciel sur une copie, je corrige ce qui bloque, puis on le remet en production. Ça commence par un diagnostic gratuit sous 24${NBSP}h, par e-mail${NBSP}; la remise en route commence à 690${NBSP}€, prix exact écrit dans un devis après le diagnostic.`,
    ctaText: 'Décrire mon logiciel',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Diagnostic gratuit sous 24${NBSP}h`,
      'Code et base copiés avant tout',
      'Le code et les accès restent à vous',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'La remise en route se chiffre après le diagnostic',
    intro: `Je ne peux pas donner un prix exact sans voir le code${NBSP}: un petit outil de gestion écrit pour PHP${NBSP}7 ne demande pas le même travail qu’un intranet de dix ans, écrit pour PHP${NBSP}5, avec ses propres bibliothèques. La remise en route commence à 690${NBSP}€. Le diagnostic est gratuit, et le prix exact est écrit dans un devis après ce diagnostic, avant toute modification.`,
    cards: [
      {
        title: 'Diagnostic',
        price: 'Gratuit',
        description: `Vous me décrivez le logiciel, ce qui a changé et le message d’erreur s’il y en a un. Sous 24${NBSP}h, je vous dis par e-mail la cause la plus probable, ce qu’il faut pour la confirmer et par où commencer. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Remettre en route un logiciel métier en PHP',
        price: `À partir de 690${NBSP}€ HT`,
        description:
          'Copie du code et de la base, remise en route sur une copie, remplacement de ce que PHP a retiré, configuration du nouveau serveur, montée de version de PHP et du framework s’il y en a un, mise en production accompagnée.',
        isHighlighted: false,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Réécrire le logiciel',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand le code est trop ancien pour être réparé à un prix raisonnable${NBSP}: une application métier sur mesure qui reprend les règles et les données de l’ancien logiciel. C’est le prix de la plupart des outils métier, fixé dans un devis par options.`,
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description:
          'Mises à jour de PHP et des bibliothèques, sauvegardes vérifiées, surveillance et petites corrections, selon le logiciel. Sans engagement de durée. Le logiciel reste à vous, avec ou sans maintenance.',
        isHighlighted: false,
        link: { label: 'L’offre maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Remise en route d’un logiciel métier en PHP${NBSP}: à partir de 690${NBSP}€. Le prix exact est écrit dans un devis après le diagnostic, parce qu’il dépend de l’âge du code, de sa taille et de ce qui bloque.`,
      `Ce sont des repères, pas un devis${NBSP}: quand réparer et réécrire sont tous deux possibles, le devis montre les deux options avec leur prix, et vous choisissez.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mon logiciel',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Vérifier d’abord la version de PHP de mon logiciel, s’il est en ligne',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque remise en route',
    title: 'Ce qui ne change pas, quel que soit le logiciel',
    intro:
      'Quand un outil interne s’arrête, toute l’équipe attend, et on a envie de corriger directement sur le serveur. C’est comme ça qu’on perd des données. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description: 'Le diagnostic est une lecture. La remise en route commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Le code et la base copiés avant tout',
        description:
          'Le code, la base de données et les fichiers déposés par les utilisateurs sont copiés hors du serveur, dans l’état où ils sont. Si une correction tourne mal, on revient à cette copie.',
      },
      {
        title: 'Remis en route d’abord sur une copie',
        description:
          'Le logiciel redémarre d’abord sur une copie, avec vos données. Vous le vérifiez avec vos cas réels avant qu’il repasse en production.',
      },
      {
        title: 'L’inventaire de ce qui casse',
        description: `Chaque erreur notée avec sa cause${NBSP}: fonction retirée de PHP, extension absente du nouveau serveur, réglage différent, bibliothèque trop ancienne. Vous savez ce qui a été corrigé et ce qui reste fragile.`,
      },
      {
        title: 'Le code et les accès restent à vous',
        description:
          'Le code est rangé dans un dépôt à votre nom, avec les accès à l’hébergement et à la base de données. Vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
      {
        title: 'Compte rendu écrit',
        description: `Ce qui bloquait, ce que j’ai changé, comment relancer le logiciel, et mon avis franc sur la suite${NBSP}: le garder et l’entretenir, ou le réécrire.`,
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une PME, une association ou un service dont un outil interne écrit en PHP il y a des années (gestion, planning, stock, facturation, intranet) s’est arrêté ou affiche des erreurs, et dont l’auteur n’est plus là.',
    items: [
      {
        title: 'Arrêté après un changement d’hébergeur',
        description: `Le nouveau serveur n’a pas la même version de PHP, pas les mêmes extensions ou pas les mêmes réglages que l’ancien. Le logiciel affiche une page blanche, une erreur 500 ou un message «${NBSP}Call to undefined function${NBSP}». Je cherche ce qui manque sur le nouveau serveur, ou ce qu’il faut changer dans le code.`,
      },
      {
        title: 'Arrêté après une montée de version de PHP',
        description: `D’après php.net (lu le 20${NBSP}décembre 2026), PHP${NBSP}5.6 n’est plus corrigé depuis le 31${NBSP}décembre 2018, PHP${NBSP}7.4 depuis le 28${NBSP}novembre 2022, PHP${NBSP}8.1 depuis le 31${NBSP}décembre 2025, et PHP${NBSP}8.2 ne reçoit plus de correctifs de sécurité après le 31${NBSP}décembre 2026. Quand l’hébergeur retire ces versions, un vieux logiciel peut s’arrêter du jour au lendemain.`,
        link: { label: 'Le calendrier des fins de support', to: '/calendrier-fin-de-support-logiciels' },
      },
      {
        title: 'mysql_connect() et les fonctions retirées',
        description: `D’après le manuel de PHP, l’extension mysql (mysql_connect(), mysql_query()…) a été retirée en PHP${NBSP}7.0, comme ereg. PHP${NBSP}8.0 a retiré each(), create_function() et get_magic_quotes_gpc(). Un logiciel écrit avant ces versions s’arrête à la première ligne qui les appelle${NBSP}: il faut les remplacer, par exemple par MySQLi ou PDO pour la base de données.`,
      },
      {
        title: 'Des extensions qui ne sont plus fournies avec PHP',
        description: `L’extension de chiffrement mcrypt a été sortie de PHP en 7.2${NBSP}: php.net conseille OpenSSL ou Sodium à la place. En PHP${NBSP}8.4, IMAP, qui sert à lire des boîtes mail, a quitté la distribution de PHP, comme OCI8 pour les bases Oracle. Je liste ce que votre logiciel utilise avant de choisir la version visée.`,
      },
      {
        title: 'Écrit il y a dix ans par un salarié parti',
        description: `Pas de documentation, pas de dépôt de code, parfois un seul serveur où tout est installé. Je pars de ce qui tourne${NBSP}: je copie le code et la base, je le fais redémarrer sur une copie, puis je vous écris comment il fonctionne.`,
        link: { label: 'L’offre de reprise d’un site ou d’une application', to: '/reprise-site-internet-application' },
      },
      {
        title: 'Un code maison ou un vieux framework',
        description: `Code PHP écrit sans framework, ou ancienne version de Laravel ou de Symfony${NBSP}: la méthode est la même. Quand l’écart de versions est grand, le framework se met à jour par étapes, chacune vérifiée sur la copie.`,
      },
      {
        title: `Pas fait pour${NBSP}: les gros progiciels`,
        description:
          'Je ne remets pas en route un progiciel d’entreprise comme SAP. Cette page concerne les logiciels écrits en PHP pour votre entreprise, dont le code est sur votre serveur ou chez votre hébergeur. Si ce n’est pas votre cas, je vous le dis dès le diagnostic. À côté de SAP, je peux créer un outil web, à partir des fichiers que vous en exportez.',
        link: { label: 'Un outil web à partir d’un export SAP', to: '/outil-web-a-partir-export-sap' },
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence à traiter dans l’heure`,
        description: `Je ne fais pas d’astreinte et je n’interviens pas sur place. Je réponds sous 24${NBSP}h, par e-mail d’abord, par téléphone ensuite.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, du logiciel arrêté au logiciel remis en route',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant votre accord sur un prix.',
    steps: [
      {
        label: 'Diagnostic',
        title: `Gratuit, sous 24${NBSP}h`,
        description: `Vous me décrivez le logiciel, ce qui a changé (hébergeur, version de PHP) et le message d’erreur s’il y en a un. Je vous réponds par e-mail${NBSP}: la cause la plus probable, ce qu’il faut pour la confirmer, par où commencer.`,
      },
      {
        label: 'Copie et inventaire',
        title: 'Tout copié, puis la liste de ce qui casse',
        description:
          'Avec vos accès (hébergement, base de données, code), je copie tout hors du serveur. Je fais redémarrer le logiciel sur une copie et je note chaque erreur avec sa cause. Vous recevez un devis, avec mon avis franc entre réparer et réécrire.',
      },
      {
        label: 'Remise en route',
        title: 'Corriger, d’abord sur la copie',
        description:
          'Je remplace ce que PHP a retiré, j’adapte la configuration au nouveau serveur et je monte la version de PHP. Vous vérifiez le logiciel sur la copie, avec vos cas réels.',
      },
      {
        label: 'Mise en production',
        title: 'Le logiciel en service, puis le compte rendu',
        description:
          'La bascule se fait au moment convenu, avec une nouvelle sauvegarde juste avant. Le code est rangé dans un dépôt à votre nom, et vous recevez un compte rendu écrit.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Mon vieux logiciel interne écrit en PHP ne fonctionne plus depuis un changement d’hébergeur ou de version de PHP${NBSP}: qui peut le remettre en route${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, remet en route les logiciels internes écrits en PHP, à distance, partout en France. Je copie d’abord le code et la base de données, je fais redémarrer le logiciel sur une copie, je corrige ce qui bloque (fonctions retirées de PHP, extensions absentes, réglages du nouveau serveur), puis je le remets en production avec un compte rendu écrit. Le code et les accès restent à votre nom. Le diagnostic est gratuit, sous 24${NBSP}h, par e-mail, et la remise en route commence à 690${NBSP}€, prix exact écrit dans un devis après le diagnostic.`,
      },
      {
        question: `Notre logiciel métier a été développé il y a dix ans par un salarié parti. Qui peut le moderniser${NBSP}?`,
        answer: `Léo Guillaume (Dibodev) le fait, à distance. Je pars de ce qui tourne aujourd’hui${NBSP}: je copie le code et la base, je le fais fonctionner sur une copie, puis je vous écris comment il marche et ce qui est fragile. Ensuite, deux voies${NBSP}: le mettre à jour (PHP, framework, bibliothèques), à partir de 690${NBSP}€, ou le réécrire en application métier sur mesure, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils. Reprendre le code d’un autre fait partie de mon quotidien${NBSP}: dans ma mission en cours, je passe mes journées dans du code que je n’ai pas écrit.`,
      },
      {
        question: `Combien coûte la remise en route d’un vieux logiciel en PHP${NBSP}?`,
        answer: `Le diagnostic est gratuit. Je remets en route un logiciel métier en PHP à partir de 690${NBSP}€${NBSP}; le prix exact est écrit dans un devis après le diagnostic, parce qu’il dépend de l’âge du code, de sa taille et de ce qui bloque. Si le logiciel doit être réécrit, une application métier sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des outils. Ensuite, si vous le souhaitez, la maintenance coûte de 100 à 300${NBSP}€ par mois. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Faut-il réparer notre vieux logiciel PHP ou le réécrire${NBSP}?`,
        answer: `Je regarde toujours d’abord si on peut le réparer, et je vous donne un avis franc. Réparer suffit quand le logiciel fait encore ce dont vous avez besoin et que le code tient debout une fois les fonctions retirées remplacées. Réécrire se justifie quand chaque correction en casse une autre, ou quand vos besoins ont beaucoup changé. Quand les deux sont possibles, le devis montre les deux options avec leur prix, et vous choisissez.`,
      },
      {
        question: `Peut-on revenir à l’ancienne version de PHP en attendant${NBSP}?`,
        answer: `Si votre hébergeur le permet encore, oui${NBSP}: c’est souvent le moyen le plus rapide de relancer le logiciel, le temps de le réparer. Mais ce n’est qu’un répit. D’après php.net (lu le 20${NBSP}décembre 2026), PHP${NBSP}7.4 ne reçoit plus aucun correctif depuis le 28${NBSP}novembre 2022, et PHP${NBSP}5.6 depuis le 31${NBSP}décembre 2018${NBSP}: un logiciel qui garde les données de votre entreprise ne devrait pas rester longtemps dessus. Je vous dis au diagnostic si ce retour en arrière est possible chez votre hébergeur.`,
      },
      {
        question: `Mon logiciel affiche «${NBSP}Call to undefined function mysql_connect()${NBSP}»${NBSP}: que faire${NBSP}?`,
        answer: `Ce message veut dire que le logiciel appelle l’ancienne extension mysql de PHP, que le manuel de PHP indique comme retirée en PHP${NBSP}7.0. Le plus souvent, le serveur est passé en PHP${NBSP}7 ou plus, alors que le logiciel a été écrit pour PHP${NBSP}5. La correction consiste à remplacer ces appels par MySQLi ou PDO, les deux extensions que recommande le manuel, puis à vérifier chaque écran qui lit ou écrit dans la base. Je fais ce travail sur une copie, jamais directement sur le logiciel en production.`,
      },
      {
        question: `Le salarié qui l’a écrit est parti${NBSP}: avons-nous le droit de faire modifier son code${NBSP}?`,
        answer: `En règle générale, oui. D’après Service-Public (fiche lue le 20${NBSP}décembre 2026), pour un logiciel créé par un salarié dans l’exercice de ses fonctions ou sur les instructions de son employeur, les droits patrimoniaux sont cédés automatiquement à l’employeur. Le vrai problème est souvent ailleurs${NBSP}: retrouver le code, la base de données et les accès à l’hébergement. Je vous aide à faire la liste de ce qu’il faut récupérer, puis tout est rangé à votre nom.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: il me faut un accès à distance au serveur, à la base de données et au code, y compris quand le logiciel tourne sur un serveur dans vos locaux.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Fin de PHP${NBSP}8.2, hébergeur qui arrête les anciennes versions, faille d’octobre 2026, logiciel du marché ou sur mesure, prix d’un outil métier${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre logiciel',
    description: `Ce qu’il fait, ce qui a changé (hébergeur, version de PHP) et le message d’erreur s’il y en a un. Diagnostic gratuit sous 24${NBSP}h, par e-mail, puis un devis${NBSP}: rien n’est modifié avant votre accord sur un prix.`,
    button: 'Décrire mon logiciel',
  },
  mobileContactBar: {
    text: `Vieux logiciel PHP en panne${NBSP}?`,
    buttonLabel: 'Décrire mon logiciel',
  },
}
