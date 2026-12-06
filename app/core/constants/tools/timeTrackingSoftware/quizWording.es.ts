import type { DibodevTradeQuizWording } from '~/core/types/DibodevTradeSoftwareQuiz'
import { NBSP } from '~/core/constants/typography'

export const TIME_TRACKING_QUIZ_WORDING_ES: DibodevTradeQuizWording = {
  numberLocale: 'es-ES',
  quizName: '¿Qué software de control horario y planificación para tu equipo?',
  questions: [
    {
      id: 'team',
      title: '¿Cuántas personas trabajan en la empresa?',
      helpText: 'Empleados, aprendices y extras incluidos, y tú también.',
      leadMessageLabel: 'Equipo',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'persona', icon: null },
        { id: '2-4', label: '2 a 4', unit: 'personas', icon: null },
        { id: '5-10', label: '5 a 10', unit: 'personas', icon: null },
        { id: '10+', label: '+ de 10', unit: 'personas', icon: null },
      ],
    },
    {
      id: 'sites',
      title: '¿Cuántos establecimientos o centros?',
      helpText: 'Cada dirección donde trabaja una parte del equipo: oficina, tienda, restaurante, taller o almacén.',
      leadMessageLabel: 'Establecimientos',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'establecimiento', icon: null },
        { id: '2-3', label: '2 o 3', unit: 'establecimientos', icon: null },
        { id: '4+', label: '4 y +', unit: 'establecimientos', icon: null },
      ],
    },
    {
      id: 'scope',
      title: '¿Cómo trabaja tu equipo?',
      helpText: '',
      leadMessageLabel: 'Organización del trabajo',
      display: 'cards',
      selection: 'multiple',
      maxSelected: null,
      options: [
        { id: 'fixedHours', label: 'Horario fijo, en la oficina o en el taller', unit: '', icon: 'Monitor' },
        {
          id: 'rotatingShifts',
          label: 'Turnos rotativos, en comercio, en hostelería o en recepción',
          unit: '',
          icon: 'Store',
        },
        {
          id: 'fieldWork',
          label: 'Fuera de la empresa: obras, rutas, desplazamientos',
          unit: '',
          icon: 'MapPin',
        },
        { id: 'partTime', label: 'Tiempos parciales, extras y temporeros', unit: '', icon: 'CalendarCheck' },
      ],
    },
    {
      id: 'pains',
      title: '¿Qué te quita más tiempo?',
      helpText: '',
      leadMessageLabel: 'Lo que quita tiempo',
      display: 'list',
      selection: 'multiple',
      maxSelected: 3,
      options: [
        { id: 'weeklyPlanning', label: 'Hacer los turnos de la semana', unit: '', icon: null },
        { id: 'hoursCollection', label: 'Recoger y copiar las horas', unit: '', icon: null },
        { id: 'overtime', label: 'Contar las horas extra', unit: '', icon: null },
        { id: 'leaveTracking', label: 'Seguir las vacaciones y las ausencias', unit: '', icon: null },
        { id: 'lastMinuteReplacements', label: 'Sustituir a alguien en el último momento', unit: '', icon: null },
        { id: 'payrollPreparation', label: 'Preparar los datos para la nómina', unit: '', icon: null },
        { id: 'shiftSwaps', label: 'Responder a las peticiones de cambio de turno', unit: '', icon: null },
        { id: 'hoursRecords', label: 'Encontrar las horas en caso de inspección o de litigio', unit: '', icon: null },
      ],
    },
    {
      id: 'current',
      title: '¿Ya usas un programa de turnos o de fichaje?',
      helpText: '',
      leadMessageLabel: 'Programa actual',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        {
          id: 'none',
          label: 'No, turnos en Excel y horas en papel',
          unit: '',
          icon: 'FileSpreadsheet',
        },
        {
          id: 'unfit',
          label: 'Sí, pero encaja mal con nuestros horarios, o nuestras herramientas no se comunican',
          unit: '',
          icon: 'AlertCircle',
        },
        { id: 'fit', label: 'Sí, y nos va bien', unit: '', icon: 'CheckCircle' },
      ],
    },
    {
      id: 'priority',
      title: '¿Qué es lo que más te importa?',
      helpText: '',
      leadMessageLabel: 'Prioridad',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: 'budget', label: 'Empezar rápido, con poco presupuesto', unit: '', icon: 'Zap' },
        { id: 'simple', label: 'Una herramienta sencilla, que cada uno usa en su móvil', unit: '', icon: 'Smile' },
        {
          id: 'rules',
          label: 'Una herramienta que siga nuestras reglas: convenio colectivo, ciclos, primas',
          unit: '',
          icon: 'SlidersHorizontal',
        },
        {
          id: 'ownership',
          label: 'Dejar de depender de una suscripción y conservar nuestros datos',
          unit: '',
          icon: 'KeyRound',
        },
      ],
    },
  ],
  conjunction: 'y',
  priceRangeTemplate: `{min} a {max}${NBSP}€`,
  weeksRangeTemplate: '{min} a {max} semanas',
  recapTeamWords: {
    '1': 'una sola persona',
    '2-4': '2 a 4 personas',
    '5-10': '5 a 10 personas',
    '10+': 'más de 10 personas',
  },
  recapSitesWords: {
    '1': 'un solo establecimiento',
    '2-3': '2 o 3 establecimientos',
    '4+': 'al menos 4 establecimientos',
  },
  recapScopeWords: {
    fixedHours: 'horario fijo',
    rotatingShifts: 'turnos rotativos',
    fieldWork: 'equipos fuera de la empresa',
    partTime: 'tiempos parciales',
  },
  recapScopeTemplate: '{items}',
  complementPainWords: {
    weeklyPlanning: 'los turnos de la semana',
    hoursCollection: 'la recogida de las horas',
    overtime: 'el cálculo de las horas extra',
    leaveTracking: 'el seguimiento de las vacaciones',
    lastMinuteReplacements: 'las sustituciones de última hora',
    payrollPreparation: 'los datos de nómina',
    shiftSwaps: 'los cambios de turno',
    hoursRecords: 'el historial de las horas',
  },
  features: {
    weeklyPlanning:
      'Los turnos de la semana montados a partir de un modelo y de la disponibilidad de cada uno, y publicados en su móvil',
    hoursCollection:
      'Las horas fichadas en el móvil, la tableta o con tarjeta, comparadas con los turnos, sin copiar nada',
    overtime: `Las horas extra calculadas semana a semana, al 25${NBSP}% y luego al 50${NBSP}% o a los porcentajes de tu acuerdo`,
    leaveTracking:
      'Las vacaciones pedidas en el móvil, aprobadas en un clic, con el saldo de cada uno y las ausencias visibles en los turnos',
    lastMinuteReplacements:
      'Una ausencia cubierta en pocos minutos: las personas disponibles propuestas y avisadas en su móvil',
    payrollPreparation:
      'Los datos de nómina del mes sacados de las horas fichadas: horas normales, horas extra, ausencias y primas, enviados a tu programa de nóminas o a tu gestor',
    shiftSwaps:
      'Los cambios de turno pedidos entre empleados y aprobados por el responsable, con los turnos actualizados al momento',
    hoursRecords:
      'El historial de los turnos y de las horas de cada empleado, guardado y encontrado en un clic en caso de inspección o de litigio',
    timeClock:
      'El fichaje de la entrada, la pausa y la salida en un gesto, en una tableta a la entrada o en el ordenador, sin biometría',
    shiftRules:
      'Las reglas comprobadas en cada turno: 11 horas de descanso entre dos jornadas, 10 horas al día, 48 horas a la semana, y las de tu convenio colectivo',
    mobileClockIn:
      'El fichaje en el móvil desde la obra o la ruta, con las horas asignadas a la obra correcta, sin seguir los desplazamientos',
    partTimeNotice:
      'Los tiempos parciales y los extras seguidos aparte: horas del contrato, horas complementarias, y cada cambio de turno fechado para respetar el plazo de aviso',
    multiSite: 'Los turnos y las horas de cada establecimiento, y los empleados prestados de uno a otro',
  },
  checks: {
    primary: '¿Las horas fichadas se convierten en los datos de nómina del mes, sin volver a teclear nada?',
    weeklyPlanning:
      '¿Se pueden rehacer los turnos de la semana a partir de un modelo, y cada uno los recibe en su móvil?',
    hoursCollection: '¿Las horas fichadas se comparan con los turnos, con los retrasos y los olvidos señalados?',
    overtime: '¿Las horas extra se calculan semana a semana, a los porcentajes de tu convenio o de tu acuerdo?',
    leaveTracking: '¿Las vacaciones se piden en el móvil, con el saldo de cada uno al día?',
    lastMinuteReplacements: '¿El programa propone a las personas disponibles para cubrir una ausencia, y las avisa?',
    payrollPreparation:
      '¿La exportación a la nómina está incluida en la oferta, y tu programa de nóminas o tu gestor saben leerla?',
    shiftSwaps: '¿Los empleados pueden cambiarse un turno entre ellos, con la aprobación del responsable?',
    hoursRecords:
      '¿Se encuentran los turnos y las horas fichadas de cada empleado durante al menos un año, y se pueden exportar?',
    timeClock: '¿Se ficha en tableta, ordenador o con tarjeta, sin biometría ni foto?',
    shiftRules:
      '¿Los turnos avisan de un descanso demasiado corto, de una jornada de más de 10 horas o de una semana de más de 48 horas?',
    mobileClockIn:
      '¿Se puede fichar desde el móvil en una obra o en ruta, sin que el programa siga los desplazamientos?',
    partTimeNotice: '¿El programa guarda la fecha de cada cambio de turno, y avisa a los empleados a tiempo parcial?',
    export: '¿Puedes exportar tus datos (empleados, turnos, horas fichadas) si cambias de programa?',
  },
  market: {
    eyebrow: 'Presupuesto a prever',
    priceRange: `Gratis a 129${NBSP}€`,
    priceSuffix: `al mes según el editor y la oferta, o 2,99 a 11,60${NBSP}€ por empleado en otros`,
    priceExamples: [
      { label: 'Shiftbase', value: `gratis a 75${NBSP}€/mes` },
      { label: 'Skello', value: `59 a 129${NBSP}€/mes` },
      { label: 'Combo', value: `68 o 89${NBSP}€/establecimiento/mes` },
      { label: 'Planday', value: `2,99 o 4,99${NBSP}€/usuario/mes` },
    ],
    footnote: `Eurécia muestra 4,20${NBSP}€ sin IVA por usuario y mes por el portal RR. HH., 11,20${NBSP}€ sin IVA con los tiempos y la planificación, Kelio 3,05 a 11,60${NBSP}€ sin IVA por empleado para 50 empleados, y Lucca 3,00${NBSP}€ sin IVA por empleado por las hojas de tiempo, en las empresas de más de 100 empleados. Shiftbase, Skello, Combo y Planday no precisan si sus precios llevan IVA.`,
    footnoteLink: { label: 'Ver todos los precios', href: '#programas' },
    adviceTitle: 'Comprobar antes de elegir',
    disclaimer: 'Precios públicos consultados el 6 de diciembre de 2026.',
    ctaLabel: 'Pedir una opinión gratuita',
    leadFormTitle: 'Una opinión gratuita para elegir tu programa',
    leadFormIntro:
      'Te respondo en 24 horas, primero por e-mail, o por teléfono si lo prefieres. Tus respuestas al test se adjuntan a tu mensaje.',
    leadBudget: `Programa del mercado, gratis a 129${NBSP}€ al mes`,
  },
  project: {
    eyebrow: 'Orden de precio, a precio cerrado',
    durationLabel: 'Plazo',
    maintenanceLabel: 'Mantenimiento',
    maintenanceValue: `100 a 300${NBSP}€/mes`,
    complementFootnote: 'Pagado una sola vez, además de tu suscripción actual.',
    customFootnote: 'Pagado una sola vez: la herramienta y su código son tuyos.',
    adviceTitle: 'A prever primero',
    disclaimer: 'Resultado orientativo. El precio definitivo se fija en el presupuesto.',
    ctaLabel: 'Recibir mi estimación',
    leadFormTitle: 'Recibir mi estimación detallada',
    leadFormIntro:
      'Te respondo en 24 horas con primeras ideas y un presupuesto más preciso. Tus respuestas al test se adjuntan a tu mensaje.',
    leadBudgetTemplate: '{range} ({kind})',
    complementKind: 'complemento a medida',
    customKind: 'herramienta a medida',
  },
  results: {
    custom: {
      title: 'Una herramienta a medida para tus turnos y tus horas',
      explanation:
        'Con tu tamaño, con varios horarios, tiempos parciales o varios establecimientos, los programas del mercado te obligan a meter tus reglas en sus ajustes, y las horas acaban a menudo copiadas a mano para la nómina. Una herramienta diseñada para ti sigue tu convenio colectivo, tus ciclos y tus primas, de los turnos a los datos de nómina, y es tuya. Tu programa de nóminas y tu gestor se quedan donde están, conectados a la herramienta.',
    },
    complement: {
      title: 'Conserva tu programa, añade un complemento a medida',
      explanation:
        'Tu programa hace el trabajo básico, no hace falta cambiarlo. Una pequeña herramienta conectada a él puede resolver lo que todavía te quita tiempo{pains}.',
      painsTemplate: ': {list}',
    },
    solo: {
      title: 'Una herramienta gratuita te basta',
      explanation:
        'Si trabajas solo, no tienes turnos de equipo que organizar. Para seguir tus propias horas, te basta la hoja de fichaje gratuita de esta página o la oferta gratuita de Jibble o de Shiftbase. Una herramienta a medida no sería rentable.',
      keepCurrentSentence: ' Si el tuyo te va bien, consérvalo.',
    },
    market: {
      title: 'Un programa del mercado te basta por ahora',
      explanation:
        'Con tu tamaño, los programas de turnos y de control horario del mercado cubren lo esencial: turnos, fichaje en el móvil o en una tableta, vacaciones y exportación a la nómina. Mira en qué oferta están el fichaje y la exportación a la nómina: no siempre están en la primera. Una herramienta a medida te costaría más de lo que te haría ganar hoy.',
      unfitSentence: ' Si el tuyo no te convence, compara dos o tres con los puntos de abajo antes de cambiar.',
    },
  },
}
