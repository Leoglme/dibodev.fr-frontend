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

export const CALENDAR_2027_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'France public holidays 2027: free calendar in Excel and PDF',
    description:
      'Free 2027 calendar for France in Excel and PDF: public holidays, week numbers, 254 working days, school holidays for zones A, B, C and a leave planner.',
    inLanguage: 'en',
    schemaAbout:
      '2027 calendar for France with public holidays, week numbers, working days, school holidays and a leave planner',
  },
  breadcrumbLabel: '2027 calendar',
  shareImage: {
    titleLines: ['France 2027 calendar', 'free Excel and PDF'],
    highlight: 'France 2027 calendar',
    subtitle: 'Public holidays, week numbers, working days, school holidays and a leave planner',
    badge: 'Free, no sign-up',
    icon: 'fileText',
    alt: 'Free 2027 calendar for France: public holidays, week numbers, working days, school holidays for zones A, B and C and a leave planner in Excel and PDF, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'France public holidays 2027',
    titleAfter:
      ': free calendar in Excel and PDF, with week numbers, working days, school holidays and a leave planner',
    reassurances: [
      '11 public holidays, 254 working days',
      'School holidays for zones A, B and C',
      'No sign-up, no email',
    ],
    aboutTitle: 'About the template',
    description:
      'A 2027 calendar for France, written in French, made for the office rather than for decoration. The twelve months fit on one landscape A4 page, with the week numbers, weekends shaded in grey, public holidays in purple, the two bridge days of the year and the school holidays of the three zones. The second page gives the jours ouvrés and jours ouvrables of each month, and the Excel file calculates them and adds a leave planner with one line per person and one column per day of 2027.',
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. I took every public holiday and every school holiday date from Service-Public, the official French administration website, and from the French Labour Code, then counted the working days of 2027 month by month, so that the calendar helps you plan the year.',
    updatedAt: CALENDAR_2027_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For company managers, office managers, payroll staff and team leaders in France who plan the year ahead. Two files in French, no form to fill in: the PDF prints for the office wall, the Excel file calculates the working days and holds the team’s leave planner.',
    files: [
      {
        label: 'Download the PDF template',
        href: CALENDAR_2027_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 A4 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: CALENDAR_2027_TEMPLATE_XLSX_PATH,
        format: 'Excel, 4 sheets, working days calculated, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your company. Which public holidays are days off and which bridge days are granted also depend on your collective agreement or your employer; this calendar is not legal advice.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'A year calendar, working days, school holidays and a leave planner',
    intro:
      'The PDF holds two landscape A4 pages: the whole year on the first, school holidays and working days on the second. The Excel file holds everything in four sheets, with the calculations, and adds a leave planner to fill in.',
    documents: [
      {
        title: 'The 2027 calendar on one page',
        format: 'Page 1 of the PDF, “Calendrier 2027” sheet of the Excel file',
        items: [
          'The twelve months side by side, one day per line, on a single landscape A4 page',
          'The week number every Monday: week 1 starts on Monday 4 January 2027, and the year has 52 weeks',
          'The 11 public holidays in purple with their name, weekends in grey, Good Friday and 26 December marked separately for Alsace-Moselle',
          'The two bridge days of 2027 flagged, Friday 7 May and Friday 12 November',
          'The school holidays of zones A, B and C as coloured bars along each month',
          'The number of working days under the name of each month',
        ],
      },
      {
        title: 'Working days, public holidays and school holidays',
        format: 'Page 2 of the PDF, “Jours ouvrés” and “Vacances scolaires” sheets of the Excel file',
        items: [
          'The jours ouvrés (Monday to Friday) and jours ouvrables (Monday to Saturday) of each month, public holidays deducted, with the year total and a line for Alsace-Moselle',
          'The working days of each quarter, from 62 to 65',
          'The 11 public holidays and the 2 of Alsace-Moselle, with their date and week number, and in the PDF what each one changes: three-day weekend, possible bridge day, holiday falling on a Saturday or a Sunday',
          'The school holidays from Christmas 2026 to summer 2028 by zone, with the day they start and the day classes resume',
          'The académies (education regions) of each zone, to find yours',
          'In the Excel file, totals that recalculate if you remove a public holiday from the list, for example a Whit Monday that is worked',
        ],
      },
      {
        title: '2027 leave planner',
        format: '“Planning des congés” sheet of the Excel file, no equivalent in the PDF',
        items: [
          'One person per line (20 lines), the 365 days of 2027 in columns, weekends in grey and public holidays in purple',
          'The school holidays of the three zones above the names, to see the busiest weeks coming',
          'One code per day of absence, chosen from a list: CP for paid leave, RTT, ABS for another absence',
          'For each person, the days of CP, RTT and absence taken, counted in jours ouvrés or jours ouvrables depending on your setting, public holidays excluded, and the Alsace-Moselle ones too if you choose “oui” at the top of the sheet',
          'An “Absents ce jour” line that turns red when too many people are away on the same day, with a threshold you set',
          'Printing one month per page, with the names repeated',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'Plan your 2027 in four steps',
    intro:
      'The calendar and the tables are already filled in: all that is left is to adapt them to your company. In the Excel file, you only type in the leave planner, and in the list of public holidays if one of them is worked.',
    steps: [
      {
        label: 'Step 1',
        title: 'Find your zone and your public holidays',
        description:
          'Find your académie in the list of zones and follow its colour on the calendar. If your company works on some public holidays, note them: only 1 May is compulsorily a day off. In Alsace-Moselle, every public holiday is a day off, and 26 December is added. If your town has a Protestant church or a shared church, Good Friday is too: then choose “oui” at the top of the “Planning des congés” sheet.',
      },
      {
        label: 'Step 2',
        title: 'Set the bridge days and the solidarity day',
        description:
          'Decide whether you grant the bridge day of Friday 7 May and that of Friday 12 November, and on which date the solidarity day falls. If Whit Monday is worked, delete its date in the “Jours ouvrés” sheet: May goes up to 20 working days.',
      },
      {
        label: 'Step 3',
        title: 'Fill in the leave planner',
        description:
          'In the “Planning des congés” sheet, choose at the top whether you count in jours ouvrés or jours ouvrables, type one name per line, then a code in the cell of each day of absence: CP, RTT or ABS. Each person’s columns calculate themselves.',
      },
      {
        label: 'Step 4',
        title: 'Watch the busiest days',
        description:
          'The “Absents ce jour” line counts who is away on each date and turns red above the threshold you set. Print the current month to pin it up, and the PDF of the year for the office wall.',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What the French rules require',
    title: 'Public holidays, bridge days, Alsace-Moselle: what French law says for 2027',
    intro:
      'The calendar dates come from Service-Public and the French Labour Code, read on 21 December 2026. Six rules say what these dates change for a company in France; they replace neither your collective agreement nor legal advice.',
    facts: [
      {
        contextLabel: 'French Labour Code, L3133-1',
        title: 'Eleven public holidays in 2027, four of them on a Saturday or a Sunday',
        text: 'The French Labour Code sets eleven public holidays. For 2027, Service-Public dates them as follows: Friday 1 January, Easter Monday on 29 March, Saturday 1 May, Ascension Day on Thursday 6 May, Saturday 8 May, Whit Monday on 17 May, Wednesday 14 July, Sunday 15 August, Monday 1 November, Thursday 11 November and Saturday 25 December. Seven fall on a weekday, hence the 254 working days of the year.',
        sourceName: PUBLIC_HOLIDAYS_2027_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_2027_SOURCE.url,
      },
      {
        contextLabel: 'Private sector',
        title: 'Outside Alsace-Moselle, only 1 May is compulsorily a day off',
        text: 'The other public holidays are days off if a collective agreement or, failing that, the employer decides so. A public holiday off causes no loss of pay for an employee with at least 3 months’ service, and whoever works on 1 May is paid double. A public holiday that falls on a day usually not worked gives no extra day off, unless a collective agreement is more favourable.',
        sourceName: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.url,
      },
      {
        contextLabel: 'Bridge days',
        title: 'Two possible bridge days in 2027, none compulsory',
        text: 'Friday 7 May, after Ascension Day, and Friday 12 November, after 11 November, lend themselves to a bridge day (pont). No regulation requires it: it is set by a collective agreement or decided by the employer. The hours not worked may be made up within the 12 months before or after the bridge day, with no overtime pay.',
        sourceName: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.url,
      },
      {
        contextLabel: 'Alsace-Moselle, L3134-13',
        title: 'Two more public holidays in Bas-Rhin, Haut-Rhin and Moselle',
        text: 'The Labour Code adds Good Friday, in towns that have a Protestant church or a shared church, and the second day of Christmas. It also makes every public holiday a day off there, not only 1 May. In 2027, Good Friday falls on 26 March and 26 December on a Sunday: where Good Friday is a public holiday, the year has 253 working days instead of 254. The calendar and the Excel file mark them separately.',
        sourceName: ALSACE_MOSELLE_HOLIDAYS_SOURCE.name,
        sourceUrl: ALSACE_MOSELLE_HOLIDAYS_SOURCE.url,
      },
      {
        contextLabel: 'Solidarity day',
        title: 'Not necessarily Whit Monday',
        text: 'Every private-sector employee works 7 more hours a year, pro rata for part-time staff, with no extra pay for monthly-paid employees. The date is set by agreement or, failing that, by the employer after consulting the works council (CSE) if there is one: a public holiday previously off other than 1 May (in Alsace-Moselle, neither Good Friday nor 25 and 26 December), an RTT day or split hours. The law does not require Whit Monday; if it is worked, May has 20 working days.',
        sourceName: SOLIDARITY_DAY_SOURCE.name,
        sourceUrl: SOLIDARITY_DAY_SOURCE.url,
      },
      {
        contextLabel: 'School holidays',
        title: 'Three zones, holidays that start after classes',
        text: 'Mainland France is split into three zones of académies, which go on holiday on staggered dates in winter and spring. Holidays start after classes on the day given, on Friday for pupils who have no class on Saturday, and classes resume on the morning of the resumption day. Corsica and the overseas territories have their own calendar.',
        sourceName: SCHOOL_HOLIDAYS_SOURCE.name,
        sourceUrl: SCHOOL_HOLIDAYS_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: '2027 calendar for France: your questions',
    questions: [
      {
        question: 'Is the 2027 calendar really free?',
        answer:
          'Yes. The PDF and the Excel file download without sign-up or email address, and you can print and share them as much as you want. The Excel file can be edited freely, “template by Dibodev” line included.',
      },
      {
        question: 'How many working days are there in France in 2027?',
        answer:
          '254 jours ouvrés, Monday to Friday, once the 7 public holidays that fall on a weekday are deducted, and 303 jours ouvrables, Monday to Saturday. In Alsace-Moselle, in the towns where Good Friday on 26 March is a public holiday, it takes one away: 253 jours ouvrés and 302 jours ouvrables. May has the fewest, 19, and December the most, 23. If Whit Monday is worked as the solidarity day, count 255 jours ouvrés.',
      },
      {
        question: 'Which French public holidays fall on a weekend in 2027?',
        answer:
          'Four out of eleven: 1 May, 8 May and Christmas Day fall on a Saturday, Assumption Day (15 August) on a Sunday. For an employee who does not work on those days, Service-Public is clear: no extra day off, unless the collective agreement provides better. The other seven fall on a weekday, three of them on a Monday: Easter Monday, Whit Monday and All Saints’ Day.',
      },
      {
        question: 'What are the bridge days in 2027?',
        answer:
          'Two: Friday 7 May, between Ascension Day on Thursday 6 May and the weekend, and Friday 12 November, after 11 November, which is a Thursday. Pupils have no class on Friday 7 May. 14 July is a Wednesday, with no one-day bridge, and 1 January, Easter Monday, Whit Monday and All Saints’ Day give three-day weekends without taking any leave. A bridge day is not a right: it is set by an agreement or decided by the employer.',
      },
      {
        question: 'What are the 2027 school holiday dates in France?',
        answer:
          'In winter, zone C goes first, on Saturday 6 February 2027, then zone A on 13 February and zone B on 20 February, for two weeks. In spring, the same order: zone C on 3 April, zone A on 10 April, zone B on 17 April. The summer holidays start on Saturday 3 July 2027 for everyone, and pupils go back to school on Thursday 2 September. The three zones then leave together on Saturday 23 October for All Saints’ and on Saturday 18 December for Christmas.',
      },
      {
        question: 'Which school holiday zone is my city in?',
        answer:
          'The zone depends on the académie of your département: Brest, for example, depends on the académie of Rennes, and Saint-Étienne on that of Lyon. Zone A: Besançon, Bordeaux, Clermont-Ferrand, Dijon, Grenoble, Limoges, Lyon and Poitiers. Zone B: Aix-Marseille, Amiens, Lille, Nancy-Metz, Nantes, Nice, Normandie, Orléans-Tours, Reims, Rennes and Strasbourg. Zone C: Créteil, Montpellier, Paris, Toulouse and Versailles. Corsica and the overseas territories have their own calendar, not yet known for 2027-2028.',
      },
      {
        question: 'How are weeks numbered in 2027?',
        answer:
          'The calendar follows the ISO 8601 standard: the week starts on Monday, and week 1 is the one that holds the first Thursday of January. In 2027, it therefore starts on Monday 4 January, and 1, 2 and 3 January belong to week 53 of 2026. The year has 52 weeks: Friday 31 December is in week 52.',
      },
      {
        question: 'How do I fill in the leave planner?',
        answer:
          'In the “Planning des congés” sheet of the Excel file, first choose at the top whether leave is counted in jours ouvrés or jours ouvrables, then type one name per line. In the cell of each day of absence, choose CP, RTT or ABS: the person’s columns count the days taken, without Sundays or public holidays, and without Saturdays if you count in jours ouvrés. In jours ouvrables, also put CP on the Saturday, because a week of leave then counts six days. For the request itself, use our leave request form template.',
      },
      {
        question: 'And when the planner no longer fits in Excel?',
        answer:
          'A shared file is enough for a small team. When requests arrive through several channels, several people edit the planner at the same time and hours must be tracked too, scheduling software does this work for you. The test “Which scheduling and time tracking software?” tells you which one to choose in six questions.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When the leave planner gets copied from one file to the next, everyone keeps their own version and absences, hours and rotas live in three different tools, an application that brings it all together gives you hours back. Describe your organisation to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Compare scheduling and time tracking software',
  },
}
