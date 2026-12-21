import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  ALSACE_MOSELLE_HOLIDAYS_SOURCE,
  CALENDAR_2027_TEMPLATE_PDF_PATH,
  CALENDAR_2027_TEMPLATE_UPDATED_AT,
  CALENDAR_2027_TEMPLATE_XLSX_PATH,
  PUBLIC_HOLIDAYS_2027_SOURCE,
  PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE,
  SCHOOL_HOLIDAYS_SOURCE,
  SOLIDARITY_DAY_SOURCE,
} from '~/core/constants/freeTemplates/calendar2027/pageShared'
import { NBSP } from '~/core/constants/typography'

export const CALENDAR_2027_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Calendrier 2027 Excel gratuit avec jours fériés et semaines',
    description: `Calendrier 2027 gratuit en Excel et PDF${NBSP}: jours fériés, numéros de semaine, 254${NBSP}jours ouvrés, vacances scolaires des zones A, B, C et planning des congés.`,
    inLanguage: 'fr-FR',
    schemaAbout:
      'Calendrier 2027 avec jours fériés, numéros de semaine, jours ouvrés, vacances scolaires et planning des congés',
  },
  breadcrumbLabel: 'Calendrier 2027',
  shareImage: {
    titleLines: ['Calendrier 2027', 'Excel et PDF gratuits'],
    highlight: 'Calendrier 2027',
    subtitle: 'Jours fériés, numéros de semaine, jours ouvrés, vacances scolaires et planning des congés',
    badge: 'Gratuit, sans inscription',
    icon: 'fileText',
    alt: `Calendrier 2027 gratuit${NBSP}: jours fériés, numéros de semaine, jours ouvrés, vacances scolaires des zones A, B et C et planning des congés en Excel et PDF, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Calendrier 2027',
    titleAfter: ` Excel et PDF${NBSP}: jours fériés, numéros de semaine, jours ouvrés, vacances scolaires et planning des congés`,
    reassurances: [
      `11${NBSP}jours fériés, 254${NBSP}jours ouvrés`,
      'Vacances scolaires des zones A, B et C',
      'Sans inscription ni e-mail',
    ],
    aboutTitle: 'À propos du modèle',
    description: `Un calendrier 2027 fait pour le bureau, pas pour le décor. Les douze mois tiennent sur une page A4 à l’horizontale, avec les numéros de semaine, les week-ends grisés, les jours fériés en violet, les deux ponts de l’année et les vacances scolaires des trois zones. La seconde page donne les jours ouvrés et ouvrables de chaque mois, et l’Excel les calcule et ajoute un planning des congés où chaque personne a sa ligne et chaque jour de 2027 sa colonne.`,
    authorIntro: 'Modèle préparé par',
    authorBio:
      'développeur d’applications métier près de Rennes. J’ai relevé chaque jour férié et chaque date de vacances scolaires sur Service-Public et dans le Code du travail, puis recompté les jours ouvrés de 2027 mois par mois, pour que le calendrier serve à prévoir l’année.',
    updatedAt: CALENDAR_2027_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les dirigeants, les assistants de direction, les gestionnaires de paie et les chefs d’équipe qui préparent l’année. Deux fichiers, aucun formulaire à remplir${NBSP}: le PDF s’imprime et s’affiche au mur, l’Excel calcule les jours ouvrés et tient le planning des congés de l’équipe.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: CALENDAR_2027_TEMPLATE_PDF_PATH,
        format: `PDF, 2${NBSP}pages A4, à imprimer`,
      },
      {
        label: 'Télécharger la version Excel',
        href: CALENDAR_2027_TEMPLATE_XLSX_PATH,
        format: `Excel, 4${NBSP}feuilles, jours ouvrés calculés`,
      },
    ],
    footnote: `Modèle libre d’utilisation, à adapter à votre entreprise. Les jours chômés et les ponts dépendent aussi de votre convention collective ou de votre employeur${NBSP}; ce calendrier n’est pas un conseil juridique.`,
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Un calendrier de l’année, les jours ouvrés, les vacances scolaires et un planning des congés',
    intro: `Le PDF tient sur deux pages A4 à l’horizontale${NBSP}: l’année entière sur la première, les vacances scolaires et les jours ouvrés sur la seconde. L’Excel reprend tout en quatre feuilles, avec les calculs, et ajoute un planning des congés à remplir.`,
    documents: [
      {
        title: 'Le calendrier 2027 sur une page',
        format: `Page 1 du PDF, feuille «${NBSP}Calendrier 2027${NBSP}» de l’Excel`,
        items: [
          'Les douze mois côte à côte, un jour par ligne, sur une seule page A4 à l’horizontale',
          `Le numéro de semaine chaque lundi${NBSP}: la semaine 1 commence le lundi 4${NBSP}janvier 2027, et l’année compte 52${NBSP}semaines`,
          `Les 11${NBSP}jours fériés en violet avec leur nom, les week-ends grisés, le Vendredi saint et le 26${NBSP}décembre marqués à part pour l’Alsace-Moselle`,
          `Les deux ponts de 2027 signalés, le vendredi 7${NBSP}mai et le vendredi 12${NBSP}novembre`,
          'Les vacances scolaires des zones A, B et C en barres de couleur le long de chaque mois',
          'Le nombre de jours ouvrés sous le nom de chaque mois',
        ],
      },
      {
        title: 'Jours ouvrés, jours fériés et vacances scolaires',
        format: `Page 2 du PDF, feuilles «${NBSP}Jours ouvrés${NBSP}» et «${NBSP}Vacances scolaires${NBSP}» de l’Excel`,
        items: [
          'Les jours ouvrés (du lundi au vendredi) et ouvrables (du lundi au samedi) de chaque mois, jours fériés déduits, avec le total de l’année et une ligne pour l’Alsace-Moselle',
          'Les jours ouvrés de chaque trimestre, de 62 à 65',
          `Les 11${NBSP}jours fériés et les 2 d’Alsace-Moselle, avec leur date et leur numéro de semaine, et dans le PDF ce qu’ils changent${NBSP}: week-end de trois jours, pont possible, jour tombé un samedi ou un dimanche`,
          'Les vacances scolaires de Noël 2026 à l’été 2028 par zone, avec le jour du départ et celui de la reprise des cours',
          'Les académies de chaque zone, pour retrouver la vôtre',
          'Dans l’Excel, des totaux qui se recalculent si vous retirez un jour férié de la liste, par exemple un lundi de Pentecôte travaillé',
        ],
      },
      {
        title: 'Planning des congés 2027',
        format: `Feuille «${NBSP}Planning des congés${NBSP}» de l’Excel, sans équivalent dans le PDF`,
        items: [
          `Une personne par ligne (20${NBSP}lignes), les 365${NBSP}jours de 2027 en colonnes, les week-ends grisés et les jours fériés en violet`,
          'Les vacances scolaires des trois zones au-dessus des noms, pour voir venir les semaines les plus demandées',
          `Un code par jour d’absence, choisi dans une liste${NBSP}: CP pour les congés payés, RTT, ABS pour une autre absence`,
          `Pour chaque personne, les jours de CP, de RTT et d’absence pris, comptés en jours ouvrés ou ouvrables selon votre réglage, jours fériés exclus, et ceux d’Alsace-Moselle aussi si vous choisissez «${NBSP}oui${NBSP}» en haut de la feuille`,
          `Une ligne «${NBSP}Absents ce jour${NBSP}» qui passe en rouge quand trop de monde manque le même jour, seuil à régler`,
          'Une impression d’un mois par page, avec les noms répétés',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Préparer son année 2027 en quatre étapes',
    intro: `Le calendrier et les tableaux sont déjà remplis${NBSP}: il reste à les adapter à votre entreprise. Dans l’Excel, vous ne tapez que dans le planning des congés, et dans la liste des jours fériés si l’un d’eux est travaillé.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Repérez votre zone et vos jours fériés',
        description: `Trouvez votre académie dans la liste des zones et suivez sa couleur sur le calendrier. Si votre entreprise travaille certains jours fériés, notez-les${NBSP}: seul le 1er${NBSP}mai est obligatoirement chômé. En Alsace-Moselle, tous les jours fériés sont chômés, et le 26${NBSP}décembre s’y ajoute. Si votre commune a un temple protestant ou une église mixte, le Vendredi saint aussi${NBSP}: choisissez alors «${NBSP}oui${NBSP}» en haut de la feuille «${NBSP}Planning des congés${NBSP}».`,
      },
      {
        label: 'Étape 2',
        title: 'Fixez les ponts et la journée de solidarité',
        description: `Décidez si vous accordez le pont du vendredi 7${NBSP}mai et celui du vendredi 12${NBSP}novembre, et à quelle date tombe la journée de solidarité. Si le lundi de Pentecôte est travaillé, effacez sa date dans la feuille «${NBSP}Jours ouvrés${NBSP}»${NBSP}: mai passe à 20${NBSP}jours ouvrés.`,
      },
      {
        label: 'Étape 3',
        title: 'Remplissez le planning des congés',
        description: `Dans la feuille «${NBSP}Planning des congés${NBSP}», choisissez en haut si vous comptez en jours ouvrés ou ouvrables, tapez un nom par ligne, puis un code dans la case de chaque jour d’absence${NBSP}: CP, RTT ou ABS. Les colonnes de chaque personne se calculent seules.`,
      },
      {
        label: 'Étape 4',
        title: 'Surveillez les jours trop chargés',
        description: `La ligne «${NBSP}Absents ce jour${NBSP}» compte les absents de chaque date et passe en rouge au-delà du seuil que vous fixez. Imprimez le mois en cours pour l’afficher, et le PDF de l’année pour le mur du bureau.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que la règle impose',
    title: `Jours fériés, ponts, Alsace-Moselle${NBSP}: ce que disent les textes pour 2027`,
    intro: `Les dates du calendrier viennent de Service-Public et du Code du travail, relevées le 21${NBSP}décembre 2026. Six règles disent ce que ces dates changent pour l’entreprise${NBSP}; elles ne remplacent ni votre convention collective ni un conseil juridique.`,
    facts: [
      {
        contextLabel: 'Code du travail, L3133-1',
        title: 'Onze jours fériés en 2027, dont quatre un samedi ou un dimanche',
        text: `Le Code du travail fixe onze fêtes légales. En 2027, Service-Public les date ainsi${NBSP}: vendredi 1er${NBSP}janvier, lundi de Pâques le 29${NBSP}mars, samedi 1er${NBSP}mai, Ascension le jeudi 6${NBSP}mai, samedi 8${NBSP}mai, lundi de Pentecôte le 17${NBSP}mai, mercredi 14${NBSP}juillet, dimanche 15${NBSP}août, lundi 1er${NBSP}novembre, jeudi 11${NBSP}novembre et samedi 25${NBSP}décembre. Sept tombent en semaine, d’où les 254${NBSP}jours ouvrés de l’année.`,
        sourceName: PUBLIC_HOLIDAYS_2027_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_2027_SOURCE.url,
      },
      {
        contextLabel: 'Secteur privé',
        title: `Hors Alsace-Moselle, seul le 1er${NBSP}mai est obligatoirement chômé`,
        text: `Les autres jours fériés sont chômés si une convention, un accord collectif ou, à défaut, l’employeur le décide. Chômer un jour férié n’entraîne aucune perte de salaire pour un salarié qui a au moins 3${NBSP}mois d’ancienneté, et celui qui travaille le 1er${NBSP}mai est payé double. Un jour férié qui tombe un jour habituellement non travaillé ne donne droit à aucun jour de congé en plus, sauf convention plus favorable.`,
        sourceName: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.url,
      },
      {
        contextLabel: 'Ponts',
        title: 'Deux ponts possibles en 2027, aucun obligatoire',
        text: `Le vendredi 7${NBSP}mai, après l’Ascension, et le vendredi 12${NBSP}novembre, après le 11${NBSP}novembre, se prêtent à un pont. Aucune réglementation ne l’impose${NBSP}: il est prévu par une convention, un accord collectif, ou décidé par l’employeur. Les heures non travaillées peuvent être récupérées dans les 12${NBSP}mois qui précèdent ou qui suivent le pont, sans majoration de salaire.`,
        sourceName: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.url,
      },
      {
        contextLabel: 'Alsace-Moselle, L3134-13',
        title: 'Deux jours fériés de plus dans le Bas-Rhin, le Haut-Rhin et la Moselle',
        text: `Le Code du travail y ajoute le Vendredi saint, dans les communes qui ont un temple protestant ou une église mixte, et le second jour de Noël. Il y rend aussi tous les jours fériés chômés, pas seulement le 1er${NBSP}mai. En 2027, le Vendredi saint tombe le 26${NBSP}mars et le 26${NBSP}décembre un dimanche${NBSP}: là où le Vendredi saint est férié, l’année compte 253${NBSP}jours ouvrés au lieu de 254. Le calendrier et l’Excel les marquent à part.`,
        sourceName: ALSACE_MOSELLE_HOLIDAYS_SOURCE.name,
        sourceUrl: ALSACE_MOSELLE_HOLIDAYS_SOURCE.url,
      },
      {
        contextLabel: 'Journée de solidarité',
        title: 'Pas forcément le lundi de Pentecôte',
        text: `Chaque salarié du privé travaille 7${NBSP}heures de plus par an, au prorata pour un temps partiel, sans rémunération en plus s’il est mensualisé. La date est fixée par accord ou, à défaut, par l’employeur après avis du CSE s’il existe${NBSP}: un jour férié précédemment chômé autre que le 1er${NBSP}mai (en Alsace-Moselle, ni le Vendredi saint ni les 25 et 26${NBSP}décembre), un jour de RTT ou des heures fractionnées. La loi n’impose pas le lundi de Pentecôte${NBSP}; s’il est travaillé, mai compte 20${NBSP}jours ouvrés.`,
        sourceName: SOLIDARITY_DAY_SOURCE.name,
        sourceUrl: SOLIDARITY_DAY_SOURCE.url,
      },
      {
        contextLabel: 'Vacances scolaires',
        title: 'Trois zones, des départs après les cours',
        text: `La métropole est découpée en trois zones d’académies, qui partent à des dates décalées en hiver et au printemps. Les vacances débutent après les cours le jour indiqué, le vendredi pour les élèves qui n’ont pas cours le samedi, et les cours reprennent le matin du jour de reprise. La Corse et l’outre-mer ont leur propre calendrier.`,
        sourceName: SCHOOL_HOLIDAYS_SOURCE.name,
        sourceUrl: SCHOOL_HOLIDAYS_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Calendrier 2027${NBSP}: vos questions`,
    questions: [
      {
        question: `Le calendrier 2027 est-il vraiment gratuit${NBSP}?`,
        answer: `Oui. Le PDF et l’Excel se téléchargent sans inscription ni adresse e-mail, et vous pouvez les imprimer et les partager autant que vous voulez. L’Excel se modifie librement, ligne «${NBSP}modèle proposé par Dibodev${NBSP}» comprise.`,
      },
      {
        question: `Combien y a-t-il de jours ouvrés en 2027${NBSP}?`,
        answer: `254${NBSP}jours ouvrés, du lundi au vendredi, une fois déduits les 7${NBSP}jours fériés qui tombent en semaine, et 303${NBSP}jours ouvrables, du lundi au samedi. En Alsace-Moselle, dans les communes où le Vendredi saint du 26${NBSP}mars est férié, il en retire un${NBSP}: 253${NBSP}jours ouvrés et 302 ouvrables. Mai est le mois qui en compte le moins, 19, et décembre le plus, 23. Si le lundi de Pentecôte est travaillé comme journée de solidarité, comptez 255${NBSP}jours ouvrés.`,
      },
      {
        question: `Quels jours fériés tombent un week-end en 2027${NBSP}?`,
        answer: `Quatre sur onze${NBSP}: le 1er${NBSP}mai, le 8${NBSP}mai et Noël tombent un samedi, l’Assomption un dimanche. Pour un salarié qui ne travaille pas ces jours-là, Service-Public est clair${NBSP}: aucun jour de congé en plus, sauf si la convention collective prévoit mieux. Les sept autres tombent en semaine, dont trois lundis${NBSP}: le lundi de Pâques, le lundi de Pentecôte et la Toussaint.`,
      },
      {
        question: `Quels sont les ponts de 2027${NBSP}?`,
        answer: `Deux${NBSP}: le vendredi 7${NBSP}mai, entre l’Ascension du jeudi 6 et le week-end, et le vendredi 12${NBSP}novembre, après le 11${NBSP}novembre qui tombe un jeudi. Les élèves n’ont pas classe le vendredi 7${NBSP}mai. Le 14${NBSP}juillet tombe un mercredi, sans pont d’un jour, et le 1er${NBSP}janvier, le lundi de Pâques, le lundi de Pentecôte et la Toussaint donnent des week-ends de trois jours sans rien poser. Le pont n’est pas un droit${NBSP}: il est prévu par un accord ou décidé par l’employeur.`,
      },
      {
        question: `Quelles sont les dates des vacances scolaires 2027${NBSP}?`,
        answer: `En hiver, la zone C part la première, le samedi 6${NBSP}février 2027, puis la zone A le 13${NBSP}février et la zone B le 20${NBSP}février, pour deux semaines. Au printemps, même ordre${NBSP}: zone C le 3${NBSP}avril, zone A le 10${NBSP}avril, zone B le 17${NBSP}avril. Les vacances d’été commencent le samedi 3${NBSP}juillet 2027 pour tous, et la rentrée des élèves a lieu le jeudi 2${NBSP}septembre. Les trois zones partent ensuite le samedi 23${NBSP}octobre pour la Toussaint et le samedi 18${NBSP}décembre pour Noël.`,
      },
      {
        question: `Quelle zone de vacances scolaires pour ma ville${NBSP}?`,
        answer: `La zone dépend de l’académie de votre département${NBSP}: Brest, par exemple, dépend de l’académie de Rennes, et Saint-Étienne de celle de Lyon. Zone A${NBSP}: Besançon, Bordeaux, Clermont-Ferrand, Dijon, Grenoble, Limoges, Lyon et Poitiers. Zone B${NBSP}: Aix-Marseille, Amiens, Lille, Nancy-Metz, Nantes, Nice, Normandie, Orléans-Tours, Reims, Rennes et Strasbourg. Zone C${NBSP}: Créteil, Montpellier, Paris, Toulouse et Versailles. La Corse et l’outre-mer ont leur propre calendrier, pas encore connu pour 2027-2028.`,
      },
      {
        question: `Comment sont numérotées les semaines en 2027${NBSP}?`,
        answer: `Le calendrier suit la norme ISO 8601${NBSP}: la semaine commence le lundi, et la semaine 1 est celle qui contient le premier jeudi de janvier. En 2027, elle commence donc le lundi 4${NBSP}janvier, et les 1er, 2 et 3${NBSP}janvier appartiennent à la semaine 53 de 2026. L’année compte 52${NBSP}semaines${NBSP}: le vendredi 31${NBSP}décembre est en semaine 52.`,
      },
      {
        question: `Comment remplir le planning des congés${NBSP}?`,
        answer: `Dans la feuille «${NBSP}Planning des congés${NBSP}» de l’Excel, choisissez d’abord en haut si les congés se comptent en jours ouvrés ou ouvrables, puis tapez un nom par ligne. Dans la case de chaque jour d’absence, choisissez CP, RTT ou ABS${NBSP}: les colonnes de la personne comptent les jours pris, hors dimanches et jours fériés, et hors samedis si vous comptez en jours ouvrés. En jours ouvrables, mettez aussi CP le samedi, car une semaine de congé compte alors six jours. Pour la demande elle-même, prenez notre modèle de demande de congé.`,
      },
      {
        question: `Et quand le planning ne tient plus dans Excel${NBSP}?`,
        answer: `Un fichier partagé suffit pour une petite équipe. Quand les demandes arrivent par plusieurs canaux, que plusieurs personnes modifient le planning en même temps et qu’il faut aussi suivre les heures, un logiciel de planning fait ce travail à votre place. Le test «${NBSP}Quel logiciel de planning et de pointage${NBSP}?${NBSP}» vous dit lequel choisir en six questions.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand le planning des congés se recopie d’un fichier à l’autre, que chacun en garde sa version et que les absences, les heures et les plannings vivent dans trois outils, une application qui réunit tout vous rend des heures. Décrivez-moi votre organisation${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: 'Comparer les logiciels de planning et de pointage',
  },
}
