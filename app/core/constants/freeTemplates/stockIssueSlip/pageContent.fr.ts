import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  FINANCIAL_PENALTY_BAN_SOURCE,
  LOAN_FOR_USE_BORROWER_SOURCE,
  STOCK_ISSUE_SLIP_TEMPLATE_DOCX_PATH,
  STOCK_ISSUE_SLIP_TEMPLATE_PDF_PATH,
  STOCK_ISSUE_SLIP_TEMPLATE_UPDATED_AT,
  STOCK_ISSUE_SLIP_TEMPLATE_XLSX_PATH,
  WAGE_DEDUCTION_SOURCE,
} from '~/core/constants/freeTemplates/stockIssueSlip/pageShared'
import {
  ANNUAL_INVENTORY_SOURCE,
  DOCUMENT_RETENTION_SOURCE,
} from '~/core/constants/tools/inventoryManagementSoftware/pageShared'
import { NBSP } from '~/core/constants/typography'

export const STOCK_ISSUE_SLIP_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Bon de sortie de stock${NBSP}: modèle gratuit PDF, Word, Excel`,
    description: `Bon de sortie de stock et bon de sortie de matériel avec retour${NBSP}: modèle gratuit PDF, Word et Excel, journal des sorties et stock restant calculés.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Modèle de bon de sortie de stock et de bon de sortie de matériel avec retour prévu',
  },
  breadcrumbLabel: 'Bon de sortie',
  shareImage: {
    titleLines: ['Bon de sortie', 'modèle gratuit'],
    highlight: 'Bon de sortie',
    subtitle: 'Bon de sortie de stock et bon de sortie de matériel, en PDF, Word et Excel, stock restant calculé',
    badge: 'Gratuit, sans inscription',
    icon: 'clipboard',
    alt: `Modèle de bon de sortie gratuit${NBSP}: bon de sortie de stock et bon de sortie de matériel avec retour en PDF, Word et Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Bon de sortie',
    titleAfter: `${NBSP}: modèle gratuit PDF, Word et Excel (stock et matériel)`,
    reassurances: [
      'Sortie de stock + sortie de matériel',
      'Excel avec le stock restant calculé',
      'Sans inscription ni e-mail',
    ],
    aboutTitle: 'À propos du modèle',
    description: `Deux bons pour deux situations. Le bon de sortie de stock note ce qui quitte le magasin pour de bon${NBSP}: des vis pour un chantier, des gants pour l’atelier, des pièces pour un véhicule. Il dit qui a demandé, ce que le magasinier a vraiment remis, et qui a donné son accord. Le bon de sortie de matériel note ce qui doit revenir${NBSP}: un perforateur, un niveau laser, un ordinateur, un trousseau de clés, avec l’état au départ et l’état au retour. L’Excel tient le journal des sorties et recalcule le stock à chaque ligne.`,
    authorIntro: 'Modèle préparé par',
    authorBio:
      'développeur d’applications métier près de Rennes. J’ai créé de zéro StockPME, un logiciel de gestion de stock toujours utilisé par des PME, et j’ai relu le Code de commerce, le Code civil et le Code du travail pour ne rien écrire sur ce bon qui ne se vérifie pas.',
    updatedAt: STOCK_ISSUE_SLIP_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les magasiniers, les chefs d’atelier, les conducteurs de travaux, les gérants de TPE et les associations qui prêtent du matériel. Trois fichiers, aucun formulaire à remplir${NBSP}: le PDF s’imprime, l’Excel tient le journal et le stock, le Word se modifie librement.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: STOCK_ISSUE_SLIP_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: STOCK_ISSUE_SLIP_TEMPLATE_XLSX_PATH,
        format: 'Excel, 4 feuilles, stock restant calculé',
      },
      {
        label: 'Télécharger la version Word',
        href: STOCK_ISSUE_SLIP_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, modifiable',
      },
    ],
    footnote:
      'Modèle libre d’utilisation, à adapter à votre magasin et à votre organisation. Ce n’est pas un conseil juridique, et il ne remplace pas l’avis de votre comptable.',
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Un bon de sortie de stock, un bon de sortie de matériel et un stock qui se met à jour',
    intro: `Le PDF et le Word tiennent sur deux pages A4${NBSP}: le bon de sortie de stock, puis le bon de sortie de matériel avec retour. L’Excel ajoute ce que le papier ne fait pas${NBSP}: un journal de toutes les sorties, un état du stock qui baisse tout seul, et la liste du matériel encore dehors.`,
    documents: [
      {
        title: 'Bon de sortie de stock',
        format: `Page 1 du PDF et du Word, feuille «${NBSP}Bon de sortie${NBSP}» de l’Excel`,
        items: [
          'Entreprise, n° du bon, date, heure, magasin ou dépôt',
          `La demande${NBSP}: demandeur, service ou équipe, destination en 7 cases (chantier, atelier ou production, véhicule, service interne, autre dépôt, rebut ou casse, autre), chantier ou n° de commande, date du besoin, motif`,
          `17 lignes d’articles (15 dans l’Excel)${NBSP}: référence, désignation, unité, quantité demandée, quantité sortie, emplacement, lot ou n° de série`,
          `Sortie complète, partielle avec la date du reliquat, ou article remplacé par un autre${NBSP}; quantités non utilisées rendues au magasin, date de saisie dans le stock`,
          `Trois visas${NBSP}: le demandeur qui a reçu, le magasinier qui a remis, le responsable qui a autorisé`,
          `Dans l’Excel, vous tapez un n° de bon${NBSP}: les lignes viennent du journal, le reliquat et la mention «${NBSP}sortie partielle${NBSP}» s’affichent, et le bon s’imprime sur une page`,
        ],
      },
      {
        title: 'Bon de sortie de matériel, avec retour',
        format: `Page 2 du PDF et du Word, feuille «${NBSP}Matériel sorti${NBSP}» de l’Excel`,
        items: [
          'N° du bon, date et heure de sortie, date de retour prévue, date et heure du retour réel',
          `Qui emporte${NBSP}: nom, service ou société, salarié, intérimaire ou sous-traitant, bénévole ou adhérent, téléphone, lieu d’utilisation, usage prévu`,
          `10 lignes de matériel${NBSP}: désignation, n° de série ou d’inventaire, quantité, accessoires remis, état à la sortie, n° des photos, quantité rendue, état au retour`,
          `Six codes d’état${NBSP}: neuf, bon, usure normale, abîmé, hors service, manquant`,
          `À la sortie, les défauts déjà là et ce qui est remis avec (notice, consignes, protections)${NBSP}; au retour, «${NBSP}tout est rendu${NBSP}» ou le dégât constaté et la suite (réparation, remplacement, rebut)`,
          `Quatre signatures, deux à la sortie et deux au retour${NBSP}; dans l’Excel, 40 lignes avec le statut calculé (sorti, en retard, rendu, rendu à traiter) et les jours de retard`,
        ],
      },
      {
        title: 'Journal des sorties et état du stock',
        format: `Feuilles «${NBSP}Journal des sorties${NBSP}» et «${NBSP}État du stock${NBSP}» de l’Excel seulement`,
        items: [
          `Journal, une ligne par article sorti (80 lignes)${NBSP}: n° du bon, date, demandeur, destination, référence, quantités demandée et sortie, reliquat, lot, autorisé par`,
          'La référence se choisit dans une liste, et la désignation, l’unité et l’emplacement se remplissent depuis l’état du stock',
          `Une alerte par ligne${NBSP}: référence inconnue, quantité sortie oubliée, sortie supérieure à la demande, stock insuffisant, reliquat à servir`,
          `État du stock, une ligne par référence (40 lignes)${NBSP}: stock de départ, entrées depuis, sorties additionnées depuis le journal, reste, seuil d’alerte`,
          `Statut calculé${NBSP}: en stock, à commander sous le seuil, rupture, stock négatif à recompter`,
          'En tête, le nombre de bons, de lignes avec reliquat, de références à commander et de ruptures',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Remplir le bon de sortie en quatre étapes',
    intro: `Sur papier, le bon suit l’article${NBSP}: il part du demandeur, passe par le magasinier, finit dans le classeur. Dans l’Excel, seules les cases blanches et les cases jaunes se saisissent${NBSP}; les lignes d’exemple sont à effacer.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Le demandeur écrit ce qu’il lui faut',
        description: `Son nom, son équipe, la destination et le chantier, puis une ligne par article avec la quantité demandée. S’il ne connaît pas la référence, la désignation suffit${NBSP}: le magasinier complète. Le responsable signe avant la sortie si votre règle le prévoit.`,
      },
      {
        label: 'Étape 2',
        title: 'Le magasinier note ce qu’il remet vraiment',
        description: `C’est la colonne qui compte${NBSP}: la quantité sortie, écrite au moment où l’article quitte l’étagère, avec l’emplacement et le lot s’il y en a un. Si le stock ne suffit pas, il coche «${NBSP}partielle${NBSP}» et écrit la date du reliquat. Les deux signent, les lignes vides sont barrées.`,
      },
      {
        label: 'Étape 3',
        title: 'Le soir, le journal',
        description: `Reportez chaque ligne du bon dans le journal de l’Excel, avec le n° du bon. L’état du stock baisse d’autant, et la référence passe «${NBSP}à commander${NBSP}» dès qu’elle touche son seuil. Notez sur le bon papier la date de saisie${NBSP}: un bon sans cette date n’est pas encore dans le stock.`,
      },
      {
        label: 'Étape 4',
        title: 'Pour du matériel, deux passages',
        description: `À la sortie, notez l’état de chaque appareil et ses accessoires, photographiez les défauts déjà là, et signez tous les deux. Au retour, reprenez le même bon${NBSP}: quantité rendue, état, et ce qui manque. Dans l’Excel, la date «${NBSP}rendu le${NBSP}» fait passer la ligne de «${NBSP}sorti${NBSP}» à «${NBSP}rendu${NBSP}».`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que la règle dit, et ce qu’elle ne dit pas',
    title: 'Un document interne, avec cinq repères autour',
    intro: `Je n’ai trouvé aucun texte qui impose un bon de sortie ou qui en fixe les mentions${NBSP}: c’est un document interne, que vous organisez comme vous voulez. Cinq règles l’entourent quand même. Ce sont des repères lus sur Légifrance et Service-Public, pas un conseil juridique.`,
    facts: [
      {
        contextLabel: 'Code de commerce, art. L123-12',
        title: 'Le stock se compte une fois par an, le bon explique l’entre-deux',
        text: `Tout commerçant enregistre chronologiquement les mouvements qui touchent le patrimoine de son entreprise et contrôle par inventaire, au moins une fois tous les douze mois, l’existence et la valeur des éléments actifs et passifs de ce patrimoine, stock compris. La loi ne dit pas comment suivre le stock entre deux comptages. Les bons de sortie, numérotés et datés, sont ce qui permet de comprendre pourquoi l’étagère ne dit pas la même chose que le fichier.`,
        sourceName: ANNUAL_INVENTORY_SOURCE.name,
        sourceUrl: ANNUAL_INVENTORY_SOURCE.url,
      },
      {
        contextLabel: `10${NBSP}ans pour les pièces justificatives`,
        title: 'Combien de temps garder les bons',
        text: `Entreprendre.Service-Public.fr range les bons de commande, de livraison ou de réception et les factures parmi les pièces justificatives à conserver 10${NBSP}ans à partir de la clôture de l’exercice. Le bon de sortie interne n’est pas nommé dans cette liste. Mon conseil${NBSP}: classez-le avec les pièces de l’exercice qu’il explique, une consommation de chantier ou un écart d’inventaire, et demandez à votre comptable s’il veut le garder aussi longtemps.`,
        sourceName: DOCUMENT_RETENTION_SOURCE.name,
        sourceUrl: DOCUMENT_RETENTION_SOURCE.url,
      },
      {
        contextLabel: 'Matériel prêté, Code civil, art. 1880 et 1884',
        title: 'Celui qui emprunte en prend soin, pas plus',
        text: `Quand du matériel est prêté sans contrepartie, le prêteur en reste propriétaire (art. 1877). L’emprunteur veille raisonnablement à sa garde et à sa conservation, mais si le matériel se détériore par le seul effet de l’usage pour lequel il a été emprunté, sans faute de sa part, il n’en est pas tenu. D’où les deux colonnes d’état du bon${NBSP}: elles séparent l’usure normale du dégât.`,
        sourceName: LOAN_FOR_USE_BORROWER_SOURCE.name,
        sourceUrl: LOAN_FOR_USE_BORROWER_SOURCE.url,
      },
      {
        contextLabel: 'Salarié, Code du travail, art. L1331-2',
        title: 'Pas d’amende pour un outil abîmé',
        text: `«${NBSP}Les amendes ou autres sanctions pécuniaires sont interdites${NBSP}», et toute clause contraire est réputée non écrite. Une phrase du genre «${NBSP}tout matériel non rendu sera facturé au salarié${NBSP}» n’a donc rien à faire sur un bon de sortie. Le modèle n’en contient pas${NBSP}: il prouve la remise et l’état, rien de plus.`,
        sourceName: FINANCIAL_PENALTY_BAN_SOURCE.name,
        sourceUrl: FINANCIAL_PENALTY_BAN_SOURCE.url,
      },
      {
        contextLabel: 'Salarié, Code du travail, art. L3251-1 et L3251-2',
        title: 'La retenue sur salaire est encadrée',
        text: `L’employeur ne peut pas retenir sur le salaire ce qu’un salarié lui devrait pour des fournitures, quelle qu’en soit la nature. Le Code prévoit une exception pour les outils et instruments nécessaires au travail et pour les matières dont le salarié a la charge et l’usage, mais elle se manie avec précaution. Avant toute retenue pour un outil non rendu, prenez l’avis d’un juriste${NBSP}; le bon signé sert d’abord à savoir où est le matériel.`,
        sourceName: WAGE_DEDUCTION_SOURCE.name,
        sourceUrl: WAGE_DEDUCTION_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Bon de sortie${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle de bon de sortie est-il vraiment gratuit${NBSP}?`,
        answer: `Oui. Les trois fichiers se téléchargent sans inscription ni adresse e-mail, et vous pouvez les modifier, les imprimer et les réutiliser autant que vous voulez. Seule contrepartie${NBSP}: une ligne «${NBSP}modèle proposé par Dibodev${NBSP}» en pied de page, que vous pouvez retirer.`,
      },
      {
        question: `À quoi sert un bon de sortie${NBSP}?`,
        answer: `À garder une trace de ce qui quitte le magasin, le dépôt ou la réserve${NBSP}: quoi, combien, pour qui, pour quel chantier, avec l’accord de qui. On dit aussi bon de sortie magasin ou fiche de sortie. Sans lui, le stock du fichier et celui de l’étagère s’éloignent un peu chaque jour, et personne ne sait plus où est passé le dernier carton. Cette page parle des marchandises et du matériel, pas de l’autorisation de sortie d’une personne.`,
      },
      {
        question: `Le bon de sortie est-il obligatoire${NBSP}?`,
        answer: `Je n’ai trouvé aucun texte qui l’impose ni qui en fixe la forme${NBSP}: c’est un document interne. Ce que le Code de commerce impose, c’est un inventaire au moins une fois tous les douze mois (art. L123-12). Le bon de sortie est la façon la plus simple d’arriver à cet inventaire sans mauvaise surprise.`,
      },
      {
        question: `Bon de sortie, bon de livraison, fiche d’inventaire${NBSP}: quelle différence${NBSP}?`,
        answer: `Le bon de sortie reste chez vous${NBSP}: il suit un article du magasin vers un chantier, un atelier ou un collègue. Le bon de livraison part chez le client avec la marchandise, et c’est lui que le client signe à la réception. La fiche d’inventaire ne note aucun mouvement${NBSP}: elle compare, un jour donné, ce qui est sur l’étagère avec ce que dit le fichier. Les trois existent en modèles gratuits sur ce site, et ils se complètent.`,
      },
      {
        question: `Qui signe le bon de sortie${NBSP}?`,
        answer: `Dans le modèle, trois personnes${NBSP}: le demandeur, qui reconnaît avoir reçu les quantités sorties${NBSP}; le magasinier, qui les a remises${NBSP}; le responsable, qui a autorisé. Dans une petite équipe, deux signatures suffisent souvent, et le gérant fait le troisième. L’important est que celui qui remet et celui qui reçoit ne soient pas la même personne.`,
      },
      {
        question: `Quelle différence entre quantité demandée et quantité sortie${NBSP}?`,
        answer: `La première est ce que le demandeur voulait, la seconde ce que le magasinier a vraiment remis. Elles diffèrent dès que le stock ne suffit pas ou qu’un conditionnement oblige à arrondir. C’est la quantité sortie qui baisse le stock${NBSP}; l’écart entre les deux est le reliquat, que l’Excel calcule et qu’il signale tant qu’il n’est pas servi.`,
      },
      {
        question: `Que noter quand du matériel revient abîmé${NBSP}?`,
        answer: `Sur le bon de sortie de matériel, l’état au retour (A pour abîmé, HS pour hors service, M pour manquant), une phrase qui décrit le dégât, et la suite${NBSP}: réparation, remplacement ou rebut. Comparez avec l’état noté à la sortie et avec les photos${NBSP}: une usure due à l’usage prévu n’est pas un dégât. Si l’emprunteur est un salarié, n’écrivez aucune somme à sa charge sur le bon${NBSP}: le Code du travail interdit les sanctions pécuniaires (art. L1331-2).`,
      },
      {
        question: `Comment fonctionne la version Excel${NBSP}?`,
        answer: `Quatre feuilles. «${NBSP}État du stock${NBSP}»${NBSP}: vous listez vos références avec leur stock de départ et leur seuil d’alerte. «${NBSP}Journal des sorties${NBSP}»${NBSP}: une ligne par article sorti, et le reste de l’état du stock se recalcule. «${NBSP}Bon de sortie${NBSP}»${NBSP}: vous tapez un n° de bon et la page à imprimer se remplit depuis le journal. «${NBSP}Matériel sorti${NBSP}» suit ce qui doit revenir et compte les jours de retard. Les entrées de marchandises se saisissent à la main dans l’état du stock${NBSP}; pour les contrôler, prenez le bon de réception du modèle de fiche d’inventaire.`,
      },
      {
        question: `Et quand les sorties se multiplient${NBSP}?`,
        answer: `Un carnet de bons et un Excel suffisent tant qu’une seule personne tient le magasin. Dès que plusieurs servent en même temps, que le stock est réparti entre un dépôt et des camions, ou que le journal se remplit avec deux jours de retard, le fichier ne suit plus. Un logiciel de gestion de stock enregistre la sortie au moment où elle se fait, souvent en scannant un code-barres. Le test de la page outil vous dit lequel regarder.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand les bons s’empilent avant d’être saisis, que deux personnes ouvrent le fichier en même temps et que le stock du camion n’est écrit nulle part, un outil qui enregistre chaque sortie sur le moment vous rend des heures. Décrivez-moi votre magasin et ce qui en sort${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: 'Comparer les logiciels de gestion de stock',
  },
}
