import type { DibodevWeekNumbers2027PageContent } from '~/core/types/DibodevWeekNumbers2027Page'
import {
  PUBLIC_HOLIDAYS_2027_SOURCE,
  SCHOOL_HOLIDAYS_SOURCE,
} from '~/core/constants/freeTemplates/calendar2027/pageShared'
import { NBSP } from '~/core/constants/typography'
import { ISO_WEEK_RULE_SOURCE } from '~/core/constants/weekNumbers2027/pageShared'

/** French content of the 2027 week numbers page; sources read on 28 December 2026. */
export const WEEK_NUMBERS_2027_PAGE_CONTENT_FR: DibodevWeekNumbers2027PageContent = {
  meta: {
    title: `Numéros de semaine 2027${NBSP}: les 52${NBSP}semaines et leurs dates`,
    description: `Le calendrier des 52${NBSP}semaines de 2027, du lundi au dimanche, avec les jours fériés. La semaine 1 commence le lundi 4${NBSP}janvier 2027.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Numéros des semaines de 2027 selon la norme ISO 8601, avec leurs dates',
  },
  breadcrumbLabel: 'Numéros de semaine 2027',
  hero: {
    titlePart1: `Numéros de semaine 2027${NBSP}: `,
    titleHighlight: 'le calendrier',
    titlePart2: ` des 52${NBSP}semaines`,
    description: `L’année 2027 compte 52${NBSP}semaines. La semaine 1 commence le lundi 4${NBSP}janvier 2027.\n\nVoici les dates de chaque semaine, du lundi au dimanche, avec les jours fériés en France.`,
    cta: 'Voir les semaines',
    ctaSecondary: 'Télécharger le calendrier 2027',
    reassurances: ['Norme ISO 8601, utilisée en France', 'Jours fériés compris', 'Semaines paires et impaires'],
    stats: [
      { value: '52', label: 'semaines en 2027' },
      { value: `4${NBSP}janvier`, label: 'début de la semaine 1' },
      { value: `27${NBSP}décembre`, label: 'début de la semaine 52' },
    ],
  },
  weeks: {
    eyebrow: 'Le calendrier',
    title: `Les 52${NBSP}semaines de 2027 et leurs dates`,
    intro: 'Chaque semaine va du lundi au dimanche. Les jours fériés sont notés dans la semaine où ils tombent.',
    weekColumnLabel: 'Semaine',
    datesColumnLabel: 'Du lundi au dimanche',
    holidaysColumnLabel: 'Jours fériés',
    weekDatesTemplate: '{monday} au {sunday}',
    dayWithYearTemplate: `{day}${NBSP}{year}`,
    quarterTitleTemplate: `Semaines {firstWeek} à {lastWeek}${NBSP}: {months}`,
    quarters: {
      first: 'de janvier à début avril',
      second: 'd’avril à début juillet',
      third: 'de juillet à début octobre',
      fourth: 'd’octobre à début janvier',
    },
    callout: {
      emphasizedIntro: `Et le 1er${NBSP}janvier 2027${NBSP}?`,
      text: `Les 1er, 2 et 3${NBSP}janvier 2027 sont dans la semaine 53 de 2026, qui va du lundi 28${NBSP}décembre 2026 au dimanche 3${NBSP}janvier 2027.`,
      footnote: `La semaine 52 de 2027 finit le dimanche 2${NBSP}janvier 2028. La semaine 1 de 2028 commence le lundi 3${NBSP}janvier 2028.`,
    },
  },
  keyDates: {
    eyebrow: 'Dates utiles',
    title: 'Le numéro de semaine des grandes dates de 2027',
    intro: 'Avec la parité de la semaine, pour les plannings et les gardes alternées.',
    nameColumnLabel: 'Événement',
    dateColumnLabel: 'Date en 2027',
    weekColumnLabel: 'Semaine',
    parityColumnLabel: 'Paire ou impaire',
    weekTemplate: `Semaine${NBSP}{week}`,
    evenLabel: 'Paire',
    oddLabel: 'Impaire',
    items: {
      summerTime: 'Passage à l’heure d’été',
      summerHolidays: 'Début des vacances d’été',
      backToSchool: 'Rentrée des élèves',
      winterTime: 'Passage à l’heure d’hiver',
      christmas: 'Noël',
      newYearsEve: 'Saint-Sylvestre',
    },
    parityCallout: {
      emphasizedIntro: `Deux semaines impaires de suite${NBSP}:`,
      text: `la semaine 53 de 2026 et la semaine 1 de 2027 sont toutes les deux impaires. Du 28${NBSP}décembre 2026 au 10${NBSP}janvier 2027, un planning calé sur les semaines paires et impaires ne change donc pas de côté.`,
      footnote:
        'Pour une garde alternée, relisez votre jugement ou votre accord. Il peut prévoir une autre règle pendant les vacances scolaires.',
    },
  },
  sources: {
    eyebrow: 'La règle',
    title: 'Comment les semaines sont numérotées',
    intro: 'La règle de calcul, la fonction Excel et les pages officielles pour les dates françaises.',
    facts: [
      {
        contextLabel: 'Norme ISO 8601',
        title: 'La semaine 1 contient le premier jeudi de l’année',
        text: `La semaine commence le lundi. La semaine 1 est celle du premier jeudi de janvier, donc toujours celle du 4${NBSP}janvier. En 2027, ce jeudi est le 7${NBSP}janvier. Source en anglais.`,
        sourceName: ISO_WEEK_RULE_SOURCE.name,
        sourceUrl: ISO_WEEK_RULE_SOURCE.url,
      },
      {
        contextLabel: 'Excel',
        title: 'La fonction NO.SEMAINE.ISO',
        text: 'Elle donne le numéro de semaine ISO d’une date.',
        sourceName: 'Microsoft',
        sourceUrl: 'https://support.microsoft.com/fr-fr/excel/functions/isoweeknum-function',
      },
      {
        contextLabel: 'Jours fériés',
        title: 'Les 11 jours fériés de 2027',
        text: `Les dates viennent de Service-Public. Le 1er${NBSP}janvier 2028 est ajouté au tableau, car il tombe dans la semaine 52 de 2027.`,
        sourceName: PUBLIC_HOLIDAYS_2027_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_2027_SOURCE.url,
      },
      {
        contextLabel: 'Vacances scolaires',
        title: 'Le début de l’été et la rentrée',
        text: `Les vacances d’été commencent le samedi 3${NBSP}juillet 2027 et les élèves reprennent le jeudi 2${NBSP}septembre, dans les zones A, B et C.`,
        sourceName: SCHOOL_HOLIDAYS_SOURCE.name,
        sourceUrl: SCHOOL_HOLIDAYS_SOURCE.url,
      },
    ],
    author: {
      emphasizedIntro: `Qui tient cette page${NBSP}:`,
      text: 'Léo Guillaume (Dibodev), développeur de logiciels de gestion près de Rennes. Les semaines sont calculées par un programme, selon la norme ISO 8601.',
      footnote: `Semaines et sources vérifiées le 28${NBSP}décembre 2026.`,
    },
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Semaines de 2027${NBSP}: vos questions`,
    questions: [
      {
        question: `Combien de semaines en 2027${NBSP}?`,
        answer: `L’année 2027 compte 52${NBSP}semaines, du lundi 4${NBSP}janvier 2027 au dimanche 2${NBSP}janvier 2028. L’année 2026 en compte 53.`,
      },
      {
        question: `Quelle est la semaine 1 de 2027${NBSP}?`,
        answer: `La semaine 1 de 2027 va du lundi 4${NBSP}janvier au dimanche 10${NBSP}janvier 2027.`,
      },
      {
        question: `Pourquoi le 1er${NBSP}janvier 2027 est-il en semaine 53${NBSP}?`,
        answer: `Parce que c’est un vendredi. La semaine 1 est celle qui contient le premier jeudi de l’année, et ce jeudi est le 7${NBSP}janvier 2027. Les 1er, 2 et 3${NBSP}janvier restent donc dans la semaine 53 de 2026.`,
      },
      {
        question: `Quel est le numéro de la semaine de la rentrée 2027${NBSP}?`,
        answer: `La semaine 35, du lundi 30${NBSP}août au dimanche 5${NBSP}septembre 2027. La rentrée des élèves est le jeudi 2${NBSP}septembre.`,
      },
      {
        question: `Quel est le numéro de la semaine de Noël 2027${NBSP}?`,
        answer: `La semaine 51, du lundi 20 au dimanche 26${NBSP}décembre 2027. Noël tombe un samedi. La semaine 52 commence le lundi 27${NBSP}décembre.`,
      },
      {
        question: `Quelles sont les semaines paires et impaires en 2027${NBSP}?`,
        answer: `Il y a 26${NBSP}semaines impaires (1, 3, 5, jusqu’à 51) et 26${NBSP}semaines paires (2, 4, 6, jusqu’à 52). L’année commence par une semaine impaire, juste après la semaine 53 de 2026, impaire elle aussi.`,
      },
      {
        question: `Comment afficher le numéro de semaine dans Excel${NBSP}?`,
        answer: `Si la date est dans la cellule A2, tapez =NO.SEMAINE.ISO(A2). Dans Excel en anglais, la fonction s’appelle ISOWEEKNUM. Évitez NO.SEMAINE sans son deuxième réglage${NBSP}: elle compte à partir du 1er${NBSP}janvier et donne 2 au lieu de 1 pour le lundi 4${NBSP}janvier 2027.`,
      },
    ],
  },
  contactCta: {
    title: `Un tableur ne suffit plus pour vos plannings${NBSP}?`,
    description: `Je suis Léo Guillaume (Dibodev). Je développe des outils de planning, de congés et de pointage sur mesure${NBSP}: 2${NBSP}500 à 7${NBSP}000${NBSP}€ pour un complément à votre logiciel, 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour un outil complet. Le premier avis est gratuit.`,
    button: 'Demander un avis gratuit',
  },
}
