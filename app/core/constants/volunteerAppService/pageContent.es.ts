import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: HelloAsso, AssoConnect, benevol.app, BenevolOps and Qoezion pages, HelloAsso API documentation, Apple and Google Play developer fees (see `VOLUNTEER_APP_SERVICE_OFFICIAL_SOURCES`); the prices come from the mobile app, software integration and maintenance offers of the site.
export const VOLUNTEER_APP_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién crea una app para los voluntarios de nuestra asociación?',
    description: `Léo Guillaume (Dibodev) crea la app de tu asociación: desde 3.500${NBSP}€, de 5.000 a 15.000${NBSP}€ con el espacio de la junta. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Creación de una aplicación móvil para los voluntarios de una asociación: calendario de salidas, inscripciones y cuotas de socio',
  },
  breadcrumbLabel: 'Aplicación para voluntarios',
  shareImage: {
    titleLines: ['Tus voluntarios, tus salidas', 'en una sola aplicación'],
    highlight: 'en una sola aplicación',
    subtitle: 'Calendario, inscripciones, lista de espera y socios, en el móvil',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede crear una aplicación móvil para los voluntarios de una asociación? Léo Guillaume reúne calendario, inscripciones y socios, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede crear ',
    titleHighlight1: 'una aplicación móvil para los voluntarios',
    titlePart2: ' de nuestra asociación?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Creo aplicaciones para asociaciones: calendario de salidas, inscripciones y altas de socios, en el móvil de los voluntarios. A distancia, en toda Francia.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo: primero te digo si basta con una herramienta del mercado. Si no, una aplicación móvil cuesta desde 3.500${NBSP}€, y de 5.000 a 15.000${NBSP}€ con un espacio de gestión para la junta.`,
    ctaText: 'Describir nuestra asociación',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Si basta una herramienta del mercado, te lo digo',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de tus reglas y de tus herramientas',
    intro:
      'No puedo presupuestar tu aplicación sin saber cómo organizáis las salidas, cuántos voluntarios se apuntan y qué herramientas os quedáis. La primera opinión es gratuita. Después recibes un presupuesto por opciones y la junta elige. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me describes las salidas, las inscripciones y las altas de socios. En 48${NBSP}h te digo por correo si basta con una herramienta del mercado, cuál mirar, o qué habría que desarrollar. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Aplicación móvil',
        price: `Desde 3.500${NBSP}€`,
        description:
          'Una aplicación para tus voluntarios, en iPhone y Android, y en la web si quieres, escrita una sola vez. Es el precio de partida, para pantallas y funciones bien delimitadas, por ejemplo el calendario y la inscripción a las salidas.',
        isHighlighted: false,
        link: { label: 'La oferta de aplicación móvil', to: '/es/aplicacion-movil-empresa' },
      },
      {
        title: 'Aplicación con el espacio de la junta',
        price: `De 5.000 a 15.000${NBSP}€`,
        description:
          'Cuando hay también un espacio de gestión completo detrás: las salidas, los socios y su renovación, los permisos de cada uno, un historial y exportaciones. El precio depende del número de pantallas y de reglas, y se fija en el presupuesto.',
        isHighlighted: false,
        link: { label: 'La oferta de software a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Complemento conectado a tu herramienta de socios',
        price: `De 2.500 a 7.000${NBSP}€`,
        description:
          'Cuando tu herramienta de socios hace bien su trabajo y solo falta una cosa: una pequeña herramienta a medida conectada a ella, si esa herramienta lo permite. Se paga una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
    ],
    notes: [
      `Después, si quieres, el mantenimiento (alojamiento, copias de seguridad, actualizaciones y correcciones) cuesta de 100 a 300${NBSP}€ al mes según la herramienta. Piensa en ese importe antes de votar el presupuesto: vuelve cada año.`,
      'Para una aplicación publicada en las tiendas, las tarifas de Apple y de Google se pagan aparte, directamente a ellos, en cuentas a nombre de la asociación.',
      'Son precios orientativos, no un presupuesto: el precio de tu aplicación está escrito en el presupuesto por opciones, antes de cualquier desarrollo.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir nuestra asociación',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero nuestro pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que hace la aplicación',
    title: 'Lo que encuentran tus voluntarios y tu junta',
    intro: 'Tú eliges lo que os sirve: cada parte es una línea del presupuesto, y nada obliga a cogerlo todo.',
    items: [
      {
        title: 'El calendario de salidas, en el móvil',
        description:
          'La fecha, el lugar, el responsable, las plazas libres. Todos leen el mismo calendario, al día, sin pedir la última versión de la hoja de cálculo.',
      },
      {
        title: 'La inscripción con un toque',
        description:
          'El voluntario pulsa un botón para apuntarse o borrarse. El responsable ve quién viene, sin repasar toda la conversación del grupo.',
      },
      {
        title: 'La lista de espera',
        description:
          'Cuando la salida está completa, los siguientes se apuntan en espera. Si alguien se borra, se avisa a la primera persona de la lista.',
      },
      {
        title: 'Los recordatorios antes de la salida',
        description:
          'Sale un correo antes de la fecha, con la hora y el lugar. El SMS o WhatsApp son posibles como opción: los envíos se pagan entonces al operador o a Meta, en una cuenta a tu nombre.',
        link: {
          label: 'La oferta de recordatorios por SMS o WhatsApp',
          to: '/es/recordatorios-citas-sms-whatsapp',
        },
      },
      {
        title: 'Los socios y su renovación',
        description:
          'Quién está al día, quién tiene que renovar, quién no ha respondido. Si ya cobras las cuotas con una herramienta en línea, se mantiene, y la aplicación lee sus datos cuando la herramienta lo permite.',
      },
      {
        title: 'Una pantalla para la junta, el código es vuestro',
        description:
          'La junta crea las salidas, gestiona los permisos y exporta sus listas a Excel. El código está en un repositorio a nombre de la asociación, y podéis cambiar de desarrollador cuando queráis, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una asociación deportiva, de naturaleza, náutica, solidaria o cultural, que organiza salidas o misiones con voluntarios, y cuyas reglas no caben en una herramienta ya hecha.',
    items: [
      {
        title: 'Condiciones que cumplir para cada salida',
        description:
          'Un nivel o un título exigido, un monitor para tantos participantes, un certificado todavía válido. Algunas herramientas gestionan una competencia por puesto, como BenevolOps: lo hecho a medida se justifica cuando tus condiciones se combinan y ninguna herramienta probada las sigue.',
      },
      {
        title: 'Parejas o equipos que formar',
        description:
          'Un principiante con un veterano, dos conductores por vehículo, una persona formada en primeros auxilios en cada grupo. La aplicación aplica tu regla, y el responsable puede cambiar el resultado.',
      },
      {
        title: 'Material que reservar con la salida',
        description:
          'Barcos, bicicletas, un minibús, tiendas de campaña o un equipo de sonido. La salida y su material se reservan juntos, y el mismo material no sale hacia dos sitios el mismo día.',
      },
      {
        title: 'Varias sedes, una sola junta',
        description:
          'Cada sede gestiona sus salidas y sus voluntarios, y la junta ve el conjunto. Quien ayuda en dos sedes tiene una sola cuenta.',
      },
      {
        title: 'Tres herramientas que la junta copia a mano',
        description:
          'El calendario en una hoja de cálculo, las inscripciones en un grupo de WhatsApp, los socios en un formulario. Si cada herramienta te sirve, conectarlas cuesta menos que rehacerlo todo.',
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'GoupixDex, mi propio programa para revender cartas Pokémon, funciona en la web, en el móvil y en ordenador. El tema no tiene nada que ver con el tuyo, pero la técnica es la misma.',
        link: { label: 'Ver mis aplicaciones móviles', to: '/es/proyectos/categoria/aplicacion-movil' },
      },
      {
        title: 'No es para: un calendario sencillo y altas de socios clásicas',
        description: `Basta con una herramienta del mercado, y cuesta mucho menos. Páginas de estas herramientas francesas leídas el 28 de diciembre de 2026: para los socios y los pagos, HelloAsso no cobra ni tarifas ni comisión a la asociación (quien paga puede dejar una contribución voluntaria), y AssoConnect tiene una fórmula gratuita, y después una fórmula Essentiel anunciada a 26${NBSP}€ al mes con IVA, facturada por año, cuyo precio depende del número de contactos. Para el calendario de los voluntarios, benevol.app es gratis, BenevolOps anuncia 120${NBSP}€ al año con IVA hasta 50 miembros y 240${NBSP}€ hasta 300, y Qoezion 200${NBSP}€ al año sin IVA para 100 voluntarios. Pruébalas primero.`,
        isOutOfScope: true,
      },
      {
        title: 'No es para: la urgencia y la intervención in situ',
        description: `Trabajo solo a distancia, sin guardias. Respondo en 48${NBSP}h, por correo primero, por teléfono después. Si tu evento es la semana que viene, elige una herramienta ya lista.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Seis pasos, de tu hoja de cálculo a la aplicación',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me dices cuántos sois, qué organizáis y qué herramientas usáis. Te respondo por correo: una herramienta del mercado, un complemento o una aplicación, con un orden de precio.',
      },
      {
        label: 'Vuestras reglas',
        title: 'Por escrito',
        description:
          'Quién puede apuntarse a qué, en qué orden, con qué material, y quién decide. Te entrego la lista de las reglas y de las pantallas, y la junta la valida antes de la primera línea de código.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Primero el calendario y las inscripciones, después los socios o el material: la junta elige, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'La aplicación, enseñada en cada etapa',
        description:
          'Construyo la herramienta por etapas, con vuestras salidas reales, y te enseño cada etapa. La probáis en vuestros móviles, no en una presentación.',
      },
      {
        label: 'Grupo piloto',
        title: 'Primero un equipo, después los demás',
        description:
          'Unos pocos voluntarios la usan para salidas reales, mientras los demás siguen como siempre. Lo que falta o molesta se corrige antes de abrirla a todos.',
      },
      {
        label: 'Apertura',
        title: 'Todos los voluntarios en la aplicación',
        description:
          'Se recupera la lista de socios, y la junta recibe un informe escrito: cómo crear una salida, dar un acceso, pasar el relevo a la junta siguiente.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede crear una aplicación móvil para los voluntarios de nuestra asociación: calendario de salidas, inscripciones y altas de socios?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes (Francia), crea aplicaciones móviles para los voluntarios de asociaciones, a distancia, en toda Francia: calendario de salidas, inscripción con un toque, lista de espera, recordatorios, socios y una pantalla para la junta. Una aplicación móvil cuesta desde 3.500${NBSP}€, y de 5.000 a 15.000${NBSP}€ con un espacio de gestión completo; un complemento conectado a un programa que ya tienes, de 2.500 a 7.000${NBSP}€. La primera opinión es gratuita, en 48${NBSP}h, por correo, y dice primero si basta con una herramienta del mercado. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿Qué aplicación usar para organizar a los voluntarios de una asociación?',
        answer: `Empieza por una herramienta del mercado. Según las webs de estas herramientas francesas, leídas el 28 de diciembre de 2026, benevol.app es gratis y gestiona los turnos, las inscripciones desde el móvil, la lista de espera y los recordatorios; BenevolOps reúne calendario y socios, gratis hasta 10 miembros, después 120${NBSP}€ al año con IVA hasta 50 y 240${NBSP}€ hasta 300; Qoezion, orientada a los eventos, anuncia 200${NBSP}€ al año sin IVA para 100 voluntarios, y un presupuesto para su fórmula Pro. Una aplicación a medida se justifica cuando tus reglas no caben en ninguna de ellas: condiciones que se combinan, parejas, material reservado con la salida, varias sedes.`,
      },
      {
        question: '¿Cuánto cuesta una aplicación móvil para una asociación?',
        answer: `Conmigo, desde 3.500${NBSP}€ para una aplicación móvil con funciones bien delimitadas, y de 5.000 a 15.000${NBSP}€ con un espacio de gestión completo para la junta. Después, si lo quieres, el mantenimiento cuesta de 100 a 300${NBSP}€ al mes. Una suscripción del mercado suele costar unos cientos de euros al año, a veces nada: compara las dos a varios años antes de decidir. La primera opinión es gratuita y el precio está escrito en un presupuesto por opciones, que puedes presentar a la junta o en la asamblea general.`,
      },
      {
        question: '¿Podemos mantener HelloAsso o AssoConnect para los socios?',
        answer:
          'Sí, y suele ser la buena elección: el dinero sigue pasando por tu herramienta. HelloAsso ofrece una API gratuita para las asociaciones (documentación leída el 28 de diciembre de 2026): con los accesos de tu asociación, la aplicación puede leer las altas de socios y los pagos, y recibir un aviso cuando llega uno nuevo. En AssoConnect, la página de precios leída el mismo día reserva la API a la fórmula Expert, con presupuesto. Sin API, se usa una exportación de la lista de socios, importada en la aplicación.',
      },
      {
        question: '¿Aplicación web o aplicación en el App Store y Google Play?',
        answer:
          'A menudo basta con una aplicación web. Se abre en el navegador, se instala en la pantalla de inicio del móvil como una aplicación, no pasa por ninguna tienda y cuesta menos. Una aplicación publicada en el App Store y Google Play se justifica cuando hacen falta notificaciones, el uso sin red (en el mar, en la montaña) o la cámara para escanear. Te digo cuál de las dos necesitas desde la primera opinión.',
      },
      {
        question: '¿Una asociación paga las tarifas de Apple y de Google?',
        answer:
          'Solo si la aplicación se publica en sus tiendas. Según sus páginas oficiales, leídas el 28 de diciembre de 2026, el programa de desarrolladores de Apple cuesta 99 dólares estadounidenses al año (precio variable según la región) y el registro en Google Play 25 dólares estadounidenses, una sola vez. Apple permite que una asociación reconocida oficialmente pida la exención de su tarifa, con condiciones: entre otras, no vender ni aplicaciones de pago ni contenido digital. Decide Apple. Las cuentas se crean a nombre de la asociación.',
      },
      {
        question: '¿Tenemos que abandonar nuestro grupo de WhatsApp?',
        answer:
          'No. Consérvalo para charlar, compartir fotos y proponer ideas. Solo salen de ahí las inscripciones, porque una respuesta perdida entre dos mensajes obliga a alguien a volver a contar. El enlace de cada salida se pega en el grupo, y el voluntario se apunta desde ahí. A quien no se maneja bien con el móvil lo puede apuntar el responsable.',
      },
      {
        question: '¿Qué pasa cuando cambia la junta?',
        answer:
          'Nada se va con la junta anterior. El código está en un repositorio a nombre de la asociación, las cuentas también, y los permisos pasan de una persona a otra desde la pantalla de la junta. El informe escrito explica cómo hacerlo. Y si la nueva junta prefiere otra herramienta u otro desarrollador, exporta sus listas y tiene todo lo que necesita.',
      },
      {
        question: '¿Dónde están los datos de nuestros socios?',
        answer:
          'En un servidor en Francia o en Europa, elegido contigo. La aplicación solo pide lo que sirve: para una salida, un nombre, una forma de contactar con la persona y, si hace falta, su nivel. Cada voluntario ve lo que le corresponde, y solo las personas elegidas por la junta ven la lista completa. Los datos siguen siendo de la asociación y se exportan cuando queráis.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'El correo de la asociación, herramienta del mercado o a medida, reservas en línea, aplicación móvil, límites del no-code: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu asociación',
    description: `Las salidas, el número de voluntarios, y lo que la junta copia a mano. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones si se justifica un desarrollo: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir nuestra asociación',
  },
  mobileContactBar: {
    text: '¿Una app para tus voluntarios?',
    buttonLabel: 'Describir lo que necesitamos',
  },
}
