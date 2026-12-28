import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: pricing pages of SuperSaaS, Lab Event, Perfect Venue and Stripe France, and the home page of Booking Shake (see `VENUE_BOOKING_TOOL_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const VENUE_BOOKING_TOOL_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién desarrolla una herramienta de privatización de salas?',
    description: `Calendario, presupuestos y anticipos de tus salas: Léo Guillaume (Dibodev) crea la herramienta, de 5.000 a 15.000${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Desarrollo de una herramienta de reservas a medida para la privatización de salas y espacios, con calendario, presupuestos y anticipo en línea',
  },
  breadcrumbLabel: 'Privatización de salas',
  shareImage: {
    titleLines: ['Tus salas para eventos privados', 'en un solo calendario'],
    highlight: 'en un solo calendario',
    subtitle: 'Solicitud en línea, presupuesto con opciones, anticipo y agenda del equipo',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede desarrollar una herramienta de reservas para la privatización de nuestras salas y espacios? Léo Guillaume la desarrolla, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede desarrollar una herramienta de reservas ',
    titleHighlight1: 'para privatizar nuestras salas',
    titlePart2: '?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Desarrollo la herramienta que sigue tus eventos privados, de la solicitud al anticipo: formulario en línea, calendario por espacio, presupuestos con opciones, pago en línea y agenda del equipo. A distancia, en toda Francia.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo. Una herramienta a medida cuesta de 5.000 a 15.000${NBSP}€, con presupuesto por opciones.`,
    ctaText: 'Describir mis salas',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Tus reglas de privatización, escritas contigo',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de cómo privatizas tus salas',
    intro:
      'No puedo presupuestar tu herramienta sin saber cómo trabajas: todo depende del número de espacios, de las opciones del presupuesto, del anticipo y de los programas que haya que conectar. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me describes tus espacios y me envías dos o tres presupuestos recientes, sin el nombre de los clientes si lo prefieres. En 48${NBSP}h te digo por correo si basta con un programa del mercado, qué habría que construir si no, y un orden de precio. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Herramienta de reservas a medida',
        price: `De 5.000 a 15.000${NBSP}€`,
        description:
          'Desde la solicitud en línea hasta la agenda del equipo, pasando por el calendario, el presupuesto y el anticipo. Es el precio de la mayoría de las herramientas de gestión, más para una plataforma completa. Se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Complemento conectado a tu programa',
        price: `De 2.500 a 7.000${NBSP}€`,
        description:
          'Tu programa actual ya hace lo esencial y falta una pieza: el formulario de solicitud, el presupuesto con opciones o el anticipo. Una pequeña herramienta a medida cubre ese hueco y se conecta a él, cuando lo permite. Pagada una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Una tarifa o una opción la cambias sin mí; una evolución más importante se presupuesta aparte. La herramienta sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      'Si alquilas una sola sala, con franjas sencillas, seguramente basta con un programa del mercado: te lo diré en la primera opinión, y no necesitarás un desarrollo.',
      'Son precios orientativos, no un presupuesto: el precio de tu herramienta está escrito en el presupuesto por opciones, después del primer intercambio.',
      `Las comisiones del proveedor de pago no están incluidas: corren de tu cuenta, en una cuenta a tu nombre. Por ejemplo, Stripe Francia muestra 1,5${NBSP}% + 0,25${NBSP}€ por pago con una tarjeta estándar del Espacio Económico Europeo (página leída el 28 de diciembre de 2026).`,
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mis salas',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero mi pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que hace la herramienta',
    title: 'De la primera solicitud a la noche del evento',
    intro:
      'Una sola ficha por evento, en lugar de un correo, una línea en la agenda, un archivo de Word y una transferencia que buscar.',
    items: [
      {
        title: 'La solicitud llega completa',
        description:
          'Un formulario en tu web pide la fecha, el número de personas, el espacio deseado y las opciones. Una solicitud recibida por teléfono se anota en el mismo sitio, en unos pocos campos.',
      },
      {
        title: 'Un calendario por espacio',
        description:
          'Qué sala está libre, reservada de forma provisional o confirmada, noche a noche. Dos eventos confirmados no pueden ocupar el mismo espacio a la vez, y si dos salas se unen en una grande, la herramienta lo tiene en cuenta.',
      },
      {
        title: 'El presupuesto preparado con sus opciones',
        description:
          'Alquiler, duración, catering, bebidas, material, limpieza: el presupuesto se calcula con tus tarifas y sale con tu formato. Lo revisas antes de enviarlo, y el cliente lo acepta en línea.',
      },
      {
        title: 'El anticipo pagado en línea',
        description:
          'El cliente recibe un enlace y paga en la página del proveedor de pago. El dinero llega a tu cuenta, y la fecha pasa a «confirmada» cuando se recibe el pago. El importe y las condiciones los fijas tú.',
      },
      {
        title: 'Los recordatorios, sin pensar en ellos',
        description:
          'Un presupuesto sin respuesta, un anticipo sin pagar, un número de invitados por confirmar: la herramienta envía el recordatorio por correo en el momento que has elegido, y se detiene en cuanto el cliente responde.',
      },
      {
        title: 'La agenda del equipo, y el código es tuyo',
        description:
          'La cocina, la barra y la sala ven el evento del día: horarios, número de personas, opciones, montaje. El código está en un repositorio a tu nombre, y puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Un local que alquila varios espacios para eventos privados, con presupuestos con opciones, y que todavía lo lleva todo por correo, por teléfono y en una agenda.',
    items: [
      {
        title: 'Una cervecería, un restaurante o un bar',
        description:
          'El altillo, la terraza o todo el local se privatizan mientras el servicio normal continúa. La herramienta gestiona los grupos y los eventos; tu programa de reservas se queda con las mesas.',
        link: { label: 'El test gratuito de programas para restaurantes', to: '/es/herramientas/software-restaurante' },
      },
      {
        title: 'Un hotel, una finca o un salón de celebraciones',
        description:
          'Varias salas, un jardín, a veces habitaciones, y eventos de dos días. Cada espacio tiene sus horarios, su aforo y sus tarifas según la temporada.',
      },
      {
        title: 'Un espacio compartido o un coworking',
        description:
          'Salas de reuniones por horas y una sala grande por la noche. Los habituales, los socios y las empresas no pagan la misma tarifa, y la herramienta aplica la correcta.',
      },
      {
        title: 'Un gimnasio, una sala de espectáculos o de ocio',
        description:
          'La actividad habitual ya ocupa el local, y la privatización tiene que encajar entre dos sesiones. Para reservar franjas de actividad, un programa del mercado suele bastar: el test gratuito te lo dice.',
        link: {
          label: 'El test de programas de reservas de ocio',
          to: '/es/herramientas/software-reservas-actividades-ocio',
        },
      },
      {
        title: 'Tu programa actual no sabe gestionar la privatización',
        description:
          'Lleva bien la caja o las mesas, pero no los presupuestos ni los anticipos de un grupo. Cuando deja que otro programa lea o escriba sus datos, por una API o una exportación, conecto la herramienta con él. Cuando no lo permite, te lo digo en la primera opinión.',
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Tus presupuestos son el verdadero problema',
        description:
          'Si el calendario va bien, pero cada presupuesto te lleva media jornada, quizá lo que necesitas es un software de presupuestos con tus reglas de precios.',
        link: { label: 'La oferta de software de presupuestos', to: '/es/software-presupuestos-a-medida' },
      },
      {
        title: 'No es para: una sola sala y franjas sencillas',
        description: `Sin presupuestos con opciones, basta con un programa del mercado. SuperSaaS tiene una versión gratuita limitada, y después planes desde 7${NBSP}€ al mes sin IVA. Para gestionar eventos con presupuesto, mira también Lab Event (desde 99${NBSP}€ al mes, sin precisar si incluye IVA, presupuestos a partir del plan PRO, cuyo precio no se muestra), Booking Shake (sin precio publicado, demostración a petición) o Perfect Venue (199${NBSP}$ al mes y por local, con facturación anual). Páginas leídas el 28 de diciembre de 2026. Si uno de ellos te conviene, te lo diré.`,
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
    title: 'Seis pasos, de tus correos a la herramienta de reservas',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me dices cuántos espacios privatizas, cómo llegan las solicitudes y qué te hace perder tiempo. Te respondo por correo: programa del mercado, complemento o herramienta a medida, con un orden de precio.',
      },
      {
        label: 'Tus reglas',
        title: 'Por escrito',
        description:
          'Aforos, horarios, tarifas, opciones, duración de una reserva provisional, importe del anticipo, condiciones de anulación: las anoto contigo, y validas la lista antes de la primera línea de código.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Primero el calendario y la solicitud en línea, después el anticipo, los recordatorios o la conexión con la caja: tú eliges, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'La herramienta, probada con tus casos reales',
        description:
          'Construyo por etapas y te enseño cada etapa. Rehacemos juntos presupuestos antiguos en la herramienta: tiene que llegar a los mismos importes. Los pagos se prueban primero en modo de prueba.',
      },
      {
        label: 'Primero un espacio',
        title: 'Una sala, después las demás',
        description:
          'Empiezas con un solo espacio, mientras los demás siguen en tu agenda. Lo que falta o molesta se corrige antes de añadir el resto.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Todas las solicitudes en el mismo sitio',
        description:
          'Se recuperan los eventos ya previstos, el formulario se coloca en tu web, y recibes un informe escrito: cómo cambiar una tarifa, añadir un espacio o dar un acceso, y dónde están las copias de seguridad.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede desarrollar una herramienta de reservas para la privatización de nuestras salas y espacios?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, Francia, desarrolla herramientas de reservas a medida para la privatización de salas y espacios, a distancia, en toda Francia: solicitud en línea, calendario por espacio, presupuesto con opciones, anticipo pagado en línea, recordatorios y agenda del equipo. Una herramienta a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de los proyectos, con presupuesto por opciones; un complemento conectado al programa que ya tienes, de 2.500 a 7.000${NBSP}€. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿Qué programa usar para gestionar las solicitudes de privatización y los anticipos?',
        answer: `Empieza por mirar los programas del mercado. Lab Event y Booking Shake se dirigen a locales que acogen eventos: el primero muestra un precio desde 99${NBSP}€ al mes, con los presupuestos a partir de su plan PRO; el segundo no muestra precio, y dice que puede crear enlaces de pago con Stripe y enviar una reserva a Zenchef (páginas leídas el 28 de diciembre de 2026). Si tus espacios se combinan, si tus tarifas tienen sus propias reglas o si la herramienta debe seguir tu forma de trabajar, Léo Guillaume (Dibodev) desarrolla una a medida, de 5.000 a 15.000${NBSP}€. La primera opinión gratuita sirve para elegir entre las dos vías.`,
      },
      {
        question: '¿Cuánto cuesta una herramienta de reserva de salas a medida?',
        answer: `De 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas, más para una plataforma completa. El precio sube con el número de espacios que tienen reglas distintas, las opciones del presupuesto y los programas que conectar. Un complemento conectado a un programa existente cuesta de 2.500 a 7.000${NBSP}€. La herramienta se paga una sola vez; después, si quieres, el mantenimiento (alojamiento, copias de seguridad, actualizaciones y correcciones) cuesta de 100 a 300${NBSP}€ al mes. El presupuesto está dividido en opciones, para empezar por lo que más tiempo te ahorra.`,
      },
      {
        question: '¿Cómo funciona el anticipo en línea, y quién paga las comisiones?',
        answer: `El cliente paga con tarjeta en la página de un proveedor de pago, conectado a la herramienta y abierto a tu nombre: el dinero nunca pasa por mí. Las comisiones del proveedor corren de tu cuenta. Stripe Francia, por ejemplo, muestra 1,5${NBSP}% + 0,25${NBSP}€ por pago con una tarjeta estándar del Espacio Económico Europeo (página leída el 28 de diciembre de 2026); con un anticipo de 300${NBSP}€, son 4,75${NBSP}€. Un anticipo recibido por transferencia se anota a mano en la misma ficha.`,
      },
      {
        question: '¿La herramienta puede conectarse a nuestra caja o a nuestro programa de reserva de mesas?',
        answer:
          'Depende de ese programa. Si tiene una API o una exportación, la herramienta puede leer o enviar lo necesario, por ejemplo bloquear las mesas la noche de un evento privado. Si no, te lo digo en la primera opinión, antes de cualquier presupuesto. La herramienta no sustituye ni tu caja ni tu programa de facturación: los cobros en el local y las facturas siguen saliendo de ellos.',
      },
      {
        question: '¿Qué pasa con los eventos ya anotados en nuestra agenda?',
        answer:
          'Se recuperan antes de la puesta en marcha, con su espacio, su fecha y su estado (provisional o confirmado). Si tu equipo quiere seguir con Google Calendar u Outlook, la herramienta también puede mostrar allí los eventos confirmados: es una opción del presupuesto.',
      },
      {
        question: '¿Ya has construido este tipo de herramienta?',
        answer:
          'Sí, para las reservas. He trabajado en Izidoor, un software de reservas adoptado por una treintena de estructuras de deporte y ocio: cada una tiene un módulo integrado en su web, donde sus clientes reservan y pagan en línea, y el back-office gestiona la planificación, los pagos y la facturación.',
      },
      {
        question: '¿Cuánto tiempo lleva?',
        answer:
          'El plazo está escrito en el presupuesto, junto al precio: depende del número de espacios, de las opciones y de los programas que conectar. Mientras tanto, sigues con tu agenda y tus presupuestos actuales, y el cambio se hace espacio por espacio.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Reservas en línea a medida, reservas directas de un restaurante, programa del mercado o a medida, el precio de una herramienta de gestión: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tus salas',
    description: `Cuántos espacios, cómo llegan las solicitudes, y qué te hace perder tiempo. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mis salas',
  },
  mobileContactBar: {
    text: '¿Salas para eventos privados?',
    buttonLabel: 'Describir mis salas',
  },
}
