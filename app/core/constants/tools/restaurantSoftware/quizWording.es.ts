import type { DibodevTradeQuizWording } from '~/core/types/DibodevTradeSoftwareQuiz'
import { NBSP } from '~/core/constants/typography'

export const RESTAURANT_QUIZ_WORDING_ES: DibodevTradeQuizWording = {
  numberLocale: 'es-ES',
  quizName: '¿Qué software para tu restaurante?',
  questions: [
    {
      id: 'team',
      title: '¿Cuántos sois, sala y cocina incluidas?',
      helpText: 'Cocineros, camareros, friegaplatos, extras habituales y tú incluidos.',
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
      title: '¿Cuántos locales?',
      helpText: 'Cada restaurante en su dirección, cocina central u obrador incluidos.',
      leadMessageLabel: 'Locales',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'local', icon: null },
        { id: '2-3', label: '2 o 3', unit: 'locales', icon: null },
        { id: '4+', label: '4 o más', unit: 'locales', icon: null },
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
        { id: 'tableService', label: 'Restaurante con servicio en mesa', unit: '', icon: 'Utensils' },
        { id: 'quickService', label: 'Comida rápida, para llevar o a domicilio', unit: '', icon: 'Truck' },
        {
          id: 'centralKitchen',
          label: 'Cocina central u obrador que prepara para varios puntos de venta',
          unit: '',
          icon: 'Store',
        },
        { id: 'events', label: 'Grupos, eventos privados o catering', unit: '', icon: 'PartyPopper' },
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
        { id: 'cashUp', label: 'Hacer el cierre de caja y cuadrar los cobros', unit: '', icon: null },
        { id: 'staffPlanning', label: 'Hacer los turnos y contar las horas del equipo', unit: '', icon: null },
        { id: 'purchases', label: 'Hacer los pedidos a los proveedores', unit: '', icon: null },
        { id: 'stock', label: 'Hacer los inventarios y seguir las mermas', unit: '', icon: null },
        { id: 'recipeCosting', label: 'Calcular el coste de materia prima de cada plato', unit: '', icon: null },
        {
          id: 'hygieneRecords',
          label: 'Llevar los registros de temperatura y el plan de limpieza',
          unit: '',
          icon: null,
        },
        { id: 'bookings', label: 'Gestionar las reservas y las mesas vacías', unit: '', icon: null },
        { id: 'dailyFigures', label: 'Copiar cada mañana las cifras del día anterior', unit: '', icon: null },
      ],
    },
    {
      id: 'current',
      title: '¿Usas ya un programa de gestión?',
      helpText: '',
      leadMessageLabel: 'Programa actual',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        {
          id: 'none',
          label: 'No, una caja, cuadernos y una hoja de cálculo',
          unit: '',
          icon: 'FileSpreadsheet',
        },
        {
          id: 'unfit',
          label: 'Sí, pero nuestros programas no se hablan, o no encajan con nuestra forma de trabajar',
          unit: '',
          icon: 'AlertCircle',
        },
        { id: 'fit', label: 'Sí, y nos van bien', unit: '', icon: 'CheckCircle' },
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
        { id: 'simple', label: 'Una herramienta sencilla, en sala y en cocina', unit: '', icon: 'Smile' },
        {
          id: 'rules',
          label: 'Una herramienta que conecte la caja, los turnos y las compras',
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
    '1': 'un solo local',
    '2-3': '2 o 3 locales',
    '4+': 'al menos 4 locales',
  },
  recapScopeWords: {
    tableService: 'servicio en mesa',
    quickService: 'comida rápida, para llevar o a domicilio',
    centralKitchen: 'cocina central',
    events: 'grupos o eventos privados',
  },
  recapScopeTemplate: '{items}',
  complementPainWords: {
    cashUp: 'el cierre de caja',
    staffPlanning: 'los turnos y las horas del equipo',
    purchases: 'los pedidos a proveedores',
    stock: 'los inventarios y las mermas',
    recipeCosting: 'el coste de materia prima',
    hygieneRecords: 'los registros de higiene',
    bookings: 'las reservas',
    dailyFigures: 'las cifras de cada mañana',
  },
  features: {
    cashUp:
      'El cierre de caja cuadrado solo con los pagos con tarjeta y las plataformas de entrega, con las diferencias señaladas',
    staffPlanning:
      'Los turnos de la semana, visibles para cada uno en su móvil, y las horas realmente trabajadas contadas para la nómina',
    purchases: 'Los pedidos a proveedores preparados a partir de las ventas y del stock, y revisados en la entrega',
    stock: 'Los inventarios en tableta, y la diferencia entre stock teórico y stock contado, producto por producto',
    recipeCosting:
      'El coste de materia prima de cada plato sacado de las fichas técnicas y de los últimos precios de compra: ves cuándo una subida se come el margen',
    hygieneRecords:
      'Los registros de temperatura y el plan de limpieza en tableta, con la alerta y la acción correctora anotadas en el momento de la lectura',
    bookings:
      'Las reservas de tu web y de Google reunidas en un solo plano de sala, con la confirmación enviada al cliente',
    dailyFigures:
      'Un cuadro de mando listo cada mañana: facturación, cubiertos, ticket medio, masa salarial y coste de materia prima, sacados de la caja, los turnos y las compras',
    floorPlan: 'El plano de sala y el envío de comandas a cocina, partida por partida, desde la caja o un móvil',
    onlineOrders:
      'Los pedidos para llevar y a domicilio reunidos con los del mostrador, y la comisión de cada plataforma descontada de la facturación',
    production:
      'Las cantidades que hay que producir para cada punto de venta, los albaranes de traspaso y el coste de cada elaboración',
    groupBookings:
      'Los presupuestos de grupos y eventos privados, la señal, el menú elegido y el número de cubiertos confirmado',
    multiSite: 'Las cifras de cada local lado a lado, con el coste de materia prima y la masa salarial de cada uno',
  },
  checks: {
    primary: '¿La caja, los turnos y las compras se hablan, o todavía hay que copiar cifras de un programa a otro?',
    cashUp:
      '¿La caja es segura (certificado o declaración del editor), y el cierre del día se exporta a tu contabilidad?',
    staffPlanning: '¿Los turnos cuentan las horas realmente trabajadas, día por día, y sacan las variables de nómina?',
    purchases: '¿Los pedidos se preparan a partir de las ventas y del stock, y la entrega se revisa en el móvil?',
    stock:
      '¿El inventario se hace en tableta, y la diferencia entre stock teórico y contado aparece producto por producto?',
    recipeCosting:
      '¿Las fichas técnicas se actualizan con los últimos precios de compra, y el coste de materia prima se lee plato por plato?',
    hygieneRecords:
      '¿Los registros de temperatura y el plan de limpieza se llevan en tableta, con la acción correctora anotada?',
    bookings: '¿Las reservas de tu web y de Google llegan al mismo sitio, y a qué precio al mes o por cubierto?',
    dailyFigures: '¿Las cifras de la mañana (facturación, cubiertos, ticket medio, horas) salen sin exportar a mano?',
    floorPlan: '¿La caja gestiona el plano de sala, las cuentas divididas y el envío a cocina, y en qué oferta?',
    onlineOrders: '¿Los pedidos de las plataformas de entrega llegan a la caja sin volver a teclearlos?',
    production: '¿Se puede preparar la producción de una cocina central y seguir los traspasos a cada punto de venta?',
    groupBookings: '¿Se puede gestionar un presupuesto de grupo, la señal y el menú elegido hasta la factura?',
    export: '¿Puedes exportar tus datos (ventas, fichas técnicas, proveedores, clientes) si cambias de programa?',
  },
  market: {
    eyebrow: 'Presupuesto a prever',
    priceRange: `Gratis a 249${NBSP}€`,
    priceSuffix: 'al mes por cada programa, según el editor y la oferta',
    priceExamples: [
      { label: 'SumUp (caja)', value: `gratis o 49${NBSP}€ sin IVA/mes` },
      { label: 'Lightspeed (caja)', value: `89 a 249${NBSP}€/mes` },
      { label: 'Combo (turnos)', value: `desde 68${NBSP}€/mes` },
      { label: 'Koust (stock)', value: `80 a 210${NBSP}€/mes` },
    ],
    footnote: `Skello muestra 59 a 129${NBSP}€ al mes, Yokitup es gratuito o cuesta 159${NBSP}€ al mes por local, Zenchef cuesta 129 a 249${NBSP}€ al mes con un año de permanencia. Muchos editores no precisan si sus precios llevan IVA. Zelty, L’Addition, Popina, Inpulse y TheFork Manager van bajo presupuesto.`,
    footnoteLink: { label: 'Ver todos los precios', href: '#programas' },
    adviceTitle: 'Comprobar antes de elegir',
    disclaimer: 'Precios públicos consultados el 13 de diciembre de 2026.',
    ctaLabel: 'Pedir una opinión gratuita',
    leadFormTitle: 'Una opinión gratuita para elegir tus programas',
    leadFormIntro:
      'Te respondo en 24 horas, primero por e-mail, o por teléfono si lo prefieres. Tus respuestas al test se adjuntan a tu mensaje.',
    leadBudget: `Programas del mercado, gratis a 249${NBSP}€ al mes por programa`,
  },
  project: {
    eyebrow: 'Orden de precio, a precio cerrado',
    durationLabel: 'Plazo',
    maintenanceLabel: 'Mantenimiento',
    maintenanceValue: `100 a 300${NBSP}€/mes`,
    complementFootnote: 'Pagado una sola vez, además de tus suscripciones actuales.',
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
      title: 'Una herramienta a medida para tus restaurantes',
      explanation:
        'Con varios locales y un equipo numeroso, cada programa del mercado hace bien su parte, pero nadie ve el conjunto sin copiar cifras. Una herramienta diseñada para ti conecta la caja, los turnos, las compras y las fichas técnicas, saca cada mañana la facturación, la masa salarial y el coste de materia prima de cada local, y es tuya. Tu caja y tu programa de nóminas se quedan donde están, conectados a la herramienta.',
    },
    complement: {
      title: 'Conserva tus programas, añade un complemento a medida',
      explanation:
        'Tu caja y tus turnos hacen el trabajo básico, no hace falta cambiarlos. Una pequeña herramienta conectada a ellos puede resolver lo que todavía te quita tiempo{pains}.',
      painsTemplate: ': {list}',
    },
    solo: {
      title: 'Un programa del mercado te basta',
      explanation:
        'Si trabajas solo, una caja y una hoja de cálculo cubren lo esencial. SumUp ofrece un programa de caja gratuito, Yokitup una oferta gratuita para las fichas técnicas y los inventarios. Una herramienta a medida no sería rentable.',
      keepCurrentSentence: ' Si la tuya te va bien, consérvala.',
    },
    market: {
      title: 'Los programas del mercado te bastan por ahora',
      explanation:
        'Con tu tamaño, una caja, un programa de turnos y, si hace falta, un programa de stock cubren lo esencial. Comprueba sobre todo que se hablan: la caja que envía sus ventas al programa de stock, los turnos que sacan las horas para la nómina. Una herramienta a medida te costaría más de lo que te haría ganar hoy.',
      unfitSentence: ' Si los tuyos no te van bien, compara dos o tres con los puntos de abajo antes de cambiar.',
    },
  },
}
