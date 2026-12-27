import type { DibodevPublicHolidays2027PageContent } from '~/core/types/DibodevPublicHolidays2027Page'
import {
  ALSACE_MOSELLE_HOLIDAYS_SOURCE,
  PUBLIC_HOLIDAYS_2027_SOURCE,
  PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE,
  SOLIDARITY_DAY_SOURCE,
} from '~/core/constants/freeTemplates/calendar2027/pageShared'
import { NBSP } from '~/core/constants/typography'

/** English content of the 2027 public holidays page; official pages read on 28 December 2026. */
export const PUBLIC_HOLIDAYS_2027_PAGE_CONTENT_EN: DibodevPublicHolidays2027PageContent = {
  meta: {
    title: 'French public holidays 2027: dates and bridge days',
    description:
      'The 11 French public holidays of 2027 with their weekday, the bridge days, the 254 working days month by month and the rules for employers.',
    inLanguage: 'en-GB',
    schemaAbout: 'Public holidays, bridge days and working days in France in 2027',
  },
  breadcrumbLabel: 'French public holidays 2027',
  hero: {
    titlePart1: 'French public holidays 2027: ',
    titleHighlight: 'the 11 dates, the bridge days',
    titlePart2: ' and the working days of each month',
    description:
      'Seven public holidays fall on a weekday in 2027, four on a Saturday or a Sunday. Here are the dates, the possible bridge days and the number of days worked each month, to plan your team’s schedule and leave in France.',
    cta: 'See the dates',
    ctaSecondary: 'Download the 2027 calendar',
    reassurances: [`Dates checked on 28${NBSP}December 2026`, 'Official sources linked', 'Alsace-Moselle included'],
    stats: [
      { value: '7 of 11', label: 'public holidays from Monday to Friday' },
      { value: '2', label: 'bridges with a single day of leave' },
      { value: '254', label: 'working days in the year' },
    ],
  },
  holidays: {
    eyebrow: 'The dates',
    title: 'The 11 French public holidays of 2027 and their weekday',
    intro:
      'These dates apply to the whole of France. Alsace-Moselle has two more days, and the overseas territories have their own dates for the abolition of slavery.',
    nameColumnLabel: 'Public holiday',
    dateColumnLabel: 'Date in 2027',
    effectColumnLabel: 'What it gives',
    items: {
      newYear: { name: 'New Year’s Day', effect: 'Three-day weekend, no leave to take' },
      easterMonday: { name: 'Easter Monday', effect: 'Three-day weekend, no leave to take' },
      labourDay: { name: 'Labour Day', effect: 'Falls on a Saturday' },
      ascension: { name: 'Ascension Day', effect: `Possible bridge on Friday 7${NBSP}May` },
      victoryDay: { name: 'Victory in Europe Day', effect: 'Falls on a Saturday, right after Ascension Day' },
      whitMonday: { name: 'Whit Monday', effect: 'Three-day weekend, unless it is worked as the solidarity day' },
      nationalDay: { name: 'Bastille Day', effect: 'Midweek: two days of leave to make a bridge' },
      assumption: { name: 'Assumption Day', effect: 'Falls on a Sunday' },
      allSaints: { name: 'All Saints’ Day', effect: 'Three-day weekend, during the school holidays' },
      armistice: { name: 'Armistice Day', effect: `Possible bridge on Friday 12${NBSP}November` },
      christmas: { name: 'Christmas Day', effect: 'Falls on a Saturday' },
    },
    weekendCallout: {
      emphasizedIntro: 'Four public holidays fall on a weekend:',
      text: `Saturdays 1${NBSP}May, 8${NBSP}May and 25${NBSP}December, and Sunday 15${NBSP}August. An employee who does not work on that day gets no extra day off, unless your collective agreement is more generous.`,
      footnote: `In Alsace-Moselle, add Good Friday (26${NBSP}March 2027, in some towns) and 26${NBSP}December, which falls on a Sunday.`,
    },
  },
  bridges: {
    eyebrow: 'Bridge days',
    title: 'Which days to take off for a long weekend in 2027',
    intro:
      'In France, a “pont” (bridge) links a public holiday to the weekend. Worked out for someone who works Monday to Friday, with every public holiday off.',
    nameColumnLabel: 'Period',
    leaveColumnLabel: 'Leave to take',
    restColumnLabel: 'Days off in a row',
    leaveCountSingular: `1${NBSP}day`,
    leaveCountTemplate: `{count}${NBSP}days`,
    restCountTemplate: `{count}${NBSP}days`,
    items: {
      ascension: { name: 'Ascension bridge', leaveDays: `Friday 7${NBSP}May` },
      armistice: { name: `11${NBSP}November bridge`, leaveDays: `Friday 12${NBSP}November` },
      beforeNationalDay: { name: `14${NBSP}July, start of the week`, leaveDays: `Monday 12 and Tuesday 13${NBSP}July` },
      afterNationalDay: { name: `14${NBSP}July, end of the week`, leaveDays: `Thursday 15 and Friday 16${NBSP}July` },
      easterWeek: { name: 'Week after Easter', leaveDays: `Tuesday 30${NBSP}March to Friday 2${NBSP}April` },
      earlyMay: {
        name: `From 1${NBSP}May to Ascension Day`,
        leaveDays: `Monday 3, Tuesday 4, Wednesday 5 and Friday 7${NBSP}May`,
      },
      allSaintsWeek: { name: 'All Saints’ week', leaveDays: `Tuesday 2 to Friday 5${NBSP}November` },
      ascensionToWhitMonday: {
        name: 'From Ascension Day to Whit Monday',
        leaveDays: `Friday 7${NBSP}May, then Monday 10 to Friday 14${NBSP}May`,
      },
    },
    callout: {
      emphasizedIntro: 'A bridge day is not a right:',
      text: `no law requires it. It comes from a company agreement, the collective agreement or your own decision. If you close the business that day, the hours lost can be made up within the 12${NBSP}months before or after.`,
      footnote: `If Whit Monday is worked in your company, the last row stops on Sunday 16${NBSP}May, which makes 11${NBSP}days.`,
    },
  },
  workingDays: {
    eyebrow: 'Working days',
    title: 'How many working days each month in 2027',
    intro:
      'France counts days in two ways: “jours ouvrés” run Monday to Friday, “jours ouvrables” Monday to Saturday. Public holidays are already taken out.',
    monthColumnLabel: 'Month',
    holidayColumnLabel: 'Weekday holidays',
    weekdayColumnLabel: 'Monday to Friday',
    mondayToSaturdayColumnLabel: 'Monday to Saturday',
    totalLabel: 'Year 2027',
    callout: {
      emphasizedIntro: 'Adjust to your company:',
      text: 'if Whit Monday is worked, count one more day in May, so 255 days Monday to Friday and 304 Monday to Saturday. Where Good Friday is a holiday, in Alsace-Moselle, count one day less in March, so 253 and 302.',
      footnote: `“Weekday holidays” counts public holidays from Monday to Friday. The Saturday ones (1${NBSP}May, 8${NBSP}May and 25${NBSP}December) are also taken out of the Monday to Saturday count.`,
    },
  },
  sources: {
    eyebrow: 'What the law says',
    title: 'Public holidays in France: the rules for employers',
    intro:
      'The essentials for the private sector, each with its official page (in French). Your collective agreement may be more generous.',
    facts: [
      {
        contextLabel: `1${NBSP}May`,
        title: 'The only public holiday that must be a paid day off',
        text: `The rule covers every employee, except where the activity cannot stop, as in hospitals or public transport. An employee who works on 1${NBSP}May is paid double.`,
        sourceName: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.url,
      },
      {
        contextLabel: 'The other ten',
        title: 'Off according to the agreement or your decision',
        text: `With no company or collective agreement on the subject, the employer decides. A public holiday off costs no pay to anyone with at least 3${NBSP}months in the company, and the hours are not made up.`,
        sourceName: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.url,
      },
      {
        contextLabel: `Monday 17${NBSP}May 2027`,
        title: 'Whit Monday and the solidarity day',
        text: `A full-time employee owes 7${NBSP}hours of work a year as the “journée de solidarité”. The law does not require Whit Monday. The date is set by agreement or, failing that, by the employer after consulting the works council (CSE) if there is one. It cannot be 1${NBSP}May.`,
        sourceName: SOLIDARITY_DAY_SOURCE.name,
        sourceUrl: SOLIDARITY_DAY_SOURCE.url,
      },
      {
        contextLabel: 'Alsace-Moselle',
        title: 'Two more days, and all of them are off',
        text: `In Bas-Rhin, Haut-Rhin and Moselle, 26${NBSP}December is a public holiday, and so is Good Friday in towns with a Protestant church or a shared church. In 2027: Sunday 26${NBSP}December and Friday 26${NBSP}March.`,
        sourceName: ALSACE_MOSELLE_HOLIDAYS_SOURCE.name,
        sourceUrl: ALSACE_MOSELLE_HOLIDAYS_SOURCE.url,
      },
    ],
    author: {
      emphasizedIntro: 'Who keeps this page:',
      text: 'Léo Guillaume (Dibodev), business software developer near Rennes, France. The dates come from Service-Public, the French administration’s website. The bridges and working days are calculated from those dates.',
      footnote: `Dates checked on 28${NBSP}December 2026. This page informs, it does not replace legal advice.`,
    },
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'French public holidays 2027: your questions',
    questions: [
      {
        question: 'How many public holidays are there in France in 2027?',
        answer: `Eleven, as every year. Seven fall from Monday to Friday, three on a Saturday and one on a Sunday. In Alsace-Moselle there are up to thirteen, with Good Friday in some towns and 26${NBSP}December.`,
      },
      {
        question: 'What are the bridge days in France in 2027?',
        answer: `Two bridges take a single day of leave: Friday 7${NBSP}May after Ascension Day, and Friday 12${NBSP}November after Armistice Day. Each gives 4${NBSP}days off in a row. For 14${NBSP}July, a Wednesday, two days of leave give five days off.`,
      },
      {
        question: `What day is 8${NBSP}May 2027?`,
        answer: `A Saturday, two days after Ascension Day on Thursday 6${NBSP}May. 1${NBSP}May 2027 is a Saturday too.`,
      },
      {
        question: 'How many working days are there in France in 2027?',
        answer:
          '254 from Monday to Friday (jours ouvrés) and 303 from Monday to Saturday (jours ouvrables), public holidays taken out. May is the shortest month with 19 Monday to Friday days, December the longest with 23.',
      },
      {
        question: 'When are Easter, Ascension Day and Whit Monday in 2027?',
        answer: `Easter Sunday is 28${NBSP}March 2027 and Easter Monday 29${NBSP}March. Ascension Day is Thursday 6${NBSP}May and Whit Monday is 17${NBSP}May.`,
      },
      {
        question: 'Do people work on Whit Monday in France?',
        answer: `It depends on the company. Monday 17${NBSP}May 2027 is a public holiday, but it can be chosen as the solidarity day. The law does not require it: the date is set by agreement or, failing that, by the employer.`,
      },
      {
        question: 'Is a public holiday on a Saturday given back?',
        answer:
          'No, not by law. If the holiday falls on a day the employee does not usually work, there is no extra day off. A collective agreement can be more generous: check yours.',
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
