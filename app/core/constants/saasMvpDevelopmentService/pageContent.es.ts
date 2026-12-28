import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: the pricing pages of Stripe, Bubble and Lovable and the Bubble FAQ (see `SAAS_MVP_DEVELOPMENT_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, mobile app, AI app takeover and maintenance pages of the site, the market medians from its custom software price barometer.
export const SAAS_MVP_DEVELOPMENT_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede crear mi SaaS o mi MVP, y a qué precio?',
    description: `Léo Guillaume (Dibodev), freelance, desarrolla la primera versión de tu SaaS o aplicación, de 5.000 a 15.000${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Desarrollo de un SaaS o de la primera versión de una aplicación (MVP): cuentas, suscripciones, pago en línea y espacio de administración',
  },
  breadcrumbLabel: 'Desarrollo de SaaS y MVP',
  shareImage: {
    titleLines: ['Tu SaaS o tu MVP', 'una primera versión para vender'],
    highlight: 'una primera versión para vender',
    subtitle: 'Cuentas, suscripciones, pago en línea, administración',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede crear mi SaaS o la primera versión de mi aplicación (MVP)? Léo Guillaume, de 5.000 a 15.000 €, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede crear ',
    titleHighlight1: 'mi SaaS o mi MVP',
    titlePart2: '?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Desarrollo la primera versión de tu producto en línea: pequeña, vendible y lista para crecer.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo. Una primera versión cuesta de 5.000 a 15.000${NBSP}€, con presupuesto por opciones.`,
    ctaText: 'Describir mi proyecto',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'El código y las cuentas a tu nombre',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de lo que tenga que hacer la primera versión',
    intro:
      'Un solo recorrido bien hecho no es el mismo trabajo que una plataforma con tres tipos de usuarios. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices a quién se dirige el producto, qué problema resuelve y en qué punto estás. En 48${NBSP}h te digo por correo qué pondría en la primera versión, qué dejaría para más tarde, si basta una herramienta sin código para probar, y un orden de precio. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Primera versión a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'La aplicación web de tus clientes y tu espacio de administración: cuentas, recorrido principal, pago si el producto se vende en línea. Es mi horquilla para una aplicación a medida, más para una plataforma completa. El precio se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'La oferta de software a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Continuar un prototipo hecho con una IA',
        price: `De 2.500 a 6.000${NBSP}€ sin IVA`,
        description: `Ya tienes un comienzo hecho con Lovable, Bolt o Cursor: corrijo lo que bloquea y lo pongo en producción, si el código merece conservarse. Solo la puesta en seguridad cuesta de 900 a 1.500${NBSP}€.`,
        isHighlighted: false,
        link: { label: 'La oferta para recuperar una aplicación IA', to: '/es/recuperar-aplicacion-lovable-bolt' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Las funciones nuevas se presupuestan aparte. El producto sigue siendo tuyo, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      'Lo que hace subir el precio: varios tipos de usuarios con permisos distintos, suscripciones con varios planes, la importación de datos existentes, una conexión con otros programas, una aplicación publicada en Apple y Google.',
      `Una aplicación web se abre en el ordenador y en el móvil, y suele bastar para empezar. Si necesitas una aplicación móvil en las tiendas, el precio orientativo de esta web es desde 3.500${NBSP}€ para pantallas y funciones bien delimitadas, y de 5.000 a 15.000${NBSP}€ con un espacio de gestión completo.`,
      'Los servicios que pagas directamente no están incluidos: comisiones de pago, tarifas de las tiendas, envío masivo de correos o modelo de IA, según el producto.',
      'Son precios orientativos, no un presupuesto: el precio de tu primera versión está escrito en el presupuesto por opciones. Intervención a distancia, en toda Francia.',
      'Precios sin IVA (20 % en Francia).',
    ],
    ctaLabel: 'Describir mi proyecto',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero mi pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que contiene una primera versión',
    title: 'Pocas funciones, pero un producto que se puede vender',
    intro:
      'Un MVP es la versión más pequeña que le sirve a un cliente de verdad. Coges solo lo que te sirve, y cada parte tiene su precio en el presupuesto.',
    items: [
      {
        title: 'Un recorrido principal, terminado del todo',
        description:
          'La razón por la que te pagarán, de la primera pantalla al resultado. Lo demás espera a que lo pidan usuarios reales.',
      },
      {
        title: 'Las cuentas y los datos separados',
        description:
          'Registro, acceso, contraseña olvidada, invitaciones a un equipo. Cada cliente ve solo sus propios datos, y se comprueba antes de la apertura.',
      },
      {
        title: 'El pago y las suscripciones',
        description:
          'Pago único o suscripción con Stripe, en una cuenta abierta a tu nombre. El dinero de tus clientes te llega a ti, no pasa por mí.',
      },
      {
        title: 'Tu espacio de administración',
        description:
          'Tus clientes, sus suscripciones, sus solicitudes y algunas cifras útiles. Llevas el día a día sin desarrollador.',
      },
      {
        title: 'Una base lista para crecer',
        description:
          'Un código escrito para durar, no un borrador para tirar. Cuando el producto encuentra a sus clientes, se añaden las funciones una a una en vez de rehacerlo todo.',
      },
      {
        title: 'El código y los accesos son tuyos',
        description:
          'El código está en un repositorio a tu nombre, con los accesos al servidor. Puedes contratar a un equipo o cambiar de desarrollador cuando quieras, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Un emprendedor, una empresa joven o una pyme que quiere poner un producto en línea en manos de clientes reales, con un presupuesto para construirlo.',
    items: [
      {
        title: 'Conoces un oficio y su problema',
        description:
          'Sabes lo que hace perder tiempo a la gente de tu sector, y ningún programa lo resuelve bien. Tú aportas el oficio, yo aporto el producto.',
      },
      {
        title: 'Tu pyme quiere vender su herramienta interna',
        description:
          'Un archivo o un programa propio funciona en tu empresa, y otras lo querrían. Hacen falta cuentas separadas, un pago y una administración para convertirlo en un servicio de verdad.',
      },
      {
        title: 'Tu prototipo gusta, pero no aguanta',
        description:
          'Hecho con Lovable, Bolt o Cursor, convenció a tus primeros usuarios, y cada corrección rompe otra cosa. Te digo qué se conserva y qué se rehace.',
        link: { label: 'Recuperar mi aplicación', to: '/es/recuperar-aplicacion-lovable-bolt' },
      },
      {
        title: 'SaaS que ya he construido',
        description:
          'En Izidoor desarrollé un SaaS de reservas para el deporte y el ocio, adoptado por una treintena de organizaciones: calendario, facturación, gestión de equipos, pago con Stripe con anticipos y reembolsos. También construí DevLeadHunter, un SaaS que prepara webs de demostración para artesanos y las pone en línea en cuanto se pagan.',
        link: { label: 'La ficha del proyecto Izidoor', to: '/es/project/izidoor' },
      },
      {
        title: 'Una herramienta sin código a veces basta para probar',
        description: `Si todavía no sabes si alguien pagará, empieza con una página, un formulario y una herramienta como Bubble o Lovable. Según sus páginas de precios leídas el 28 de diciembre de 2026, Bubble pone una aplicación en línea desde 32 dólares al mes, con pago anual, y el plan Pro de Lovable cuesta 25${NBSP}€ al mes. Te lo diré antes que venderte un desarrollo demasiado pronto.`,
      },
      {
        title: 'Preparar tu proyecto gratis',
        description:
          'El generador de pliego de condiciones hace cinco preguntas y redacta el documento, en Word o en PDF. Es neutro, puedes enviarlo a cualquier proveedor.',
        link: { label: 'El generador de pliego de condiciones', to: '/es/herramientas/pliego-de-condiciones' },
      },
      {
        title: 'No es para: un pago en participaciones o por resultados',
        description:
          'Es un servicio que se paga según presupuesto. No trabajo a cambio de participaciones de la empresa ni de un porcentaje de las ventas futuras. A cambio, el producto y el código son totalmente tuyos.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: los juegos y el público masivo',
        description:
          'No acepto proyectos de juegos ni aplicaciones que apunten desde el principio a cientos de miles de usuarios. Esos proyectos piden un equipo, no un freelance solo.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Seis pasos, de tu idea a los primeros clientes',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me describes el producto, sus clientes y lo que ya existe. Te respondo por correo: herramienta del mercado, herramienta sin código o desarrollo, con un orden de precio.',
      },
      {
        label: 'Selección',
        title: 'Lo que puede esperar, por escrito',
        description:
          'Hacemos la lista de las pantallas y las reglas, y nos quedamos con lo necesario para que un primer cliente pague. Lo demás va a una lista para más tarde.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Primero la primera versión, después las opciones. El precio y el plazo están escritos en el presupuesto, antes de la primera línea de código.',
      },
      {
        label: 'Construcción',
        title: 'Una parte tras otra',
        description:
          'Te enseño cada parte en cuanto funciona, y la pruebas. Una idea nueva por el camino se presupuesta aparte, y luego decides.',
      },
      {
        label: 'Prueba',
        title: 'Primero unos cuantos usuarios reales',
        description:
          'Un grupo pequeño usa el producto, y se comprueban los recorridos sensibles, incluidos el acceso y el pago. Lo que molesta se corrige antes de la apertura.',
      },
      {
        label: 'Apertura',
        title: 'En línea, y lo siguiente según tus clientes',
        description:
          'Recibes un informe escrito: dónde están el código, los accesos y las copias de seguridad. La versión siguiente se decide según lo que tus clientes hacen de verdad.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: '¿Quién puede desarrollar mi SaaS o la primera versión de mi aplicación (MVP), y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, desarrolla SaaS y primeras versiones de aplicaciones, a distancia, en toda Francia: cuentas, recorrido principal, pago en línea y espacio de administración. Una primera versión a medida cuesta de 5.000 a 15.000${NBSP}€, más para una plataforma completa, y el mantenimiento de 100 a 300${NBSP}€ al mes si lo quieres. Llevar un prototipo hecho con una IA hasta la producción cuesta de 2.500 a 6.000${NBSP}€. La primera opinión es gratuita, en 48${NBSP}h, por correo, y después recibes un presupuesto por opciones.`,
      },
      {
        question: '¿Qué hay que poner en una primera versión, y qué hay que dejar fuera?',
        answer:
          'Pon lo que presta el servicio por el que te pagarán, el acceso, y una forma de cobrar si vendes en línea. Deja para más tarde las estadísticas detalladas, los ajustes que nadie ha pedido, el segundo idioma y la aplicación en las tiendas, salvo que el producto no tenga sentido sin ella. Una pregunta ayuda a elegir: sin esta función, ¿un primer cliente pagaría igualmente? Si la respuesta es sí, puede esperar.',
      },
      {
        question: '¿Qué hace subir el precio de un SaaS?',
        answer: `El número de roles distintos, las reglas de cálculo, los planes de suscripción, las conexiones con otros programas, la importación de datos y una aplicación móvil además de la web. El barómetro de esta web, hecho con los precios publicados por 14 proveedores franceses y recogidos el 11 de octubre de 2026, da medianas de 5.000 a 12.500${NBSP}€ para una herramienta sencilla o un MVP, de 13.500 a 50.000${NBSP}€ para una aplicación de gestión completa, y de 50.000 a 150.000${NBSP}€ para una plataforma. Por eso propongo empezar en pequeño. El detalle está en la página del precio de un software a medida.`,
      },
      {
        question: 'Bubble, Lovable o un desarrollador: ¿por dónde empezar?',
        answer:
          'Para comprobar que una idea interesa a alguien, una herramienta sin código o una IA suele bastar, y cuesta mucho menos que un desarrollo. Mira solo cómo podrás salir de ella: las preguntas frecuentes de Bubble (leídas el 28 de diciembre de 2026) indican que tus datos se exportan en CSV, pero que no hay un código clásico que exportar. Con Lovable, el código se puede enviar a GitHub y un desarrollador puede continuarlo. Un desarrollo se justifica cuando hay clientes que pagan, cuando sus datos deben estar bien protegidos o cuando tus reglas ya no caben en la herramienta.',
      },
      {
        question: '¿Cuánto cuestan el pago en línea y las suscripciones?',
        answer: `Pagas la comisión directamente al servicio de pago. Según la página de precios de Stripe para Francia (leída el 28 de diciembre de 2026), es un 1,5${NBSP}% + 0,25${NBSP}€ por pago con una tarjeta estándar del Espacio Económico Europeo, más un 0,7${NBSP}% del volumen de suscripciones con su herramienta de suscripción, sin gastos de alta. Para una suscripción de 30${NBSP}€, son unos 0,91${NBSP}€. La cuenta de Stripe se abre a tu nombre.`,
      },
      {
        question: '¿Aceptas cobrar en participaciones de la empresa o por resultados?',
        answer:
          'No. Es un servicio que se paga según presupuesto, como con todos mis clientes, y eso vale también para una idea muy buena. La ventaja para ti es sencilla: conservas todas tus participaciones, el código es tuyo y decides tú solo lo que viene después. Si por ahora falta el presupuesto, te digo en la primera opinión gratuita lo que puedes probar sin desarrollador.',
      },
      {
        question: '¿Cuánto tiempo hace falta para una primera versión?',
        answer:
          'El plazo está escrito en el presupuesto, junto al precio: depende del número de pantallas, de reglas y de conexiones con otros programas. Ves cada parte en cuanto funciona, sin esperar al final. Lo que más acorta un proyecto es una lista de funciones corta y respuestas rápidas por tu parte.',
      },
      {
        question: '¿Qué pasa si el producto funciona y quiero contratar a un equipo?',
        answer:
          'Ese es el objetivo, y nada te retiene. El código está en un repositorio a tu nombre, igual que las cuentas del alojamiento y del pago, y el informe escrito explica dónde está cada cosa. Un desarrollador que contrates puede continuar. Yo también puedo seguir contigo, versión tras versión, cada una con su presupuesto.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Límites del desarrollo sin código, prototipo hecho con una IA, coste de Lovable, precio de un software a medida: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu producto',
    description: `A quién se dirige, qué problema resuelve y lo que ya existe. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mi proyecto',
  },
  mobileContactBar: {
    text: '¿Un SaaS o un MVP que crear?',
    buttonLabel: 'Describir mi proyecto',
  },
}
