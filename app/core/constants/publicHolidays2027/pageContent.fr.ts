import type { DibodevPublicHolidays2027PageContent } from '~/core/types/DibodevPublicHolidays2027Page'
import {
  ALSACE_MOSELLE_HOLIDAYS_SOURCE,
  PUBLIC_HOLIDAYS_2027_SOURCE,
  PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE,
  SOLIDARITY_DAY_SOURCE,
} from '~/core/constants/freeTemplates/calendar2027/pageShared'
import { NBSP } from '~/core/constants/typography'

/** French content of the 2027 public holidays page; official pages read on 28 December 2026. */
export const PUBLIC_HOLIDAYS_2027_PAGE_CONTENT_FR: DibodevPublicHolidays2027PageContent = {
  meta: {
    title: `Jours fériés 2027${NBSP}: dates, ponts et jours ouvrés`,
    description: `Les 11${NBSP}jours fériés de 2027 avec leur jour, les ponts à poser, les 254${NBSP}jours ouvrés mois par mois et la règle pour l’employeur. Dates officielles.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Jours fériés, ponts, jours ouvrés et jours ouvrables en France en 2027',
  },
  breadcrumbLabel: 'Jours fériés et ponts 2027',
  hero: {
    titlePart1: `Jours fériés 2027${NBSP}: `,
    titleHighlight: 'les 11 dates, les ponts',
    titlePart2: ' et les jours ouvrés de chaque mois',
    description:
      'Sept jours fériés tombent en semaine en 2027, quatre un samedi ou un dimanche. Voici les dates, les ponts possibles et le nombre de jours travaillés de chaque mois, pour préparer le planning et les congés de votre équipe.',
    cta: 'Voir les dates',
    ctaSecondary: 'Télécharger le calendrier 2027',
    reassurances: [`Dates relues le 28${NBSP}décembre 2026`, 'Sources officielles en lien', 'Alsace-Moselle comprise'],
    stats: [
      { value: '7 sur 11', label: 'jours fériés du lundi au vendredi' },
      { value: '2', label: 'ponts avec un seul jour à poser' },
      { value: '254', label: 'jours ouvrés dans l’année' },
    ],
  },
  holidays: {
    eyebrow: 'Les dates',
    title: 'Les 11 jours fériés de 2027 et leur jour de la semaine',
    intro:
      'Ces dates valent pour toute la France. L’Alsace-Moselle a deux jours de plus, et l’outre-mer des dates propres pour l’abolition de l’esclavage.',
    nameColumnLabel: 'Jour férié',
    dateColumnLabel: 'Date en 2027',
    effectColumnLabel: 'Ce que ça donne',
    items: {
      newYear: { name: 'Jour de l’an', effect: 'Week-end de trois jours, sans rien poser' },
      easterMonday: { name: 'Lundi de Pâques', effect: 'Week-end de trois jours, sans rien poser' },
      labourDay: { name: 'Fête du travail', effect: 'Tombe un samedi' },
      ascension: { name: 'Ascension', effect: `Pont possible le vendredi 7${NBSP}mai` },
      victoryDay: { name: 'Victoire de 1945', effect: 'Tombe un samedi, juste après l’Ascension' },
      whitMonday: {
        name: 'Lundi de Pentecôte',
        effect: 'Week-end de trois jours, sauf s’il est travaillé comme journée de solidarité',
      },
      nationalDay: {
        name: 'Fête nationale',
        effect: `Au milieu de la semaine${NBSP}: deux jours à poser pour faire un pont`,
      },
      assumption: { name: 'Assomption', effect: 'Tombe un dimanche' },
      allSaints: { name: 'Toussaint', effect: 'Week-end de trois jours, pendant les vacances scolaires' },
      armistice: { name: 'Armistice de 1918', effect: `Pont possible le vendredi 12${NBSP}novembre` },
      christmas: { name: 'Noël', effect: 'Tombe un samedi' },
    },
    weekendCallout: {
      emphasizedIntro: `Quatre jours fériés tombent un week-end${NBSP}:`,
      text: `les samedis 1er${NBSP}mai, 8${NBSP}mai et 25${NBSP}décembre, et le dimanche 15${NBSP}août. Un salarié qui ne travaille pas ce jour-là n’a pas droit à un jour de congé en plus, sauf si votre convention collective prévoit mieux.`,
      footnote: `En Alsace-Moselle, ajoutez le Vendredi saint (26${NBSP}mars 2027, dans certaines communes) et le 26${NBSP}décembre, qui tombe un dimanche.`,
    },
  },
  bridges: {
    eyebrow: 'Les ponts',
    title: 'Quels jours poser pour faire le pont en 2027',
    intro: 'Calcul fait pour une personne qui travaille du lundi au vendredi, avec tous les jours fériés chômés.',
    nameColumnLabel: 'Période',
    leaveColumnLabel: 'À poser',
    restColumnLabel: 'Repos d’affilée',
    leaveCountSingular: `1${NBSP}jour`,
    leaveCountTemplate: `{count}${NBSP}jours`,
    restCountTemplate: `{count}${NBSP}jours`,
    items: {
      ascension: { name: 'Pont de l’Ascension', leaveDays: `Vendredi 7${NBSP}mai` },
      armistice: { name: `Pont du 11${NBSP}novembre`, leaveDays: `Vendredi 12${NBSP}novembre` },
      beforeNationalDay: {
        name: `14${NBSP}juillet, début de semaine`,
        leaveDays: `Lundi 12 et mardi 13${NBSP}juillet`,
      },
      afterNationalDay: {
        name: `14${NBSP}juillet, fin de semaine`,
        leaveDays: `Jeudi 15 et vendredi 16${NBSP}juillet`,
      },
      easterWeek: { name: 'Semaine après Pâques', leaveDays: `Du mardi 30${NBSP}mars au vendredi 2${NBSP}avril` },
      earlyMay: {
        name: `Du 1er${NBSP}mai à l’Ascension`,
        leaveDays: `Lundi 3, mardi 4, mercredi 5 et vendredi 7${NBSP}mai`,
      },
      allSaintsWeek: { name: 'Semaine de la Toussaint', leaveDays: `Du mardi 2 au vendredi 5${NBSP}novembre` },
      ascensionToWhitMonday: {
        name: 'De l’Ascension à la Pentecôte',
        leaveDays: `Vendredi 7${NBSP}mai, puis du lundi 10 au vendredi 14${NBSP}mai`,
      },
    },
    callout: {
      emphasizedIntro: `Le pont n’est pas un droit${NBSP}:`,
      text: `aucune loi ne l’impose. Il vient d’un accord, de la convention collective ou de votre décision. Si vous fermez l’entreprise ce jour-là, les heures perdues peuvent être récupérées dans les 12${NBSP}mois avant ou après.`,
      footnote: `Si le lundi de Pentecôte est travaillé chez vous, la dernière ligne s’arrête au dimanche 16${NBSP}mai, soit 11${NBSP}jours.`,
    },
  },
  workingDays: {
    eyebrow: 'Jours ouvrés et ouvrables',
    title: 'Combien de jours travaillés chaque mois en 2027',
    intro:
      'Les jours ouvrés vont du lundi au vendredi, les jours ouvrables du lundi au samedi. Les jours fériés sont déjà retirés.',
    monthColumnLabel: 'Mois',
    holidayColumnLabel: 'Fériés en semaine',
    weekdayColumnLabel: 'Jours ouvrés',
    mondayToSaturdayColumnLabel: 'Jours ouvrables',
    totalLabel: 'Année 2027',
    callout: {
      emphasizedIntro: `À ajuster selon votre entreprise${NBSP}:`,
      text: `si le lundi de Pentecôte est travaillé, comptez un jour de plus en mai, soit 255${NBSP}jours ouvrés et 304${NBSP}jours ouvrables. Là où le Vendredi saint est férié, en Alsace-Moselle, comptez un jour de moins en mars, soit 253 et 302.`,
      footnote: `«${NBSP}Fériés en semaine${NBSP}» compte les jours fériés du lundi au vendredi. Les samedis fériés (1er${NBSP}mai, 8${NBSP}mai et 25${NBSP}décembre) sont aussi retirés des jours ouvrables.`,
    },
  },
  sources: {
    eyebrow: 'Ce que dit la loi',
    title: `Jours fériés${NBSP}: la règle pour l’employeur`,
    intro:
      'L’essentiel pour le secteur privé, avec la page officielle à chaque fois. Votre convention collective peut prévoir mieux.',
    facts: [
      {
        contextLabel: `1er${NBSP}mai`,
        title: 'Le seul jour férié obligatoirement chômé et payé',
        text: `La règle vaut pour tous les salariés, sauf quand l’activité ne peut pas s’arrêter, comme à l’hôpital ou dans les transports. Un salarié qui travaille le 1er${NBSP}mai est payé double.`,
        sourceName: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.url,
      },
      {
        contextLabel: 'Les dix autres',
        title: 'Chômés selon l’accord, la convention ou votre décision',
        text: `Sans accord ni convention sur le sujet, c’est l’employeur qui décide. Un jour férié chômé ne fait perdre aucun salaire à une personne qui a au moins 3${NBSP}mois d’ancienneté, et ses heures ne se récupèrent pas.`,
        sourceName: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.url,
      },
      {
        contextLabel: `Lundi 17${NBSP}mai 2027`,
        title: 'Pentecôte et journée de solidarité',
        text: `Un salarié à temps plein doit 7${NBSP}heures de travail par an au titre de la solidarité. La loi n’impose pas le lundi de Pentecôte. La date est fixée par accord ou, à défaut, par l’employeur après avis du CSE s’il existe. Elle ne peut pas être le 1er${NBSP}mai.`,
        sourceName: SOLIDARITY_DAY_SOURCE.name,
        sourceUrl: SOLIDARITY_DAY_SOURCE.url,
      },
      {
        contextLabel: 'Alsace-Moselle',
        title: 'Deux jours de plus, et tous sont chômés',
        text: `Dans le Bas-Rhin, le Haut-Rhin et la Moselle, le 26${NBSP}décembre est férié, et le Vendredi saint aussi dans les communes qui ont un temple protestant ou une église mixte. En 2027${NBSP}: dimanche 26${NBSP}décembre et vendredi 26${NBSP}mars.`,
        sourceName: ALSACE_MOSELLE_HOLIDAYS_SOURCE.name,
        sourceUrl: ALSACE_MOSELLE_HOLIDAYS_SOURCE.url,
      },
    ],
    author: {
      emphasizedIntro: `Qui tient cette page${NBSP}:`,
      text: 'Léo Guillaume (Dibodev), développeur de logiciels de gestion près de Rennes. Les dates viennent de Service-Public. Les ponts et les jours ouvrés sont calculés à partir de ces dates.',
      footnote: `Dates relues le 28${NBSP}décembre 2026. Cette page informe, elle ne remplace pas un conseil juridique.`,
    },
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Jours fériés 2027${NBSP}: vos questions`,
    questions: [
      {
        question: `Combien de jours fériés en 2027${NBSP}?`,
        answer: `Onze, comme chaque année. Sept tombent du lundi au vendredi, trois un samedi et un le dimanche. En Alsace-Moselle, il y en a jusqu’à treize, avec le Vendredi saint dans certaines communes et le 26${NBSP}décembre.`,
      },
      {
        question: `Quels ponts en 2027${NBSP}?`,
        answer: `Deux ponts demandent un seul jour${NBSP}: le vendredi 7${NBSP}mai après l’Ascension, et le vendredi 12${NBSP}novembre après l’Armistice. Chacun donne 4${NBSP}jours de repos d’affilée. Pour le 14${NBSP}juillet, un mercredi, il faut poser deux jours pour en avoir cinq.`,
      },
      {
        question: `Le 8${NBSP}mai 2027 tombe quel jour${NBSP}?`,
        answer: `Un samedi, deux jours après l’Ascension du jeudi 6${NBSP}mai. Le 1er${NBSP}mai 2027 tombe aussi un samedi.`,
      },
      {
        question: `Combien de jours ouvrés en 2027${NBSP}?`,
        answer: `254${NBSP}jours ouvrés, du lundi au vendredi, et 303${NBSP}jours ouvrables, du lundi au samedi, jours fériés déduits. Mai est le mois le plus court avec 19${NBSP}jours ouvrés, décembre le plus long avec 23.`,
      },
      {
        question: `Quand tombent Pâques, l’Ascension et la Pentecôte en 2027${NBSP}?`,
        answer: `Le dimanche de Pâques est le 28${NBSP}mars 2027, le lundi de Pâques le 29${NBSP}mars. L’Ascension est le jeudi 6${NBSP}mai et le lundi de Pentecôte le 17${NBSP}mai.`,
      },
      {
        question: `Le lundi de Pentecôte 2027 est-il travaillé${NBSP}?`,
        answer: `Cela dépend de l’entreprise. Le lundi 17${NBSP}mai 2027 est un jour férié, mais il peut être choisi comme journée de solidarité. La loi ne l’impose pas${NBSP}: la date est fixée par accord ou, à défaut, par l’employeur.`,
      },
      {
        question: `Un jour férié qui tombe un samedi est-il récupéré${NBSP}?`,
        answer: `Non, pas d’après la loi. Si le jour férié tombe un jour où le salarié ne travaille pas d’habitude, il n’a pas de jour de congé en plus. Une convention collective peut prévoir mieux${NBSP}: vérifiez la vôtre.`,
      },
    ],
  },
  contactCta: {
    title: `Un tableur ne suffit plus pour vos plannings${NBSP}?`,
    description: `Je suis Léo Guillaume (Dibodev). Je développe des outils de planning, de congés et de pointage sur mesure${NBSP}: 2${NBSP}500 à 7${NBSP}000${NBSP}€ pour un complément à votre logiciel, 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour un outil complet. Le premier avis est gratuit.`,
    button: 'Demander un avis gratuit',
  },
}
