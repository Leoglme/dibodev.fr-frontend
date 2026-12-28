import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: Service Public and Urssaf pages on the benefits given by a CSE, and the public pages of Leeto, UniCSE, HappyPal and Pluxee (see `WORKS_COUNCIL_APP_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, mobile app, software integration and maintenance pages of the site.
export const WORKS_COUNCIL_APP_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede crear una aplicación para nuestro CSE en Francia?',
    description: `Información, inscripciones y reservas de tu CSE francés en el móvil: Léo Guillaume (Dibodev) crea la aplicación, de 5.000 a 15.000${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Aplicación a medida para un comité social y económico (CSE) francés: información, ventajas, inscripciones, reservas y solicitudes de reembolso de los empleados',
  },
  breadcrumbLabel: 'Aplicación para un CSE',
  shareImage: {
    titleLines: ['Tu comité (CSE)', 'en una sola aplicación'],
    highlight: 'en una sola aplicación',
    subtitle: 'Información, inscripciones, reservas, enlace a tu plataforma de entradas',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede crear una aplicación para nuestro CSE: entradas, ventajas e información para los empleados? Léo Guillaume la crea, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede crear ',
    titleHighlight1: 'una aplicación para nuestro CSE',
    titlePart2: ' y sus empleados?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Creo la aplicación de tu comité social y económico (CSE) francés: información, inscripciones, reembolsos y reservas en un solo sitio, en el móvil de los empleados. Tu plataforma de entradas actual puede quedarse. A distancia, en toda Francia.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo. Una aplicación a medida cuesta de 5.000 a 15.000${NBSP}€, con presupuesto por opciones.`,
    ctaText: 'Describir nuestro CSE',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Tu plataforma de entradas puede quedarse',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de lo que los empleados tengan que hacer en ella',
    intro:
      'Mostrar información y recoger inscripciones no es el mismo trabajo que calcular ayudas y llevar un calendario de alquiler. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices cuántos empleados hay, qué ofrece el comité y qué herramienta tienes ya. En 48${NBSP}h te digo por correo si basta una plataforma del mercado, qué habría que construir si no, y un orden de precio. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Aplicación a medida para el CSE',
        price: `De 5.000 a 15.000${NBSP}€`,
        description:
          'La aplicación de los empleados y el espacio de gestión de los representantes: información, inscripciones, solicitudes, reservas, permisos de acceso y exportaciones. El precio depende del número de pantallas y de reglas, y se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Complemento a tu plataforma',
        price: `De 2.500 a 7.000${NBSP}€`,
        description:
          'Tu plataforma hace lo esencial y falta una sola cosa, por ejemplo el calendario del alojamiento de vacaciones: una pequeña herramienta a medida al lado, conectada a ella si lo permite, pagada una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Las evoluciones más importantes se presupuestan aparte. La aplicación sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      `Una aplicación web que se instala en la pantalla de inicio del móvil suele bastar. Si necesitas una aplicación publicada en Apple y Google, el precio orientativo de esta web es desde 3.500${NBSP}€ para pantallas y funciones bien delimitadas, y de 5.000 a 15.000${NBSP}€ con un espacio de gestión completo. Las tarifas de las tiendas se pagan aparte, directamente a ellas.`,
      'La suscripción a una plataforma de entradas no está incluida: la pagas a la plataforma, si conservas una.',
      'Son precios orientativos, no un presupuesto: el precio de tu aplicación está escrito en el presupuesto por opciones.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir nuestro CSE',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero nuestro pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que hace la aplicación',
    title: 'Un solo sitio para los empleados, otro para los representantes',
    intro: 'Coges solo lo que te sirve. Cada parte tiene su línea y su precio en el presupuesto.',
    items: [
      {
        title: 'La información del comité',
        description:
          'Noticias, actas, horarios de atención, contactos de los representantes, documentos para descargar. Publicáis vosotros mismos, sin desarrollador, y cada empleado lee lo mismo en su móvil.',
      },
      {
        title: 'Las inscripciones a las actividades',
        description:
          'Fiesta de Navidad, excursión, viaje, clase de deporte: número de plazas, fecha límite, lista de espera, acompañantes. Los representantes ven la lista al día y la exportan.',
      },
      {
        title: 'La reserva de vuestros bienes',
        description:
          'Alojamiento de vacaciones, material prestado, sala: un calendario, solicitudes, vuestras reglas de prioridad por escrito, y nunca más dos familias en la misma semana.',
      },
      {
        title: 'Vuestras ayudas, calculadas según vuestras reglas',
        description:
          'Importe según el «quotient familial» (la medida francesa de los ingresos del hogar), límite por empleado, saldo restante: la aplicación aplica las reglas votadas por el comité y muestra a cada empleado lo que le queda.',
      },
      {
        title: 'Las solicitudes de reembolso, con seguimiento',
        description:
          'El empleado envía una foto de su factura, un representante la acepta o la rechaza con un motivo, y todos ven en qué punto está la solicitud. La exportación va después a quien lleva vuestras cuentas.',
      },
      {
        title: 'Los datos y el código son vuestros',
        description:
          'Los datos de los empleados se quedan en un servidor en Francia o en Europa, y el comité sigue siendo responsable de ellos. El código está en un repositorio a vuestro nombre, y podéis cambiar de desarrollador cuando queráis, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Los representantes de un CSE en Francia cuya información, inscripciones y ayudas pasan por carteles, correos y hojas de cálculo, o cuya plataforma deja un hueco concreto.',
    items: [
      {
        title: 'Los empleados no saben lo que ofrece el comité',
        description:
          'Un cartel junto a la máquina de café, un correo que el taller no lee, una carpeta compartida que nadie abre. La aplicación se consulta en el móvil, incluso sin correo profesional.',
      },
      {
        title: 'El comité posee o alquila bienes',
        description:
          'Una casa móvil, un piso, un remolque, bicicletas: el calendario está en un archivo, y el representante que lo conoce pasa las tardes respondiendo. Ahí es donde más sirve el desarrollo a medida.',
      },
      {
        title: 'Vuestras reglas no caben en la plataforma',
        description:
          'Las plataformas ya saben configurar muchas cosas: UniCSE, por ejemplo, indica que los importes pueden variar según el «quotient familial» (página leída el 28 de diciembre de 2026). Pregunta primero a la tuya. Si un cálculo o un caso particular de vuestro comité no cabe, lo construyo.',
      },
      {
        title: 'Conserváis vuestra plataforma de entradas',
        description:
          'La aplicación se convierte en la puerta de entrada: un botón lleva a las entradas, el resto se hace allí mismo. Ir más lejos, con un acceso único o los saldos recuperados, depende de lo que permita la plataforma; lo compruebo antes del presupuesto.',
      },
      {
        title: 'Todavía tenéis una condición de antigüedad',
        description:
          'Según Service Public y la Urssaf, dos fuentes oficiales francesas (páginas leídas el 28 de diciembre de 2026), un CSE ya no puede reservar sus actividades sociales y culturales a los empleados con cierta antigüedad, y el plazo para adaptarse terminaba el 31 de diciembre de 2026. Por eso no programo esa regla, aunque vuestro antiguo archivo la aplique.',
      },
      {
        title: 'Preparar el proyecto antes de una reunión del comité',
        description:
          'La plantilla gratuita de pliego de condiciones de aplicación móvil, en Word, os ayuda a fijar las pantallas y las reglas entre representantes. Podéis enviarla a cualquier proveedor.',
        link: {
          label: 'La plantilla de pliego de condiciones',
          to: '/es/herramientas/pliego-de-condiciones/app-movil',
        },
      },
      {
        title: 'No es para: las entradas a precio negociado',
        description:
          'Una aplicación a medida no aporta ningún catálogo de entradas con descuento. Si es vuestra única necesidad, elegid una plataforma del mercado: Leeto anuncia más de 500.000 ofertas, Pluxee 60.000 eventos, y HappyPal o UniCSE añaden noticias e inscripciones. Sus precios se dan con presupuesto o propuesta, sin importe publicado (páginas leídas el 28 de diciembre de 2026).',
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
    title: 'Seis pasos, de tu mensaje a la aplicación de los empleados',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me describes vuestro comité, lo que ofrece y lo que os quita tiempo. Te respondo por correo: plataforma del mercado, complemento o aplicación a medida, con un orden de precio.',
      },
      {
        label: 'Vuestras reglas',
        title: 'Por escrito',
        description:
          'Quién tiene derecho a qué, con qué límite, quién valida, cómo se decide entre dos solicitudes para la misma semana. Revisáis la lista entre representantes y la validáis antes de la primera línea de código.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Primero la información y las inscripciones, después las reservas o los reembolsos: tú eliges, y tienes un documento claro para someterlo al voto del comité.',
      },
      {
        label: 'Construcción',
        title: 'Una parte tras otra',
        description:
          'Te enseño cada parte en cuanto funciona, en vuestros propios móviles. Los cálculos de ayudas se comprueban con casos reales que conocéis.',
      },
      {
        label: 'Prueba',
        title: 'Primero un grupo pequeño de empleados',
        description:
          'Unos cuantos empleados de distintos departamentos la usan para una actividad real. Lo que molesta se corrige antes de abrir la aplicación a todos.',
      },
      {
        label: 'Apertura',
        title: 'Todos los empleados, y unos representantes autónomos',
        description:
          'Recibes un informe escrito: cómo publicar, cómo añadir o quitar a un empleado, cómo pasar el relevo a los próximos representantes, dónde están las copias de seguridad.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede crear una aplicación para nuestro comité de empresa (CSE): entradas, ventajas e información para los empleados?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, crea aplicaciones a medida para los comités sociales y económicos (CSE) franceses, a distancia, en toda Francia: información, inscripciones a las actividades, ayudas según vuestras reglas, solicitudes de reembolso, reserva de los bienes del comité. Para las entradas a precio negociado, conserváis una plataforma del mercado y la aplicación lleva a ella. Una aplicación a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas, un complemento a una plataforma ya instalada de 2.500 a 7.000${NBSP}€, y el mantenimiento de 100 a 300${NBSP}€ al mes si lo quieres. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿Aplicación a medida para el CSE o plataforma del mercado?',
        answer:
          'Si buscáis sobre todo entradas y vales con descuento, elegid una plataforma: ha negociado un catálogo, algo que un desarrollador no puede hacer. Muchas ofrecen también noticias, inscripciones y reembolsos. El desarrollo a medida se justifica cuando una necesidad concreta no cabe: la reserva de un alojamiento o de material del comité, un cálculo de ayuda particular, o una sola puerta de entrada a varias herramientas. Se pueden conservar las dos. Te digo qué camino elegiría yo desde la primera opinión, aunque sea una plataforma.',
      },
      {
        question: '¿Cuánto cuesta una aplicación para un CSE?',
        answer: `A medida, con Léo Guillaume (Dibodev), de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas, pagados una sola vez, o de 2.500 a 7.000${NBSP}€ para un complemento a la plataforma que ya tienes, y después de 100 a 300${NBSP}€ al mes de mantenimiento si lo quieres. En cuanto a las plataformas, las páginas leídas el 28 de diciembre de 2026 no publican ningún importe: Leeto calcula su precio con presupuesto según la plantilla y la oferta elegida, UniCSE habla de una suscripción según el tamaño del comité y los módulos, HappyPal y Pluxee proponen pedir un presupuesto. Pídeles un precio para vuestra plantilla y compara a varios años.`,
      },
      {
        question: '¿Podemos conservar nuestra plataforma de entradas y tener una sola aplicación?',
        answer:
          'Sí, y suele ser la mejor solución. La aplicación del comité reúne la información, las inscripciones y las solicitudes, y un botón abre la plataforma de entradas. Según la plataforma, el empleado quizá tenga que identificarse allí aparte: un acceso único o la recuperación de los saldos solo es posible si ella lo prevé. Lo pregunto antes del presupuesto, no después.',
      },
      {
        question: '¿La aplicación puede calcular las ayudas según los ingresos del hogar o la antigüedad?',
        answer:
          'Según los ingresos del hogar, sí. La Urssaf (página leída el 28 de diciembre de 2026) admite que el importe varíe según criterios sociales objetivos y fijados de antemano, como el «quotient familial» o la renta fiscal de referencia, sin privar a algunos empleados de la ventaja, y esos criterios deben ser conocidos por todos. Según la antigüedad, no: Service Public indica que no se puede prever ninguna condición de antigüedad para estas actividades, con adaptación a más tardar el 31 de diciembre de 2026. El comité vota sus reglas y sigue siendo responsable de ellas; la aplicación las aplica. Si dudas de una regla, pregunta a la Urssaf o a tu asesor habitual.',
      },
      {
        question: '¿Dónde se guardan los datos de los empleados?',
        answer:
          'En un servidor en Francia o en Europa, elegido contigo, y el comité sigue siendo responsable de ellos. Al empleado solo se le pide lo que hace falta: si basta un tramo de ingresos para calcular una ayuda, la aplicación no necesita guardar la notificación de impuestos. Los accesos de los representantes se limitan a su papel, y exportas los datos cuando quieras.',
      },
      {
        question: '¿Qué pasa cuando cambian los representantes?',
        answer:
          'La aplicación no depende de una persona. Los accesos de los antiguos representantes se retiran, los de los nuevos se añaden desde el espacio de gestión, y los calendarios, las solicitudes y el historial se quedan en su sitio. El informe escrito explica cómo funciona todo, y el código sigue en un repositorio a nombre del comité.',
      },
      {
        question: '¿Hay que pasar por la App Store y Google Play?',
        answer:
          'No necesariamente. Una aplicación web se abre con un enlace o un código QR colgado en la sala de descanso, y se instala en la pantalla de inicio del móvil. Basta para leer, inscribirse, reservar y enviar la foto de una factura. Si quieres una aplicación en las tiendas, la presupuesto aparte, con las cuentas de Apple y Google abiertas a vuestro nombre.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Programa del mercado o a medida, reserva en línea, aplicación móvil, precio de una herramienta: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme vuestro CSE',
    description: `Cuántos empleados, lo que ofrecéis, la herramienta que ya tenéis y lo que falta. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir nuestro CSE',
  },
  mobileContactBar: {
    text: '¿Una aplicación para vuestro CSE?',
    buttonLabel: 'Describir nuestro CSE',
  },
}
