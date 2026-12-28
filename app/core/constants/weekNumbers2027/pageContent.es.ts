import type { DibodevWeekNumbers2027PageContent } from '~/core/types/DibodevWeekNumbers2027Page'
import {
  PUBLIC_HOLIDAYS_2027_SOURCE,
  SCHOOL_HOLIDAYS_SOURCE,
} from '~/core/constants/freeTemplates/calendar2027/pageShared'
import { NBSP } from '~/core/constants/typography'
import { ISO_WEEK_RULE_SOURCE } from '~/core/constants/weekNumbers2027/pageShared'

/** Spanish content of the 2027 week numbers page; sources read on 28 December 2026. */
export const WEEK_NUMBERS_2027_PAGE_CONTENT_ES: DibodevWeekNumbers2027PageContent = {
  meta: {
    title: 'Números de semana 2027: las 52 semanas y sus fechas',
    description: `Las 52 semanas ISO de 2027, de lunes a domingo, con los festivos de Francia. La semana 1 empieza el lunes 4${NBSP}de${NBSP}enero de 2027.`,
    inLanguage: 'es-ES',
    schemaAbout: 'Números de las semanas de 2027 según la norma ISO 8601, con sus fechas',
  },
  breadcrumbLabel: 'Números de semana 2027',
  hero: {
    titlePart1: 'Números de semana 2027: ',
    titleHighlight: 'el calendario',
    titlePart2: ' de las 52 semanas',
    description: `El año 2027 tiene 52 semanas. La semana 1 empieza el lunes 4${NBSP}de${NBSP}enero de 2027.\n\nAquí tienes las fechas de cada semana, de lunes a domingo, con los festivos de Francia.`,
    cta: 'Ver las semanas',
    ctaSecondary: 'Descargar el calendario 2027',
    reassurances: ['Norma ISO 8601, usada en Francia', 'Festivos incluidos', 'Semanas pares e impares'],
    stats: [
      { value: '52', label: 'semanas en 2027' },
      { value: `4${NBSP}de${NBSP}enero`, label: 'inicio de la semana 1' },
      { value: `27${NBSP}de${NBSP}diciembre`, label: 'inicio de la semana 52' },
    ],
  },
  weeks: {
    eyebrow: 'El calendario',
    title: 'Las 52 semanas de 2027 y sus fechas',
    intro: 'Cada semana va de lunes a domingo. Los festivos de Francia aparecen en la semana en la que caen.',
    weekColumnLabel: 'Semana',
    datesColumnLabel: 'De lunes a domingo',
    holidaysColumnLabel: 'Festivos',
    weekDatesTemplate: '{monday} al {sunday}',
    dayWithYearTemplate: '{day} de {year}',
    quarterTitleTemplate: 'Semanas {firstWeek} a {lastWeek}: {months}',
    quarters: {
      first: 'de enero a principios de abril',
      second: 'de abril a principios de julio',
      third: 'de julio a principios de octubre',
      fourth: 'de octubre a principios de enero',
    },
    callout: {
      emphasizedIntro: `¿Y el 1${NBSP}de${NBSP}enero de 2027?`,
      text: `Los días 1, 2 y 3${NBSP}de${NBSP}enero de 2027 están en la semana 53 de 2026, que va del lunes 28${NBSP}de${NBSP}diciembre de 2026 al domingo 3${NBSP}de${NBSP}enero de 2027.`,
      footnote: `La semana 52 de 2027 termina el domingo 2${NBSP}de${NBSP}enero de 2028. La semana 1 de 2028 empieza el lunes 3${NBSP}de${NBSP}enero de 2028.`,
    },
  },
  keyDates: {
    eyebrow: 'Fechas útiles',
    title: 'El número de semana de las grandes fechas de 2027',
    intro: 'Fechas en Francia, con la semana par o impar, para los turnos y la custodia compartida.',
    nameColumnLabel: 'Evento',
    dateColumnLabel: 'Fecha en 2027',
    weekColumnLabel: 'Semana',
    parityColumnLabel: 'Par o impar',
    weekTemplate: `Semana${NBSP}{week}`,
    evenLabel: 'Par',
    oddLabel: 'Impar',
    items: {
      summerTime: 'Cambio al horario de verano',
      summerHolidays: 'Inicio de las vacaciones escolares de verano',
      backToSchool: 'Vuelta al colegio',
      winterTime: 'Cambio al horario de invierno',
      christmas: 'Navidad',
      newYearsEve: 'Nochevieja',
    },
    parityCallout: {
      emphasizedIntro: 'Dos semanas impares seguidas:',
      text: `la semana 53 de 2026 y la semana 1 de 2027 son impares. Del 28${NBSP}de${NBSP}diciembre de 2026 al 10${NBSP}de${NBSP}enero de 2027, un calendario basado en semanas pares e impares no cambia de turno.`,
      footnote:
        'Para una custodia compartida, revisa tu sentencia o tu acuerdo. Puede fijar otra regla durante las vacaciones escolares.',
    },
  },
  sources: {
    eyebrow: 'La regla',
    title: 'Cómo se numeran las semanas',
    intro: 'La regla de cálculo, la función de Excel y las páginas oficiales, en francés, para las fechas de Francia.',
    facts: [
      {
        contextLabel: 'Norma ISO 8601',
        title: 'La semana 1 contiene el primer jueves del año',
        text: `La semana empieza en lunes. La semana 1 es la del primer jueves de enero, es decir, siempre la del 4${NBSP}de${NBSP}enero. En 2027, ese jueves es el 7${NBSP}de${NBSP}enero. Fuente en inglés.`,
        sourceName: ISO_WEEK_RULE_SOURCE.name,
        sourceUrl: ISO_WEEK_RULE_SOURCE.url,
      },
      {
        contextLabel: 'Excel',
        title: 'La función ISO.NUM.DE.SEMANA',
        text: 'Da el número de semana ISO de una fecha.',
        sourceName: 'Microsoft',
        sourceUrl: 'https://support.microsoft.com/es-es/excel/functions/isoweeknum-function',
      },
      {
        contextLabel: 'Festivos',
        title: 'Los 11 festivos de Francia en 2027',
        text: `Las fechas vienen de Service-Public, la web de la administración francesa. El 1${NBSP}de${NBSP}enero de 2028 se añade a la tabla porque cae en la semana 52 de 2027.`,
        sourceName: PUBLIC_HOLIDAYS_2027_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_2027_SOURCE.url,
      },
      {
        contextLabel: 'Vacaciones escolares',
        title: 'El inicio del verano y la vuelta al colegio',
        text: `En Francia, las vacaciones de verano empiezan el sábado 3${NBSP}de${NBSP}julio de 2027 y los alumnos vuelven el jueves 2${NBSP}de${NBSP}septiembre, en las zonas A, B y C.`,
        sourceName: SCHOOL_HOLIDAYS_SOURCE.name,
        sourceUrl: SCHOOL_HOLIDAYS_SOURCE.url,
      },
    ],
    author: {
      emphasizedIntro: 'Quién mantiene esta página:',
      text: 'Léo Guillaume (Dibodev), desarrollador de software de gestión cerca de Rennes, en Francia. Las semanas las calcula un programa, según la norma ISO 8601.',
      footnote: `Semanas y fuentes revisadas el 28${NBSP}de${NBSP}diciembre de 2026.`,
    },
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Semanas de 2027: tus preguntas',
    questions: [
      {
        question: '¿Cuántas semanas tiene 2027?',
        answer: `El año 2027 tiene 52 semanas, del lunes 4${NBSP}de${NBSP}enero de 2027 al domingo 2${NBSP}de${NBSP}enero de 2028. El año 2026 tiene 53.`,
      },
      {
        question: '¿Cuál es la semana 1 de 2027?',
        answer: `La semana 1 de 2027 va del lunes 4 al domingo 10${NBSP}de${NBSP}enero de 2027.`,
      },
      {
        question: `¿Por qué el 1${NBSP}de${NBSP}enero de 2027 está en la semana 53?`,
        answer: `Porque es viernes. La semana 1 es la que contiene el primer jueves del año, y ese jueves es el 7${NBSP}de${NBSP}enero de 2027. Por eso los días 1, 2 y 3${NBSP}de${NBSP}enero siguen en la semana 53 de 2026.`,
      },
      {
        question: '¿En qué semana es la vuelta al colegio en Francia en 2027?',
        answer: `En la semana 35, del lunes 30${NBSP}de${NBSP}agosto al domingo 5${NBSP}de${NBSP}septiembre de 2027. Los alumnos vuelven el jueves 2${NBSP}de${NBSP}septiembre.`,
      },
      {
        question: '¿Qué número de semana es la Navidad de 2027?',
        answer: `La semana 51, del lunes 20 al domingo 26${NBSP}de${NBSP}diciembre de 2027. Navidad cae en sábado. La semana 52 empieza el lunes 27${NBSP}de${NBSP}diciembre.`,
      },
      {
        question: '¿Qué semanas son pares e impares en 2027?',
        answer:
          'Hay 26 semanas impares (1, 3, 5, hasta la 51) y 26 semanas pares (2, 4, 6, hasta la 52). El año empieza con una semana impar, justo después de la semana 53 de 2026, que también es impar.',
      },
      {
        question: '¿Cómo mostrar el número de semana en Excel?',
        answer: `Si la fecha está en la celda A2, escribe =ISO.NUM.DE.SEMANA(A2). En Excel en inglés, la función se llama ISOWEEKNUM. Evita NUM.DE.SEMANA sin su segundo ajuste: cuenta desde el 1${NBSP}de${NBSP}enero y da 2 en lugar de 1 para el lunes 4${NBSP}de${NBSP}enero de 2027.`,
      },
    ],
  },
  contactCta: {
    title: '¿La hoja de cálculo ya no basta para tus turnos?',
    description: `Soy Léo Guillaume (Dibodev). Desarrollo herramientas a medida de planificación, vacaciones y control horario: de 2500 a 7000${NBSP}€ para un complemento de tu programa, de 5000 a 15${NBSP}000${NBSP}€ para una herramienta completa. La primera opinión es gratuita.`,
    button: 'Pedir una opinión gratuita',
  },
}
