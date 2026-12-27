import type { DibodevSchoolHolidays2027PageContent } from '~/core/types/DibodevSchoolHolidays2027Page'
import { SCHOOL_HOLIDAYS_SOURCE } from '~/core/constants/freeTemplates/calendar2027/pageShared'
import {
  PAID_LEAVE_DATES_SOURCE,
  SCHOOL_CALENDAR_MINISTRY_SOURCE,
  SCHOOL_CALENDAR_OPEN_DATA_SOURCE,
} from '~/core/constants/schoolHolidays2027/pageShared'
import { NBSP } from '~/core/constants/typography'

/** English content of the 2027 school holidays page; official pages read on 28 December 2026. */
export const SCHOOL_HOLIDAYS_2027_PAGE_CONTENT_EN: DibodevSchoolHolidays2027PageContent = {
  meta: {
    title: 'French school holidays 2027: zones A, B and C dates',
    description:
      'Winter, spring, Ascension, summer, All Saints’, Christmas: the official 2027 French school holiday dates by zone, and how to plan staff leave.',
    inLanguage: 'en-GB',
    schemaAbout: 'School holiday dates in France in 2027 for zones A, B and C',
  },
  breadcrumbLabel: 'French school holidays 2027',
  hero: {
    titlePart1: 'French school holidays 2027: ',
    titleHighlight: 'the dates for zones A, B and C',
    titlePart2: ' to plan your team’s leave',
    description:
      'Every school holiday in France in 2027, from January to Christmas, zone by zone. With the weeks when part of your team may ask for leave at the same time.',
    cta: 'See the dates',
    ctaSecondary: 'Download the 2027 calendar',
    reassurances: ['Dates published by the ministry', `Checked on 28${NBSP}December 2026`, 'Zones A, B and C'],
    stats: [
      { value: `6${NBSP}February`, label: 'first winter departure, zone C' },
      { value: `3${NBSP}July`, label: 'start of the summer holidays' },
      { value: `2${NBSP}September`, label: 'pupils go back to school' },
    ],
  },
  zoneLabelTemplate: `Zone${NBSP}{zone}`,
  dates: {
    eyebrow: 'The dates',
    title: 'The 2027 French school holidays, zone by zone',
    intro:
      'The three zones leave on different dates in winter and spring. The rest of the year, they share the same holidays.',
    holidayColumnLabel: 'Holiday',
    backToSchoolTemplate: 'Back on {day}',
    noClassLabel: 'No class on that day',
    items: {
      christmas2026: 'Christmas 2026 (ends in January)',
      winter: 'Winter',
      spring: 'Spring',
      ascension: 'Ascension bridge',
      summer: 'Summer',
      allSaints: 'All Saints’ (autumn)',
      christmas2027: 'Christmas 2027',
    },
    callout: {
      emphasizedIntro: 'How to read these dates:',
      text: 'the holidays start after class on the day shown. A pupil with no class on Saturday is therefore on holiday from Friday evening. Classes resume on the morning of the return day.',
      footnote: `Dates published by the ministry, checked on 28${NBSP}December 2026. All Saints’ and Christmas 2027 come from the 2027-2028 calendar, set by the order of 21${NBSP}July 2026.`,
    },
  },
  zones: {
    eyebrow: 'The zones',
    title: 'Which zone is your school district in',
    intro: 'The zone depends on the school’s “académie” (education district), not on the company’s address.',
    zoneColumnLabel: 'Zone',
    academiesColumnLabel: 'Académies',
    academies: {
      A: 'Besançon, Bordeaux, Clermont-Ferrand, Dijon, Grenoble, Limoges, Lyon, Poitiers',
      B: 'Aix-Marseille, Amiens, Lille, Nancy-Metz, Nantes, Nice, Normandie, Orléans-Tours, Reims, Rennes, Strasbourg',
      C: 'Créteil, Montpellier, Paris, Toulouse, Versailles',
    },
    callout: {
      emphasizedIntro: 'Corsica and overseas:',
      text: 'these académies have their own calendar. See the ministry’s page, linked in the sources below.',
      footnote: '',
    },
  },
  weeks: {
    eyebrow: 'Week by week',
    title: 'The weeks when everyone asks for leave',
    intro:
      'If your employees have children in different zones, look at the weeks when two zones overlap. Summer, All Saints’ and Christmas concern everyone.',
    weeksColumnLabel: 'Weeks',
    zonesColumnLabel: 'On holiday',
    zoneListConjunction: 'and',
    singleZoneTemplate: `Zone${NBSP}{zones} only`,
    severalZonesTemplate: `Zones${NBSP}{zones}`,
    allZonesLabel: 'All three zones',
  },
  leavePlanning: {
    eyebrow: 'For employers',
    title: 'Using it to plan staff leave',
    intro: 'Four simple steps so the whole team does not leave in the same week.',
    steps: {
      askZones: {
        title: 'Ask everyone about their constraints',
        description:
          'A team can have children in two zones, especially near a district border. Write down the zones that matter, then put the leave on a shared calendar. Our Excel template already shows the three zones.',
        linkLabel: 'Get the 2027 calendar',
      },
      announcePeriod: {
        title: 'Announce the leave period in time',
        description: `The paid leave period must be announced at least 2${NBSP}months before it opens. If it opens on 1${NBSP}May, tell your team before 1${NBSP}March 2027. Think about the May and November bridges too.`,
        linkLabel: 'See the 2027 public holidays and bridges',
      },
      setOrder: {
        title: 'Set the order of departures',
        description: `With no company or industry agreement, the employer takes into account family situation, length of service and any other job. Everyone must know their dates at least 1${NBSP}month before leaving. Then check who is left, week by week.`,
        linkLabel: 'Get the weekly schedule',
      },
      writtenRequest: {
        title: 'Keep a record of every request',
        description:
          'A written request, with the date received and your answer, avoids misunderstandings when two people want the same week.',
        linkLabel: 'Get the leave request form',
      },
    },
  },
  sources: {
    eyebrow: 'Sources',
    title: 'Where these dates come from',
    intro: `The official pages (in French), checked on 28${NBSP}December 2026.`,
    facts: [
      {
        contextLabel: 'January to August 2027',
        title: '2026-2027 school calendar',
        text: `Set by the order of 22${NBSP}October 2025. It gives winter, spring, Friday 7${NBSP}May without class and the start of summer, Saturday 3${NBSP}July 2027.`,
        sourceName: SCHOOL_HOLIDAYS_SOURCE.name,
        sourceUrl: SCHOOL_HOLIDAYS_SOURCE.url,
      },
      {
        contextLabel: 'September to December 2027',
        title: '2027-2028 school calendar',
        text: `Set by the order of 21${NBSP}July 2026. It gives the return of pupils on Thursday 2${NBSP}September 2027, All Saints’ and Christmas. The same dates appear in the ministry’s open data.`,
        sourceName: SCHOOL_CALENDAR_OPEN_DATA_SOURCE.name,
        sourceUrl: SCHOOL_CALENDAR_OPEN_DATA_SOURCE.url,
      },
      {
        contextLabel: 'Corsica and overseas',
        title: 'A separate calendar',
        text: 'The ministry publishes the calendar of each territory. Service-Public says the 2027-2028 one is not yet known for Corsica and overseas.',
        sourceName: SCHOOL_CALENDAR_MINISTRY_SOURCE.name,
        sourceUrl: SCHOOL_CALENDAR_MINISTRY_SOURCE.url,
      },
      {
        contextLabel: 'Private sector',
        title: 'Paid leave: the period and the order of departures',
        text: 'Service-Public details the notice periods, the criteria for the order of departures and the right of married or PACS couples in the same company to take leave together.',
        sourceName: PAID_LEAVE_DATES_SOURCE.name,
        sourceUrl: PAID_LEAVE_DATES_SOURCE.url,
      },
    ],
    author: {
      emphasizedIntro: 'Who keeps this page:',
      text: 'Léo Guillaume (Dibodev), business software developer near Rennes, France. The table of weeks is worked out from the official dates.',
      footnote: 'A school calendar can be changed. Before an important decision, check the date on the official page.',
    },
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'French school holidays 2027: your questions',
    questions: [
      {
        question: 'When are the February 2027 school holidays in France?',
        answer: `Zone${NBSP}C: Saturday 6 to Monday 22${NBSP}February. Zone${NBSP}A: Saturday 13${NBSP}February to Monday 1${NBSP}March. Zone${NBSP}B: Saturday 20${NBSP}February to Monday 8${NBSP}March. The Monday is the day classes resume.`,
      },
      {
        question: 'When are the Easter school holidays in France in 2027?',
        answer: `The spring holidays start on Saturday 3${NBSP}April in zone${NBSP}C, 10${NBSP}April in zone${NBSP}A and 17${NBSP}April in zone${NBSP}B, for two weeks. Easter Monday, 29${NBSP}March 2027, falls before the holidays of all three zones.`,
      },
      {
        question: 'When do the summer holidays start in France in 2027?',
        answer: `On Saturday 3${NBSP}July 2027 for zones A, B and C. Pupils go back to school on Thursday 2${NBSP}September 2027.`,
      },
      {
        question: `Is there school on Friday 7${NBSP}May 2027?`,
        answer: `No, there is no class on that Friday in zones A, B and C. With Ascension Day on Thursday 6${NBSP}May and 8${NBSP}May on a Saturday, pupils have four days off. In a company, this bridge is not automatic.`,
      },
      {
        question: 'When are the autumn and Christmas school holidays in 2027?',
        answer: `For all three zones, the All Saints’ holidays run from Saturday 23${NBSP}October to Monday 8${NBSP}November 2027, and Christmas from Saturday 18${NBSP}December 2027 to Monday 3${NBSP}January 2028. The Monday is the day classes resume.`,
      },
      {
        question: 'Paris, Lyon, Marseille, Rennes: which zone?',
        answer: `Paris is in zone${NBSP}C, with Créteil and Versailles. Lyon is in zone${NBSP}A. Marseille and Rennes are in zone${NBSP}B, like Lille, Nantes, Nice and Strasbourg.`,
      },
      {
        question: 'Can an employer in France refuse leave during the school holidays?',
        answer:
          'Yes. With no agreement on the subject, the employer sets the dates and the order of departures, taking into account family situation, length of service and any other job. Once the dates are given, they cannot be changed less than one month before departure, except in exceptional circumstances.',
      },
    ],
  },
  contactCta: {
    title: 'Has your leave planner outgrown the spreadsheet?',
    description:
      'I am Léo Guillaume (Dibodev). I build custom scheduling, leave and time tracking tools: €2,500 to €7,000 for an add-on to your software, €5,000 to €15,000 for a complete tool. The first opinion is free.',
    button: 'Ask for a free opinion',
  },
}
