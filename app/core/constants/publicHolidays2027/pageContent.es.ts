import type { DibodevPublicHolidays2027PageContent } from '~/core/types/DibodevPublicHolidays2027Page'
import {
  ALSACE_MOSELLE_HOLIDAYS_SOURCE,
  PUBLIC_HOLIDAYS_2027_SOURCE,
  PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE,
  SOLIDARITY_DAY_SOURCE,
} from '~/core/constants/freeTemplates/calendar2027/pageShared'
import { NBSP } from '~/core/constants/typography'

/** Spanish content of the 2027 public holidays page; official pages read on 28 December 2026. */
export const PUBLIC_HOLIDAYS_2027_PAGE_CONTENT_ES: DibodevPublicHolidays2027PageContent = {
  meta: {
    title: 'Días festivos en Francia 2027: fechas y puentes',
    description:
      'Los 11 festivos de Francia en 2027 con su día de la semana, los puentes, los 254 días laborables mes a mes y la norma para la empresa.',
    inLanguage: 'es-ES',
    schemaAbout: 'Días festivos, puentes y días laborables en Francia en 2027',
  },
  breadcrumbLabel: 'Festivos y puentes en Francia 2027',
  hero: {
    titlePart1: 'Días festivos en Francia 2027: ',
    titleHighlight: 'las 11 fechas, los puentes',
    titlePart2: ' y los días laborables de cada mes',
    description:
      'En 2027, siete festivos caen entre semana y cuatro en sábado o domingo. Aquí tienes las fechas, los puentes posibles y el número de días trabajados de cada mes, para preparar los turnos y las vacaciones de tu equipo en Francia.',
    cta: 'Ver las fechas',
    ctaSecondary: 'Descargar el calendario 2027',
    reassurances: [
      `Fechas revisadas el 28${NBSP}de${NBSP}diciembre de 2026`,
      'Fuentes oficiales enlazadas',
      'Alsacia-Mosela incluida',
    ],
    stats: [
      { value: '7 de 11', label: 'festivos de lunes a viernes' },
      { value: '2', label: 'puentes con un solo día de vacaciones' },
      { value: '254', label: 'días laborables en el año' },
    ],
  },
  holidays: {
    eyebrow: 'Las fechas',
    title: 'Los 11 festivos de Francia en 2027 y su día de la semana',
    intro:
      'Estas fechas valen para toda Francia. Alsacia-Mosela tiene dos días más, y los territorios de ultramar tienen fechas propias para la abolición de la esclavitud.',
    nameColumnLabel: 'Festivo',
    dateColumnLabel: 'Fecha en 2027',
    effectColumnLabel: 'Qué supone',
    items: {
      newYear: { name: 'Año Nuevo', effect: 'Fin de semana de tres días, sin pedir vacaciones' },
      easterMonday: { name: 'Lunes de Pascua', effect: 'Fin de semana de tres días, sin pedir vacaciones' },
      labourDay: { name: 'Día del Trabajo', effect: 'Cae en sábado' },
      ascension: { name: 'Ascensión', effect: `Puente posible el viernes 7${NBSP}de${NBSP}mayo` },
      victoryDay: { name: 'Victoria de 1945', effect: 'Cae en sábado, justo después de la Ascensión' },
      whitMonday: {
        name: 'Lunes de Pentecostés',
        effect: 'Fin de semana de tres días, salvo si se trabaja como jornada de solidaridad',
      },
      nationalDay: {
        name: 'Fiesta nacional',
        effect: 'En mitad de la semana: hacen falta dos días de vacaciones para hacer puente',
      },
      assumption: { name: 'Asunción', effect: 'Cae en domingo' },
      allSaints: { name: 'Todos los Santos', effect: 'Fin de semana de tres días, durante las vacaciones escolares' },
      armistice: { name: 'Armisticio de 1918', effect: `Puente posible el viernes 12${NBSP}de${NBSP}noviembre` },
      christmas: { name: 'Navidad', effect: 'Cae en sábado' },
    },
    weekendCallout: {
      emphasizedIntro: 'Cuatro festivos caen en fin de semana:',
      text: `los sábados 1${NBSP}de${NBSP}mayo, 8${NBSP}de${NBSP}mayo y 25${NBSP}de${NBSP}diciembre, y el domingo 15${NBSP}de${NBSP}agosto. Un empleado que no trabaja ese día no tiene derecho a un día libre de más, salvo que su convenio colectivo sea más favorable.`,
      footnote: `En Alsacia-Mosela, añade el Viernes Santo (26${NBSP}de${NBSP}marzo de 2027, en algunos municipios) y el 26${NBSP}de${NBSP}diciembre, que cae en domingo.`,
    },
  },
  bridges: {
    eyebrow: 'Los puentes',
    title: 'Qué días pedir para hacer puente en 2027',
    intro: 'Cálculo hecho para una persona que trabaja de lunes a viernes, con todos los festivos libres.',
    nameColumnLabel: 'Periodo',
    leaveColumnLabel: 'Días que pedir',
    restColumnLabel: 'Descanso seguido',
    leaveCountSingular: `1${NBSP}día`,
    leaveCountTemplate: `{count}${NBSP}días`,
    restCountTemplate: `{count}${NBSP}días`,
    items: {
      ascension: { name: 'Puente de la Ascensión', leaveDays: `Viernes 7${NBSP}de${NBSP}mayo` },
      armistice: { name: `Puente del 11${NBSP}de${NBSP}noviembre`, leaveDays: `Viernes 12${NBSP}de${NBSP}noviembre` },
      beforeNationalDay: {
        name: `14${NBSP}de${NBSP}julio, principio de semana`,
        leaveDays: `Lunes 12 y martes 13${NBSP}de${NBSP}julio`,
      },
      afterNationalDay: {
        name: `14${NBSP}de${NBSP}julio, final de semana`,
        leaveDays: `Jueves 15 y viernes 16${NBSP}de${NBSP}julio`,
      },
      easterWeek: {
        name: 'Semana después de Pascua',
        leaveDays: `Del martes 30${NBSP}de${NBSP}marzo al viernes 2${NBSP}de${NBSP}abril`,
      },
      earlyMay: {
        name: `Del 1${NBSP}de${NBSP}mayo a la Ascensión`,
        leaveDays: `Lunes 3, martes 4, miércoles 5 y viernes 7${NBSP}de${NBSP}mayo`,
      },
      allSaintsWeek: {
        name: 'Semana de Todos los Santos',
        leaveDays: `Del martes 2 al viernes 5${NBSP}de${NBSP}noviembre`,
      },
      ascensionToWhitMonday: {
        name: 'De la Ascensión a Pentecostés',
        leaveDays: `Viernes 7${NBSP}de${NBSP}mayo y del lunes 10 al viernes 14${NBSP}de${NBSP}mayo`,
      },
    },
    callout: {
      emphasizedIntro: 'El puente no es un derecho:',
      text: `ninguna ley francesa lo impone. Depende de un acuerdo, del convenio colectivo o de tu decisión. Si cierras la empresa ese día, las horas perdidas pueden recuperarse en los 12${NBSP}meses anteriores o posteriores.`,
      footnote: `Si en tu empresa se trabaja el lunes de Pentecostés, la última fila termina el domingo 16${NBSP}de${NBSP}mayo, es decir, 11${NBSP}días.`,
    },
  },
  workingDays: {
    eyebrow: 'Días laborables',
    title: 'Cuántos días se trabajan cada mes en 2027',
    intro:
      'Francia cuenta los días de dos formas: los «jours ouvrés» van de lunes a viernes, los «jours ouvrables» de lunes a sábado. Los festivos ya están descontados.',
    monthColumnLabel: 'Mes',
    holidayColumnLabel: 'Festivos entre semana',
    weekdayColumnLabel: 'De lunes a viernes',
    mondayToSaturdayColumnLabel: 'De lunes a sábado',
    totalLabel: 'Año 2027',
    callout: {
      emphasizedIntro: 'Para ajustar a tu empresa:',
      text: 'si se trabaja el lunes de Pentecostés, cuenta un día más en mayo, es decir, 255 días de lunes a viernes y 304 de lunes a sábado. Donde el Viernes Santo es festivo, en Alsacia-Mosela, cuenta un día menos en marzo, es decir, 253 y 302.',
      footnote: `«Festivos entre semana» cuenta los festivos de lunes a viernes. Los que caen en sábado (1${NBSP}de${NBSP}mayo, 8${NBSP}de${NBSP}mayo y 25${NBSP}de${NBSP}diciembre) también se descuentan de lunes a sábado.`,
    },
  },
  sources: {
    eyebrow: 'Lo que dice la ley',
    title: 'Festivos en Francia: la norma para la empresa',
    intro:
      'Lo esencial para el sector privado, con su página oficial en francés. Tu convenio colectivo puede ser más favorable.',
    facts: [
      {
        contextLabel: `1${NBSP}de${NBSP}mayo`,
        title: 'El único festivo obligatoriamente libre y pagado',
        text: `La norma vale para todos los empleados, salvo cuando la actividad no puede parar, como en un hospital o en el transporte público. Quien trabaja el 1${NBSP}de${NBSP}mayo cobra el doble.`,
        sourceName: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.url,
      },
      {
        contextLabel: 'Los otros diez',
        title: 'Libres según el acuerdo, el convenio o tu decisión',
        text: `Sin acuerdo ni convenio sobre el tema, decide la empresa. Un festivo libre no supone pérdida de salario para quien lleva al menos 3${NBSP}meses en la empresa, y sus horas no se recuperan.`,
        sourceName: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.url,
      },
      {
        contextLabel: `Lunes 17${NBSP}de${NBSP}mayo de 2027`,
        title: 'Pentecostés y la jornada de solidaridad',
        text: `Un empleado a jornada completa debe 7${NBSP}horas de trabajo al año por la «journée de solidarité». La ley no impone el lunes de Pentecostés. La fecha la fija un acuerdo o, en su defecto, la empresa tras consultar al comité social y económico (CSE) si existe. No puede ser el 1${NBSP}de${NBSP}mayo.`,
        sourceName: SOLIDARITY_DAY_SOURCE.name,
        sourceUrl: SOLIDARITY_DAY_SOURCE.url,
      },
      {
        contextLabel: 'Alsacia-Mosela',
        title: 'Dos días más, y todos son libres',
        text: `En Bajo Rin, Alto Rin y Mosela, el 26${NBSP}de${NBSP}diciembre es festivo, y también el Viernes Santo en los municipios con un templo protestante o una iglesia mixta. En 2027: domingo 26${NBSP}de${NBSP}diciembre y viernes 26${NBSP}de${NBSP}marzo.`,
        sourceName: ALSACE_MOSELLE_HOLIDAYS_SOURCE.name,
        sourceUrl: ALSACE_MOSELLE_HOLIDAYS_SOURCE.url,
      },
    ],
    author: {
      emphasizedIntro: 'Quién mantiene esta página:',
      text: 'Léo Guillaume (Dibodev), desarrollador de software de gestión cerca de Rennes, en Francia. Las fechas vienen de Service-Public, la web de la administración francesa. Los puentes y los días laborables se calculan a partir de esas fechas.',
      footnote: `Fechas revisadas el 28${NBSP}de${NBSP}diciembre de 2026. Esta página informa, no sustituye un consejo jurídico.`,
    },
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Festivos en Francia 2027: tus preguntas',
    questions: [
      {
        question: '¿Cuántos días festivos hay en Francia en 2027?',
        answer: `Once, como cada año. Siete caen de lunes a viernes, tres en sábado y uno en domingo. En Alsacia-Mosela hay hasta trece, con el Viernes Santo en algunos municipios y el 26${NBSP}de${NBSP}diciembre.`,
      },
      {
        question: '¿Qué puentes hay en Francia en 2027?',
        answer: `Dos puentes piden un solo día de vacaciones: el viernes 7${NBSP}de${NBSP}mayo, después de la Ascensión, y el viernes 12${NBSP}de${NBSP}noviembre, después del Armisticio. Cada uno da 4${NBSP}días de descanso seguidos. Para el 14${NBSP}de${NBSP}julio, que cae en miércoles, hacen falta dos días para tener cinco.`,
      },
      {
        question: `¿Qué día cae el 8${NBSP}de${NBSP}mayo de 2027?`,
        answer: `En sábado, dos días después de la Ascensión, que es el jueves 6${NBSP}de${NBSP}mayo. El 1${NBSP}de${NBSP}mayo de 2027 también cae en sábado.`,
      },
      {
        question: '¿Cuántos días laborables hay en Francia en 2027?',
        answer:
          '254 de lunes a viernes (jours ouvrés) y 303 de lunes a sábado (jours ouvrables), con los festivos descontados. Mayo es el mes más corto, con 19 días de lunes a viernes, y diciembre el más largo, con 23.',
      },
      {
        question: '¿Cuándo son Pascua, la Ascensión y Pentecostés en 2027?',
        answer: `El Domingo de Pascua es el 28${NBSP}de${NBSP}marzo de 2027 y el lunes de Pascua el 29${NBSP}de${NBSP}marzo. La Ascensión es el jueves 6${NBSP}de${NBSP}mayo y el lunes de Pentecostés el 17${NBSP}de${NBSP}mayo.`,
      },
      {
        question: '¿Se trabaja el lunes de Pentecostés en Francia?',
        answer: `Depende de la empresa. El lunes 17${NBSP}de${NBSP}mayo de 2027 es festivo, pero puede elegirse como jornada de solidaridad. La ley no lo impone: la fecha la fija un acuerdo o, en su defecto, la empresa.`,
      },
      {
        question: '¿Se recupera un festivo que cae en sábado?',
        answer:
          'No, según la ley. Si el festivo cae en un día en que el empleado no suele trabajar, no hay día libre de más. Un convenio colectivo puede ser más favorable: comprueba el tuyo.',
      },
    ],
  },
  contactCta: {
    title: '¿La hoja de cálculo ya no basta para tus turnos?',
    description: `Soy Léo Guillaume (Dibodev). Desarrollo herramientas a medida de planificación, vacaciones y control horario: de 2500 a 7000${NBSP}€ para un complemento de tu programa, de 5000 a 15${NBSP}000${NBSP}€ para una herramienta completa. La primera opinión es gratuita.`,
    button: 'Pedir una opinión gratuita',
  },
}
