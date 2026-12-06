import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  TIME_TRACKING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  TIME_TRACKING_PAGE_PROJECT_SLUG,
  TIME_TRACKING_PAGE_RELATED_ARTICLE_SLUGS,
  TIME_TRACKING_PAGE_SCREENSHOT_URL,
  TIME_TRACKING_PAGE_UPDATED_AT,
  TIME_TRACKING_TEMPLATE_PDF_PATH,
  TIME_TRACKING_TEMPLATE_XLSX_PATH,
} from '~/core/constants/tools/timeTrackingSoftware/pageShared'
import {
  OVERTIME_RATE_SOURCE,
  TIME_CLOCK_PRIVACY_SOURCE,
  TIME_CLOCK_SHEET_TEMPLATE_ROUTE_NAME,
  WORKING_TIME_DAILY_RECORD_SOURCE,
  WORKING_TIME_RECORDS_RETENTION_SOURCE,
} from '~/core/constants/freeTemplates/timeClockSheet/pageShared'
import {
  MAXIMUM_WORKING_HOURS_SOURCE,
  PART_TIME_CHANGE_NOTICE_SOURCE,
} from '~/core/constants/freeTemplates/weeklySchedule/pageShared'
import { NBSP } from '~/core/constants/typography'

export const TIME_TRACKING_PAGE_CONTENT_ES: DibodevSoftwareToolPageContent = {
  meta: {
    title: 'Control horario y planificación en Francia: precios 2026',
    description:
      'Skello, Combo, Planday, Shiftbase: precios 2026 del control horario y los turnos en Francia, un test gratuito en 6 preguntas y una hoja de fichaje gratis.',
    inLanguage: 'es',
    schemaAbout:
      'Programa de control horario, de planificación de turnos y de gestión del tiempo para pymes en Francia',
  },
  breadcrumbLabel: 'Software de control horario y planificación',
  shareImage: {
    titleLines: ['¿Qué software de fichaje', 'para tu equipo?'],
    highlight: 'fichaje',
    subtitle:
      'Seis preguntas, los precios 2026 de los programas de control horario y planificación en Francia y una hoja de fichaje gratuita',
    badge: 'Test gratuito, en 2 minutos',
    icon: 'clipboard',
    alt: '¿Qué software de control horario y planificación para tu equipo? Test gratuito en 6 preguntas, precios 2026 de los programas de turnos, fichaje y reloj de fichaje en Francia y hoja de fichaje gratuita, en dibodev.fr',
  },
  hero: {
    titleBefore: '¿Qué software de ',
    titleHighlight: 'control horario y planificación',
    titleAfter: ' para tu equipo?',
    description:
      'Seis preguntas sobre tu equipo, tus horarios y lo que te quita tiempo. Oficina, tienda, restaurante u obra, a partir del mercado francés el test te dice qué tipo de programa elegir para tus turnos, el fichaje de las horas, las vacaciones y la nómina, y cuánto prever.',
    reassurances: ['2 minutos', 'Sin registro ni e-mail', 'Resultado inmediato'],
    authorIntro: 'Test diseñado por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. En Kodeva creé desde cero un programa de seguimiento de horas por obra, que varias pymes siguen usando.',
    updatedAt: TIME_TRACKING_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'programas',
    eyebrow: 'Precios públicos 2026',
    title: 'Comparativa de los programas de control horario y planificación en Francia y de sus precios',
    intro:
      'Las tarifas que los editores muestran en su propia web. Todos hacen los turnos o el seguimiento de las horas, a menudo las dos cosas. Lo que cambia de una oferta a otra: el fichaje en el móvil o en una tableta, las vacaciones, la exportación a la nómina y la forma de contar el precio, al mes, por establecimiento o por empleado.',
    productColumnLabel: 'Programa',
    coverageColumnLabel: 'Qué gestiona',
    priceColumnLabel: 'Precio público',
    products: [
      {
        name: 'Shiftbase',
        coverage:
          'Turnos y horas introducidas por los empleados y luego validadas, aplicación móvil, hasta 15 empleados (Free); fichaje en el móvil, el ordenador o la tableta, vacaciones y ausencias, cambios de turno, exportación de las horas a la nómina en Excel o CSV (Basic); turnos automáticos y fichaje limitado a una zona GPS (Premium)',
        price: `Gratis a 75${NBSP}€ al mes`,
        priceCondition: `Sin precisar si lleva IVA; Free hasta 15 empleados, Basic 30${NBSP}€ con 6 empleados incluidos y luego 4${NBSP}€ por empleado adicional, Premium 75${NBSP}€ con 12 incluidos y luego 5,25${NBSP}€; un 10${NBSP}% menos pagando el año; Enterprise a petición; se cancela en cualquier momento; 14 días de prueba`,
      },
      {
        name: 'Planday',
        coverage:
          'Turnos, seguimiento sencillo del tiempo, reglas del tiempo de trabajo y alertas, informe de nómina básico (Starter); planificación avanzada, vacaciones y ausencias, informes e integraciones de nómina, API (Plus)',
        price: `2,99 o 4,99${NBSP}€ por usuario al mes`,
        priceCondition: `Sin precisar si lleva IVA; Starter a partir de 5 usuarios, se cancela en cualquier momento; Plus a partir de 10 usuarios, con 25${NBSP}€ de cuota de suscripción al mes además; oferta Pro bajo presupuesto; 30 días de prueba sin tarjeta bancaria`,
      },
      {
        name: 'Combo',
        coverage:
          'Turnos compartidos, seguimiento de las horas, horas extra previstas y realizadas, descansos compensatorios, alertas sobre el convenio colectivo, turnos enviados por SMS, exportación a la nómina, enlace con la caja (Time); hojas de asistencia firmadas en línea, vacaciones y ausencias avanzadas, modulación del tiempo de trabajo (People); reloj de fichaje en opción',
        price: `68 o 89${NBSP}€ por establecimiento al mes`,
        priceCondition: `Precios «desde», sin precisar si lleva IVA ni el compromiso; reloj de fichaje en opción, 2${NBSP}€ por empleado al mes; prueba gratuita, duración no indicada`,
      },
      {
        name: 'Skello',
        coverage:
          'Turnos compartidos con los equipos, seguimiento de los tiempos y de las ausencias, variables de nómina calculadas (Planning); reloj de fichaje en tableta y móvil, con geolocalización al fichar (Badgeuse); los dos en la oferta Duo; aplicación de los empleados para las vacaciones, las sustituciones y los cambios de turno; enlace con la caja',
        price: `59 a 129${NBSP}€ al mes`,
        priceCondition: `Precios «desde», sin precisar si lleva IVA ni cuántos empleados incluye: Badgeuse 59 o 89${NBSP}€, Planning 79 o 109${NBSP}€, Duo 99 o 129${NBSP}€; un 10${NBSP}% de descuento con compromiso anual; oferta a medida de 200 a 10${NBSP}000 empleados; 14 días de prueba`,
      },
      {
        name: 'Eurécia',
        coverage:
          'Programa de RR. HH. por módulos: portal RR. HH. (expedientes, documentos, firma electrónica), vacaciones y ausencias, tiempos y actividades (hojas de tiempo del día, de la semana o del mes, para preparar la nómina), turnos compartidos con los equipos',
        price: `4,20 a 11,20${NBSP}€ por usuario al mes`,
        priceCondition: `Sin IVA, oferta Business, de 11 a 500 empleados: portal RR. HH. 4,20${NBSP}€, y luego 3,50${NBSP}€ por módulo añadido (tiempos y actividades, planificación, vacaciones y ausencias), o sea 11,20${NBSP}€ con los tiempos y la planificación, según el simulador de la página; se vende por 10 usuarios, tarifa decreciente; oferta Starter (1 a 10 empleados) a través de tu gestor contable, sin precio publicado; 30 días de prueba`,
      },
      {
        name: 'Lucca',
        coverage:
          'Hojas de tiempo (declaración del tiempo de trabajo), ausencias (vacaciones y bajas), conectores de nómina Silae y Yeap; ni turnos ni reloj de fichaje en la tabla de precios',
        price: `3,00${NBSP}€ sin IVA por empleado al mes`,
        priceCondition: `Precios indicados para una empresa de más de 100 empleados: hojas de tiempo 3,00${NBSP}€, ausencias 3,11${NBSP}€, conectores de nómina 0,61${NBSP}€ sin IVA por empleado al mes; gastos de puesta en marcha (auditoría, configuración, formación) aparte; sin permanencia`,
      },
      {
        name: 'Kelio',
        coverage:
          'Gestión de los tiempos y de las vacaciones, fichaje en ordenador, tableta o móvil, portal del empleado (control horario sencillo); turnos compartidos (control horario y planificación avanzados); planificación por puestos, turnos rotativos de 3x8 y modulación, entrevistas y competencias (programa de RR. HH. modular); relojes de fichaje físicos en opción',
        price: `3,05 a 11,60${NBSP}€ por empleado al mes`,
        priceCondition: `Precios «desde» sin IVA para 50 empleados, indicados como orientativos por el editor; 1,75 a 4,99${NBSP}€ para 200 empleados; despliegue, gestión del proyecto y relojes de fichaje no incluidos; compromiso de 3 años, y luego renovación de año en año; demostración gratuita`,
      },
    ],
    calloutEmphasizedIntro: 'Antes de firmar:',
    calloutText: `haz pasar una semana real por el programa. Los turnos de un equipo con un tiempo parcial y un sustituto encontrado la víspera, el fichaje de un empleado que trabaja fuera, una semana de 41 horas con sus horas extra al 25${NBSP}%, una baja por enfermedad, y luego la exportación del mes a la nómina, sin volver a teclear nada.`,
    calloutFootnote:
      'Tarifas consultadas el 6 de diciembre de 2026 en las páginas de precios de los editores. Lista no exhaustiva.',
  },
  rules: {
    anchorId: 'normativa',
    eyebrow: 'Francia en 2026',
    title:
      'Horas, pausas, reloj de fichaje, tiempo parcial: lo que tu programa de control horario debe seguir en Francia en 2026',
    intro:
      'En Francia, el cómputo de las horas de cada uno, las duraciones máximas, la conservación de los registros, el reloj de fichaje, el plazo para cambiar un turno, las horas extra: las normas del tiempo de trabajo pasan por tus turnos y tus registros de horas. Un buen programa las comprueba por ti.',
    facts: [
      {
        contextLabel: 'Cada día, cada semana',
        title: 'Las horas de cada uno, contadas',
        text: 'Cuando tus trabajadores no siguen todos el mismo horario colectivo expuesto, la duración del trabajo de cada uno se cuenta cada día, anotando por cualquier medio sus horas de inicio y de fin o el número de horas hechas, y cada semana, con un resumen de sus horas.',
        sourceName: WORKING_TIME_DAILY_RECORD_SOURCE.name,
        sourceUrl: WORKING_TIME_DAILY_RECORD_SOURCE.url,
      },
      {
        contextLabel: '10 horas al día, 48 a la semana',
        title: 'Las duraciones máximas y la pausa',
        text: 'Un trabajador a tiempo completo no trabaja más de 10 horas al día, salvo excepción (12 horas como máximo), ni más de 48 horas en una misma semana o 44 horas de media durante 12 semanas seguidas. A partir de 6 horas de trabajo en el día, tiene derecho a una pausa de al menos 20 minutos seguidos.',
        sourceName: MAXIMUM_WORKING_HOURS_SOURCE.name,
        sourceUrl: MAXIMUM_WORKING_HOURS_SOURCE.url,
      },
      {
        contextLabel: 'Durante un año',
        title: 'Los registros de horas, guardados para la inspección de trabajo',
        text: 'Los documentos que permiten contar las horas de cada trabajador quedan a disposición de la inspección de trabajo durante un año, o durante todo el periodo de referencia cuando el tiempo de trabajo se organiza sobre más de un año. Para los trabajadores con una jornada anual en días (forfait jours), los registros se guardan tres años.',
        sourceName: WORKING_TIME_RECORDS_RETENTION_SOURCE.name,
        sourceUrl: WORKING_TIME_RECORDS_RETENTION_SOURCE.url,
      },
      {
        contextLabel: 'Según la CNIL',
        title: 'Reloj de fichaje: ni biometría ni foto en cada fichaje',
        text: 'Un sistema de control de los horarios está permitido si sigue siendo proporcionado. La CNIL, la autoridad francesa de protección de datos, considera excesivo, para seguir los horarios, un sistema biométrico (huella dactilar, reconocimiento facial) o una foto tomada en cada fichaje. Los representantes del personal deberían ser informados o consultados antes de su puesta en marcha, y cada trabajador es informado de su finalidad, del plazo de conservación y de sus derechos.',
        sourceName: TIME_CLOCK_PRIVACY_SOURCE.name,
        sourceUrl: TIME_CLOCK_PRIVACY_SOURCE.url,
      },
      {
        contextLabel: 'Tiempo parcial',
        title: 'Un cambio de turnos avisado con 7 días laborables',
        text: 'Para un trabajador a tiempo parcial, cualquier cambio en el reparto de sus horas entre los días de la semana o las semanas del mes se le notifica con al menos 7 días laborables de antelación, a falta de acuerdo colectivo. Un acuerdo de empresa o de sector puede reducir ese plazo, nunca por debajo de 3 días laborables.',
        sourceName: PART_TIME_CHANGE_NOTICE_SOURCE.name,
        sourceUrl: PART_TIME_CHANGE_NOTICE_SOURCE.url,
      },
      {
        contextLabel: `+25${NBSP}% y luego +50${NBSP}%`,
        title: 'Las horas extra, contadas semana a semana',
        text: `Las horas hechas por encima de 35 horas en la semana son horas extra, contadas semana a semana. Sin un acuerdo de empresa o de sector que fije otros porcentajes, las 8 primeras llevan un recargo del 25${NBSP}%, las siguientes del 50${NBSP}%.`,
        sourceName: OVERTIME_RATE_SOURCE.name,
        sourceUrl: OVERTIME_RATE_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'Lo que la herramienta a medida no sustituye:',
    calloutText:
      'tu programa de nóminas, ni el trabajo de tu gestor contable o de tu gestor de nóminas. La herramienta prepara las horas, las ausencias y las horas extra del mes y se las transmite (exportación o conexión); las nóminas se siguen haciendo donde se hacen hoy.',
  },
  freeTemplate: {
    anchorId: 'plantilla',
    eyebrow: 'Plantilla gratuita',
    title: 'Una hoja de fichaje lista para rellenar, en PDF o en Excel',
    description: `Antes de un programa, o mientras tanto: una hoja por trabajador y por semana, con la entrada, la pausa y la salida de cada día, y un resumen del mes para la nómina. En francés: el PDF se imprime y se rellena a mano; el Excel calcula las horas del día, el total de la semana y las horas extra al 25${NBSP}% y al 50${NBSP}%.`,
    items: [
      'Hoja de la semana: entrada, inicio y fin de la pausa, salida, horas del día, ausencias (vacaciones pagadas, enfermedad, día RTT, festivo) y firmas del trabajador y del responsable',
      'Resumen del mes: horas normales, horas extra por porcentaje, ausencias con su código y, en el Excel, un resumen para la nómina',
      'Controles del Excel: hora que falta, jornada de más de 10 horas, pausa de menos de 20 minutos a partir de 6 horas de trabajo, alerta por encima de 48 horas en la semana',
    ],
    downloads: [
      {
        label: 'Descargar la plantilla PDF',
        href: TIME_TRACKING_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: TIME_TRACKING_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, horas calculadas, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tu empresa y a tu convenio colectivo. No sustituye el consejo de un jurista ni el de tu gestor de nóminas.',
    pageLinkLabel: 'Ver la página de la plantilla',
    pageLinkRouteName: TIME_CLOCK_SHEET_TEMPLATE_ROUTE_NAME,
  },
  comparison: {
    eyebrow: 'Las tres opciones',
    title: '¿Programa del mercado, complemento o a medida?',
    intro:
      'Cada una tiene su lugar. El test te orienta; esta tabla muestra lo que ganas y lo que aceptas con cada una.',
    criterionLabel: 'Criterio',
    columns: ['Programa del mercado', 'Programa del mercado + complemento', 'Herramienta a medida'],
    rows: [
      {
        label: 'Precio',
        cells: [
          {
            state: 'yes',
            text: `Gratis a 129${NBSP}€ al mes, o 2,99 a 11,60${NBSP}€ por empleado al mes, según el editor y la oferta`,
          },
          { state: 'partial', text: `Tu suscripción, más 2500 a 7000${NBSP}€ una sola vez` },
          {
            state: 'partial',
            text: `5000 a 25${NBSP}000${NBSP}€ una sola vez, más 100 a 300${NBSP}€ al mes de mantenimiento`,
          },
        ],
      },
      {
        label: 'Turnos, horas fichadas, vacaciones',
        cells: [
          { state: 'yes', text: 'Incluidos, a veces en dos ofertas separadas' },
          { state: 'yes', text: 'Se quedan en tu programa actual' },
          { state: 'yes', text: 'Diseñados en torno a tus horarios, tus equipos y tus centros' },
        ],
      },
      {
        label: 'De las horas fichadas a la nómina, sin volver a teclear',
        cells: [
          { state: 'partial', text: 'Exportación a la nómina según la oferta, a veces en opción' },
          { state: 'yes', text: 'El complemento prepara los datos de nómina que faltan' },
          { state: 'yes', text: 'Una sola herramienta, de los turnos a los datos de nómina' },
        ],
      },
      {
        label: 'Tus reglas: convenio colectivo, ciclos, tiempos parciales, primas',
        cells: [
          { state: 'partial', text: 'Dentro de los ajustes previstos por el editor' },
          { state: 'yes', text: 'En los puntos que añade el complemento' },
          { state: 'yes', text: 'Diseñada en torno a tu organización' },
        ],
      },
      {
        label: 'Puesta en marcha',
        cells: [
          { state: 'yes', text: 'Unos días' },
          { state: 'partial', text: '2 a 6 semanas' },
          { state: 'partial', text: '5 a 20 semanas, por etapas' },
        ],
      },
      {
        label: 'Tus datos',
        cells: [
          { state: 'partial', text: 'En el editor, exportación según el programa' },
          { state: 'partial', text: 'Repartidos entre las dos herramientas' },
          { state: 'yes', text: 'Tuyos, código incluido' },
        ],
      },
    ],
    rowsShownOnSmallScreens: TIME_TRACKING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: TIME_TRACKING_PAGE_PROJECT_SLUG,
    screenshotUrl: TIME_TRACKING_PAGE_SCREENSHOT_URL,
    showBrowserFrame: true,
    eyebrow: 'Ya realizado',
    title: 'Un programa de seguimiento de horas, ya en producción',
    description:
      'Gest-Time es el programa de tiempo de trabajo que creé desde cero en Kodeva, durante mis años de formación dual. Los equipos registran sus horas por proyecto o por obra en una tableta, y los responsables las validan cada semana; el informe muestra las horas, las ausencias y los desplazamientos de cada empleado, semana a semana. Es una herramienta de seguimiento del tiempo de trabajo, el tema mismo de esta página.',
    highlights: [
      'Horas registradas por proyecto o por obra, pensadas para la tableta',
      'Validación semanal, alertas por horas que faltan',
      'Informes por proyecto y exportaciones a Excel y PDF',
    ],
    linkLabel: 'Ver el proyecto Gest-Time',
    imageAlt:
      'Informe Gest-Time: horas, ausencias y desplazamientos por empleado y por semana, con exportación a Excel',
    browserBarCaption: 'Gest-Time · informe de horas por empleado',
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Software de control horario y planificación: tus preguntas',
    questions: [
      {
        question: '¿Cuánto cuesta un programa de control horario y planificación en Francia?',
        answer: `Depende de cómo cuente el editor. Al mes: Shiftbase tiene una oferta gratuita hasta 15 empleados, y luego 30 o 75${NBSP}€ al mes con 6 o 12 empleados incluidos, y Skello muestra 59 a 129${NBSP}€ al mes. Por establecimiento: Combo, 68 o 89${NBSP}€ al mes. Por empleado y por mes: Planday 2,99 o 4,99${NBSP}€, Eurécia 4,20${NBSP}€ sin IVA por el portal RR. HH. y 11,20${NBSP}€ sin IVA con los tiempos y la planificación, Kelio 3,05 a 11,60${NBSP}€ sin IVA para 50 empleados, Lucca 3,00${NBSP}€ sin IVA por las hojas de tiempo en las empresas de más de 100 empleados (tarifas consultadas el 6 de diciembre de 2026). Un complemento a medida cuesta de 2500 a 7000${NBSP}€ una sola vez, una herramienta completa de 5000 a 25${NBSP}000${NBSP}€, y luego 100 a 300${NBSP}€ al mes de mantenimiento.`,
      },
      {
        question: '¿Hace falta un programa de turnos, de fichaje o los dos?',
        answer: `Los turnos dicen quién debe trabajar y cuándo; el fichaje dice quién ha trabajado de verdad, y cuántas horas. Con los dos, el programa compara lo previsto con lo realizado y saca las horas extra. Algunos editores los venden por separado: en Skello, Planning desde 79${NBSP}€ al mes, Badgeuse (reloj de fichaje) desde 59${NBSP}€, los dos desde 99${NBSP}€; en Kelio, el primer nivel gestiona los tiempos sin planificación. Shiftbase reúne los dos a partir de la oferta Basic, y Combo propone el reloj de fichaje en opción.`,
      },
      {
        question: '¿Es obligatorio un reloj de fichaje en Francia?',
        answer:
          'No como tal: el Código de Trabajo francés exige un cómputo de las horas, no un aparato. Cuando tus trabajadores no siguen todos el mismo horario colectivo expuesto, la duración del trabajo de cada uno se cuenta cada día, anotando por cualquier medio sus horas de inicio y de fin o el número de horas hechas, y cada semana, con un resumen (artículo D3171-8). Sirven una hoja de fichaje firmada, una hoja de cálculo, un reloj de fichaje o un programa. Si el cómputo pasa por un sistema de registro automático, este debe ser fiable e infalsificable (artículo L3171-4).',
      },
      {
        question: '¿Se puede fichar con el móvil?',
        answer:
          'Sí, varios programas de esta comparativa lo proponen: Shiftbase (fichaje en el móvil, el ordenador o la tableta desde la oferta Basic, limitado a una zona GPS en Premium), Skello (reloj de fichaje en tableta y móvil, con geolocalización al fichar), Kelio (fichaje en ordenador, tableta o smartphone, incluido en la suscripción). Las reglas de la CNIL valen para cualquier sistema de control de los horarios: sigue siendo proporcionado, sus datos solo sirven para ese fin y no para seguir los desplazamientos dentro de los locales, los representantes del personal deberían ser informados o consultados antes de su puesta en marcha, y cada trabajador es informado de su finalidad, del plazo de conservación y de sus derechos.',
      },
      {
        question: '¿Está permitido un reloj de fichaje con huella dactilar?',
        answer:
          'No para controlar los horarios. La CNIL considera excesivo, para seguir los horarios de trabajo, un sistema biométrico (huella dactilar, reconocimiento facial), igual que una foto tomada en cada fichaje: va en contra del principio de minimización de datos (ficha actualizada el 17 de junio de 2026). La biometría sigue siendo posible para el acceso a los locales, de forma subsidiaria: el empleador demuestra que una tarjeta o un código no bastan, da preferencia a una plantilla biométrica guardada en un soporte individual y realiza una evaluación de impacto. Un lector de tarjetas instalado para la seguridad de los locales no puede servir para comprobar los horarios. Para fichar, bastan una tarjeta, un código o una aplicación sin biometría.',
      },
      {
        question: '¿Cuánto tiempo hay que guardar los registros de horas?',
        answer:
          'Un año para la inspección de trabajo: los documentos que cuentan las horas de cada trabajador quedan a su disposición durante un año, o durante todo el periodo de referencia si el tiempo de trabajo se organiza sobre más de un año, y tres años para los trabajadores con una jornada anual en días (artículo D3171-16). La CNIL indica que los datos de fichaje usados para seguir el tiempo de trabajo pueden guardarse en archivo hasta 5 años, y que los registros de acceso a los locales deberían borrarse a los 3 meses. En caso de litigio sobre las horas, el empleador debe aportar al juez los elementos que justifican los horarios realmente hechos (artículo L3171-4): guarda registros completos.',
      },
      {
        question: '¿Existe un programa de fichaje gratuito?',
        answer: `Sí. Jibble se presenta como gratuito de por vida para un número ilimitado de usuarios, con fichaje en el móvil y en la web y hojas de tiempo básicas. Shiftbase es gratuito hasta 15 empleados para los turnos y las horas introducidas a mano; el fichaje de entrada y salida empieza con la oferta Basic (30${NBSP}€ al mes). Otros se pueden probar sin pagar: 30 días en Planday y Eurécia, 14 días en Skello y Shiftbase. Para empezar sin programa, la hoja de fichaje gratuita de esta página (PDF para imprimir y Excel que calcula las horas y las horas extra, en francés) saca de un apuro a un equipo pequeño.`,
      },
      {
        question: '¿Cómo se cuentan las horas extra en Francia?',
        answer: `Semana a semana: las horas extra se cuentan por semana (artículo L3121-29), por encima de la duración legal de 35 horas. Sin un acuerdo de empresa o de sector que prevea otros porcentajes, las 8 primeras llevan un recargo del 25${NBSP}% y las siguientes del 50${NBSP}% (artículo L3121-36). Una semana de 45 horas da por tanto 8 horas al 25${NBSP}% y 2 horas al 50${NBSP}%. Un buen programa las calcula a partir de las horas fichadas y las saca para la nómina; la hoja de fichaje en Excel de esta página también lo hace.`,
      },
      {
        question: '¿Con cuánta antelación se cambian los turnos de un trabajador a tiempo parcial?',
        answer:
          'A falta de acuerdo colectivo, cualquier cambio en el reparto de sus horas entre los días de la semana o las semanas del mes se le notifica con al menos 7 días laborables de antelación (artículo L3123-31). Un acuerdo de empresa o de sector puede reducir ese plazo, nunca por debajo de 3 días laborables, y prevé contrapartidas para el trabajador por debajo de 7 días laborables (artículo L3123-24). Si su contrato no preveía esos cambios, su negativa no es una falta (Code du travail numérique, la web del ministerio de Trabajo francés). Un buen programa de turnos guarda la fecha de cada cambio y avisa al trabajador.',
      },
      {
        question: '¿Qué reglas deben respetar los turnos en Francia?',
        answer:
          'Para un trabajador a tiempo completo: no más de 10 horas de trabajo al día, salvo excepción, ni más de 48 horas en una misma semana o 44 horas de media durante 12 semanas; una pausa de al menos 20 minutos seguidos a partir de 6 horas de trabajo en el día; al menos 11 horas de descanso seguidas entre dos jornadas (Service-Public.fr, páginas verificadas el 25 de septiembre de 2025 y el 20 de septiembre de 2023). Tu convenio colectivo puede añadir sus propias reglas. Varios editores anuncian controles: Planday alertas sobre las reglas del tiempo de trabajo desde la oferta Starter, Combo alertas sobre el convenio colectivo, Skello una comprobación de los turnos (horas extra, amplitud y duración del trabajo).',
      },
      {
        question: '¿Se pueden recuperar nuestros turnos de Excel?',
        answer:
          'Si tus turnos, tus trabajadores y tus registros de horas están en Excel, los recupero en la nueva herramienta; está previsto en el presupuesto. Para un programa del mercado, pregunta antes de firmar si importa tus trabajadores y tus turnos desde un archivo Excel o CSV, y si exporta tus horas el día que cambies de programa.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para seguir leyendo',
    slugs: TIME_TRACKING_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: '¿Dudas sobre la herramienta adecuada para tu equipo?',
    description:
      'Cuéntame tu equipo, tus horarios y tus herramientas actuales en unas líneas. Te respondo en 24 horas, y si un programa del mercado te basta, te lo digo.',
    button: 'Hablar de mi proyecto',
  },
}
