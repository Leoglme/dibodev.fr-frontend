import type { DibodevWeekNumbers2027PageContent } from '~/core/types/DibodevWeekNumbers2027Page'
import {
  PUBLIC_HOLIDAYS_2027_SOURCE,
  SCHOOL_HOLIDAYS_SOURCE,
} from '~/core/constants/freeTemplates/calendar2027/pageShared'
import { NBSP } from '~/core/constants/typography'
import { ISO_WEEK_RULE_SOURCE } from '~/core/constants/weekNumbers2027/pageShared'

/** English content of the 2027 week numbers page; sources read on 28 December 2026. */
export const WEEK_NUMBERS_2027_PAGE_CONTENT_EN: DibodevWeekNumbers2027PageContent = {
  meta: {
    title: 'Week numbers 2027: the 52 weeks and their dates',
    description: `The 52 ISO weeks of 2027, Monday to Sunday, with French public holidays. Week 1 starts on Monday 4${NBSP}January 2027.`,
    inLanguage: 'en-GB',
    schemaAbout: 'Week numbers of 2027 under ISO 8601, with their dates',
  },
  breadcrumbLabel: 'Week numbers 2027',
  hero: {
    titlePart1: 'Week numbers 2027: ',
    titleHighlight: 'the calendar',
    titlePart2: ' of the 52 weeks',
    description: `The year 2027 has 52 weeks. Week 1 starts on Monday 4${NBSP}January 2027.\n\nHere are the dates of each week, Monday to Sunday, with the public holidays in France.`,
    cta: 'See the weeks',
    ctaSecondary: 'Download the 2027 calendar',
    reassurances: ['ISO 8601 standard, used in France', 'Public holidays included', 'Odd and even weeks'],
    stats: [
      { value: '52', label: 'weeks in 2027' },
      { value: `4${NBSP}January`, label: 'start of week 1' },
      { value: `27${NBSP}December`, label: 'start of week 52' },
    ],
  },
  weeks: {
    eyebrow: 'The calendar',
    title: 'The 52 weeks of 2027 and their dates',
    intro: 'Each week runs from Monday to Sunday. French public holidays are shown in the week they fall in.',
    weekColumnLabel: 'Week',
    datesColumnLabel: 'Monday to Sunday',
    holidaysColumnLabel: 'Public holidays',
    weekDatesTemplate: '{monday} to {sunday}',
    dayWithYearTemplate: `{day}${NBSP}{year}`,
    quarterTitleTemplate: 'Weeks {firstWeek} to {lastWeek}: {months}',
    quarters: {
      first: 'January to early April',
      second: 'April to early July',
      third: 'July to early October',
      fourth: 'October to early January',
    },
    callout: {
      emphasizedIntro: `What about 1${NBSP}January 2027?`,
      text: `1, 2 and 3${NBSP}January 2027 are in week 53 of 2026, which runs from Monday 28${NBSP}December 2026 to Sunday 3${NBSP}January 2027.`,
      footnote: `Week 52 of 2027 ends on Sunday 2${NBSP}January 2028. Week 1 of 2028 starts on Monday 3${NBSP}January 2028.`,
    },
  },
  keyDates: {
    eyebrow: 'Useful dates',
    title: 'The week number of the main dates of 2027',
    intro: 'Dates in France, with odd or even weeks, for work schedules and shared custody.',
    nameColumnLabel: 'Event',
    dateColumnLabel: 'Date in 2027',
    weekColumnLabel: 'Week',
    parityColumnLabel: 'Odd or even',
    weekTemplate: `Week${NBSP}{week}`,
    evenLabel: 'Even',
    oddLabel: 'Odd',
    items: {
      summerTime: 'Clocks go forward',
      summerHolidays: 'Start of the summer school holidays',
      backToSchool: 'Pupils go back to school',
      winterTime: 'Clocks go back',
      christmas: 'Christmas Day',
      newYearsEve: 'New Year’s Eve',
    },
    parityCallout: {
      emphasizedIntro: 'Two odd weeks in a row:',
      text: `week 53 of 2026 and week 1 of 2027 are both odd. From 28${NBSP}December 2026 to 10${NBSP}January 2027, a schedule based on odd and even weeks therefore does not switch sides.`,
      footnote:
        'For shared custody, read your court order or agreement again. It may set another rule during school holidays.',
    },
  },
  sources: {
    eyebrow: 'The rule',
    title: 'How the weeks are numbered',
    intro: 'The rule, the Excel function and the official pages (in French) for the French dates.',
    facts: [
      {
        contextLabel: 'ISO 8601 standard',
        title: 'Week 1 contains the first Thursday of the year',
        text: `The week starts on Monday. Week 1 is the week of the first Thursday of January, so always the week of 4${NBSP}January. In 2027, that Thursday is 7${NBSP}January.`,
        sourceName: ISO_WEEK_RULE_SOURCE.name,
        sourceUrl: ISO_WEEK_RULE_SOURCE.url,
      },
      {
        contextLabel: 'Excel',
        title: 'The ISOWEEKNUM function',
        text: 'It gives the ISO week number of a date.',
        sourceName: 'Microsoft',
        sourceUrl: 'https://support.microsoft.com/en-us/excel/functions/isoweeknum-function',
      },
      {
        contextLabel: 'Public holidays',
        title: 'The 11 French public holidays of 2027',
        text: `The dates come from Service-Public, the French administration’s website. 1${NBSP}January 2028 is added to the table because it falls in week 52 of 2027.`,
        sourceName: PUBLIC_HOLIDAYS_2027_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_2027_SOURCE.url,
      },
      {
        contextLabel: 'School holidays',
        title: 'Start of summer and return to school',
        text: `In France, the summer holidays start on Saturday 3${NBSP}July 2027 and pupils go back on Thursday 2${NBSP}September, in zones A, B and C.`,
        sourceName: SCHOOL_HOLIDAYS_SOURCE.name,
        sourceUrl: SCHOOL_HOLIDAYS_SOURCE.url,
      },
    ],
    author: {
      emphasizedIntro: 'Who keeps this page:',
      text: 'Léo Guillaume (Dibodev), business software developer near Rennes, France. The weeks are calculated by a program, following ISO 8601.',
      footnote: `Weeks and sources checked on 28${NBSP}December 2026.`,
    },
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Weeks of 2027: your questions',
    questions: [
      {
        question: 'How many weeks are there in 2027?',
        answer: `The year 2027 has 52 weeks, from Monday 4${NBSP}January 2027 to Sunday 2${NBSP}January 2028. The year 2026 has 53.`,
      },
      {
        question: 'When is week 1 of 2027?',
        answer: `Week 1 of 2027 runs from Monday 4${NBSP}January to Sunday 10${NBSP}January 2027.`,
      },
      {
        question: `Why is 1${NBSP}January 2027 in week 53?`,
        answer: `Because it is a Friday. Week 1 is the week that contains the first Thursday of the year, and that Thursday is 7${NBSP}January 2027. So 1, 2 and 3${NBSP}January stay in week 53 of 2026.`,
      },
      {
        question: 'Which week do French schools go back in 2027?',
        answer: `Week 35, from Monday 30${NBSP}August to Sunday 5${NBSP}September 2027. Pupils go back on Thursday 2${NBSP}September.`,
      },
      {
        question: 'What week number is Christmas 2027?',
        answer: `Week 51, from Monday 20 to Sunday 26${NBSP}December 2027. Christmas Day is a Saturday. Week 52 starts on Monday 27${NBSP}December.`,
      },
      {
        question: 'Which weeks are odd and even in 2027?',
        answer:
          'There are 26 odd weeks (1, 3, 5, up to 51) and 26 even weeks (2, 4, 6, up to 52). The year starts with an odd week, right after week 53 of 2026, which is odd too.',
      },
      {
        question: 'How do I show the week number in Excel?',
        answer: `If the date is in cell A2, type =ISOWEEKNUM(A2). In French Excel, the function is called NO.SEMAINE.ISO. Avoid WEEKNUM without its second setting: it counts from 1${NBSP}January and gives 2 instead of 1 for Monday 4${NBSP}January 2027.`,
      },
    ],
  },
  contactCta: {
    title: 'Has your schedule outgrown the spreadsheet?',
    description:
      'I am Léo Guillaume (Dibodev). I build custom scheduling, leave and time tracking tools: €2,500 to €7,000 for an add-on to your software, €5,000 to €15,000 for a complete tool. The first opinion is free.',
    button: 'Ask for a free opinion',
  },
}
