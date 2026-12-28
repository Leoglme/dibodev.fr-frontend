import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: pricing pages of Stripe, Mollie, PayPlug and GoCardless in France, Stripe documentation, a Banque de France note on strong authentication and the Service Public page on deposits (see `ONLINE_PAYMENT_INTEGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the pricing page of the site.
export const ONLINE_PAYMENT_INTEGRATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede añadir el pago en línea a mi web, y a qué precio?',
    description: `Anticipos, suscripciones, reembolsos: Léo Guillaume (Dibodev) añade el pago en línea a tu web, de 2.500 a 7.000${NBSP}€. Primera opinión gratis.`,
    serviceName:
      'Integración del pago en línea en una web o una aplicación: anticipos, suscripciones, enlaces de pago, reembolsos y conexión con el programa de gestión',
  },
  breadcrumbLabel: 'Pago en línea',
  shareImage: {
    titleLines: ['El pago en línea', 'en tu web'],
    highlight: 'en tu web',
    subtitle: 'Anticipos, suscripciones, enlaces de pago, reembolsos',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede añadir el pago en línea a mi web o a mi aplicación? Léo Guillaume lo añade, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Añadir ',
    titleHighlight1: 'el pago en línea',
    titlePart2: ' a tu web o aplicación',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Añado el pago en línea a tu web o a tu aplicación: anticipos, suscripciones, enlaces de pago y reembolsos.\n\nSi basta un simple enlace de pago, te lo digo en la primera opinión, gratis en 48${NBSP}h. Si no, un pago conectado a tu herramienta cuesta de 2.500 a 7.000${NBSP}€, con presupuesto por opciones.`,
    ctaText: 'Describir lo que necesito',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'El dinero llega a tu cuenta, nunca a la mía',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'Dos costes que no hay que confundir: el desarrollo y la comisión por pago',
    intro:
      'El desarrollo se paga una sola vez, a mí. La comisión se paga en cada cobro, al proveedor que elijas (Stripe, Mollie, PayPlug, GoCardless…). Estos son los precios de desarrollo ya publicados en esta web; las comisiones de los proveedores están justo debajo.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices qué quieres cobrar y con qué está hecha tu web. En 48${NBSP}h te digo por correo si basta un enlace de pago, qué habría que construir si no, y un orden de precio. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Pago conectado a tu herramienta',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description:
          'Tu web o tu programa se queda como está. Le conecto el pago: la reserva, la suscripción o la factura pasa a «pagada» cuando se cobra el dinero, y la información llega a tu programa de gestión si este lo permite. Pagado una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Aplicación con pago',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Cuando también hay que construir la herramienta que lo rodea: reservas, área de clientes, gestión de suscriptores, facturas. Es el precio de la mayoría de las herramientas de gestión, más para una plataforma completa. Se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, y la conexión adaptada si el proveedor de pago cambia la suya. La herramienta sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      'Una necesidad más pequeña, como poner un botón de pago en una página: precio anunciado antes de empezar.',
      `Comisiones por tarjeta en Francia, leídas el 28 de diciembre de 2026. Stripe: 1,5${NBSP}% + 0,25${NBSP}€ para una tarjeta estándar del Espacio Económico Europeo. Mollie: 1,20${NBSP}% + 0,25${NBSP}€ para una tarjeta Cartes Bancaires de particular, sin cuota mensual. PayPlug, oferta Starter (hasta 100.000${NBSP}€ de facturación al año): 10${NBSP}€ al mes, y después 1,5${NBSP}% + 0,25${NBSP}€ para una tarjeta de particular de la zona euro, tarifas sin impuestos.`,
      `Comisiones por domiciliación, leídas el mismo día. GoCardless, oferta Standard: 1${NBSP}% + 0,20${NBSP}€, con un máximo de 2${NBSP}€ en la zona euro, precios sin IVA. Stripe y Mollie: 0,35${NBSP}€ por adeudo SEPA.`,
      'Las demás tarjetas (de empresa, premium, extranjeras) suelen costar más: mira la página de tarifas del proveedor antes de elegir. Estas comisiones corren de tu cuenta, además del desarrollo.',
      'Son precios orientativos, no un presupuesto: el precio de tu proyecto está escrito en el presupuesto por opciones. Intervención a distancia, en toda Francia.',
      'Precios sin IVA (20 % en Francia).',
    ],
    ctaLabel: 'Describir lo que necesito',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero mi pliego de condiciones',
  },
  included: {
    anchorId: 'casos-habituales',
    eyebrow: 'Los casos habituales',
    title: 'Lo que tus clientes pueden pagar, y lo que ya no tienes que hacer',
    intro: 'Coges solo lo que te sirve. Cada parte tiene su línea y su precio en el presupuesto.',
    items: [
      {
        title: 'El anticipo al reservar',
        description:
          'El cliente elige su fecha y paga una parte enseguida. La reserva se confirma cuando se recibe el pago, y el resto pendiente queda anotado. El importe y las condiciones de cancelación los fijas tú.',
      },
      {
        title: 'La suscripción o la cuota',
        description:
          'El cliente se inscribe una vez, y después el pago sale solo cada mes o cada año, con tarjeta o por domiciliación. Ves quién está al día, y un pago rechazado se señala.',
      },
      {
        title: 'La factura pagada con un enlace',
        description:
          'Envías la factura con un enlace. El cliente lo abre en el móvil, paga, y la factura pasa a «pagada» sin que nadie marque una casilla.',
      },
      {
        title: 'El reembolso',
        description:
          'Total o parcial, sale de tu herramienta o del panel del proveedor. La reserva y el reembolso quedan vinculados, y tú decides quién puede reembolsar.',
      },
      {
        title: 'El recibo o la factura después del pago',
        description:
          'En cuanto se cobra el dinero, el cliente recibe su recibo, y tu programa de facturación prepara la factura cuando lo permite. Ya no hay que copiar un nombre y un importe.',
      },
      {
        title: 'Las cuentas que cuadran',
        description:
          'El proveedor suele abonar varios pagos a la vez, menos su comisión. La herramienta dice qué clientes hay en cada abono, y la exportación va a quien lleva tus cuentas.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y cuándo basta un simple enlace',
    intro:
      'Pequeñas empresas, asociaciones, negocios de alquiler, centros de formación, prestadores de servicios: cobras por transferencia, con cheque o por teléfono, y quieres que se haga en línea.',
    items: [
      {
        title: 'Alquilas una sala o espacios',
        description:
          'La fecha se bloquea con un correo, y el anticipo llega por transferencia unos días más tarde, o nunca. La solicitud, el presupuesto y el anticipo pueden seguirse en la misma herramienta.',
        link: { label: 'La herramienta de reserva de salas', to: '/es/herramienta-reservas-privatizacion-salas' },
      },
      {
        title: 'Tus clientes necesitan una cuenta',
        description:
          'Quieren encontrar sus facturas, pagar lo que queda pendiente y descargar sus documentos sin llamarte. El pago se coloca entonces en un área de clientes.',
        link: { label: 'La oferta de área de clientes', to: '/es/area-de-clientes-a-medida' },
      },
      {
        title: 'Persigues los pagos',
        description:
          'Un enlace de pago en el recordatorio evita al cliente copiar un IBAN. Aun así, hay que saber cada mañana qué facturas están vencidas.',
        link: { label: 'El seguimiento de facturas impagadas', to: '/es/seguimiento-facturas-impagadas' },
      },
      {
        title: 'Tu programa propio crea las facturas',
        description:
          'Un recibo de pago no sustituye a una factura, y la factura electrónica entre empresas en Francia tiene sus propias reglas. Si tu programa debe adaptarse a ellas, más vale prever los dos trabajos juntos.',
        link: {
          label: 'Adaptar un programa a la factura electrónica',
          to: '/es/adaptar-software-factura-electronica',
        },
      },
      {
        title: 'Lo que te queda por hacer',
        description:
          'Abres la cuenta con el proveedor, a tu nombre, y le das tú mismo tus justificantes y tus datos bancarios. Después me invitas con un acceso limitado. Nunca toco el dinero y nunca introduzco datos bancarios.',
      },
      {
        title: '«Acompte» o «arrhes»: escríbelo antes de cobrar',
        description:
          'El derecho francés distingue dos tipos de anticipo. Según Service Public (página leída el 28 de diciembre de 2026), cuando tu cliente es un particular y el contrato no dice nada, una suma pagada por adelantado se presume «arrhes»: el cliente puede renunciar perdiéndola, y el profesional que no entrega devuelve el doble. Un «acompte» compromete a las dos partes. La palabra elegida debe estar escrita en tus condiciones, y la herramienta muestra la misma.',
      },
      {
        title: 'No me necesitas: un solo precio, unos pocos pagos',
        description:
          'Un curso a precio fijo, un donativo, una única suscripción: el enlace de pago de Stripe se crea sin código, se comparte por correo, con un código QR o con un botón en tu web, y permite reembolsar (documentación leída el 28 de diciembre de 2026). Empieza por ahí. El desarrollo resulta útil cuando hace falta un calendario, un importe calculado o una conexión con tu programa.',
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
    title: 'Seis pasos, de tu mensaje al primer pago real',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me dices qué quieres cobrar, en qué momento, y con qué está hecha tu web. Te respondo por correo: enlace de pago, conexión o aplicación, con un orden de precio.',
      },
      {
        label: 'Tus reglas',
        title: 'Por escrito',
        description:
          'Importe del anticipo, fecha del resto, condiciones de cancelación, quién puede reembolsar, qué hacer con un pago rechazado. Validas la lista antes de la primera línea de código.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Primero el anticipo, después las suscripciones o la conexión con la facturación: tú eliges. Las comisiones del proveedor se recuerdan al lado, para que veas el coste completo.',
      },
      {
        label: 'Tu cuenta',
        title: 'Abierta por ti, a tu nombre',
        description:
          'Creas la cuenta con el proveedor y entregas tus justificantes. Te digo dónde hacer clic, sin introducir nunca tus datos en tu lugar.',
      },
      {
        label: 'Construcción',
        title: 'Probada con pagos ficticios',
        description:
          'El proveedor ofrece un modo de prueba, sin dinero real. Repasamos juntos un pago correcto, una tarjeta rechazada, una cancelación y un reembolso.',
      },
      {
        label: 'Apertura',
        title: 'Un pago real, y después el informe',
        description:
          'Haces un primer pago real de poco importe, y después su reembolso. Recibes un informe escrito: cómo reembolsar, dónde ver los abonos, cómo retirar mi acceso.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede añadir el pago en línea a mi web o a mi aplicación (anticipos, suscripciones, reembolsos), y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, añade el pago en línea a una web o a una aplicación, a distancia, en toda Francia: anticipo al reservar, suscripción, factura pagada con un enlace, reembolso, conexión con el programa de gestión. Un pago conectado a una herramienta ya instalada cuesta de 2.500 a 7.000${NBSP}€, una aplicación a medida con pago de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas, y el mantenimiento de 100 a 300${NBSP}€ al mes si lo quieres. Las comisiones del proveedor de pago se añaden en cada cobro. La primera opinión es gratuita, en 48${NBSP}h, por correo, y dice si basta un simple enlace de pago.`,
      },
      {
        question: '¿Cuánto se lleva el proveedor en cada pago?',
        answer: `Tomemos un anticipo de 300${NBSP}€ pagado con tarjeta, con las tarifas francesas leídas el 28 de diciembre de 2026. Stripe se lleva 4,75${NBSP}€ (1,5${NBSP}% + 0,25${NBSP}€, tarjeta estándar del Espacio Económico Europeo). Mollie se lleva 3,85${NBSP}€ (1,20${NBSP}% + 0,25${NBSP}€, tarjeta Cartes Bancaires de particular). PayPlug se lleva 4,75${NBSP}€ sin impuestos con la oferta Starter (1,5${NBSP}% + 0,25${NBSP}€, tarjeta de particular de la zona euro), más 10${NBSP}€ al mes. Por domiciliación, GoCardless se lleva 2${NBSP}€ sin IVA (1${NBSP}% + 0,20${NBSP}€, con un máximo de 2${NBSP}€ en la zona euro, oferta Standard). Las tarifas cambian y dependen de la tarjeta: comprueba la página del proveedor antes de decidirte.`,
      },
      {
        question: '¿Basta un simple enlace de pago?',
        answer:
          'A menudo, sí. Si vendes una sola cosa a precio fijo, si cobras unos pocos pagos al mes o si ofreces una única suscripción, crea un enlace con tu proveedor: en Stripe se hace sin código. Un desarrollo se justifica cuando hay que calcular el importe, cuando el pago debe bloquear una fecha o abrir un acceso, o cuando alguien copia cada pago en otro programa. Te lo digo en la primera opinión, aunque la respuesta sea no desarrollar nada.',
      },
      {
        question: '¿Tarjeta o domiciliación para una suscripción?',
        answer: `La tarjeta es lo más sencillo para el cliente y confirma el pago enseguida, pero caduca y se sustituye. La domiciliación pide un IBAN y tarda más en confirmarse, y suele costar menos en importes regulares: 0,35${NBSP}€ por adeudo SEPA en Stripe y Mollie, 1${NBSP}% + 0,20${NBSP}€ con un máximo de 2${NBSP}€ en la zona euro en GoCardless (oferta Standard, precios sin IVA). En Stripe, la gestión de suscripciones se cobra al 0,7${NBSP}% del volumen de suscripciones. Tarifas leídas el 28 de diciembre de 2026. También puedes ofrecer las dos.`,
      },
      {
        question: '¿Qué pasa cuando reembolso a un cliente?',
        answer: `En Stripe (páginas leídas el 28 de diciembre de 2026), reembolsas todo o parte del pago, y el dinero vuelve al medio de pago original, en 5 a 10 días laborables según el banco del cliente. Reembolsar una tarjeta no añade comisión, pero la del pago inicial no se te devuelve: en un anticipo de 300${NBSP}€, pierdes por tanto 4,75${NBSP}€. En tu herramienta, el reembolso queda vinculado a la reserva o a la factura.`,
      },
      {
        question: '¿Mi cliente tendrá que validar el pago con su banco?',
        answer:
          'Casi siempre, sí. Según la nota del observatorio francés de la seguridad de los medios de pago, publicada por la Banque de France (documento de abril de 2021, leído el 28 de diciembre de 2026), un pago con tarjeta hecho por el cliente en internet está sujeto a la autenticación reforzada, con algunas exenciones, y su banco siempre puede pedirla. Para una suscripción, el cliente valida al suscribirse; los pagos siguientes, iniciados por ti, no están sujetos a ella, siempre que se conserve el rastro de esa primera validación. Uso las páginas de pago del proveedor, que gestionan este paso.',
      },
      {
        question: '¿Verás pasar nuestro dinero o las tarjetas de nuestros clientes?',
        answer:
          'No. La cuenta se abre a tu nombre, y el dinero va del cliente al proveedor, y después a tu cuenta bancaria. El cliente introduce su tarjeta en la página del proveedor, y tu web no guarda ningún número de tarjeta. Solo tengo un acceso limitado para hacer la conexión, que retiras cuando quieras.',
      },
      {
        question: '¿Ya has puesto en marcha pagos en línea?',
        answer:
          'Sí. Trabajé en Izidoor, una plataforma de reservas para organizaciones de deporte y ocio, con el pago Stripe, los anticipos y los reembolsos. También creé DevLeadHunter, mi propio programa, que cobra con Stripe y publica la web del cliente en cuanto se paga.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Reserva en línea, cancelaciones, programa del mercado o a medida, precio de una herramienta: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Dime qué quieres cobrar',
    description: `¿Un anticipo, una suscripción, facturas? El enlace de tu web y el número de pagos al mes bastan para empezar. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir lo que necesito',
  },
  mobileContactBar: {
    text: '¿El pago en línea en tu web?',
    buttonLabel: 'Describir lo que necesito',
  },
}
