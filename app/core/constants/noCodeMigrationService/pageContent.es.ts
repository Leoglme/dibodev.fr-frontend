import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: the pricing pages and official help pages of Airtable, Bubble, Glide, Softr and Notion (see `NO_CODE_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const NO_CODE_MIGRATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede reemplazar Airtable o Bubble, y a qué precio?',
    description: `¿Airtable, Bubble o Glide se te queda corto? Léo Guillaume (Dibodev) lo convierte en una aplicación a medida, de 5.000 a 15.000${NBSP}€. Primera opinión gratis.`,
    serviceName:
      'Sustitución de una herramienta sin código (Airtable, Notion, Bubble, Glide, Softr) por una aplicación a medida, con traspaso de los datos',
  },
  breadcrumbLabel: 'Reemplazar Airtable o Bubble',
  shareImage: {
    titleLines: ['¿Airtable o Bubble se queda corto?', 'Construyo lo que viene después'],
    highlight: 'Construyo lo que viene después',
    subtitle: 'Tus datos traspasados, el código y el alojamiento a tu nombre',
    badge: 'Primera opinión gratis en 48 h',
    alt: 'Nuestra herramienta de Airtable, Bubble o Glide llega a su límite: ¿quién puede reemplazarla? Léo Guillaume la convierte en una aplicación a medida, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Reemplazar ',
    titleHighlight1: 'tu herramienta Airtable o Bubble',
    titlePart2: '',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Cuando una herramienta sin código (Airtable, Notion, Bubble, Glide, Softr) llega a su límite, la completo o la reemplazo por una aplicación a medida, con tus datos.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo, aunque la respuesta sea conservar tu herramienta. Una aplicación a medida cuesta de 5.000 a 15.000${NBSP}€, con presupuesto por opciones.`,
    ctaText: 'Describir nuestra herramienta',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Tus datos traspasados y comprobados',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'Completar tu herramienta, o reemplazarla',
    intro:
      'Hay dos caminos: conservar la herramienta y conectarle lo que le falta, o reemplazarla. La primera opinión es gratuita y te dice cuál elegiría yo. Después recibes un presupuesto por opciones. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices qué hace tu herramienta, cuántas personas la usan y dónde se atasca. Bastan unas capturas de pantalla. En 48${NBSP}h te digo por correo si hay que conservarla, completarla o reemplazarla, con un orden de precio. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Aplicación a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Reemplaza la herramienta: tus datos, las pantallas que usas de verdad, tus reglas, permisos por persona. Es el precio de la mayoría de las herramientas de pequeñas empresas. Depende del número de pantallas y de reglas, y se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'Los precios de mercado del software a medida', to: '/es/precio-software-a-medida' },
      },
      {
        title: 'Complemento conectado a tu herramienta',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description:
          'Tu herramienta hace lo esencial y falta una sola cosa: un enlace con tu facturación, un cálculo, un documento que generar, una pantalla para tus clientes. Conservas la herramienta, y el complemento se paga una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Las evoluciones más importantes se presupuestan aparte. La aplicación sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      'Con un complemento, sigues pagando la suscripción de tu herramienta a su proveedor. Con una aplicación a medida, esa suscripción termina cuando la cancelas.',
      'Lo que sube el precio: varios tipos de usuarios con permisos distintos, muchas automatizaciones que rehacer, datos desordenados, varios programas que conectar.',
      'Son precios orientativos, no un presupuesto: el precio de tu aplicación está escrito en el presupuesto por opciones. Intervención a distancia, en toda Francia.',
      'Precios sin IVA (20 % en Francia).',
    ],
    ctaLabel: 'Describir nuestra herramienta',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero nuestro pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que tienes al final',
    title: 'Lo que la herramienta ya hace bien, sin lo que te bloquea',
    intro: 'Tu herramienta actual es el mejor pliego de condiciones: muestra lo que necesitas. Parto de ella.',
    items: [
      {
        title: 'Tus datos traspasados y luego comparados',
        description:
          'Tablas, enlaces entre las fichas y archivos adjuntos. El traspaso se hace primero en una copia, y comparamos las cifras antes y después, tabla por tabla.',
      },
      {
        title: 'Permisos según el papel de cada uno',
        description:
          'Un empleado ve sus expedientes, un voluntario su calendario, un cliente los suyos, la dirección todo. Cada permiso se escribe contigo y se prueba antes de la apertura.',
      },
      {
        title: 'Un enlace con tus otros programas',
        description:
          'Facturación, contabilidad, agenda, envío de correos: la aplicación intercambia datos con ellos cuando lo permiten. Lo compruebo antes del presupuesto.',
      },
      {
        title: 'Tus automatizaciones, rehechas y explicadas',
        description:
          'Un correo que sale, un estado que cambia, una alerta: hago la lista de lo que funciona hoy, conservas lo que sirve, y cada regla se escribe con palabras sencillas.',
      },
      {
        title: 'Se acabó el precio por usuario o por fila',
        description:
          'Añadir a un compañero o miles de fichas no cambia tu suscripción: no la hay. Queda el alojamiento, incluido en el mantenimiento si lo contratas.',
      },
      {
        title: 'El código, los datos y el alojamiento a tu nombre',
        description:
          'El código está en un repositorio a tu nombre, el alojamiento está a tu nombre, y los datos se exportan cuando quieras. Puedes cambiar de desarrollador, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Quedarse o irse',
    title: 'Cuándo conservar tu herramienta, y cuándo dejarla',
    intro:
      'Una pequeña empresa o una asociación que montó ella misma su herramienta, la usa todos los días y ahora choca con un límite.',
    items: [
      {
        title: 'El precio sube con el equipo',
        description:
          'Airtable cobra por cada persona que puede modificar o comentar: 20 dólares al mes en el plan Team, con pago anual (página leída el 28 de diciembre de 2026). Con diez personas, son 2.400 dólares al año. Quienes solo leen no se cobran: empieza por hacer esa selección.',
      },
      {
        title: 'Te acercas al número máximo de filas',
        description:
          'Una base de Airtable está limitada a 1.000 filas en el plan gratuito, 50.000 en Team y 125.000 en Business, sumando todas las tablas. En Glide, las tablas clásicas llegan a 25.000 filas en total, y las «Big Tables» hasta 10 millones, con cálculos más limitados (páginas leídas el 28 de diciembre de 2026).',
      },
      {
        title: 'La factura depende de la actividad de la aplicación',
        description:
          'Bubble cuenta el trabajo de sus servidores en unidades de carga: 175.000 al mes en el plan Starter, a 32 dólares al mes con pago anual, 250.000 en Growth, a 119 dólares. Por encima, pagas un suplemento, o la aplicación queda fuera de línea si has desactivado ese suplemento (páginas leídas el 28 de diciembre de 2026).',
      },
      {
        title: 'Los permisos de acceso son demasiado simples',
        description:
          'Cada uno ve demasiado, o puede borrar la ficha de otro. Mira primero el plan superior: en Softr, limitar quién puede modificar, borrar o añadir una fila empieza en el plan Business, a 329 dólares al mes con pago anual (página leída el 28 de diciembre de 2026).',
      },
      {
        title: 'Va lenta, o un programa no se conecta',
        description:
          'Pantallas que tardan en abrirse, un cálculo resuelto a base de tres tablas, cifras copiadas a mano en la facturación. A veces basta con una base mejor ordenada o un complemento. Es lo primero que miro.',
      },
      {
        title: 'Tu herramienta se hizo con una IA',
        description:
          'Con Lovable, Bolt o Cursor, existe un código de verdad que a menudo se puede conservar y corregir. No es el mismo trabajo, ni el mismo precio.',
        link: { label: 'La oferta de recuperación de aplicaciones IA', to: '/es/recuperar-aplicacion-lovable-bolt' },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'Stockpme, un programa de gestión de stock con etiquetas QR. Gest-Time, el seguimiento de las horas por obra. Una aplicación de autoescuela con el calendario de las clases y las horas restantes. E Izidoor, una plataforma de reservas para el deporte y el ocio, en la que trabajé.',
        link: { label: 'Ver los proyectos realizados', to: '/es/proyectos' },
      },
      {
        title: 'Conserva tu herramienta: hace su trabajo',
        description:
          'Pocos usuarios, datos lejos del límite, reglas sencillas, y alguien en tu equipo que sabe modificarla. En ese caso, quédate. Lo mismo si tu forma de trabajar todavía cambia cada mes: una herramienta sin código se modifica más rápido.',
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
    title: 'Seis pasos, de tu herramienta sin código a tu aplicación',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me enseñas tu herramienta con unas capturas de pantalla y me dices qué te bloquea. Te respondo por correo: conservarla, completarla o reemplazarla, con un orden de precio.',
      },
      {
        label: 'Inventario',
        title: 'Lo que sirve, lo que ya no sirve',
        description:
          'Tablas, pantallas, automatizaciones, cuentas y permisos, repasados contigo. Conservamos lo que se usa cada semana. El resto queda anotado, no se rehace.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Lo imprescindible para dejar la herramienta, lo que puede esperar, lo que sería un extra: tú eliges, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'Una parte tras otra',
        description:
          'Te enseño cada parte en cuanto funciona. Los datos se traspasan primero en una copia, y los cálculos deben dar los mismos resultados que tu herramienta actual.',
      },
      {
        label: 'En paralelo',
        title: 'La antigua y la nueva funcionan juntas',
        description:
          'Una parte del equipo usa la aplicación mientras la antigua herramienta sigue disponible. Lo que falta o molesta se corrige antes del cambio.',
      },
      {
        label: 'Cambio',
        title: 'Un último traspaso, y el informe',
        description:
          'Se traspasan los últimos datos y se archiva la antigua herramienta. Recibes un informe escrito: dónde están el código y las copias de seguridad, cómo añadir a una persona. Solo entonces cancelas la suscripción.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          'Nuestra herramienta de Airtable, Bubble o Glide llega a su límite: ¿quién puede reemplazarla por una aplicación a medida, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, reemplaza las herramientas sin código (Airtable, Notion, Bubble, Glide, Softr) por aplicaciones a medida, a distancia, en toda Francia. Traspasa tus datos, rehace las pantallas y las reglas que sirven, añade permisos por persona, y deja el código, los datos y el alojamiento a tu nombre. Una aplicación a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas, un complemento conectado a la herramienta que conservas de 2.500 a 7.000${NBSP}€, y el mantenimiento de 100 a 300${NBSP}€ al mes si lo quieres. La primera opinión es gratuita, en 48${NBSP}h, por correo.`,
      },
      {
        question: '¿Cuándo es mejor quedarse en Airtable, Notion o Bubble?',
        answer:
          'Cuando la herramienta hace su trabajo. Si la usan pocas personas, si los datos están lejos del límite y si alguien en tu equipo sabe modificarla, consérvala. El precio por sí solo rara vez justifica irse: diez personas en el plan Team de Airtable, a 20 dólares al mes cada una con pago anual, son 2.400 dólares al año (página leída el 28 de diciembre de 2026). Hacen falta varios años de suscripción para alcanzar el precio de una aplicación a medida. Uno se va cuando se suman varios límites, o cuando uno de ellos bloquea la actividad.',
      },
      {
        question: 'Somos una asociación: ¿hay una tarifa reducida antes de cambiarlo todo?',
        answer: `En Airtable, sí. Su página de ayuda (leída el 28 de diciembre de 2026) anuncia un 50${NBSP}% de descuento por usuario en el plan Team con pago mensual, es decir, 12 dólares en lugar de 24, para las organizaciones sin ánimo de lucro que cumplen sus condiciones, también fuera de Estados Unidos, con un justificante de registro. Pídelo primero. Si tu único problema es el precio, puede bastar.`,
      },
      {
        question: '¿Podemos recuperar nuestros datos de Airtable, Bubble, Glide o Notion?',
        answer:
          'Sí, las cuatro exportan sus datos en CSV, un archivo de tabla que cualquier programa sabe leer (páginas leídas el 28 de diciembre de 2026). Cada una tiene sus trampas. Airtable da un archivo por tabla, sin los adjuntos, y sus enlaces caducan al cabo de unas horas. Bubble exporta un tipo de datos cada vez, y nunca las contraseñas: tus usuarios elegirán una nueva. Me ocupo de estos detalles durante el traspaso, y después comparamos las cifras.',
      },
      {
        question: '¿Se puede exportar el código de una aplicación de Bubble?',
        answer:
          'No, no en una forma lista para funcionar en otro sitio. El manual de Bubble (leído el 28 de diciembre de 2026) precisa que tus datos y el diseño de tu aplicación son tuyos, que Bubble conserva el código que la hace funcionar, y que no hay exportación en código listo para usar. Por eso hay que reconstruir la aplicación. Tus pantallas y tus reglas sirven de modelo: ya sabemos lo que funciona, y no rehacemos lo que ya no sirve.',
      },
      {
        question: '¿Podemos conservar Airtable y añadir solo lo que falta?',
        answer: `Sí, y a menudo es el primer camino que conviene mirar. La herramienta se queda, y se le conecta un complemento a medida: un enlace con tu facturación, un documento generado, una pantalla reservada a tus clientes. Cuesta de 2.500 a 7.000${NBSP}€, pagados una sola vez, y sigues pagando la suscripción. Este camino no lo arregla todo: si chocas con el número de filas o con el precio por persona, el complemento solo aplazará la pregunta.`,
      },
      {
        question: '¿Y si después dependemos de ti en lugar del proveedor?',
        answer:
          'Es una buena pregunta para cualquier desarrollador. El código está en un repositorio a tu nombre, el alojamiento está a tu nombre, y los datos se exportan cuando quieras. El informe escrito explica cómo funciona la aplicación. Así, otro desarrollador puede continuarla, y el mantenimiento no es obligatorio.',
      },
      {
        question: '¿Nuestra herramienta se detiene durante el proyecto?',
        answer:
          'No. Sigues trabajando con ella durante la construcción. Después, la antigua herramienta y la aplicación funcionan en paralelo durante un periodo que fijamos juntos, y se traspasan los últimos datos. No canceles la suscripción antes de comprobar que está todo. El plazo está escrito en el presupuesto, junto al precio.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Límites del no-code, programa del mercado o a medida, precio de una herramienta de gestión: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu herramienta',
    description: `Qué hace, cuántas personas la usan y qué te bloquea. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir nuestra herramienta',
  },
  mobileContactBar: {
    text: '¿Tu herramienta sin código se queda corta?',
    buttonLabel: 'Describir la herramienta',
  },
}
