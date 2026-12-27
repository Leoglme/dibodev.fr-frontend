import type { DibodevSchoolHolidays2027PageContent } from '~/core/types/DibodevSchoolHolidays2027Page'
import { SCHOOL_HOLIDAYS_SOURCE } from '~/core/constants/freeTemplates/calendar2027/pageShared'
import {
  PAID_LEAVE_DATES_SOURCE,
  SCHOOL_CALENDAR_MINISTRY_SOURCE,
  SCHOOL_CALENDAR_OPEN_DATA_SOURCE,
} from '~/core/constants/schoolHolidays2027/pageShared'
import { NBSP } from '~/core/constants/typography'

/** Spanish content of the 2027 school holidays page; official pages read on 28 December 2026. */
export const SCHOOL_HOLIDAYS_2027_PAGE_CONTENT_ES: DibodevSchoolHolidays2027PageContent = {
  meta: {
    title: 'Vacaciones escolares Francia 2027: zonas A, B y C',
    description:
      'Invierno, primavera, Ascensión, verano, otoño y Navidad: las fechas oficiales de las vacaciones escolares de Francia en 2027 por zona.',
    inLanguage: 'es-ES',
    schemaAbout: 'Fechas de las vacaciones escolares de Francia en 2027 para las zonas A, B y C',
  },
  breadcrumbLabel: 'Vacaciones escolares en Francia 2027',
  hero: {
    titlePart1: 'Vacaciones escolares en Francia 2027: ',
    titleHighlight: 'las fechas de las zonas A, B y C',
    titlePart2: ' para preparar las vacaciones del equipo',
    description:
      'Todas las vacaciones escolares de Francia en 2027, de enero a Navidad, zona por zona. Con las semanas en que una parte de tu equipo puede pedir vacaciones a la vez.',
    cta: 'Ver las fechas',
    ctaSecondary: 'Descargar el calendario 2027',
    reassurances: [
      'Fechas publicadas por el ministerio',
      `Revisadas el 28${NBSP}de${NBSP}diciembre de 2026`,
      'Zonas A, B y C',
    ],
    stats: [
      { value: `6${NBSP}de${NBSP}febrero`, label: 'primera salida de invierno, zona C' },
      { value: `3${NBSP}de${NBSP}julio`, label: 'inicio de las vacaciones de verano' },
      { value: `2${NBSP}de${NBSP}septiembre`, label: 'vuelta al colegio' },
    ],
  },
  zoneLabelTemplate: `Zona${NBSP}{zone}`,
  dates: {
    eyebrow: 'Las fechas',
    title: 'Las vacaciones escolares de 2027, zona por zona',
    intro:
      'Las tres zonas salen en fechas distintas en invierno y en primavera. El resto del año tienen las mismas vacaciones.',
    holidayColumnLabel: 'Vacaciones',
    backToSchoolTemplate: 'Vuelta el {day}',
    noClassLabel: 'No hay clase ese día',
    items: {
      christmas2026: 'Navidad de 2026 (fin en enero)',
      winter: 'Invierno',
      spring: 'Primavera',
      ascension: 'Puente de la Ascensión',
      summer: 'Verano',
      allSaints: 'Todos los Santos (otoño)',
      christmas2027: 'Navidad de 2027',
    },
    callout: {
      emphasizedIntro: 'Cómo leer estas fechas:',
      text: 'las vacaciones empiezan después de las clases del día indicado. Un alumno sin clase el sábado está, por tanto, de vacaciones desde el viernes por la tarde. Las clases se reanudan la mañana del día de vuelta.',
      footnote: `Fechas publicadas por el ministerio, revisadas el 28${NBSP}de${NBSP}diciembre de 2026. Las de Todos los Santos y Navidad de 2027 vienen del calendario 2027-2028, fijado por la orden del 21${NBSP}de${NBSP}julio de 2026.`,
    },
  },
  zones: {
    eyebrow: 'Las zonas',
    title: 'Qué zona corresponde a cada académie',
    intro: 'La zona depende de la «académie» (distrito educativo) del colegio, no de la dirección de la empresa.',
    zoneColumnLabel: 'Zona',
    academiesColumnLabel: 'Académies',
    academies: {
      A: 'Besançon, Bordeaux, Clermont-Ferrand, Dijon, Grenoble, Limoges, Lyon, Poitiers',
      B: 'Aix-Marseille, Amiens, Lille, Nancy-Metz, Nantes, Nice, Normandie, Orléans-Tours, Reims, Rennes, Strasbourg',
      C: 'Créteil, Montpellier, Paris, Toulouse, Versailles',
    },
    callout: {
      emphasizedIntro: 'Córcega y ultramar:',
      text: 'estas académies tienen su propio calendario. Consulta la página del ministerio, enlazada en las fuentes más abajo.',
      footnote: '',
    },
  },
  weeks: {
    eyebrow: 'Semana a semana',
    title: 'Las semanas en que todos piden vacaciones',
    intro:
      'Si tus empleados tienen hijos en zonas distintas, mira las semanas en que coinciden dos zonas. El verano, Todos los Santos y Navidad afectan a todos.',
    weeksColumnLabel: 'Semanas',
    zonesColumnLabel: 'De vacaciones',
    zoneListConjunction: 'y',
    singleZoneTemplate: `Solo la zona${NBSP}{zones}`,
    severalZonesTemplate: `Zonas${NBSP}{zones}`,
    allZonesLabel: 'Las tres zonas',
  },
  leavePlanning: {
    eyebrow: 'Para la empresa',
    title: 'Cómo usarlo para planificar las vacaciones',
    intro: 'Cuatro pasos sencillos para que no se vaya todo el equipo la misma semana.',
    steps: {
      askZones: {
        title: 'Pregunta a cada uno por sus fechas',
        description:
          'Un equipo puede tener hijos en dos zonas, sobre todo cerca del límite de una académie. Anota las zonas que cuentan y pasa las vacaciones a un calendario común. Nuestra plantilla de Excel ya muestra las tres zonas.',
        linkLabel: 'Descargar el calendario 2027',
      },
      announcePeriod: {
        title: 'Anuncia a tiempo el periodo de vacaciones',
        description: `En Francia, el periodo de vacaciones pagadas debe anunciarse al menos 2${NBSP}meses antes de que empiece. Si empieza el 1${NBSP}de${NBSP}mayo, avisa antes del 1${NBSP}de${NBSP}marzo de 2027. Piensa también en los puentes de mayo y noviembre.`,
        linkLabel: 'Ver los festivos y puentes de 2027',
      },
      setOrder: {
        title: 'Fija el orden de salida',
        description: `Sin acuerdo en la empresa o en el sector, la empresa tiene en cuenta la situación familiar, la antigüedad y un posible segundo empleo. Cada persona debe conocer sus fechas al menos 1${NBSP}mes antes de irse. Comprueba después quién queda, semana a semana.`,
        linkLabel: 'Descargar el planning semanal',
      },
      writtenRequest: {
        title: 'Guarda por escrito cada solicitud',
        description:
          'Una solicitud escrita, con la fecha de recepción y tu respuesta, evita malentendidos cuando dos personas quieren la misma semana.',
        linkLabel: 'Descargar la solicitud de vacaciones',
      },
    },
  },
  sources: {
    eyebrow: 'Fuentes',
    title: 'De dónde vienen estas fechas',
    intro: `Las páginas oficiales, en francés, revisadas el 28${NBSP}de${NBSP}diciembre de 2026.`,
    facts: [
      {
        contextLabel: 'De enero a agosto de 2027',
        title: 'Calendario escolar 2026-2027',
        text: `Fijado por la orden del 22${NBSP}de${NBSP}octubre de 2025. Da el invierno, la primavera, el viernes 7${NBSP}de${NBSP}mayo sin clase y el inicio del verano, el sábado 3${NBSP}de${NBSP}julio de 2027.`,
        sourceName: SCHOOL_HOLIDAYS_SOURCE.name,
        sourceUrl: SCHOOL_HOLIDAYS_SOURCE.url,
      },
      {
        contextLabel: 'De septiembre a diciembre de 2027',
        title: 'Calendario escolar 2027-2028',
        text: `Fijado por la orden del 21${NBSP}de${NBSP}julio de 2026. Da la vuelta al colegio del jueves 2${NBSP}de${NBSP}septiembre de 2027, Todos los Santos y Navidad. Las mismas fechas figuran en los datos abiertos del ministerio.`,
        sourceName: SCHOOL_CALENDAR_OPEN_DATA_SOURCE.name,
        sourceUrl: SCHOOL_CALENDAR_OPEN_DATA_SOURCE.url,
      },
      {
        contextLabel: 'Córcega y ultramar',
        title: 'Un calendario aparte',
        text: 'El ministerio publica el calendario de cada territorio. Service-Public indica que el de 2027-2028 aún no se conoce para Córcega y ultramar.',
        sourceName: SCHOOL_CALENDAR_MINISTRY_SOURCE.name,
        sourceUrl: SCHOOL_CALENDAR_MINISTRY_SOURCE.url,
      },
      {
        contextLabel: 'Sector privado',
        title: 'Vacaciones pagadas: el periodo y el orden de salida',
        text: 'Service-Public detalla los plazos, los criterios para fijar el orden de salida y el derecho de las parejas casadas o con PACS de la misma empresa a irse a la vez.',
        sourceName: PAID_LEAVE_DATES_SOURCE.name,
        sourceUrl: PAID_LEAVE_DATES_SOURCE.url,
      },
    ],
    author: {
      emphasizedIntro: 'Quién mantiene esta página:',
      text: 'Léo Guillaume (Dibodev), desarrollador de software de gestión cerca de Rennes, en Francia. La tabla de semanas se calcula a partir de las fechas oficiales.',
      footnote:
        'Un calendario escolar puede cambiar. Antes de una decisión importante, comprueba la fecha en la página oficial.',
    },
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Vacaciones escolares en Francia 2027: tus preguntas',
    questions: [
      {
        question: '¿Cuándo son las vacaciones de febrero de 2027 en Francia?',
        answer: `Zona${NBSP}C: del sábado 6 al lunes 22${NBSP}de${NBSP}febrero. Zona${NBSP}A: del sábado 13${NBSP}de${NBSP}febrero al lunes 1${NBSP}de${NBSP}marzo. Zona${NBSP}B: del sábado 20${NBSP}de${NBSP}febrero al lunes 8${NBSP}de${NBSP}marzo. El lunes es el día en que se reanudan las clases.`,
      },
      {
        question: '¿Cuándo son las vacaciones de Pascua de 2027 en Francia?',
        answer: `Las vacaciones de primavera empiezan el sábado 3${NBSP}de${NBSP}abril en la zona${NBSP}C, el 10${NBSP}de${NBSP}abril en la zona${NBSP}A y el 17${NBSP}de${NBSP}abril en la zona${NBSP}B, durante dos semanas. El lunes de Pascua, el 29${NBSP}de${NBSP}marzo de 2027, cae antes de las vacaciones de las tres zonas.`,
      },
      {
        question: '¿Cuándo empiezan las vacaciones de verano de 2027 en Francia?',
        answer: `El sábado 3${NBSP}de${NBSP}julio de 2027 para las zonas A, B y C. Los alumnos vuelven al colegio el jueves 2${NBSP}de${NBSP}septiembre de 2027.`,
      },
      {
        question: `¿Hay colegio el viernes 7${NBSP}de${NBSP}mayo de 2027?`,
        answer: `No, ese viernes no hay clase en las zonas A, B y C. Con la Ascensión el jueves 6${NBSP}de${NBSP}mayo y el 8${NBSP}de${NBSP}mayo en sábado, los alumnos tienen cuatro días de descanso. En la empresa, este puente no es automático.`,
      },
      {
        question: '¿Cuándo son las vacaciones de otoño y de Navidad de 2027?',
        answer: `Para las tres zonas, las de Todos los Santos van del sábado 23${NBSP}de${NBSP}octubre al lunes 8${NBSP}de${NBSP}noviembre de 2027, y las de Navidad del sábado 18${NBSP}de${NBSP}diciembre de 2027 al lunes 3${NBSP}de${NBSP}enero de 2028. El lunes es el día de vuelta.`,
      },
      {
        question: 'París, Lyon, Marsella, Rennes: ¿qué zona?',
        answer: `París está en la zona${NBSP}C, con Créteil y Versailles. Lyon está en la zona${NBSP}A. Marsella y Rennes están en la zona${NBSP}B, como Lille, Nantes, Niza y Estrasburgo.`,
      },
      {
        question: '¿Puede una empresa en Francia rechazar vacaciones durante las vacaciones escolares?',
        answer:
          'Sí. Sin acuerdo sobre el tema, la empresa fija las fechas y el orden de salida. Tiene en cuenta la situación familiar, la antigüedad y un posible segundo empleo. Una vez dadas las fechas, no puede cambiarlas a menos de un mes de la salida, salvo circunstancias excepcionales.',
      },
    ],
  },
  contactCta: {
    title: '¿La hoja de cálculo ya no basta para las vacaciones?',
    description: `Soy Léo Guillaume (Dibodev). Desarrollo herramientas a medida de planificación, vacaciones y control horario: de 2500 a 7000${NBSP}€ para un complemento de tu programa, de 5000 a 15${NBSP}000${NBSP}€ para una herramienta completa. La primera opinión es gratuita.`,
    button: 'Pedir una opinión gratuita',
  },
}
