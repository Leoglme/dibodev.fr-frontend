import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Outside facts read on 6 December 2026: Apple Developer Program enrollment page, App Store Review Guidelines (4.2 and 5.1.1(v)), Google Play Console help page on the registration fee.
export const MOBILE_APP_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Cuánto cuesta una aplicación móvil para mi empresa?',
    description: `¿Cuánto cuesta una app móvil y quién la desarrolla? Léo Guillaume (Dibodev), freelance: iPhone, Android y web desde 3.500${NBSP}€. Opinión gratis en 48${NBSP}h.`,
    serviceName: 'Desarrollo de aplicaciones móviles para pequeñas empresas',
  },
  breadcrumbLabel: 'Aplicación móvil',
  shareImage: {
    titleLines: ['¿Una aplicación móvil?', 'Una sola base de código'],
    highlight: 'Una sola base de código',
    subtitle: 'iPhone, Android, web y ordenador, desde 3.500 €',
    badge: 'Primera opinión gratis en 48 h',
    alt: 'Aplicación móvil para una pequeña empresa: iPhone, Android, web y ordenador a partir de una sola base de código, desde 3.500 €, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Cuánto cuesta una aplicación móvil para mi empresa, ',
    titleHighlight1: 'y quién puede desarrollarla',
    titlePart2: '?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y trabajo a distancia en toda Francia. Desarrollo aplicaciones móviles para pequeñas empresas, y hago que la misma aplicación funcione en la web, en iPhone, en Android y en ordenador a partir de una sola base de código, para que no pagues tres desarrollos. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo, en la que te digo primero si una aplicación de las tiendas te sirve de verdad; una aplicación móvil cuesta desde 3.500${NBSP}€, con presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    ctaText: 'Pedir una primera opinión',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Web, iPhone, Android con un solo código',
      'No se desarrolla nada sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de lo que tiene que hacer la aplicación',
    intro:
      'No puedo poner precio a una aplicación sin saber quién la usa, en qué, y qué tiene que hacer. Y la primera pregunta no es «cuánto», es «¿de verdad necesitas una aplicación móvil?». La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios que ya aparecen en este sitio.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me describes quién usará la aplicación y para qué. En 48${NBSP}h te digo por correo si basta una aplicación web que se instala en el móvil, o si hace falta una aplicación de las tiendas, y por dónde empezar. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Aplicación móvil',
        price: `Desde 3.500${NBSP}€`,
        description:
          'Una aplicación para tu equipo o tus clientes, en iPhone y Android, y en la web si quieres, escrita una sola vez. Es el precio de partida, para una aplicación con pantallas y funciones bien delimitadas.',
        isHighlighted: false,
        link: { label: 'La plantilla gratuita de pliego', to: '/es/herramientas/pliego-de-condiciones/app-movil' },
      },
      {
        title: 'Aplicación con un espacio de gestión completo',
        price: `De 5.000 a 15.000${NBSP}€`,
        description:
          'Cuando la aplicación móvil tiene también su software de gestión detrás: un espacio para la oficina, cuentas y permisos de acceso, un historial, exportaciones, un enlace con tus programas. Es el precio de la mayoría de las aplicaciones de gestión de pymes.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Mantenimiento',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Si quieres: vigilo la aplicación, corrijo lo que se rompe y la actualizo cuando Apple, Google o tus programas cambian sus reglas. Si no, el código y los accesos son tuyos, y sigues sin mí.',
        isHighlighted: false,
      },
    ],
    notes: [
      'Las tarifas de las tiendas no están incluidas en estos precios: se pagan a Apple y a Google, en cuentas a tu nombre. El 6 de diciembre de 2026, la página oficial de Apple indica 99 dólares estadounidenses por año de membresía del programa de desarrolladores (precio variable según la región), y la ayuda oficial de Google Play una tarifa de registro única de 25 dólares estadounidenses.',
      'Si basta una aplicación web que se instala en la pantalla de inicio, te lo digo en la primera opinión: cuesta menos y no pasa por ninguna tienda.',
      'Son precios orientativos, no un presupuesto: el precio de tu aplicación está escrito en el presupuesto por opciones, antes de cualquier desarrollo.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Pedir una primera opinión',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar mi pliego de condiciones en 5 minutos',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada proyecto',
    title: 'Lo que no cambia, sea cual sea la aplicación',
    intro:
      'Una aplicación vive en los móviles de tu equipo o de tus clientes, y en las tiendas de Apple y de Google. De ahí estas precauciones.',
    items: [
      {
        title: 'No se desarrolla nada antes de tu acuerdo',
        description:
          'La primera opinión y la definición de las pantallas no cuestan nada y no te comprometen a nada. El trabajo empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'Una sola base de código',
        description:
          'Con Tauri, la misma aplicación funciona en la web, en iPhone, en Android y en ordenador (Windows, Mac). Una corrección se hace una vez y vale en todas partes.',
      },
      {
        title: 'Las cuentas de las tiendas a tu nombre',
        description:
          'La cuenta de desarrollador de Apple y la cuenta de Google Play se crean a nombre de tu empresa. La aplicación te pertenece en las tiendas, no a mí.',
      },
      {
        title: 'El código y los accesos siguen siendo tuyos',
        description:
          'El código se guarda en un repositorio a tu nombre, con los accesos al servidor. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        title: 'Prueba en tus móviles antes de publicar',
        description:
          'Tu equipo instala una versión de prueba y la usa con casos reales. La aplicación va a las tiendas cuando ha dicho que sí.',
      },
      {
        title: 'Informe escrito',
        description:
          'Qué hace la aplicación, dónde están las cuentas y los accesos, y qué habrá que vigilar, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña o mediana empresa, un equipo sobre el terreno o clientes fieles, y una necesidad real que el móvil resuelve mejor que una web.',
    items: [
      {
        title: 'Un equipo en obra, de ruta o en intervenciones',
        description:
          'Partes de trabajo, fotos, firma del cliente, en el móvil, incluso donde no hay cobertura. Los datos llegan a la oficina cuando vuelve la red.',
      },
      {
        title: 'Un almacén, un stock, códigos de barras',
        description:
          'Escanear un artículo con la cámara o un lector de códigos de barras, contar un stock, preparar un pedido, sin volver a teclearlo por la noche.',
      },
      {
        title: 'A menudo basta una aplicación web',
        description:
          'Si tus usuarios consultan, reservan o rellenan un formulario, una aplicación web que se instala en la pantalla de inicio del móvil hace el trabajo, por menos dinero. Una aplicación de las tiendas se justifica para la cámara y el escaneo, las notificaciones, el trabajo sin conexión o un lector de códigos de barras.',
      },
      {
        title: 'Lo que ya he construido',
        description:
          'GoupixDex, mi programa para revender cartas Pokémon, funciona en la web, en el móvil y en ordenador. También escribí un prototipo de cliente de Reddit multiplataforma con Tauri, Rust y Vue, con una sola base de código.',
        link: { label: 'Ver mis aplicaciones móviles', to: '/es/proyectos/categoria/aplicacion-movil' },
      },
      {
        title: 'El espacio de gestión detrás de la aplicación',
        description:
          'En Izidoor desarrollé un SaaS de reservas adoptado por una treintena de estructuras, con su back-office. En Kodeva escribí tres aplicaciones de gestión que siguen en producción en pymes.',
        link: { label: 'La ficha del proyecto Izidoor', to: '/es/project/izidoor' },
      },
      {
        title: 'Prepara tu proyecto gratis',
        description:
          'La plantilla de pliego de condiciones de aplicación móvil de este sitio, en Word, con un ejemplo relleno, te ayuda a definir las pantallas y las funciones antes de pedir un presupuesto, a mí o a otro.',
        link: {
          label: 'La plantilla de pliego de condiciones',
          to: '/es/herramientas/pliego-de-condiciones/app-movil',
        },
      },
      {
        title: 'No es para: juegos ni aplicaciones para el gran público',
        description:
          'No desarrollo juegos, ni aplicaciones para el gran público que apuntan a cientos de miles de usuarios. Esos proyectos necesitan un equipo, no un freelance solo.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: una idea sin presupuesto, o una copia de la web',
        description:
          'Una idea de startup sin presupuesto, te lo digo con franqueza en la primera opinión. Una aplicación que solo repite tu web no aporta nada a tus clientes, y Apple pide que una aplicación vaya más allá de una web reempaquetada.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo va',
    title: 'Cuatro pasos, de tu mensaje a las tiendas',
    intro: 'Puedes parar después de cada paso. Ves la aplicación en tu móvil antes de que se publique.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me describes quién usará la aplicación y para qué. Te respondo por correo: aplicación web, aplicación de las tiendas o nada, y por dónde empezar.',
      },
      {
        label: 'Definición',
        title: 'Las pantallas y las funciones, por escrito',
        description:
          'Listamos las pantallas, lo que permite cada una, lo que debe funcionar sin conexión, y lo que es esencial o puede esperar. La plantilla gratuita de pliego de condiciones sirve de base.',
      },
      {
        label: 'Presupuesto',
        title: 'Un presupuesto por opciones',
        description:
          'La aplicación de partida, el espacio de gestión, lo que sería un extra: cada línea tiene su precio, y tú eliges.',
      },
      {
        label: 'Publicación',
        title: 'Prueba, tiendas, informe',
        description:
          'Tu equipo prueba la aplicación en sus móviles. La publico en el App Store y Google Play con las cuentas a tu nombre, y recibes un informe escrito.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: '¿Quién puede desarrollar una aplicación móvil para mi pequeña empresa?',
        answer: `Un desarrollador que sepa hacer la aplicación y el espacio de gestión que la acompaña. Soy Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, y lo hago a distancia, en toda Francia, para pymes. Escribo la misma aplicación para la web, el iPhone, Android y el ordenador a partir de una sola base de código. La primera opinión es gratuita, en 48${NBSP}h, por correo, y una aplicación móvil cuesta desde 3.500${NBSP}€, con presupuesto por opciones.`,
      },
      {
        question: '¿Cuánto cuesta una aplicación móvil para una pequeña empresa?',
        answer: `Depende de lo que tenga que hacer, y solo lo sé después de hablarlo contigo. La primera opinión es gratuita. Para que te sitúes, estos son los precios que aparecen en este sitio: desde 3.500${NBSP}€ por una aplicación móvil, de 5.000 a 15.000${NBSP}€ cuando tiene también un espacio de gestión completo, y después de 100 a 300${NBSP}€ al mes de mantenimiento si lo quieres. Las tarifas de las tiendas de Apple y Google se pagan aparte, directamente a ellos. Tu precio está escrito en un presupuesto por opciones, antes de cualquier desarrollo.`,
      },
      {
        question: '¿De verdad necesito una aplicación móvil, o basta una aplicación web?',
        answer:
          'A menudo basta una aplicación web. Se abre en el navegador, se instala en la pantalla de inicio del móvil como una aplicación, no pasa por ninguna tienda y cuesta menos. Una aplicación de las tiendas se justifica cuando hace falta la cámara y el escaneo, las notificaciones, el trabajo sin conexión (obra, ruta de reparto, almacén) o un lector de códigos de barras. Te digo cuál de las dos necesitas en la primera opinión.',
      },
      {
        question: '¿Se puede tener la misma aplicación en iPhone, Android y ordenador sin pagar tres veces?',
        answer:
          'Sí, es mi punto fuerte. Con Tauri escribo una sola base de código que funciona en la web, en iPhone, en Android y en ordenador (Windows, Mac). Pagas un desarrollo en lugar de tres, y una corrección vale en todas partes. GoupixDex, mi programa para revender cartas Pokémon, funciona así en la web, en el móvil y en ordenador.',
      },
      {
        question: '¿Cuánto cuesta publicar en el App Store y en Google Play?',
        answer:
          'Hace falta una cuenta de desarrollador en cada una, que creo contigo a nombre de tu empresa. Según la página oficial de inscripción de Apple (leída el 6 de diciembre de 2026), el programa de desarrolladores cuesta 99 dólares estadounidenses por año de membresía, con precios variables según la región y mostrados en moneda local. Según la ayuda oficial de la consola de Google Play (leída el 6 de diciembre de 2026), el registro cuesta 25 dólares estadounidenses, una sola vez. Estas tarifas se pagan directamente a Apple y a Google, aparte de mi presupuesto.',
      },
      {
        question: '¿Puede Apple rechazar una aplicación que solo repite mi web?',
        answer:
          'Sí, es un riesgo real. Las normas de revisión del App Store (norma 4.2, leídas el 6 de diciembre de 2026) piden que una aplicación ofrezca funciones, contenido e interfaz que vayan más allá de una web reempaquetada. La misma página (norma 5.1.1) exige también que se pueda eliminar la cuenta desde la aplicación cuando se pueden crear cuentas en ella. Por eso no hago aplicaciones que copian tu web: en ese caso, basta una aplicación web.',
      },
      {
        question: '¿Puede funcionar la aplicación sin conexión?',
        answer:
          'Sí, si se prevé desde el principio. La aplicación guarda en el móvil lo necesario para trabajar (fichas, partes, fotos, firmas) y envía los datos a la oficina cuando vuelve la red. Suele ser la verdadera razón para hacer una aplicación de las tiendas en lugar de una aplicación web, para un equipo en obra, de ruta o en un almacén.',
      },
      {
        question: '¿Cómo preparo mi proyecto de aplicación antes de pedir un presupuesto?',
        answer:
          'Escribe quién la va a usar, las pantallas que necesitas y lo que es esencial o puede esperar. La plantilla gratuita de pliego de condiciones de aplicación móvil de este sitio (en Word, con un ejemplo relleno) te guía parte por parte, y el generador de pliegos de condiciones lo redacta en cinco preguntas. El documento es neutro: puedes enviarlo a cualquier proveedor, no solo a mí.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No intervengo in situ: pruebas la aplicación en tus móviles con una versión de prueba.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Crear una aplicación móvil, trabajar sin conexión, software de gestión a medida, reservas online, freelance o agencia: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme la aplicación que necesitas',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo. Te digo primero si de verdad necesitas una aplicación móvil, después un presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    button: 'Pedir una primera opinión',
  },
  mobileContactBar: {
    text: '¿Una aplicación móvil que crear?',
    buttonLabel: 'Pedir una primera opinión',
  },
}
