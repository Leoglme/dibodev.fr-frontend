import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: Service-Public F31144 and F37371 on quotes, the impots.gouv.fr FAQ on electronic invoicing (see `QUOTE_SOFTWARE_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance offers of the site.
export const QUOTE_SOFTWARE_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién crea un software de presupuestos con nuestras reglas?',
    description: `Un software de presupuestos con tus tarifas, opciones y descuentos: Léo Guillaume (Dibodev) lo desarrolla desde 2.500${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Desarrollo de un software de presupuestos a medida que aplica las reglas de precios de la empresa, conectado a su programa de facturación',
  },
  breadcrumbLabel: 'Software de presupuestos a medida',
  shareImage: {
    titleLines: ['Tus presupuestos calculados', 'con tus propias reglas'],
    highlight: 'con tus propias reglas',
    subtitle: 'Tarifas, opciones, descuentos y márgenes, con el formato de tu empresa',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede desarrollar un software de presupuestos con nuestras propias reglas de cálculo de precios? Léo Guillaume lo desarrolla, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede desarrollar un software de presupuestos ',
    titleHighlight1: 'con nuestras propias reglas de cálculo de precios',
    titlePart2: ', y cuánto cuesta?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y desarrollo software de presupuestos a medida, a distancia, en toda Francia. Primero escribimos juntos tus reglas de precios (tarifas, cantidades, opciones, descuentos, márgenes); después el software las aplica a cada presupuesto, con el formato de tu empresa, y envía el presupuesto aceptado a tu programa de facturación cuando ese programa lo permite. La IA puede preparar un borrador a partir de la solicitud de un cliente, pero una persona valida siempre el presupuesto antes de enviarlo. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; un complemento conectado al programa que ya usas cuesta de 2.500 a 7.000${NBSP}€, un software de presupuestos a medida de 5.000 a 15.000${NBSP}€, con presupuesto por opciones, y no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    ctaText: 'Describir mis presupuestos',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Tus reglas de precios, escritas contigo',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de cómo calculas tus precios',
    intro:
      'No puedo poner precio a un software de presupuestos sin haber visto cómo calculas tus precios: todo depende del número de reglas, de opciones y de descuentos, y del programa de facturación que hay que conectar. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías dos o tres presupuestos recientes y cómo los calculas (una tabla de precios, un Excel, reglas que alguien tiene en la cabeza). En 48${NBSP}h te digo por correo si tu programa actual puede hacerlo, lo que habría que construir, y un orden de precio. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Complemento conectado a tu programa',
        price: `De 2.500 a 7.000${NBSP}€`,
        description:
          'Tu programa de facturación se queda: una pequeña herramienta a medida calcula el presupuesto con tus reglas y después lo crea en ese programa, por su API o por una importación, cuando lo permite. Se paga una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Software de presupuestos a medida',
        price: `De 5.000 a 15.000${NBSP}€`,
        description:
          'Cuando los presupuestos son el centro de tu trabajo: catálogo, reglas de precios, presupuestos con tu formato, seguimiento de los presupuestos enviados y paso de los aceptados a tu facturación. Es el precio de la mayoría de las herramientas de gestión, más para una plataforma completa.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Un precio o un descuento lo cambias tú, sin mí; una nueva regla de cálculo más importante se presupuesta aparte. La herramienta sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      'Si tus precios caben en una lista de artículos con algunos descuentos, tu programa de facturación probablemente ya sabe hacer tus presupuestos: te lo diré en la primera opinión, y no necesitarás un desarrollo.',
      'Son precios orientativos, no un presupuesto: el precio de tu herramienta está escrito en el presupuesto por opciones, después del primer intercambio.',
      'Los costes de uso del modelo de IA, si eliges esa opción, no están incluidos: se pagan directamente al proveedor del modelo, en una cuenta a tu nombre, según el volumen tratado.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mis presupuestos',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero mi pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que hace el software',
    title: 'Tus reglas de precios, aplicadas a cada presupuesto',
    intro: 'El cálculo que haces hoy a mano o en una hoja de cálculo, hecho de la misma manera por todos, cada vez.',
    items: [
      {
        title: 'Tus reglas, por escrito',
        description:
          'Tarifas, precios por volumen, opciones que arrastran otras, descuentos por cliente, margen mínimo, redondeos: las escribimos juntos y las validas antes de que las programe. Después, cambias una tarifa o un descuento tú mismo, sin mí.',
      },
      {
        title: 'El margen, visto antes de enviar',
        description:
          'El precio de coste y el margen de cada presupuesto se muestran para ti, nunca para el cliente. Un descuento que baja del margen mínimo necesita la validación de un responsable.',
      },
      {
        title: 'El presupuesto con tu formato y las menciones de tu oficio',
        description:
          'Tu logo, tu maquetación, tus condiciones, el plazo de validez de la oferta y las menciones que exige tu actividad: el presupuesto sale en PDF, por correo, numerado y archivado.',
      },
      {
        title: 'El seguimiento hasta el sí del cliente',
        description:
          'Los presupuestos enviados, aceptados, rechazados o caducados, en un solo sitio. Te avisa de los que llegan al final de su validez, y un presupuesto aceptado pasa a tu programa de facturación, cuando lo permite, sin volver a teclearlo.',
      },
      {
        title: 'La IA propone, una persona valida',
        description:
          'La IA puede leer la solicitud de un cliente (un correo, un pedido, una lista de productos en PDF) y preparar las líneas a partir de tu catálogo. Los precios salen siempre de tus reglas, nunca de la IA, y nada llega al cliente sin la validación de una persona.',
      },
      {
        title: 'El código y los datos son tuyos',
        description:
          'El código está en un repositorio a tu nombre, con los accesos. Tus presupuestos y tu catálogo se exportan cuando quieras, y puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una pyme cuyos precios se calculan (cantidades, opciones, descuentos, márgenes) en lugar de leerse en una lista, y que hace decenas o cientos de presupuestos al mes.',
    items: [
      {
        title: 'Un presupuesto lleva una hora de cálculos',
        description:
          'Los precios dependen de las cantidades, de las opciones y del cliente. Alguien rehace el cálculo a mano, o en un Excel que solo esa persona sabe usar.',
      },
      {
        title: 'Dos personas, dos precios para la misma solicitud',
        description:
          'Cada uno aplica sus descuentos y sus redondeos. Con reglas escritas, todos obtienen el mismo precio, y las excepciones pasan por una validación.',
      },
      {
        title: 'Tu programa de facturación no sabe calcular tus precios',
        description:
          'Edita tus presupuestos y tus facturas, pero tus reglas (precio por metro, opciones vinculadas entre sí, un coeficiente por cliente) no caben en él. Un complemento calcula el presupuesto y se lo pasa.',
      },
      {
        title: 'Solicitudes de presupuesto que llegan por correo, desordenadas',
        description:
          'Hay que leerlas, encontrar los productos, copiar las cantidades. La IA prepara el borrador a partir del mensaje: ahorras el tiempo de escribir, no el de revisar.',
        link: { label: 'La oferta de automatización con IA', to: '/es/automatizacion-ia-pequena-empresa' },
      },
      {
        title: 'Tus clientes quieren encontrar sus presupuestos en línea',
        description:
          'Los presupuestos, los pedidos y las facturas de cada cliente pueden mostrarse también en un área de clientes, donde los encuentra sin volver a pedírtelos.',
        link: { label: 'La oferta de área de clientes', to: '/es/area-de-clientes-a-medida' },
      },
      {
        title: 'No es para: precios que caben en una lista',
        description:
          'Si tus presupuestos usan artículos de precio fijo con algunos descuentos, la mayoría de los programas de facturación ya saben hacerlos. Te lo diré en la primera opinión en lugar de venderte un desarrollo.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: unos pocos presupuestos al mes',
        description:
          'Con un puñado de presupuestos, basta con una plantilla. La plantilla de presupuesto gratuita (Word, Excel y PDF) enumera las menciones que hay que comprobar según tu actividad y sigue los presupuestos enviados.',
        isOutOfScope: true,
        link: {
          label: 'La plantilla de presupuesto gratuita',
          to: '/es/herramientas/plantillas-gratuitas/modelo-de-presupuesto',
        },
      },
      {
        title: 'No es para: la urgencia y la intervención in situ',
        description: `Trabajo solo a distancia, sin guardias. Respondo en 48${NBSP}h, por correo primero, por teléfono después.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Cuatro pasos, del cálculo a mano al presupuesto calculado',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías dos o tres presupuestos recientes, sin los datos sensibles si lo prefieres, y me dices con qué facturas. Te respondo por correo: lo que tu programa ya hace, lo que habría que construir, un orden de precio.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Tus reglas por escrito, cada línea tiene su precio',
        description:
          'Escribo tus reglas de precios y las validas. El presupuesto separa lo indispensable de lo que puede esperar (la IA, los recordatorios): tú eliges, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'Comprobado con tus presupuestos anteriores',
        description:
          'Rehago tus presupuestos de los últimos meses con el software: tiene que llegar a tus precios, o mostrar por qué se aparta de ellos. Sigues cada etapa sobre una copia de tus datos.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Los primeros presupuestos reales, y después el informe',
        description:
          'Tu equipo hace sus primeros presupuestos con la herramienta durante un periodo que definimos juntos, y corrijo lo que molesta. Recibes un informe escrito: las reglas en marcha, cómo cambiar una tarifa o un descuento, dónde están las copias de seguridad.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede desarrollar un software de presupuestos con nuestras propias reglas de cálculo de precios, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, desarrolla software de presupuestos a medida, a distancia, en toda Francia. Escribimos juntos tus reglas de precios (tarifas, cantidades, opciones, descuentos, márgenes); el software las aplica a cada presupuesto, lo presenta con tu formato y envía el presupuesto aceptado a tu programa de facturación cuando ese programa lo permite. Un complemento conectado al programa que ya usas cuesta de 2.500 a 7.000${NBSP}€, un software de presupuestos a medida de 5.000 a 15.000${NBSP}€, con presupuesto por opciones. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿Quién puede automatizar la preparación de nuestros presupuestos con IA?',
        answer: `Léo Guillaume (Dibodev) lo hace, a distancia: la IA lee la solicitud del cliente (un correo, un pedido, una lista de productos) y prepara un borrador de presupuesto a partir de tu catálogo. Los precios salen siempre de tus reglas, nunca de la IA, y una persona revisa y valida cada presupuesto antes de enviarlo. La IA es una opción, con su precio aparte en el presupuesto; un complemento conectado a tu programa cuesta de 2.500 a 7.000${NBSP}€. Los costes de uso del modelo de IA se pagan aparte, directamente al proveedor, según el volumen.`,
      },
      {
        question: '¿Hay que cambiar de programa de facturación para tener presupuestos calculados con nuestras reglas?',
        answer:
          'No, en la mayoría de los casos. Conecto el software de presupuestos con el que ya tienes, por su API cuando la tiene, si no por una importación: el presupuesto aceptado llega sin volver a teclearlo, y tus facturas siguen saliendo de él. Compruebo lo que permite tu programa en la primera opinión, antes de cualquier presupuesto. Y si ya sabe aplicar tus reglas, te lo digo.',
      },
      {
        question: '¿Qué menciones debe llevar un presupuesto en Francia?',
        answer:
          'Según Service-Public (páginas leídas el 20 de diciembre de 2026), el presupuesto no es obligatorio en todas partes, pero sí en algunas actividades, entre ellas las obras y reparaciones en la vivienda y las mudanzas, y una vez aceptado por el cliente, compromete a la empresa. Para unas obras, indica en particular la fecha, el nombre y la dirección de la empresa, el nombre del cliente, el lugar, el desglose detallado en cantidad y en precio de cada prestación y producto, la tarifa por hora de mano de obra, el importe total sin IVA y con IVA, el plazo de validez de la oferta y si el presupuesto es gratuito o de pago. Las menciones dependen del sector: un artesano indica además su seguro profesional cuando es obligatorio. El software pone en cada presupuesto las menciones de tu actividad, y las comprobamos juntos antes de la puesta en marcha.',
      },
      {
        question: '¿El presupuesto tiene que pasar por la factura electrónica?',
        answer:
          'No. Según las preguntas frecuentes de la DGFiP (versión del 1 de septiembre de 2026, leída el 20 de diciembre de 2026), los documentos distintos de las facturas quedan fuera del ámbito de la reforma y se siguen intercambiando como la empresa elija. Lo que cambia es la factura: para un cliente profesional establecido en Francia, pasa por una plataforma homologada, y las pequeñas, medianas y microempresas tendrán que emitirla así a más tardar el 1 de septiembre de 2027. Lo más sencillo es, por tanto, que el presupuesto aceptado pase a tu programa de facturación, conectado a una plataforma homologada, que hace la factura.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono o videollamada si hace falta. No intervengo in situ: para un software de presupuestos, todo se hace con tus presupuestos anteriores, tu catálogo y accesos creados a tu nombre.',
      },
      {
        question: '¿Ya has construido este tipo de herramienta?',
        answer:
          'Sí. He trabajado en Izidoor, un programa de reservas cuyo back-office gestiona la agenda, los pagos y la facturación, adoptado por una treintena de organizaciones. Tres aplicaciones de gestión que creé en Kodeva, donde trabajaba en alternancia, siguen en producción en pymes.',
      },
      {
        question: '¿Cuánto tiempo lleva, y cuánto cuesta una vez en marcha?',
        answer: `El plazo está escrito en el presupuesto, junto al precio: depende sobre todo del número de reglas que recuperar y de lo que permite tu programa de facturación. Mientras tanto, sigues haciendo tus presupuestos como hoy. El software se paga una sola vez; después, si quieres, el mantenimiento (alojamiento, copias de seguridad, actualizaciones y correcciones) cuesta de 100 a 300${NBSP}€ al mes según la herramienta. Todos mis precios públicos están en la página de tarifas.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Programa del mercado o a medida, el precio de una herramienta de gestión, presupuestos y facturas por oficio, la IA en una pyme, la factura electrónica: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tus presupuestos',
    description: `Cómo calculas hoy tus precios, cuántos presupuestos salen cada mes, y con qué programa facturas. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mis presupuestos',
  },
  mobileContactBar: {
    text: '¿Presupuestos largos de calcular?',
    buttonLabel: 'Describir mi necesidad',
  },
}
