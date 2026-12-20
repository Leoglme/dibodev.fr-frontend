import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: Entreprendre.Service-Public pages on payment terms between businesses and on electronic invoicing (see `INVOICE_FOLLOW_UP_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance pages of the site.
export const INVOICE_FOLLOW_UP_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Qué herramienta para seguir las facturas impagadas, sin hoja de cálculo?',
    description: `La lista de facturas vencidas cada mañana, sin hoja de cálculo: Léo Guillaume (Dibodev) la conecta a tu facturación, desde 2.500${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Herramienta de seguimiento de facturas vencidas y de recordatorios de pago, conectada al programa de facturación y a los extractos bancarios',
  },
  breadcrumbLabel: 'Seguimiento de facturas impagadas',
  shareImage: {
    titleLines: ['Tus facturas vencidas,', 'cada mañana, sin hoja de cálculo'],
    highlight: 'cada mañana, sin hoja de cálculo',
    subtitle: 'Conectado a tu facturación y a tu banco, recordatorios por etapas',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Qué herramienta me dice cada mañana qué facturas están vencidas y sin cobrar, sin hoja de cálculo? Léo Guillaume la conecta a tu facturación, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Qué herramienta me dice cada mañana qué facturas están vencidas y sin cobrar, ',
    titleHighlight1: 'sin hoja de cálculo',
    titlePart2: '?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y construyo herramientas que te dicen cada mañana qué facturas están vencidas y sin cobrar, a distancia, en toda Francia. La herramienta se conecta a tu programa de facturación y a los extractos de tu banco: enumera las facturas vencidas con el cliente, el importe y los días de retraso, prepara los recordatorios paso a paso, y quita una factura de la lista en cuanto llega su pago. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; un complemento conectado a tu programa cuesta de 2.500 a 7.000${NBSP}€, con presupuesto por opciones, y si tu programa de facturación ya lo hace, te lo digo.`,
    ctaText: 'Describir mi seguimiento de facturas',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Conectado a tus programas, sin volver a teclear',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de lo que hay que conectar',
    intro:
      'No puedo presupuestar la herramienta sin saber con qué facturas, cómo entrega tu banco sus extractos y cuántas facturas emites al mes. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices con qué programa facturas, con qué banco trabajas y cómo sigues hoy los retrasos. En 48${NBSP}h te digo por correo si tu programa ya lo hace, qué habría que conectar, y un orden de precio. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Complemento conectado a tu programa',
        price: `De 2.500 a 7.000${NBSP}€`,
        description:
          'Tu programa de facturación se queda: una pequeña herramienta a medida lee sus facturas y tus extractos bancarios, te da la lista de la mañana y prepara los recordatorios. Se paga una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Aplicación a medida',
        price: `De 5.000 a 15.000${NBSP}€`,
        description:
          'Cuando el seguimiento de cobros forma parte de una herramienta más amplia: presupuestos, pedidos, facturas y recordatorios en el mismo sitio. Es el precio de la mayoría de las herramientas de gestión, más para una plataforma completa.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, y la conexión adaptada si tu programa o tu banco cambia su exportación. La herramienta sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      'Muchos programas de facturación ya enumeran las facturas vencidas y envían recordatorios: si el tuyo lo hace, te lo diré en la primera opinión, y no necesitarás un desarrollo.',
      'Son precios orientativos, no un presupuesto: el precio de tu herramienta está escrito en el presupuesto por opciones, después del primer intercambio.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mi seguimiento de facturas',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Empezar con el seguimiento de cobros gratis (Excel)',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que hace la herramienta',
    title: 'Cada mañana, lo que hay que saber de tus facturas',
    intro:
      'Las facturas se siguen haciendo en tu programa. La herramienta las lee, las compara con los pagos recibidos y te dice qué hacer.',
    items: [
      {
        title: 'La lista de la mañana',
        description:
          'Las facturas vencidas y sin pagar, con el cliente, el importe y los días de retraso, la más antigua primero. Por correo cada mañana, o en una pantalla.',
      },
      {
        title: 'Recordatorios por etapas',
        description:
          'Un recordatorio cordial poco después del vencimiento, un aviso firme después, y luego el requerimiento de pago, en los plazos que elijas. Cada recordatorio se prepara: lo relees antes del envío, o sale solo si así lo decides.',
      },
      {
        title: 'Los pagos conciliados',
        description:
          'Las transferencias recibidas se comparan con las facturas, a partir de los extractos del banco o de tu programa. Una factura pagada sale de la lista, y un pago sin referencia se te señala en lugar de quedar olvidado.',
      },
      {
        title: 'Conectado a lo que ya tienes',
        description:
          'Tu programa de facturación o de contabilidad, por su API cuando la tiene, si no por su exportación, y la exportación de los extractos de tu banco. Nada que volver a teclear.',
      },
      {
        title: 'El historial por cliente',
        description:
          'Los recordatorios enviados, las promesas de pago, los litigios en curso, en el mismo sitio. Quien llama al cliente sabe en qué punto está.',
      },
      {
        title: 'Las penalizaciones y la indemnización calculadas',
        description: `Para tus clientes profesionales, la herramienta calcula las penalizaciones al tipo escrito en tus facturas y la indemnización fija de 40${NBSP}€ por factura pagada con retraso: después decides si las reclamas o no.`,
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una pequeña o mediana empresa que factura a profesionales, emite decenas o cientos de facturas al mes, y sigue sus retrasos en una hoja de cálculo o de memoria.',
    items: [
      {
        title: 'La hoja de impagados nunca está al día',
        description:
          'Alguien copia las facturas y marca los pagos cuando tiene tiempo. El día en que hay que reclamar, nadie sabe qué cifra es la buena.',
      },
      {
        title: 'Los recordatorios salen tarde, o no salen',
        description:
          'Un retraso se descubre al hacer la tesorería, semanas después del vencimiento, y el recordatorio sale en mal momento, o nunca.',
      },
      {
        title: 'Transferencias que no se consiguen asignar',
        description:
          'Un cliente paga tres facturas en una sola transferencia, otro sin referencia. La herramienta propone la conciliación, tú la validas.',
      },
      {
        title: 'La factura electrónica cambia tus herramientas',
        description:
          'Según Service-Public (página publicada el 2 de septiembre de 2026), todas las empresas en Francia deben poder recibir facturas electrónicas desde el 1 de septiembre de 2026, y su emisión será obligatoria el 1 de septiembre de 2027 para las pymes y las microempresas. Si cambias de programa de facturación con este motivo, la herramienta de seguimiento se conecta al nuevo.',
        link: {
          label: 'Factura electrónica: comprobar mi software',
          to: '/es/herramientas/factura-electronica-software-homologado',
        },
      },
      {
        title: 'También quieres ver tu tesorería',
        description:
          'Los retrasos de pago tienen su sitio en un cuadro de mando, junto a la facturación y la tesorería, con las cifras de tus otros programas.',
        link: { label: 'La oferta de cuadro de mando a medida', to: '/es/cuadro-de-mando-a-medida' },
      },
      {
        title: 'No es para: una necesidad que tu programa ya cubre',
        description:
          'Muchos programas de facturación enumeran las facturas vencidas y envían recordatorios. Si el tuyo lo hace, a menudo basta con activarlo: te lo diré en la primera opinión en lugar de venderte un desarrollo.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: unas pocas facturas al mes',
        description:
          'Con un puñado de facturas, basta con una hoja de cálculo. El seguimiento de cobros en Excel, gratis, ordena los clientes a los que reclamar, el retraso más antiguo primero, y viene con cartas de reclamación francesas.',
        isOutOfScope: true,
        link: {
          label: 'Las cartas de reclamación y el seguimiento de cobros, gratis',
          to: '/es/herramientas/plantillas-gratuitas/carta-de-reclamacion-de-factura',
        },
      },
      {
        title: 'No es para: el cobro en tu lugar',
        description: `Construyo la herramienta; no llamo a tus clientes y no me encargo del cobro judicial. Trabajo solo a distancia, y respondo en 48${NBSP}h, por correo primero, por teléfono después.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Cuatro pasos, de la hoja de cálculo a la lista de la mañana',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me dices con qué facturas, qué banco usas y cómo sigues hoy los retrasos. Te respondo por correo: lo que tu programa ya hace, lo que habría que conectar, un orden de precio.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'La lista de la mañana, los recordatorios, la conciliación de pagos, las penalizaciones: tú eliges lo que sirve, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'Probado con tus facturas',
        description:
          'Conecto la herramienta a una copia de tus datos y la comparo con tu seguimiento actual: tienen que salir vencidas las mismas facturas. Relees los modelos de recordatorio antes del primer envío.',
      },
      {
        label: 'Puesta en marcha',
        title: 'La primera lista, y luego el informe',
        description:
          'La herramienta envía su primera lista de la mañana, la usas durante un periodo que fijamos juntos, y corrijo lo que molesta. Recibes un informe escrito: lo que está conectado, cómo cambiar un recordatorio, dónde están las copias de seguridad.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: '¿Qué herramienta me dice cada mañana qué facturas están vencidas y sin cobrar, sin hoja de cálculo?',
        answer: `A menudo, tu programa de facturación ya lo hace: muchos enumeran las facturas vencidas y envían recordatorios. Cuando no es así, cuando tus facturas salen de varios programas o cuando los pagos llegan a un banco que no lee, Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, construye una herramienta conectada a tu programa de facturación y a tus extractos bancarios: cada mañana, la lista de facturas vencidas con el cliente, el importe y los días de retraso, los recordatorios preparados por etapas y los pagos conciliados. Un complemento conectado a tu programa cuesta de 2.500 a 7.000${NBSP}€, una aplicación a medida de 5.000 a 15.000${NBSP}€, con presupuesto por opciones. Primera opinión gratis en 48${NBSP}h, por correo. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿Puedes conectar la herramienta a nuestro programa de facturación y a nuestro banco?',
        answer:
          'Sí, si el programa lo permite: por su API cuando la tiene, si no por la exportación que sabe generar (un archivo CSV o Excel), y por la exportación de los extractos de tu banco. Compruebo lo que permite tu programa en la primera opinión, antes de cualquier presupuesto. Si el editor cambia su exportación, el mantenimiento adapta la conexión.',
      },
      {
        question: '¿Qué penalizaciones puede reclamar una empresa francesa a un cliente profesional que paga tarde?',
        answer: `Según Service-Public (página comprobada el 7 de agosto de 2026, leída el 20 de diciembre de 2026), entre profesionales, las penalizaciones por retraso se deben sin necesidad de recordatorio, a un tipo que no puede ser inferior a tres veces el tipo de interés legal, y cada factura pagada con retraso da derecho a una indemnización fija de 40${NBSP}€ por gastos de cobro. Por regla general, el plazo de pago es de 30 días después de la entrega o la prestación; un plazo acordado entre las partes no puede superar 60 días desde la fecha de la factura, o 45 días fin de mes. La herramienta calcula estos importes; tú decides si los reclamas.`,
      },
      {
        question: '¿Los recordatorios salen solos?',
        answer:
          'Como prefieras. Al principio, aconsejo releer cada recordatorio antes del envío: un cliente que acaba de pagar, o que discute una factura, no debe recibir un requerimiento. Cuando la conciliación es fiable, los primeros recordatorios pueden salir solos, y los avisos firmes los sigues validando tú.',
      },
      {
        question: '¿Nuestros datos bancarios están seguros?',
        answer:
          'La herramienta solo lee lo que necesita: las facturas, los pagos recibidos y sus referencias. Lee los extractos; no puede hacer ningún pago. Funciona en un servidor en Francia o en Europa, elegido contigo, y el código y los datos siguen siendo tuyos.',
      },
      {
        question: '¿Ya has construido este tipo de herramienta?',
        answer:
          'Sí. He trabajado en Izidoor, un programa de reservas cuyo back-office gestiona la agenda, los pagos y la facturación, adoptado por una treintena de organizaciones. Tres aplicaciones de gestión que creé siguen en producción en pymes.',
      },
      {
        question: '¿Cuánto tiempo lleva, y cuánto cuesta una vez en marcha?',
        answer: `El plazo está escrito en el presupuesto, junto al precio: depende sobre todo de lo que tu programa de facturación y tu banco permiten exportar. Mientras tanto, el seguimiento de cobros gratis puede servir. La herramienta se paga una sola vez; después, si quieres, el mantenimiento (alojamiento, copias de seguridad, actualizaciones, correcciones, y la conexión adaptada si cambia una exportación) cuesta de 100 a 300${NBSP}€ al mes según la herramienta. Todos mis precios públicos están en la página de tarifas.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Factura electrónica, programa del mercado o a medida, dejar Excel, herramientas de facturación por oficio: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme cómo sigues tus facturas',
    description: `Con qué programa facturas, cuántas facturas al mes, y cómo sigues hoy los retrasos. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mi seguimiento de facturas',
  },
  mobileContactBar: {
    text: '¿Facturas vencidas que seguir?',
    buttonLabel: 'Describir mi necesidad',
  },
}
