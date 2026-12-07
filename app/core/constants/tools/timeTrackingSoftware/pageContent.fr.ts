import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  TIME_TRACKING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  TIME_TRACKING_PAGE_PROJECT_SLUG,
  TIME_TRACKING_PAGE_RELATED_ARTICLE_SLUGS,
  TIME_TRACKING_PAGE_SCREENSHOT_URL,
  TIME_TRACKING_PAGE_UPDATED_AT,
  TIME_TRACKING_TEMPLATE_PDF_PATH,
  TIME_TRACKING_TEMPLATE_XLSX_PATH,
} from '~/core/constants/tools/timeTrackingSoftware/pageShared'
import {
  OVERTIME_RATE_SOURCE,
  TIME_CLOCK_PRIVACY_SOURCE,
  TIME_CLOCK_SHEET_TEMPLATE_ROUTE_NAME,
  WORKING_TIME_DAILY_RECORD_SOURCE,
  WORKING_TIME_RECORDS_RETENTION_SOURCE,
} from '~/core/constants/freeTemplates/timeClockSheet/pageShared'
import {
  MAXIMUM_WORKING_HOURS_SOURCE,
  PART_TIME_CHANGE_NOTICE_SOURCE,
} from '~/core/constants/freeTemplates/weeklySchedule/pageShared'
import { NBSP } from '~/core/constants/typography'

export const TIME_TRACKING_PAGE_CONTENT_FR: DibodevSoftwareToolPageContent = {
  meta: {
    title: `Logiciel de pointage et de planning${NBSP}: badgeuse, prix 2026`,
    description: `Skello, Combo, Planday, Shiftbase${NBSP}: les prix 2026 des logiciels de pointage et de planning, un test gratuit en 6 questions et une fiche de pointage gratuite.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Logiciel de pointage, de planning et de gestion des temps pour TPE et PME',
  },
  breadcrumbLabel: 'Logiciel de pointage et de planning',
  shareImage: {
    titleLines: ['Quel logiciel de pointage', `pour votre équipe${NBSP}?`],
    highlight: 'pointage',
    subtitle: 'Six questions, les prix 2026 des logiciels de pointage et de planning et une fiche de pointage gratuite',
    badge: 'Test gratuit, en 2 minutes',
    icon: 'clipboard',
    alt: `Quel logiciel de pointage et de planning pour votre équipe${NBSP}? Test gratuit en 6 questions, prix 2026 des logiciels de planning, de pointage et de badgeuse, et fiche de pointage gratuite, sur dibodev.fr`,
  },
  hero: {
    titleBefore: 'Quel logiciel de ',
    titleHighlight: 'pointage et de planning',
    titleAfter: ` pour votre équipe${NBSP}?`,
    description:
      'Six questions sur votre équipe, vos horaires et ce qui vous prend du temps. Bureau, boutique, restaurant ou chantier, le test vous dit quel type de logiciel choisir pour vos plannings, le pointage des heures, les congés et la paie, et combien prévoir.',
    reassurances: ['2 minutes', 'Sans inscription ni e-mail', 'Résultat immédiat'],
    authorIntro: 'Test conçu par',
    authorBio:
      'développeur d’applications métier près de Rennes. Chez Kodeva, j’ai créé de zéro un logiciel de suivi des heures par chantier, toujours utilisé par des PME.',
    updatedAt: TIME_TRACKING_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'logiciels',
    eyebrow: 'Prix publics 2026',
    title: 'Comparatif des logiciels de pointage et de planning et de leurs prix',
    intro: `Les tarifs affichés par les éditeurs sur leur propre site. Tous font le planning ou le suivi des heures, souvent les deux. Ce qui change d’une offre à l’autre${NBSP}: le pointage sur téléphone ou sur tablette, les congés, l’export vers la paie et la façon de compter le prix, par mois, par établissement ou par salarié.`,
    productColumnLabel: 'Logiciel',
    coverageColumnLabel: 'Ce qu’il gère',
    priceColumnLabel: 'Prix public',
    products: [
      {
        name: 'Shiftbase',
        coverage: `Planning et heures saisies par les salariés puis validées, application mobile, jusqu’à 15 salariés (Free)${NBSP}; pointage sur téléphone, ordinateur ou tablette, congés et absences, échanges de services, export des heures vers la paie en Excel ou CSV (Basic)${NBSP}; planning automatique et pointage limité à une zone GPS (Premium)`,
        price: `Gratuit à 75${NBSP}€ par mois`,
        priceCondition: `HT ou TTC non précisé${NBSP}; Free jusqu’à 15 salariés, Basic 30${NBSP}€ avec 6 salariés inclus puis 4${NBSP}€ par salarié en plus, Premium 75${NBSP}€ avec 12 inclus puis 5,25${NBSP}€${NBSP}; 10${NBSP}% de moins payé à l’année${NBSP}; Enterprise sur demande${NBSP}; résiliable à tout moment${NBSP}; 14 jours d’essai`,
      },
      {
        name: 'Planday',
        coverage: `Planning, suivi simple du temps, règles du temps de travail et alertes, rapport de paie de base (Starter)${NBSP}; planning avancé, congés et absences, rapports et intégrations de paie, API (Plus)`,
        price: `2,99 ou 4,99${NBSP}€ par utilisateur/mois`,
        priceCondition: `HT ou TTC non précisé${NBSP}; Starter à partir de 5 utilisateurs, annulable à tout moment${NBSP}; Plus à partir de 10 utilisateurs, avec 25${NBSP}€ de frais d’abonnement par mois en plus${NBSP}; offre Pro sur devis${NBSP}; 30 jours d’essai sans carte bancaire`,
      },
      {
        name: 'Combo',
        coverage: `Planning partagé, suivi des heures, heures supplémentaires prévues et faites, repos compensateurs, alertes sur la convention collective, plannings envoyés par SMS, export vers la paie, lien avec la caisse (Time)${NBSP}; feuilles de présence signées en ligne, congés et absences avancés, modulation du temps de travail (People)${NBSP}; pointeuse en option`,
        price: `68 ou 89${NBSP}€ par établissement par mois`,
        priceCondition: `Prix «${NBSP}à partir de${NBSP}», HT ou TTC et engagement non précisés${NBSP}; pointeuse horaire en option, 2${NBSP}€ par salarié et par mois${NBSP}; essai gratuit, durée non indiquée`,
      },
      {
        name: 'Skello',
        coverage: `Planning partagé aux équipes, suivi des temps et des absences, variables de paie calculées (Planning)${NBSP}; badgeuse sur tablette et téléphone, avec géolocalisation au moment du badge (Badgeuse)${NBSP}; les deux dans l’offre Duo${NBSP}; application des salariés pour les congés, les remplacements et les échanges de créneaux${NBSP}; lien avec la caisse`,
        price: `59 à 129${NBSP}€ par mois`,
        priceCondition: `Prix «${NBSP}dès${NBSP}», HT ou TTC et nombre de salariés compris non précisés${NBSP}: Badgeuse 59 ou 89${NBSP}€, Planning 79 ou 109${NBSP}€, Duo 99 ou 129${NBSP}€${NBSP}; 10${NBSP}% de réduction avec un engagement annuel${NBSP}; offre sur mesure de 200 à 10${NBSP}000 salariés${NBSP}; 14 jours d’essai`,
      },
      {
        name: 'Eurécia',
        coverage: `Logiciel RH en modules${NBSP}: portail RH (dossiers, documents, signature électronique), congés et absences, temps et activités (feuilles de temps du jour, de la semaine ou du mois, pour préparer la paie), planning partagé aux équipes`,
        price: `4,20 à 11,20${NBSP}€ HT par utilisateur/mois`,
        priceCondition: `Offre Business, de 11 à 500 salariés${NBSP}: portail RH 4,20${NBSP}€, puis 3,50${NBSP}€ par module ajouté (temps et activités, planning, congés et absences), soit 11,20${NBSP}€ avec le temps et le planning, d’après le simulateur de la page${NBSP}; vendu par 10 utilisateurs, tarif dégressif${NBSP}; offre Starter (1 à 10 salariés) par votre expert-comptable, sans prix affiché${NBSP}; 30 jours d’essai`,
      },
      {
        name: 'Lucca',
        coverage: `Feuilles de temps (déclaration des temps de travail), absences (congés et arrêts), connecteurs de paie Silae et Yeap${NBSP}; ni planning ni badgeuse dans la grille de prix`,
        price: `3,00${NBSP}€ HT par collaborateur/mois`,
        priceCondition: `Prix donnés pour une entreprise de plus de 100 collaborateurs${NBSP}: feuilles de temps 3,00${NBSP}€, absences 3,11${NBSP}€, connecteurs de paie 0,61${NBSP}€ HT par collaborateur et par mois${NBSP}; frais de mise en place (audit, paramétrage, formation) en plus${NBSP}; sans durée d’engagement`,
      },
      {
        name: 'Kelio',
        coverage: `Gestion des temps et des congés, badgeage sur ordinateur, tablette ou téléphone, portail salarié (GTA simple)${NBSP}; planning horaire partagé (GTA et planification avancées)${NBSP}; planning par postes, 3x8 et modulation, entretiens et compétences (SIRH modulaire)${NBSP}; pointeuses physiques en option`,
        price: `3,05 à 11,60${NBSP}€ HT par salarié/mois`,
        priceCondition: `Prix «${NBSP}à partir de${NBSP}» pour 50 salariés, «${NBSP}tarifs indicatifs constatés${NBSP}»${NBSP}; 1,75 à 4,99${NBSP}€ pour 200 salariés${NBSP}; déploiement, gestion de projet et pointeuses non compris${NBSP}; engagement de 3 ans, puis reconduction d’année en année${NBSP}; démonstration gratuite`,
      },
    ],
    calloutEmphasizedIntro: `Avant de signer${NBSP}:`,
    calloutText: `faites passer une vraie semaine au logiciel. Le planning d’une équipe avec un temps partiel et un remplaçant trouvé la veille, le pointage d’un salarié sur le terrain, une semaine à 41${NBSP}heures avec ses heures supplémentaires à 25${NBSP}%, un arrêt maladie, puis l’export du mois vers la paie, sans rien ressaisir.`,
    calloutFootnote: 'Tarifs relevés le 6 décembre 2026 sur les pages tarifs des éditeurs. Liste non exhaustive.',
  },
  rules: {
    anchorId: 'reglementation',
    eyebrow: 'Le point en 2026',
    title: `Heures, pauses, badgeuse, temps partiel${NBSP}: ce que votre logiciel de pointage doit suivre en 2026`,
    intro: `Décompte des heures de chacun, durées maximales, conservation des relevés, badgeuse, délai pour changer un planning, heures supplémentaires${NBSP}: les règles du temps de travail passent par vos plannings et vos relevés d’heures. Un bon logiciel les vérifie pour vous.`,
    facts: [
      {
        contextLabel: 'Chaque jour, chaque semaine',
        title: 'Les heures de chacun, décomptées',
        text: `Quand vos salariés ne travaillent pas tous selon le même horaire collectif affiché, la durée du travail de chacun se décompte chaque jour, en notant «${NBSP}selon tous moyens${NBSP}» ses heures de début et de fin ou le nombre d’heures faites, et chaque semaine, par un récapitulatif de ses heures.`,
        sourceName: WORKING_TIME_DAILY_RECORD_SOURCE.name,
        sourceUrl: WORKING_TIME_DAILY_RECORD_SOURCE.url,
      },
      {
        contextLabel: `10${NBSP}h par jour, 48${NBSP}h par semaine`,
        title: 'Les durées maximales et la pause',
        text: `Un salarié à temps plein ne travaille pas plus de 10${NBSP}heures par jour, sauf dérogation (12${NBSP}heures au plus), ni plus de 48${NBSP}heures sur une même semaine ou 44${NBSP}heures en moyenne sur 12 semaines d’affilée. Dès 6${NBSP}heures de travail dans la journée, il a droit à une pause d’au moins 20 minutes consécutives.`,
        sourceName: MAXIMUM_WORKING_HOURS_SOURCE.name,
        sourceUrl: MAXIMUM_WORKING_HOURS_SOURCE.url,
      },
      {
        contextLabel: 'Pendant un an',
        title: 'Les relevés d’heures, gardés pour l’inspection du travail',
        text: 'Les documents qui permettent de compter les heures de chaque salarié restent à la disposition de l’inspection du travail pendant un an, ou pendant toute la période de référence quand le temps de travail s’organise sur plus d’un an. Pour les salariés au forfait jours, les relevés se gardent trois ans.',
        sourceName: WORKING_TIME_RECORDS_RETENTION_SOURCE.name,
        sourceUrl: WORKING_TIME_RECORDS_RETENTION_SOURCE.url,
      },
      {
        contextLabel: 'Selon la CNIL',
        title: `Badgeuse${NBSP}: ni biométrie ni photo à chaque pointage`,
        text: `Un dispositif de contrôle des horaires est permis s’il reste proportionné. La CNIL juge excessif, pour suivre les horaires, un dispositif biométrique (empreinte digitale, reconnaissance faciale) ou une photo prise à chaque pointage. Les représentants du personnel devraient être informés ou consultés avant la mise en place, et chaque salarié est informé du but, de la durée de conservation et de ses droits.`,
        sourceName: TIME_CLOCK_PRIVACY_SOURCE.name,
        sourceUrl: TIME_CLOCK_PRIVACY_SOURCE.url,
      },
      {
        contextLabel: 'Temps partiel',
        title: 'Un changement de planning annoncé 7 jours ouvrés avant',
        text: `Pour un salarié à temps partiel, toute modification de la répartition de ses heures entre les jours de la semaine ou les semaines du mois lui est notifiée au moins 7 jours ouvrés avant, à défaut d’accord collectif. Un accord d’entreprise ou de branche peut réduire ce délai, jamais sous 3 jours ouvrés.`,
        sourceName: PART_TIME_CHANGE_NOTICE_SOURCE.name,
        sourceUrl: PART_TIME_CHANGE_NOTICE_SOURCE.url,
      },
      {
        contextLabel: `+25${NBSP}% puis +50${NBSP}%`,
        title: 'Les heures supplémentaires, comptées semaine par semaine',
        text: `Les heures faites au-delà de 35${NBSP}heures dans la semaine sont des heures supplémentaires, décomptées semaine par semaine. Sans accord d’entreprise ou de branche qui fixe d’autres taux, les 8 premières sont majorées de 25${NBSP}%, les suivantes de 50${NBSP}%.`,
        sourceName: OVERTIME_RATE_SOURCE.name,
        sourceUrl: OVERTIME_RATE_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: `Ce que l’outil sur mesure ne remplace pas${NBSP}:`,
    calloutText: `votre logiciel de paie, ni le travail de votre expert-comptable ou de votre gestionnaire de paie. L’outil prépare les heures, les absences et les heures supplémentaires du mois et les leur transmet (export ou connexion)${NBSP}; les bulletins restent faits là où ils le sont aujourd’hui.`,
  },
  freeTemplate: {
    anchorId: 'modele',
    eyebrow: 'Modèle gratuit',
    title: 'Une fiche de pointage prête à remplir, en PDF ou en Excel',
    description: `Avant un logiciel, ou en attendant${NBSP}: une fiche par salarié et par semaine, avec l’arrivée, la pause et le départ de chaque jour, et un récapitulatif du mois pour la paie. Le PDF s’imprime et se remplit au stylo${NBSP}; l’Excel calcule les heures du jour, le total de la semaine et les heures supplémentaires à 25${NBSP}% et à 50${NBSP}%.`,
    items: [
      `Fiche de la semaine${NBSP}: arrivée, début et fin de pause, départ, heures du jour, absences (congés payés, maladie, RTT, jour férié) et signatures du salarié et du responsable`,
      `Récapitulatif du mois${NBSP}: heures normales, heures supplémentaires par taux, absences avec leur code et, dans l’Excel, une synthèse pour la paie`,
      `Contrôles de l’Excel${NBSP}: heure manquante, journée de plus de 10${NBSP}h, pause de moins de 20${NBSP}minutes dès 6${NBSP}h de travail, alerte au-delà de 48${NBSP}h dans la semaine`,
    ],
    downloads: [
      {
        label: 'Télécharger le modèle PDF',
        href: TIME_TRACKING_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: TIME_TRACKING_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, heures calculées',
      },
    ],
    footnote:
      'Modèle libre d’utilisation, à adapter à votre entreprise et à votre convention collective. Il ne remplace pas l’avis d’un juriste ni celui de votre gestionnaire de paie.',
    pageLinkLabel: 'Voir la page du modèle',
    pageLinkRouteName: TIME_CLOCK_SHEET_TEMPLATE_ROUTE_NAME,
  },
  comparison: {
    eyebrow: 'Les trois options',
    title: `Logiciel du marché, complément ou sur mesure${NBSP}?`,
    intro: `Chacune a sa place. Le test vous oriente${NBSP}; ce tableau montre ce que vous gagnez et ce que vous acceptez avec chacune.`,
    criterionLabel: 'Critère',
    columns: ['Logiciel du marché', 'Logiciel du marché + complément', 'Outil sur mesure'],
    rows: [
      {
        label: 'Prix',
        cells: [
          {
            state: 'yes',
            text: `Gratuit à 129${NBSP}€ par mois, ou 2,99 à 11,60${NBSP}€ par salarié et par mois, selon l’éditeur et l’offre`,
          },
          { state: 'partial', text: `Votre abonnement, plus 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois` },
          {
            state: 'partial',
            text: `5${NBSP}000 à 15${NBSP}000${NBSP}€ une seule fois, plus 100 à 300${NBSP}€ par mois de maintenance`,
          },
        ],
      },
      {
        label: 'Planning, heures pointées, congés',
        cells: [
          { state: 'yes', text: 'Inclus, parfois dans deux offres séparées' },
          { state: 'yes', text: 'Restent dans votre logiciel actuel' },
          { state: 'yes', text: 'Conçus autour de vos horaires, de vos équipes et de vos sites' },
        ],
      },
      {
        label: 'Des heures pointées à la paie, sans ressaisie',
        cells: [
          { state: 'partial', text: 'Export vers la paie selon l’offre, parfois en option' },
          { state: 'yes', text: 'Le complément prépare les éléments de paie qui manquent' },
          { state: 'yes', text: 'Un seul outil, du planning aux éléments de paie' },
        ],
      },
      {
        label: `Vos règles${NBSP}: convention collective, cycles, temps partiels, primes`,
        cells: [
          { state: 'partial', text: 'Dans la limite des réglages prévus par l’éditeur' },
          { state: 'yes', text: 'Sur les points ajoutés par le complément' },
          { state: 'yes', text: 'Conçu autour de votre organisation' },
        ],
      },
      {
        label: 'Mise en route',
        cells: [
          { state: 'yes', text: 'Quelques jours' },
          { state: 'partial', text: '2 à 6 semaines' },
          { state: 'partial', text: '5 à 20 semaines, par étapes' },
        ],
      },
      {
        label: 'Vos données',
        cells: [
          { state: 'partial', text: 'Chez l’éditeur, export selon le logiciel' },
          { state: 'partial', text: 'Réparties entre les deux outils' },
          { state: 'yes', text: 'À vous, code compris' },
        ],
      },
    ],
    rowsShownOnSmallScreens: TIME_TRACKING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: TIME_TRACKING_PAGE_PROJECT_SLUG,
    screenshotUrl: TIME_TRACKING_PAGE_SCREENSHOT_URL,
    showBrowserFrame: true,
    eyebrow: 'Déjà réalisé',
    title: 'Un logiciel de suivi des heures, déjà en production',
    description: `Gest-Time est le logiciel de temps de travail que j’ai créé de zéro chez Kodeva, où j’étais en alternance. Les équipes saisissent leurs heures par projet ou par chantier sur tablette, et les responsables les valident chaque semaine${NBSP}; le rapport montre les heures, les absences et les trajets de chaque salarié, semaine par semaine. C’est un outil de suivi du temps de travail, le sujet même de cette page.`,
    highlights: [
      'Heures saisies par projet ou par chantier, pensées pour la tablette',
      'Validation chaque semaine, alertes sur les heures manquantes',
      'Reporting par projet et exports Excel et PDF',
    ],
    linkLabel: 'Voir le projet Gest-Time',
    imageAlt: `Rapport Gest-Time${NBSP}: heures, absences et trajets par salarié et par semaine, avec export Excel`,
    browserBarCaption: 'Gest-Time · rapport des heures par salarié',
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Logiciel de pointage et de planning${NBSP}: vos questions`,
    questions: [
      {
        question: `Combien coûte un logiciel de pointage et de planning${NBSP}?`,
        answer: `Tout dépend de la façon dont l’éditeur compte. Au mois${NBSP}: Shiftbase a une offre gratuite jusqu’à 15 salariés, puis 30 ou 75${NBSP}€ par mois avec 6 ou 12 salariés inclus, et Skello affiche 59 à 129${NBSP}€ par mois. Par établissement${NBSP}: Combo, 68 ou 89${NBSP}€ par mois. Par salarié et par mois${NBSP}: Planday 2,99 ou 4,99${NBSP}€, Eurécia 4,20${NBSP}€ HT pour le portail RH et 11,20${NBSP}€ HT avec le temps et le planning, Kelio 3,05 à 11,60${NBSP}€ HT pour 50 salariés, Lucca 3,00${NBSP}€ HT pour les feuilles de temps au-delà de 100 collaborateurs (tarifs relevés le 6 décembre 2026). Un complément sur mesure coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois, un outil complet de 5${NBSP}000 à 15${NBSP}000${NBSP}€, puis 100 à 300${NBSP}€ par mois de maintenance.`,
      },
      {
        question: `Faut-il un logiciel de planning, de pointage, ou les deux${NBSP}?`,
        answer: `Le planning dit qui doit travailler et quand${NBSP}; le pointage dit qui a vraiment travaillé, et combien d’heures. Avec les deux, le logiciel compare le prévu au réalisé et sort les heures supplémentaires. Certains éditeurs les vendent à part${NBSP}: chez Skello, Planning dès 79${NBSP}€ par mois, Badgeuse dès 59${NBSP}€, les deux dès 99${NBSP}€${NBSP}; chez Kelio, le premier niveau gère les temps sans planning. Shiftbase réunit les deux à partir de l’offre Basic, Combo propose la pointeuse en option.`,
      },
      {
        question: `La pointeuse est-elle obligatoire${NBSP}?`,
        answer: `Pas en tant que telle${NBSP}: le Code du travail demande un décompte des heures, pas un appareil. Quand vos salariés ne travaillent pas tous selon le même horaire collectif affiché, la durée du travail de chacun se décompte chaque jour, en notant «${NBSP}selon tous moyens${NBSP}» ses heures de début et de fin ou le nombre d’heures faites, et chaque semaine, par un récapitulatif (article D3171-8). Une fiche de pointage signée, un tableur, une badgeuse ou un logiciel conviennent. Si le décompte passe par un système d’enregistrement automatique, celui-ci doit être fiable et infalsifiable (article L3171-4).`,
      },
      {
        question: `Peut-on pointer avec son téléphone${NBSP}?`,
        answer: `Oui, plusieurs logiciels de ce comparatif le proposent${NBSP}: Shiftbase (pointage sur téléphone, ordinateur ou tablette dès l’offre Basic, limité à une zone GPS en Premium), Skello (badgeuse sur tablette et téléphone, avec géolocalisation au moment du badge), Kelio (badgeage sur ordinateur, tablette ou smartphone, compris dans l’abonnement). Les règles de la CNIL valent pour tout dispositif de contrôle des horaires${NBSP}: il reste proportionné, ses données ne servent qu’à ce but et pas à suivre les déplacements dans les locaux, les représentants du personnel devraient être informés ou consultés avant sa mise en place, et chaque salarié est informé du but, de la durée de conservation et de ses droits.`,
      },
      {
        question: `Une badgeuse à empreinte digitale est-elle autorisée${NBSP}?`,
        answer: `Pas pour contrôler les horaires. La CNIL juge excessif, pour suivre les horaires de travail, un dispositif biométrique (empreinte digitale, reconnaissance faciale) comme une photo prise à chaque pointage${NBSP}: c’est contraire au principe de minimisation des données (fiche mise à jour le 17 juin 2026). La biométrie reste possible pour l’accès à des locaux, à titre subsidiaire${NBSP}: l’employeur démontre qu’un badge ou un code ne suffit pas, privilégie un gabarit gardé sur un support individuel et mène une analyse d’impact. Une badgeuse installée pour la sécurité des locaux ne peut pas servir à vérifier les horaires. Pour pointer, un badge, un code ou une application sans biométrie font l’affaire.`,
      },
      {
        question: `Combien de temps garder les relevés d’heures${NBSP}?`,
        answer: `Un an pour l’inspection du travail${NBSP}: les documents qui comptent les heures de chaque salarié restent à sa disposition pendant un an, ou pendant toute la période de référence si le temps de travail s’organise sur plus d’un an, et trois ans pour les salariés au forfait jours (article D3171-16). La CNIL indique que les données de pointage utilisées pour suivre le temps de travail peuvent être gardées en archive jusqu’à 5 ans, et que les journaux d’accès aux locaux devraient être effacés au bout de 3 mois. En cas de litige sur les heures, c’est à l’employeur de fournir au juge les éléments qui justifient les horaires réellement faits (article L3171-4)${NBSP}: gardez des relevés complets.`,
      },
      {
        question: `Existe-t-il un logiciel de pointage gratuit${NBSP}?`,
        answer: `Oui. Jibble se dit «${NBSP}gratuit à vie${NBSP}» pour un nombre illimité d’utilisateurs, avec le pointage sur téléphone et sur le web et des feuilles de temps de base. Shiftbase est gratuit jusqu’à 15 salariés pour le planning et les heures saisies à la main${NBSP}; le pointage d’entrée et de sortie commence avec l’offre Basic (30${NBSP}€ par mois). D’autres s’essaient sans payer${NBSP}: 30 jours chez Planday et Eurécia, 14 jours chez Skello et Shiftbase. Pour démarrer sans logiciel, la fiche de pointage gratuite de cette page (PDF à imprimer et Excel qui calcule les heures et les heures supplémentaires) dépanne une petite équipe.`,
      },
      {
        question: `Comment compter les heures supplémentaires${NBSP}?`,
        answer: `Semaine par semaine${NBSP}: les heures supplémentaires se décomptent par semaine (article L3121-29), au-delà de la durée légale de 35${NBSP}heures. Sans accord d’entreprise ou de branche qui prévoit d’autres taux, les 8 premières sont majorées de 25${NBSP}% et les suivantes de 50${NBSP}% (article L3121-36). Une semaine à 45${NBSP}heures donne donc 8 heures à 25${NBSP}% et 2 heures à 50${NBSP}%. Un bon logiciel les calcule à partir des heures pointées et les sort pour la paie${NBSP}; la fiche de pointage Excel de cette page le fait aussi.`,
      },
      {
        question: `Quel délai pour changer le planning d’un salarié à temps partiel${NBSP}?`,
        answer: `À défaut d’accord collectif, toute modification de la répartition de ses heures entre les jours de la semaine ou les semaines du mois lui est notifiée au moins 7 jours ouvrés avant (article L3123-31). Un accord d’entreprise ou de branche peut réduire ce délai, jamais sous 3 jours ouvrés, et prévoit des contreparties pour le salarié en dessous de 7 jours ouvrés (article L3123-24). Si son contrat ne prévoyait pas ces changements, son refus n’est pas une faute (Code du travail numérique). Un bon logiciel de planning garde la date de chaque changement et prévient le salarié.`,
      },
      {
        question: `Quelles règles un planning doit-il respecter${NBSP}?`,
        answer: `Pour un salarié à temps plein${NBSP}: pas plus de 10${NBSP}heures de travail par jour, sauf dérogation, ni plus de 48${NBSP}heures sur une même semaine ou 44${NBSP}heures en moyenne sur 12 semaines${NBSP}; une pause d’au moins 20 minutes consécutives dès 6${NBSP}heures de travail dans la journée${NBSP}; au moins 11${NBSP}heures de repos d’affilée entre deux journées (Service-Public.fr, pages vérifiées le 25 septembre 2025 et le 20 septembre 2023). Votre convention collective peut ajouter ses propres règles. Plusieurs éditeurs annoncent des contrôles${NBSP}: Planday des alertes sur les règles du temps de travail dès l’offre Starter, Combo des alertes sur la convention collective, Skello une vérification du planning (heures supplémentaires, amplitude et durée du travail).`,
      },
      {
        question: `Peut-on reprendre nos plannings Excel${NBSP}?`,
        answer: `Si vos plannings, vos salariés et vos relevés d’heures sont dans Excel, je les reprends dans le nouvel outil${NBSP}; c’est prévu dans le devis. Pour un logiciel du marché, demandez avant de signer s’il importe vos salariés et vos plannings depuis un fichier Excel ou CSV, et s’il exporte vos heures le jour où vous en changez.`,
      },
    ],
  },
  relatedArticles: {
    title: 'À lire aussi',
    slugs: TIME_TRACKING_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: `Un doute sur le bon outil pour votre équipe${NBSP}?`,
    description: `Décrivez-moi votre équipe, vos horaires et vos outils actuels en quelques lignes. Je vous réponds sous 24${NBSP}h, et si un logiciel du marché vous suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
  },
}
