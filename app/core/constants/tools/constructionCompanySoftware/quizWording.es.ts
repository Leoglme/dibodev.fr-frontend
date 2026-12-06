import type { DibodevTradeQuizWording } from '~/core/types/DibodevTradeSoftwareQuiz'
import { NBSP } from '~/core/constants/typography'

export const CONSTRUCTION_COMPANY_QUIZ_WORDING_ES: DibodevTradeQuizWording = {
  numberLocale: 'es-ES',
  quizName: '¿Qué software para tu empresa de construcción?',
  questions: [
    {
      id: 'team',
      title: '¿Cuántos sois, obras y oficina incluidas?',
      helpText: 'Oficiales, encargados de obra, oficina y tú incluido.',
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
      title: '¿Cuántos almacenes o delegaciones?',
      helpText: 'Cada dirección desde la que salen tus equipos, sin contar tus obras.',
      leadMessageLabel: 'Almacenes y delegaciones',
      display: 'tiles',
      selection: 'single',
      maxSelected: null,
      options: [
        { id: '1', label: '1', unit: 'dirección', icon: null },
        { id: '2-3', label: '2 o 3', unit: 'direcciones', icon: null },
        { id: '4+', label: '4 y +', unit: 'direcciones', icon: null },
      ],
    },
    {
      id: 'scope',
      title: '¿A qué te dedicas?',
      helpText: '',
      leadMessageLabel: 'Actividades',
      display: 'cards',
      selection: 'multiple',
      maxSelected: null,
      options: [
        { id: 'masonry', label: 'Albañilería y estructura', unit: '', icon: 'Hammer' },
        { id: 'renovation', label: 'Reformas integrales, todos los oficios', unit: '', icon: 'Wrench' },
        {
          id: 'finishing',
          label: 'Acabados: yeso, pintura, alicatado, suelos',
          unit: '',
          icon: 'Palette',
        },
        {
          id: 'contracts',
          label: 'Contratos con certificaciones de obra, como contratista o subcontratista',
          unit: '',
          icon: 'ClipboardCheck',
        },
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
        { id: 'quotes', label: 'Hacer los presupuestos y valorar las partidas', unit: '', icon: null },
        { id: 'purchases', label: 'Seguir las compras y los precios de los proveedores', unit: '', icon: null },
        { id: 'planning', label: 'Organizar los equipos y las obras', unit: '', icon: null },
        { id: 'siteTracking', label: 'Seguir el avance y las horas de cada obra', unit: '', icon: null },
        {
          id: 'progressInvoices',
          label: 'Preparar las certificaciones de obra y seguir las retenciones de garantía',
          unit: '',
          icon: null,
        },
        { id: 'jobCosting', label: 'Saber si una obra ha sido rentable', unit: '', icon: null },
        { id: 'payments', label: 'Facturar los anticipos y reclamar los impagos', unit: '', icon: null },
        { id: 'snags', label: 'Seguir las reservas después de la recepción', unit: '', icon: null },
      ],
    },
    {
      id: 'current',
      title: '¿Ya usas un programa de gestión?',
      helpText: '',
      leadMessageLabel: 'Programa actual',
      display: 'cards',
      selection: 'single',
      maxSelected: null,
      options: [
        {
          id: 'none',
          label: 'No, presupuestos en Excel o Word y una libreta de obra',
          unit: '',
          icon: 'FileSpreadsheet',
        },
        {
          id: 'unfit',
          label: 'Sí, pero encaja mal con nuestras obras, o nuestras herramientas no se comunican',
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
        {
          id: 'simple',
          label: 'Una herramienta sencilla, tanto en la oficina como en la obra',
          unit: '',
          icon: 'Smile',
        },
        {
          id: 'rules',
          label: 'Una herramienta que una nuestros presupuestos, compras, horas y certificaciones',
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
    '1': 'un solo almacén',
    '2-3': '2 o 3 almacenes o delegaciones',
    '4+': 'al menos 4 almacenes o delegaciones',
  },
  recapScopeWords: {
    masonry: 'albañilería y estructura',
    renovation: 'reformas',
    finishing: 'acabados',
    contracts: 'contratos con certificaciones de obra',
  },
  recapScopeTemplate: '{items}',
  complementPainWords: {
    quotes: 'los presupuestos',
    purchases: 'las compras y los precios de los proveedores',
    planning: 'la planificación de los equipos',
    siteTracking: 'el seguimiento de las obras y de las horas',
    progressInvoices: 'las certificaciones de obra',
    jobCosting: 'el margen de cada obra',
    payments: 'las facturas y las reclamaciones de pago',
    snags: 'las reservas tras la recepción',
  },
  features: {
    quotes:
      'Presupuestos en pocos clics, con tus partidas y tus costes directos, el IVA por línea con la mención del cliente, la gestión de los residuos y el certificado del seguro decenal adjunto',
    purchases:
      'Los precios de tus proveedores usados en tus partidas, y cada pedido vinculado a su obra hasta la factura de compra',
    planning: 'La planificación de los equipos y de las obras, visible para cada uno en su móvil',
    siteTracking: 'El avance de cada obra y las horas de cada uno, registrados en el móvil, con las fotos',
    progressInvoices:
      'Las certificaciones de obra sacadas del presupuesto, capítulo por capítulo, con el acumulado, la retención de garantía y los anticipos ya pagados',
    jobCosting: 'El margen de cada obra: las compras, las horas y la subcontratación, comparadas con el presupuesto',
    payments:
      'Las facturas de anticipo y final sacadas del presupuesto, con reclamación de impagos y listas para la factura electrónica francesa',
    snags:
      'El acta de recepción firmada en la obra, las reservas seguidas hasta su levantamiento y la fecha de inicio de las garantías',
    materials:
      'Las cantidades de material sacadas del presupuesto (hormigón, bloques, acero), pedidas y entregadas obra por obra, con el alquiler de maquinaria',
    subcontractors:
      'Tus subcontratistas capítulo por capítulo, con sus presupuestos, sus facturas con inversión del sujeto pasivo y su avance',
    measurements:
      'Las mediciones tomadas en la obra, estancia por estancia (paredes, suelos, techos), que rellenan directamente el presupuesto',
    retention:
      'Las retenciones de garantía de cada contrato con su fecha de liberación, un año después de la recepción, los modificados y la liquidación final',
    multiSite:
      'La planificación, la maquinaria y los pedidos de cada almacén o delegación, y los equipos prestados de uno a otro',
  },
  checks: {
    primary:
      '¿El presupuesto aceptado se convierte en pedidos, planificación, certificaciones de obra y luego factura, sin volver a teclear nada?',
    quotes:
      '¿La biblioteca de partidas cubre tu oficio, y se pueden guardar en ella tus propios precios y tiempos de ejecución?',
    purchases: '¿Se importan las tarifas de tus proveedores, y cada compra se vincula a una obra?',
    planning: '¿Se ven en la misma planificación los equipos, las obras y la maquinaria?',
    siteTracking: '¿Se registran las horas por obra desde un móvil, incluso sin cobertura?',
    progressInvoices:
      '¿Gestiona las certificaciones de obra, la retención de garantía y los gastos comunes de obra (compte prorata), y en qué oferta?',
    jobCosting: '¿Se puede comparar, obra por obra, el presupuesto con las compras y las horas realmente trabajadas?',
    payments: '¿Gestiona los anticipos, la reclamación de impagos y la factura electrónica francesa (Factur-X)?',
    snags: '¿Se puede firmar el acta de recepción en la obra y seguir el levantamiento de las reservas?',
    materials:
      '¿Se pueden sacar del presupuesto las cantidades que hay que pedir, y seguir las entregas y los alquileres de maquinaria por obra?',
    subcontractors:
      '¿Gestiona los subcontratistas capítulo por capítulo, con sus facturas con inversión del sujeto pasivo?',
    measurements:
      '¿Se pueden registrar las mediciones estancia por estancia en el móvil o la tableta, y encontrarlas en el presupuesto?',
    retention: '¿Sigue las retenciones de garantía hasta su liberación, los modificados y la liquidación final?',
    export: '¿Puedes exportar tus datos (clientes, partidas, obras, facturas) si cambias de programa?',
  },
  market: {
    eyebrow: 'Presupuesto a prever',
    priceRange: `Gratis a 199${NBSP}€`,
    priceSuffix: 'al mes sin IVA, según el editor y la oferta',
    priceExamples: [
      { label: 'Tolteck', value: `25${NBSP}€ sin IVA/mes` },
      { label: 'Costructor', value: `gratis a 60${NBSP}€ sin IVA/mes` },
      { label: 'Batappli', value: `39 o 79${NBSP}€ sin IVA/mes` },
      { label: 'Obat', value: `39 a 129${NBSP}€ sin IVA/mes` },
    ],
    footnote: `Mediabat muestra 37 a 67${NBSP}€ al mes (sin precisar si lleva IVA), Sage Batigest Connect 36,08 a 122,25${NBSP}€ sin IVA y hemea Club Pro 59 a 199${NBSP}€ sin IVA. Los usuarios adicionales suelen pagarse aparte. EBP Bâtiment ELITE va bajo presupuesto.`,
    footnoteLink: { label: 'Ver todos los precios', href: '#programas' },
    adviceTitle: 'Comprobar antes de elegir',
    disclaimer: 'Precios públicos consultados el 6 de diciembre de 2026.',
    ctaLabel: 'Pedir una opinión gratuita',
    leadFormTitle: 'Una opinión gratuita para elegir tu programa',
    leadFormIntro:
      'Te respondo en 24 horas, primero por e-mail, o por teléfono si lo prefieres. Tus respuestas al test se adjuntan a tu mensaje.',
    leadBudget: `Programa del mercado, gratis a 199${NBSP}€ sin IVA al mes`,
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
      title: 'Una herramienta a medida para tu empresa de construcción',
      explanation:
        'Con tu tamaño, tus partidas, tus compras y tus equipos repartidos en varias obras, los programas del mercado te obligan a hacer malabares entre el programa de presupuestos, la hoja de horas y el archivador de las certificaciones. Una herramienta diseñada para ti une el presupuesto, las compras, las horas, las certificaciones de obra y el margen de cada obra, y es tuya. Tu contabilidad y las tarifas de tus proveedores se quedan donde están, conectadas a la herramienta.',
    },
    complement: {
      title: 'Conserva tu programa, añade un complemento a medida',
      explanation:
        'Tu programa hace el trabajo básico, no hace falta cambiarlo. Una pequeña herramienta conectada a él puede resolver lo que todavía te quita tiempo{pains}.',
      painsTemplate: ': {list}',
    },
    solo: {
      title: 'Un programa del mercado te basta',
      explanation: `Si trabajas solo, un programa de presupuestos de obra por menos de 40${NBSP}€ sin IVA al mes cubre lo esencial: presupuestos, biblioteca de partidas, anticipos, certificaciones y facturas. Una herramienta a medida no sería rentable.`,
      keepCurrentSentence: ' Si el tuyo te va bien, consérvalo.',
    },
    market: {
      title: 'Un programa del mercado te basta por ahora',
      explanation:
        'Con tu tamaño, los programas de construcción cubren lo esencial: presupuestos, certificaciones de obra, compras, planificación y seguimiento de obra. Mira en qué oferta están el seguimiento de obra y las compras: rara vez están en la primera. Una herramienta a medida te costaría más de lo que te haría ganar hoy.',
      unfitSentence: ' Si el tuyo no te convence, compara dos o tres con los puntos de abajo antes de cambiar.',
    },
  },
}
