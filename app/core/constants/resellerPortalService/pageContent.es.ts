import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: DGFiP e-invoicing FAQ (version of 1 September 2026) and practical start-up guide (December 2026), for the invoices shown in the portal (see `RESELLER_PORTAL_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const RESELLER_PORTAL_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede crear un portal donde mis distribuidores hagan pedidos?',
    description: `Un portal donde tus distribuidores piden, ven sus precios y descargan tus imágenes: Léo Guillaume (Dibodev) lo crea, de 5.000 a 15.000${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Portal de distribuidores a medida para fabricantes, marcas y mayoristas, con pedidos en línea, condiciones por distribuidor y mediateca de imágenes',
  },
  breadcrumbLabel: 'Portal de distribuidores',
  shareImage: {
    titleLines: ['¿Tus distribuidores piden por correo?', 'Creo su portal'],
    highlight: 'Creo su portal',
    subtitle: 'Pedidos, precios por distribuidor, imágenes y fichas de producto en un solo sitio',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Tus distribuidores piden por correo? Léo Guillaume crea su portal de pedidos, con sus precios y tus imágenes, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede crear un portal donde tus distribuidores ',
    titleHighlight1: 'hagan pedidos',
    titlePart2: ' y descarguen tus imágenes?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y creo a distancia, en toda Francia, portales a medida para fabricantes, marcas y mayoristas que venden a través de distribuidores. Cada distribuidor tiene su cuenta, ve el catálogo y los precios que le corresponden, hace sus pedidos en línea, los sigue y encuentra sus facturas; tus imágenes, fichas de producto y materiales de venta están en un solo sitio, siempre al día. Los pedidos llegan a tu equipo de administración de ventas, o directamente a tu ERP. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; un portal a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de los proyectos de pequeñas y medianas empresas, con presupuesto por opciones, y no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    ctaText: 'Describir mi proyecto de portal',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Una cuenta y unos precios por distribuidor',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de tus reglas y de tus programas',
    intro:
      'No puedo presupuestar un portal sin conocer a tus distribuidores, tus reglas de precios y los programas a los que van los pedidos. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices cuántos distribuidores tienes, cómo hacen sus pedidos hoy (correo, teléfono, archivo Excel) y qué programas usas. En 48${NBSP}h te digo por correo lo que haría, lo que puede esperar, y si bastaría con el módulo B2B de tu tienda en línea o de tu ERP. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Portal de distribuidores a medida',
        price: `De 5.000 a 15.000${NBSP}€`,
        description:
          'Es el precio de la mayoría de las herramientas de pequeñas y medianas empresas. Depende del número de pantallas, de tus reglas de precios y de las conexiones con tus programas, y se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'Los precios de mercado del software a medida', to: '/es/precio-software-a-medida' },
      },
      {
        title: 'Complemento conectado a tus programas',
        price: `De 2.500 a 7.000${NBSP}€`,
        description:
          'Cuando tu tienda en línea o tu ERP ya hace lo esencial: una mediateca para tus distribuidores, un formulario de pedido en línea o una importación automática de los pedidos, conectado a lo que ya tienes, pagado una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Las evoluciones más importantes se presupuestan aparte. El portal sigue siendo tuyo, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      'Si tus distribuidores piden en un catálogo sencillo, con una sola tabla de descuentos, te diré en la primera opinión si basta con el módulo B2B de tu tienda en línea o de tu ERP: no necesitas forzosamente un desarrollo.',
      'Son precios orientativos, no un presupuesto: el precio de tu portal está escrito en el presupuesto por opciones, después de una primera conversación.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mi proyecto de portal',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero mi pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada proyecto',
    title: 'Lo que no cambia, sea cual sea el portal',
    intro:
      'Un portal de distribuidores toca tus precios, tus pedidos y la relación con tu red. De ahí estas precauciones.',
    items: [
      {
        title: 'Nada se desarrolla sin tu acuerdo',
        description:
          'La primera opinión y el planteamiento son una lectura. El trabajo empieza cuando has dicho que sí a un precio.',
      },
      {
        title: 'Los precios de cada distribuidor comprobados',
        description:
          'Antes de abrir, comparamos los precios que muestra el portal con los de tu ERP o tus tablas, con pedidos reales y para varios distribuidores.',
      },
      {
        title: 'Cada uno solo ve lo suyo',
        description:
          'Un distribuidor ve sus precios, sus pedidos y sus facturas, nunca los de los demás. Das y quitas los accesos desde la administración del portal.',
      },
      {
        title: 'Una apertura por etapas',
        description:
          'El portal se abre primero a unos pocos distribuidores. Mientras tanto se puede seguir pidiendo por correo y por teléfono: nadie está obligado a cambiar de un día para otro.',
      },
      {
        title: 'El código y los datos siguen siendo tuyos',
        description:
          'El código se guarda en un repositorio a tu nombre, las cuentas, los pedidos y los archivos se exportan cuando quieras. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Cómo añadir un distribuidor, cambiar un precio o sustituir una imagen, dónde están las copias de seguridad, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Un fabricante, una marca o un mayorista que vende a través de una red de distribuidores, revendedores o tiendas, y que todavía recibe los pedidos por correo, por teléfono o en un archivo Excel.',
    items: [
      {
        title: 'Los pedidos llegan por correo, por teléfono o en un archivo Excel',
        description:
          'Tu equipo de administración de ventas los vuelve a teclear uno a uno en el ERP. Con el portal, el distribuidor introduce él mismo su pedido, a sus precios, y llega listo para tramitar.',
      },
      {
        title: 'Cada distribuidor tiene sus condiciones',
        description:
          'Descuentos por familia de productos, precios negociados, portes pagados, pedido mínimo: ahí es donde se justifica un portal a medida, cuando el módulo B2B de una tienda no sabe reproducir tus reglas.',
      },
      {
        title: 'Tus imágenes salen por correo, o por un enlace que ya no está al día',
        description:
          'Fotos de producto, logotipos, fichas técnicas, materiales de venta y de punto de venta: ordenados por producto en el portal, están siempre en su última versión cuando el distribuidor los descarga.',
      },
      {
        title: 'Los pedidos tienen que llegar a tu ERP',
        description:
          'Cuando tu ERP o tu programa de gestión tiene una API o una importación automática, los pedidos llegan sin volver a teclearlos, y el stock o los precios pueden volver de él.',
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'También sigues los precios en tus distribuidores',
        description:
          'El portal te dice lo que pide cada distribuidor. Lo que muestra después en su web, a qué precio y frente a qué competidores, se sigue con un registro automático.',
        link: { label: 'La oferta de seguimiento de precios', to: '/es/seguimiento-precios-competencia' },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'He trabajado en Izidoor, un programa de reservas cuyo back-office gestiona la agenda, los pagos y la facturación, adoptado por una treintena de organizaciones. Creé desde cero Stockpme, un software de gestión de stock que sigue los productos y sus movimientos, todavía en uso en empresas de 20 a 200 empleados.',
        link: {
          label: 'La oferta de software de gestión a medida',
          to: '/es/software-de-gestion-a-medida-rennes',
        },
      },
      {
        title: 'No es para: un catálogo sencillo con las mismas condiciones para todos',
        description:
          'Si tus distribuidores piden en un catálogo sencillo, con una sola tabla de descuentos, el módulo B2B de tu tienda en línea o de tu ERP suele bastar, y por menos. Te lo diré en la primera opinión en lugar de venderte un desarrollo.',
        isOutOfScope: true,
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
    title: 'Seis pasos, de los pedidos por correo al portal',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me dices cuántos distribuidores tienes, cómo hacen sus pedidos hoy y qué programas usas. Te respondo por correo: lo que haría, el camino más sencillo, un orden de precio.',
      },
      {
        label: 'Planteamiento',
        title: 'Tus reglas, tus distribuidores, tus programas',
        description:
          'Hacemos juntos la lista de tus condiciones de precio, los pasos de un pedido, los documentos que compartir y lo que tu ERP permite intercambiar.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Cuentas y pedidos, mediateca, conexión con el ERP, estadísticas por distribuidor: tú eliges lo que va primero y lo que puede esperar, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'El portal, enseñado en cada etapa',
        description:
          'Construyo el portal por etapas y te enseño cada etapa, con tus productos y tus precios reales, sobre una copia de tus datos.',
      },
      {
        label: 'Primeros distribuidores',
        title: 'Un pequeño grupo pide por el portal',
        description:
          'Unos pocos distribuidores hacen sus pedidos por el portal. Lo que falta o molesta se corrige antes de abrirlo a toda la red.',
      },
      {
        label: 'Apertura',
        title: 'Todas las cuentas, y luego el informe',
        description:
          'Se crean las cuentas de todos los distribuidores, recibes un informe escrito, y el mantenimiento empieza si lo deseas.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede crear un portal donde nuestros distribuidores hagan pedidos, vean sus condiciones y descarguen nuestras imágenes, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, crea portales de distribuidores a medida, a distancia, en toda Francia: una cuenta por distribuidor, su catálogo y sus precios, el pedido en línea enviado a tu administración de ventas o a tu ERP, el seguimiento de pedidos y facturas, una mediateca de imágenes y fichas de producto siempre al día, y estadísticas por distribuidor. Un portal a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de los proyectos de pequeñas y medianas empresas, con presupuesto por opciones; un complemento conectado a tu tienda en línea o a tu ERP cuesta de 2.500 a 7.000${NBSP}€. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿No bastaría con el módulo B2B de nuestra tienda en línea?',
        answer:
          'A veces, sí. Cuando el catálogo es sencillo y las condiciones caben en una o dos tablas de descuentos, un módulo B2B del mercado hace el trabajo por menos. Lo a medida se justifica cuando tus reglas de precios son particulares (descuentos por familia, precios negociados por distribuidor, portes pagados, pedido mínimo), cuando los pedidos deben llegar a tu ERP sin volver a teclearlos, o cuando la mediateca debe seguir tus fichas de producto. Te lo digo en la primera opinión.',
      },
      {
        question: '¿Se puede conectar el portal a nuestro ERP?',
        answer:
          'Sí, si tu ERP lo permite: una API, una importación automática o un intercambio de archivos a horas fijas. Los pedidos llegan sin volver a teclearlos, y el stock, los precios o el estado de los pedidos pueden volver de él. Miro lo que permite tu ERP antes del presupuesto; si no permite nada, los pedidos llegan por correo a tu administración de ventas, ya con formato.',
      },
      {
        question: '¿Cómo se mantienen al día las imágenes y las fichas de producto?',
        answer:
          'Están ordenadas por producto en el portal. Cuando sustituyes un archivo, todos los distribuidores tienen la nueva versión, y la antigua ya no se ofrece. Si tus fichas de producto ya están en un programa (ERP, catálogo, tienda en línea), el portal puede ir a buscarlas allí.',
      },
      {
        question: '¿Nuestros distribuidores podrán descargar sus facturas en el portal?',
        answer: `Sí, con una precaución. Para tus distribuidores establecidos en Francia, la factura pasa por una plataforma homologada: es obligatorio desde el 1 de septiembre de 2026 para las grandes empresas y las empresas de tamaño intermedio (ETI), y a más tardar el 1 de septiembre de 2027 para las pymes y las microempresas (FAQ de la DGFiP, leída el 20 de diciembre de 2026). El portal muestra la lista de facturas, y si un PDF sigue siendo útil, va marcado «copie» (copia): la guía práctica de la DGFiP de diciembre de 2026 pide no enviar sistemáticamente un duplicado por correo, PDF o portal de cliente cuando el flujo electrónico funciona, para que ninguna factura se pague dos veces. Si tu software de facturación es propio, también puedo conectarlo a tu plataforma homologada.`,
      },
      {
        question: '¿Cuánto tiempo hace falta?',
        answer:
          'El plazo se escribe en el presupuesto. Depende sobre todo de tus reglas de precios y de la conexión con el ERP. Podemos abrir un primer bloque (cuentas, catálogo, pedidos) a unos pocos distribuidores, y después añadir la mediateca o las estadísticas.',
      },
      {
        question: '¿De quién es el portal, y qué pasa después?',
        answer: `El portal es tuyo, y se paga una sola vez. El código se guarda en un repositorio a tu nombre, las cuentas, los pedidos y los archivos se exportan cuando quieras. Después, si quieres, el mantenimiento (alojamiento, copias de seguridad, actualizaciones y correcciones) cuesta de 100 a 300${NBSP}€ al mes según la herramienta; las evoluciones se presupuestan aparte. Todos mis precios públicos están en la página de tarifas.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Programa del mercado o a medida, el precio de una herramienta de gestión, la gestión de stock, dejar Excel: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu red de distribuidores',
    description: `Cuántos son, cómo piden hoy, y los programas a los que van los pedidos. Primera opinión gratis en 48${NBSP}h, por correo, y luego un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mi proyecto de portal',
  },
  mobileContactBar: {
    text: '¿Tus distribuidores piden por correo?',
    buttonLabel: 'Describir mi proyecto',
  },
}
