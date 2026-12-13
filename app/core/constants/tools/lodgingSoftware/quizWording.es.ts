import type { DibodevTradeQuizWording } from '~/core/types/DibodevTradeSoftwareQuiz'
import { NBSP } from '~/core/constants/typography'

/** Spanish wording of the holiday rental, guest room and small hotel software test (French market). */
export const LODGING_QUIZ_WORDING_ES: DibodevTradeQuizWording = {
  numberLocale: 'es-ES',
  quizName: '¿Qué software para tu alojamiento turístico?',
  questions: [
    {
      id: 'team',
      title: '¿Cuántos alojamientos o habitaciones alquilas?',
      helpText: 'Casas rurales, apartamentos, habitaciones de huéspedes o de hotel, todos contados.',
      leadMessageLabel: 'Alojamientos o habitaciones',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'alojamiento', icon: null },
        { id: '2-4', label: '2 a 4', unit: 'alojamientos o habitaciones', icon: null },
        { id: '5-10', label: '5 a 10', unit: 'alojamientos o habitaciones', icon: null },
        { id: '10+', label: 'más de 10', unit: 'alojamientos o habitaciones', icon: null },
      ],
    },
    {
      id: 'sites',
      title: '¿En cuántas direcciones?',
      helpText: 'Cada lugar donde recibes a viajeros, aunque esté en el mismo pueblo.',
      leadMessageLabel: 'Direcciones',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'dirección', icon: null },
        { id: '2-3', label: '2 o 3', unit: 'direcciones', icon: null },
        { id: '4+', label: '4 o más', unit: 'direcciones', icon: null },
      ],
    },
    {
      id: 'scope',
      title: '¿Dónde reservan tus clientes?',
      helpText: '',
      leadMessageLabel: 'Plataformas',
      display: 'cards',
      selection: 'multiple',
      maxSelected: null,
      options: [
        { id: 'airbnb', label: 'Airbnb', unit: '', icon: 'KeyRound' },
        { id: 'booking', label: 'Booking.com', unit: '', icon: 'Globe' },
        { id: 'gitesDeFrance', label: 'Gîtes de France', unit: '', icon: 'MapPin' },
        { id: 'direct', label: 'Directamente, por teléfono, por e-mail o en mi web', unit: '', icon: 'Laptop' },
      ],
    },
    {
      id: 'pains',
      title: '¿Qué es lo que más tiempo te quita?',
      helpText: '',
      leadMessageLabel: 'Lo que quita tiempo',
      display: 'list',
      selection: 'multiple',
      maxSelected: 3,
      options: [
        { id: 'calendarSync', label: 'Mantener al día los calendarios de cada plataforma', unit: '', icon: null },
        { id: 'cleaning', label: 'Organizar la limpieza y la ropa de cama entre dos estancias', unit: '', icon: null },
        {
          id: 'arrivals',
          label: 'Preparar las llegadas, las llaves y los mensajes a los clientes',
          unit: '',
          icon: null,
        },
        { id: 'touristTax', label: 'Calcular y declarar la tasa turística', unit: '', icon: null },
        { id: 'invoices', label: 'Hacer las facturas y las notas', unit: '', icon: null },
        { id: 'deposits', label: 'Seguir los anticipos, las arras y los saldos', unit: '', icon: null },
        { id: 'policeForms', label: 'Llevar las fichas de policía de los clientes extranjeros', unit: '', icon: null },
        { id: 'occupancy', label: 'Seguir la ocupación y los ingresos de cada alojamiento', unit: '', icon: null },
      ],
    },
    {
      id: 'current',
      title: '¿Usas ya un programa?',
      helpText: '',
      leadMessageLabel: 'Programa actual',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        {
          id: 'none',
          label: 'No, los calendarios de las plataformas, una agenda y una hoja de cálculo',
          unit: '',
          icon: 'FileSpreadsheet',
        },
        {
          id: 'unfit',
          label: 'Sí, pero se adapta mal a nuestra forma de trabajar, o todavía copiamos a mano',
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
        { id: 'simple', label: 'Una herramienta sencilla, también en el móvil', unit: '', icon: 'Smile' },
        {
          id: 'rules',
          label: 'Una herramienta que conecte reservas, limpieza, tasa turística y facturas',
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
    '1': 'un solo alojamiento',
    '2-4': '2 a 4 alojamientos o habitaciones',
    '5-10': '5 a 10 alojamientos o habitaciones',
    '10+': 'más de 10 alojamientos o habitaciones',
  },
  recapSitesWords: {
    '1': 'una sola dirección',
    '2-3': '2 o 3 direcciones',
    '4+': 'al menos 4 direcciones',
  },
  recapScopeWords: {
    airbnb: 'en Airbnb',
    booking: 'en Booking.com',
    gitesDeFrance: 'por Gîtes de France',
    direct: 'directas',
  },
  recapScopeTemplate: 'reservas {items}',
  complementPainWords: {
    calendarSync: 'los calendarios',
    cleaning: 'la limpieza entre estancias',
    arrivals: 'las llegadas',
    touristTax: 'la tasa turística',
    invoices: 'las facturas',
    deposits: 'los anticipos y los saldos',
    policeForms: 'las fichas de policía',
    occupancy: 'el seguimiento de la ocupación',
  },
  features: {
    calendarSync:
      'Un solo calendario para todos tus alojamientos, al día en cada plataforma en cuanto llega una reserva',
    cleaning:
      'El planning de limpieza y de ropa de cama sacado de las salidas y las llegadas, enviado cada mañana a quien se encarga',
    arrivals:
      'Los mensajes antes de la llegada enviados solos, con la hora, el acceso y el libro de bienvenida de cada alojamiento',
    touristTax:
      'La tasa turística calculada en cada estancia con la tarifa de tu municipio, y el informe listo para la declaración: noches, personas e importe',
    invoices: 'La factura o la nota de cada estancia, hecha desde la reserva y enviada al cliente',
    deposits:
      'Los anticipos, las arras y los saldos seguidos reserva por reserva, con un recordatorio antes de la llegada',
    policeForms:
      'Las fichas de policía rellenadas en línea por los clientes extranjeros antes de llegar, y conservadas 6 meses',
    occupancy:
      'Un cuadro de mando de la ocupación, el precio medio por noche y los ingresos de cada alojamiento, mes a mes',
    airbnbSync: 'Las reservas de Airbnb en tu calendario, sin dobles reservas',
    bookingSync: 'Las reservas de Booking.com en tu calendario, con los precios y la disponibilidad al día',
    gitesDeFranceLink: 'Las reservas de Gîtes de France reunidas en el mismo calendario que las demás',
    directBooking: 'Un motor de reservas en tu web, con el anticipo pagado en línea y sin comisión de plataforma',
    multiSite: 'La ocupación, la limpieza y los ingresos de cada dirección uno al lado del otro',
  },
  checks: {
    primary: '¿Las reservas de todas tus plataformas llegan a un solo calendario, sin copiar nada?',
    calendarSync:
      '¿El programa se conecta a las plataformas, o solo por iCal, y cuánto cuesta cada plataforma conectada?',
    cleaning: '¿El planning de limpieza se hace solo a partir de las salidas, y quien se encarga lo ve en su móvil?',
    arrivals: '¿Los mensajes antes de la llegada salen solos, y en qué plan?',
    touristTax:
      '¿El programa calcula la tasa turística con la tarifa de tu municipio y saca el informe para declararla?',
    invoices: '¿Las facturas se hacen desde la reserva, y estarán listas para la factura electrónica?',
    deposits: '¿El programa sigue los anticipos y los saldos, y qué gastos cobra sobre los pagos en línea?',
    policeForms: '¿El registro en línea recoge lo que pide la ficha de policía, y lo conserva 6 meses?',
    occupancy: '¿La ocupación y los ingresos se leen alojamiento por alojamiento, sin exportar a mano?',
    airbnbSync: '¿La conexión con Airbnb es directa, y qué queda por hacer en el propio Airbnb?',
    bookingSync: '¿La conexión con Booking.com actualiza los precios y la disponibilidad, o solo las fechas?',
    gitesDeFranceLink: '¿Las reservas de Gîtes de France llegan al calendario, o hay que pasarlas a mano?',
    directBooking: '¿El motor de reserva directa está incluido, y qué comisión o gastos cobra?',
    export: '¿Puedes exportar tus datos (reservas, clientes, tarifas) si cambias de programa?',
  },
  market: {
    eyebrow: 'Presupuesto a prever',
    priceRange: `Desde 12${NBSP}€`,
    priceSuffix: 'al mes, según el editor, el plan y el número de alojamientos',
    priceExamples: [
      { label: 'Lodgify', value: `desde 12${NBSP}€/mes` },
      { label: 'Beds24', value: `14,90${NBSP}€/mes + 3${NBSP}€/habitación` },
      { label: 'Smoobu', value: `29 a 55${NBSP}€/mes` },
      { label: 'Elloha', value: `49 o 59${NBSP}€/mes` },
    ],
    footnote: `Eviivo empieza en 40${NBSP}€ sin IVA al mes, Thaïs PMS indica 65${NBSP}€ sin IVA al mes para un hotel de 10 habitaciones. Muchos editores no precisan si sus precios llevan IVA. Amenitiz, Mews y Misterbooking van bajo presupuesto.`,
    footnoteLink: { label: 'Ver todos los precios', href: '#programas' },
    adviceTitle: 'Comprobar antes de elegir',
    disclaimer: 'Precios públicos consultados el 13 de diciembre de 2026.',
    ctaLabel: 'Pedir una opinión gratuita',
    leadFormTitle: 'Una opinión gratuita para elegir tu programa',
    leadFormIntro:
      'Te respondo en 24 horas, primero por e-mail, o por teléfono si lo prefieres. Tus respuestas al test se adjuntan a tu mensaje.',
    leadBudget: `Programa del mercado, desde 12${NBSP}€ al mes`,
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
      title: 'Una herramienta a medida para tus alojamientos',
      explanation:
        'Con muchos alojamientos en varias direcciones, un programa del mercado lleva bien los calendarios, pero la limpieza, la tasa turística, las facturas y las cifras de cada alojamiento suelen acabar en una hoja de cálculo. Una herramienta diseñada para ti lo reúne todo, a tu manera de trabajar, y es tuya. Tu channel manager se queda donde está, conectado a la herramienta.',
    },
    complement: {
      title: 'Conserva tu programa, añade un complemento a medida',
      explanation:
        'Tu programa lleva los calendarios y las reservas, no hace falta cambiarlo. Una pequeña herramienta conectada a él puede resolver lo que todavía te quita tiempo{pains}.',
      painsTemplate: ': {list}',
    },
    solo: {
      title: 'Un programa del mercado te basta',
      explanation: `Para un solo alojamiento, un programa sencillo cubre lo esencial: Lodgify empieza en 12${NBSP}€ al mes, Beds24 en 14,90${NBSP}€ al mes más 3${NBSP}€ por habitación, y la mayoría se puede probar gratis. Una herramienta a medida no sería rentable.`,
      keepCurrentSentence: ' Si el tuyo te va bien, consérvalo.',
    },
    market: {
      title: 'Un programa del mercado te basta por ahora',
      explanation:
        'Con tu tamaño, un channel manager con motor de reserva directa cubre lo esencial. Mira sobre todo cómo cobra: por alojamiento, por habitación o por plataforma conectada, y gastos sobre los pagos en línea en algunos editores. Una herramienta a medida te costaría más de lo que te haría ganar hoy.',
      unfitSentence: ' Si el tuyo no te va bien, compara dos o tres con los puntos de abajo antes de cambiar.',
    },
  },
}
