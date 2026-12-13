import type { DibodevTradeQuizWording } from '~/core/types/DibodevTradeSoftwareQuiz'
import { NBSP } from '~/core/constants/typography'

/** Spanish texts of the hair salon and beauty institute software test. */
export const HAIR_SALON_QUIZ_WORDING_ES: DibodevTradeQuizWording = {
  numberLocale: 'es-ES',
  quizName: '¿Qué software para tu peluquería o tu centro de estética?',
  questions: [
    {
      id: 'team',
      title: '¿Cuántos sois en el salón?',
      helpText: 'Peluqueros, esteticistas, aprendices y tú incluidos.',
      leadMessageLabel: 'Equipo',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'persona', icon: null },
        { id: '2-4', label: '2 a 4', unit: 'personas', icon: null },
        { id: '5-10', label: '5 a 10', unit: 'personas', icon: null },
        { id: '10+', label: 'más de 10', unit: 'personas', icon: null },
      ],
    },
    {
      id: 'sites',
      title: '¿Cuántos salones o centros?',
      helpText: 'Cada salón en su dirección. Solo a domicilio: elige 1.',
      leadMessageLabel: 'Salones',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'salón', icon: null },
        { id: '2-3', label: '2 o 3', unit: 'salones', icon: null },
        { id: '4+', label: '4 o más', unit: 'salones', icon: null },
      ],
    },
    {
      id: 'scope',
      title: '¿Qué haces?',
      helpText: '',
      leadMessageLabel: 'Actividades',
      display: 'cards',
      selection: 'multiple',
      maxSelected: null,
      options: [
        { id: 'hairSalon', label: 'Peluquería o barbería', unit: '', icon: 'Scissors' },
        { id: 'beautyInstitute', label: 'Centro de estética, uñas o spa', unit: '', icon: 'Droplets' },
        { id: 'homeVisits', label: 'Peluquería o estética a domicilio', unit: '', icon: 'Car' },
        { id: 'retail', label: 'Venta de productos y tarjetas regalo', unit: '', icon: 'Store' },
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
        { id: 'onlineBooking', label: 'Dar las citas por teléfono', unit: '', icon: null },
        { id: 'noShows', label: 'Gestionar las ausencias y las cancelaciones de última hora', unit: '', icon: null },
        { id: 'cashUp', label: 'Hacer el cierre de caja y cuadrar los cobros', unit: '', icon: null },
        { id: 'staffPlanning', label: 'Hacer los turnos y contar las horas del equipo', unit: '', icon: null },
        { id: 'commissions', label: 'Calcular las ventas y las comisiones de cada empleado', unit: '', icon: null },
        { id: 'stock', label: 'Seguir el stock de productos y hacer los pedidos', unit: '', icon: null },
        {
          id: 'clientFile',
          label: 'Llevar las fichas de clientes (fórmulas de color, tratamientos, preferencias)',
          unit: '',
          icon: null,
        },
        { id: 'dailyFigures', label: 'Copiar la caja del día en una hoja de cálculo', unit: '', icon: null },
      ],
    },
    {
      id: 'current',
      title: '¿Usas ya un programa para el salón?',
      helpText: '',
      leadMessageLabel: 'Programa actual',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        {
          id: 'none',
          label: 'No, una agenda de papel, una caja y una hoja de cálculo',
          unit: '',
          icon: 'FileSpreadsheet',
        },
        {
          id: 'unfit',
          label: 'Sí, pero cuesta demasiado o no encaja con nuestra forma de trabajar',
          unit: '',
          icon: 'AlertCircle',
        },
        { id: 'fit', label: 'Sí, y nos va bien', unit: '', icon: 'CheckCircle' },
      ],
    },
    {
      id: 'priority',
      title: '¿Qué es lo más importante para ti?',
      helpText: '',
      leadMessageLabel: 'Prioridad',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: 'budget', label: 'Empezar rápido, con poco presupuesto', unit: '', icon: 'Zap' },
        { id: 'simple', label: 'Una herramienta sencilla, entre dos clientas', unit: '', icon: 'Smile' },
        {
          id: 'rules',
          label: 'Una herramienta que siga nuestras reglas (comisiones, bonos, varios salones)',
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
    '1': 'un solo salón',
    '2-3': '2 o 3 salones',
    '4+': 'al menos 4 salones',
  },
  recapScopeWords: {
    hairSalon: 'peluquería',
    beautyInstitute: 'estética',
    homeVisits: 'servicios a domicilio',
    retail: 'venta de productos',
  },
  recapScopeTemplate: '{items}',
  complementPainWords: {
    onlineBooking: 'las citas por teléfono',
    noShows: 'las ausencias o cancelaciones',
    cashUp: 'el cierre de caja',
    staffPlanning: 'los turnos y las horas del equipo',
    commissions: 'las comisiones de los empleados',
    stock: 'el stock de productos',
    clientFile: 'las fichas de clientes',
    dailyFigures: 'la caja del día',
  },
  features: {
    onlineBooking:
      'Las reservas en línea, 24 h/24, desde tu web y Google, con la confirmación y el recordatorio enviados al cliente',
    noShows:
      'La señal pedida al reservar, las condiciones de cancelación a la vista y el hueco liberado ofrecido a la lista de espera',
    cashUp: 'El cierre de caja cuadrado solo con los pagos con tarjeta y en línea, con las diferencias señaladas',
    staffPlanning:
      'Los turnos de la semana, visibles para cada uno en su móvil, y las horas realmente trabajadas contadas para la nómina',
    commissions:
      'Los servicios y productos vendidos por cada empleado, y su comisión calculada según tus propias reglas',
    stock:
      'El stock de productos actualizado con cada venta y cada color, y el pedido preparado cuando un producto baja',
    clientFile:
      'La ficha de cada cliente en tableta: fórmulas de color, tratamientos hechos, preferencias e historial de citas',
    dailyFigures:
      'Un cuadro de mando listo cada tarde: caja del día, ticket medio, parte de los productos, clientes que no vuelven',
    chairPlanning:
      'La agenda por peluquero y por sillón, con los tiempos de exposición, para hacer un corte mientras actúa un color',
    treatmentPackages: 'Las cabinas, los bonos y los tratamientos, con las sesiones que le quedan a cada cliente',
    homeRounds: 'La ruta a domicilio, con las direcciones y el tiempo de trayecto contado entre dos citas',
    productSales: 'La venta de productos y las tarjetas regalo, con el saldo de cada tarjeta seguido hasta el final',
    multiSite: 'La caja de cada salón lado a lado, con la venta de productos y las horas de cada equipo',
  },
  checks: {
    primary:
      '¿Las reservas en línea, la caja y las fichas de clientes están en el mismo programa, y cuánto cuesta cada empleado adicional?',
    onlineBooking: '¿Los clientes reservan desde tu web y Google, sin comisión sobre los clientes nuevos?',
    noShows: '¿Se puede pedir una señal o una huella bancaria al reservar, y en qué oferta?',
    cashUp: '¿La caja está certificada o tiene declaración del editor, y el cierre del día se exporta a tu gestor?',
    staffPlanning: '¿Los turnos cuentan las horas realmente trabajadas, día por día, para la nómina?',
    commissions:
      '¿El programa calcula las comisiones de cada empleado según tus reglas, con servicios y productos por separado?',
    stock: '¿El stock baja solo con cada venta, y el programa señala los productos que hay que pedir?',
    clientFile: '¿Se pueden anotar las fórmulas de color y los tratamientos en la ficha, y encontrarlos en tableta?',
    dailyFigures: '¿La caja del día y la de cada empleado salen sin exportar a mano?',
    chairPlanning:
      '¿La agenda gestiona los tiempos de exposición, para atender a otro cliente mientras actúa un color?',
    treatmentPackages: '¿Se pueden vender bonos y tratamientos, y seguir las sesiones que le quedan a cada cliente?',
    homeRounds: '¿La agenda tiene en cuenta el trayecto entre dos citas a domicilio?',
    productSales: '¿Las tarjetas regalo se venden en línea, y su saldo se sigue hasta el último servicio?',
    export: '¿Puedes exportar tus fichas de clientes y el historial de citas si cambias de programa?',
  },
  market: {
    eyebrow: 'Presupuesto a prever',
    priceRange: `14,95 a 129${NBSP}€`,
    priceSuffix: 'al mes, según el editor, la oferta y el tamaño del equipo',
    priceExamples: [
      { label: 'Fresha', value: `desde 14,95${NBSP}€ sin IVA/mes` },
      { label: 'Booksy', value: `59${NBSP}€ sin IVA/mes` },
      { label: 'Merlin', value: `39 a 94${NBSP}€ sin IVA/mes` },
      { label: 'MyHAIR', value: `39 a 89${NBSP}€ sin IVA/mes` },
    ],
    footnote: `Treatwell Expert empieza en 39${NBSP}€ al mes, Shortcuts en 79${NBSP}€. En el marketplace de Treatwell, cuenta el 25${NBSP}% de la primera reserva de cada cliente nuevo. Planity va bajo presupuesto. Añade los empleados adicionales, los SMS y las comisiones de pago.`,
    footnoteLink: { label: 'Ver todos los precios', href: '#programas' },
    adviceTitle: 'Comprobar antes de elegir',
    disclaimer: 'Precios públicos consultados el 13 de diciembre de 2026.',
    ctaLabel: 'Pedir una opinión gratuita',
    leadFormTitle: 'Una opinión gratuita para elegir tu programa',
    leadFormIntro:
      'Te respondo en 24 horas, primero por e-mail, o por teléfono si lo prefieres. Tus respuestas al test se adjuntan a tu mensaje.',
    leadBudget: `Programa del mercado, 14,95 a 129${NBSP}€ al mes`,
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
      title: 'Una herramienta a medida para tus salones',
      explanation:
        'Con varios salones y un equipo numeroso, un programa del mercado gestiona bien las citas, pero tus reglas (comisiones, bonos, cifras por salón) acaban en una hoja de cálculo. Una herramienta diseñada para ti reúne la agenda, las fichas de clientes, las comisiones y el stock de cada salón, con tus propias reglas, y es tuya. La caja certificada sigue siendo la de un editor, conectada a la herramienta.',
    },
    complement: {
      title: 'Conserva tu programa, añade un complemento a medida',
      explanation:
        'Tu programa de salón hace el trabajo básico, no hace falta cambiarlo. Una pequeña herramienta conectada a él puede resolver lo que todavía te quita tiempo{pains}.',
      painsTemplate: ': {list}',
    },
    solo: {
      title: 'Un programa del mercado te basta',
      explanation: `Si trabajas solo, en un salón o a domicilio, una agenda en línea con caja cubre lo esencial. Fresha muestra 14,95${NBSP}€ sin IVA al mes para una persona, Booksy 59${NBSP}€ sin IVA al mes con todo incluido. Una herramienta a medida no sería rentable.`,
      keepCurrentSentence: ' Si el tuyo te va bien, consérvalo.',
    },
    market: {
      title: 'Un programa del mercado te basta por ahora',
      explanation:
        'Con tu tamaño, un programa de salón cubre lo esencial: reservas en línea, recordatorios, caja certificada y fichas de clientes. Mira sobre todo lo que pagas aparte: cada empleado, los SMS, las comisiones de pago o la comisión sobre los clientes nuevos. Una herramienta a medida te costaría más de lo que te haría ganar hoy.',
      unfitSentence: ' Si el tuyo no te va bien, compara dos o tres con los puntos de abajo antes de cambiar.',
    },
  },
}
