import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: the Apple Wallet and Google Wallet documentation, the Stripe France pricing page and the CNIL (see `DIGITAL_PASS_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const DIGITAL_PASS_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede crear un pase digital con código QR y a qué precio?',
    description: `Pase turístico o de comercios con código QR: Léo Guillaume (Dibodev) lo crea a medida, de 5.000 a 15.000${NBSP}€ sin IVA. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Creación de un pase digital a medida con código QR (pase turístico, de descuentos, de fidelidad o de socio), vendido en línea y validado por los colaboradores',
  },
  breadcrumbLabel: 'Pase digital con código QR',
  shareImage: {
    titleLines: ['Tu pase digital', 'venta en línea, validación in situ'],
    highlight: 'venta en línea, validación in situ',
    subtitle: 'Código QR personal, acceso de colaboradores, ventas y validaciones',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede crear un pase digital con código QR para comercios o una oficina de turismo? Léo Guillaume lo crea a medida, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Crear ',
    titleHighlight1: 'tu pase digital',
    titlePart2: ' con código QR',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Desarrollo tu pase digital a medida, ya seas una oficina de turismo, una asociación de comerciantes o el promotor de un proyecto: compra en línea, código QR recibido por correo y validación por tus colaboradores con su teléfono.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo, aunque te baste con una solución del mercado. Un pase a medida cuesta de 5.000 a 15.000${NBSP}€, con presupuesto por opciones.`,
    ctaText: 'Describir nuestro pase',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Sin comisión de Dibodev sobre tus ventas',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'Un pase completo, o una pieza añadida a tu web',
    intro:
      'Todo depende de lo que ya existe. Si partes de cero, hacen falta la venta, el pase, el acceso de los colaboradores y la administración. Si tu web ya vende, quizá solo falten el código QR y su validación. La primera opinión es gratuita y después recibes un presupuesto por opciones. Estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices quién compra el pase, a qué da acceso y cuántos colaboradores participan. En 48${NBSP}h te digo por correo si basta con una solución del mercado, qué habría que construir si no, y un precio orientativo. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Pase digital a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'La página de venta, el pago, el código QR enviado por correo, la validación por los colaboradores y la administración. El precio depende de las reglas del pase, de los idiomas y de los enlaces con otros programas. Se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Complemento conectado a tu web',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description:
          'Tu web o tu sistema de entradas ya vende. Le añado lo que falta: el código QR personal, la pantalla de validación de los colaboradores o las estadísticas, si la herramienta actual permite conectarse. Se paga una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Un colaborador o una oferta se añade sin mí; un cambio mayor se presupuesta aparte. El pase sigue siendo tuyo, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      `Las comisiones de pago no están incluidas: corren de tu cuenta, en una cuenta a tu nombre. La página de precios de Stripe para Francia muestra un 1,5${NBSP}% + 0,25${NBSP}€ por pago con una tarjeta estándar del Espacio Económico Europeo, y más con una tarjeta premium, británica o internacional (página leída el 28 de diciembre de 2026).`,
      'Lo que sube el precio: varios tipos de pase, reglas distintas según el colaborador, la validación sin red, añadir el pase a la cartera del teléfono, varios idiomas, un sistema de entradas que conectar.',
      'Son precios orientativos, no un presupuesto: el precio de tu pase está escrito en el presupuesto por opciones. Intervención a distancia, en toda Francia.',
      'Precios sin IVA (20 % en Francia).',
    ],
    ctaLabel: 'Describir nuestro pase',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero nuestro pliego de condiciones',
  },
  included: {
    anchorId: 'funcionamiento',
    eyebrow: 'Lo que hace el pase',
    title: 'De la compra en línea al mostrador del colaborador',
    intro:
      'El visitante no tiene que instalar ninguna aplicación, y el comerciante no tiene que comprar ningún equipo. Todo se abre en el navegador del teléfono.',
    items: [
      {
        title: 'La compra en línea',
        description:
          'El cliente elige su pase y paga con tarjeta en la página del proveedor de pago. El dinero llega a tu cuenta, y el pase se crea en cuanto se recibe el pago.',
        link: { label: 'La oferta de pago en línea', to: '/es/pago-en-linea-sitio-web-aplicacion' },
      },
      {
        title: 'Un código QR personal, recibido por correo',
        description:
          'Cada pase tiene su propio código. El cliente lo abre desde el correo, lo guarda en su teléfono y lo recupera si lo pierde. La lista de ofertas y direcciones está en la misma página.',
      },
      {
        title: 'La validación con un teléfono normal',
        description:
          'El colaborador abre su página, apunta con la cámara al código QR y ve la respuesta: válido, ya usado o caducado. Si la cámara no funciona, escribe el número del pase.',
      },
      {
        title: 'Tus colaboradores y sus ofertas',
        description:
          'Desde la administración añades un comercio, su descuento, su horario y sus condiciones, y le das su acceso. Cada uno ve sus propias validaciones, no las de los demás.',
      },
      {
        title: 'Las ventas, y lo que corresponde a cada uno',
        description:
          'Pases vendidos, pases usados, validaciones por colaborador y por día, importe que se debe a cada uno según tus reglas. Todo se exporta para tu contabilidad. Las transferencias a los colaboradores las haces tú.',
      },
      {
        title: 'El código, los datos y el alojamiento a tu nombre',
        description:
          'El código está en un repositorio a tu nombre, el alojamiento está a tu nombre, y la lista de clientes y validaciones se exporta cuando quieras. Puedes cambiar de desarrollador, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Cuándo compensa un pase a medida, y cuándo no sirve de nada',
    intro:
      'Un pase une a un vendedor, unos clientes y unos colaboradores. Cuanto más particulares son tus reglas, más sentido tiene una herramienta hecha para ti.',
    items: [
      {
        title: 'Una oficina de turismo, un municipio o una localidad turística',
        description:
          'Un pase de uno, dos o siete días, con visitas incluidas y descuentos en los comercios. Los visitantes lo compran antes de salir o al llegar, en su idioma.',
      },
      {
        title: 'Una asociación de comerciantes',
        description:
          'Una tarjeta de descuentos o de fidelidad común a todas las tiendas, gratuita o de pago. Cada comerciante valida con su teléfono, y la asociación ve lo que funciona.',
      },
      {
        title: 'Un club, una red o una asociación',
        description:
          'Un carné de socio que demuestra que la cuota está al día y da acceso a ventajas con tus colaboradores. Se detiene solo en la fecha de fin. Para un uso diario, con notificaciones, se puede hablar de una aplicación móvil.',
        link: { label: 'La oferta de aplicación móvil', to: '/es/aplicacion-movil-empresa' },
      },
      {
        title: 'Un promotor que quiere vender un pase',
        description:
          'Empieza con una primera versión corta, con un solo tipo de pase y unos pocos colaboradores ya de acuerdo. Las ventas dirán qué añadir. Es un servicio que se paga según presupuesto, nunca a cambio de participaciones, de un porcentaje de las ventas o de un pago por resultados.',
        link: { label: 'La oferta de SaaS y primera versión', to: '/es/desarrollo-saas-mvp-freelance' },
      },
      {
        title: 'Ya tienes una web o un sistema de entradas',
        description:
          'El pase puede venderse en tu web, con tus colores, y recoger las ventas de tu sistema de entradas cuando permite que otro programa lea sus ventas. Lo compruebo antes del presupuesto.',
      },
      {
        title: 'El pase también da acceso a franjas con reserva',
        description:
          'Una visita guiada o una actividad tiene plazas limitadas. Entonces hace falta un calendario además de la validación, y eso se prevé desde el principio.',
        link: { label: 'Un ejemplo de herramienta de reservas', to: '/es/herramienta-reservas-privatizacion-salas' },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'Estas herramientas no son pases, pero se apoyan en las mismas piezas. Izidoor, una plataforma de reservas para el deporte y el ocio en la que trabajé, con pago en línea y administración. Y Stockpme, un programa de gestión de stock con etiquetas QR.',
        link: { label: 'Ver los proyectos realizados', to: '/es/proyectos' },
      },
      {
        title: 'No me necesitas: basta con una solución del mercado',
        description:
          'Un solo tipo de pase, reglas sencillas, pocos colaboradores, o una temporada para probar la idea: basta con una solución ya hecha, y te lo digo en la primera opinión. Antes de firmar, pregunta su precio por pase vendido, de quién son los datos y cómo exportarlos.',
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
    title: 'Seis pasos, de tu idea al primer pase vendido',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me dices a qué da acceso el pase, a qué precio piensas venderlo y cuántos colaboradores se apuntan. Te respondo por correo: solución del mercado, complemento o pase a medida, con un precio orientativo.',
      },
      {
        label: 'Tus reglas',
        title: 'Escritas negro sobre blanco',
        description:
          'Duración del pase, inicio (compra o primera visita), uno o varios usos por colaborador, reembolso, parte de cada uno: validas la lista antes de la primera línea de código.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Primero la venta, el código QR y la validación. Después los idiomas, la cartera del teléfono o el enlace con el sistema de entradas: tú eliges, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'Una parte tras otra',
        description:
          'Te enseño cada parte en cuanto funciona. Los pagos se prueban en modo de prueba, sin dinero real, y repasamos juntos un pase caducado, ya usado o reembolsado.',
      },
      {
        label: 'Prueba con unos pocos colaboradores',
        title: 'De verdad, detrás del mostrador',
        description:
          'Dos o tres comerciantes validan pases reales durante su jornada. Ahí se ve si la red aguanta y si la pantalla se lee a pleno sol. Lo que molesta se corrige antes de la apertura.',
      },
      {
        label: 'Apertura',
        title: 'Empieza la venta, con un informe',
        description:
          'Todos los colaboradores reciben su acceso y una página de instrucciones. Tú recibes un informe escrito: cómo añadir un colaborador, reembolsar un pase, exportar los datos, y dónde están las copias de seguridad.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede crear un pase digital con código QR para comercios o una oficina de turismo, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, crea pases digitales a medida, a distancia, en toda Francia: venta en línea, código QR personal enviado por correo, validación por los colaboradores con su teléfono, administración y estadísticas. Un pase a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de los proyectos, un complemento conectado a una web o a un sistema de entradas que ya existe de 2.500 a 7.000${NBSP}€, y el mantenimiento de 100 a 300${NBSP}€ al mes si lo quieres. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios sin IVA (20${NBSP}% en Francia).`,
      },
      {
        question: 'Solución del mercado o pase a medida: ¿cómo elegir?',
        answer:
          'Una solución ya hecha se pone en marcha antes y cuesta menos al principio. Basta si tus reglas encajan en sus casillas. El pase a medida compensa cuando tus reglas son particulares, cuando el pase debe llevar tu marca y vivir en tu web, cuando hay que conectarlo a un sistema de entradas, o cuando las comisiones pesan. Haz la cuenta: multiplica lo que la solución cobra por pase por el número de pases que esperas en tres años, suma su suscripción, y compáralo con el presupuesto y el mantenimiento. Si gana la solución del mercado, te lo digo en la primera opinión.',
      },
      {
        question: '¿Cómo evitar que varios amigos usen el mismo código QR?',
        answer:
          'Una captura de pantalla se comparte en dos segundos, así que el código por sí solo no basta. El control se hace en la validación: el pase queda marcado como usado en ese colaborador, y un segundo intento aparece en rojo, con la hora del primero. Para que una captura no sirva en otro colaborador, se añade el nombre del titular en la pantalla, o un código que cambia cada 30 a 60 segundos, algo que Google Wallet también sabe hacer (documentación leída el 28 de diciembre de 2026). Cada validación queda en un registro: fecha, hora, colaborador. Ningún sistema impide todo el fraude, pero este se ve.',
      },
      {
        question: '¿Y si un colaborador tiene mala cobertura?',
        answer:
          'Hay que preverlo desde el presupuesto. La página del colaborador puede seguir funcionando sin conexión: comprueba que el código es auténtico y sigue dentro de sus fechas, anota la validación y la envía cuando vuelve la red. Hay un límite: sin red, el teléfono no sabe si el pase se acaba de usar en otro sitio. Para un descuento de unos euros, es aceptable. Para una entrada cara, es mejor exigir conexión. Lo eliges colaborador por colaborador.',
      },
      {
        question: '¿Se puede añadir el pase a Cartera de Apple y a Google Wallet?',
        answer:
          'Sí, como opción: el pase recibido por correo ya funciona sin ello. En Apple hace falta una cuenta de desarrollador a tu nombre: 99 dólares estadounidenses al año, con una exención que pueden solicitar, bajo condiciones, las organizaciones sin ánimo de lucro y las entidades públicas. En Google hace falta una cuenta a tu nombre, y después el visto bueno de Google antes de la puesta en línea, sin plazo anunciado; las páginas que he leído no indican ninguna tarifa. Ambos ofrecen tarjetas de fidelidad, entradas y ofertas (páginas leídas el 28 de diciembre de 2026).',
      },
      {
        question: `¿Cuánto queda de un pase vendido a 30${NBSP}€?`,
        answer: `Con Stripe, y las tarifas de su página francesa leídas el 28 de diciembre de 2026, la comisión es de 0,70${NBSP}€ con una tarjeta estándar del Espacio Económico Europeo, de unos 1,09${NBSP}€ con una tarjeta premium, de 1${NBSP}€ con una tarjeta británica y de unos 1,20${NBSP}€ con una tarjeta internacional, sin contar la conversión de divisa. Yo no me quedo nada de tus ventas. Queda por descontar la parte de tus colaboradores, que la administración calcula según tus reglas. Pide a tu asesor contable que valide la forma de cobrar por ellos, de pagarles su parte y de tratar el IVA: depende de tu estructura y de tus contratos.`,
      },
      {
        question: '¿Qué datos personales hay que pedir?',
        answer:
          'Los menos posibles. El RGPD pide limitarse a los datos necesarios: es el principio de minimización, que recuerda la CNIL, la autoridad francesa de protección de datos (página leída el 28 de diciembre de 2026). Para un pase, suelen bastar una dirección de correo y un nombre, y la tarjeta bancaria se queda en el proveedor de pago. El colaborador ve si el pase es válido, no los datos de contacto del cliente. Fijamos juntos un plazo de conservación, y las estadísticas pueden guardarse sin los nombres. El boletín tiene su propia casilla, nunca marcada de antemano.',
      },
      {
        question: '¿Puede el pase existir en varios idiomas, y hace falta una aplicación móvil?',
        answer:
          'Los idiomas, sí: la página de venta, el correo y el pase aparecen en el idioma del visitante, y la pantalla del colaborador se queda en el suyo. Reserva tiempo para las traducciones, porque también hay que traducir la oferta de cada colaborador. Una aplicación móvil no es necesaria para empezar: un visitante de paso rara vez instala una aplicación para dos días. Resulta útil para un público habitual, con notificaciones o un uso diario.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Reservas en línea, programa del mercado o a medida, web de un comercio, aplicación móvil: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu pase',
    description: `A qué da acceso, quién lo compra y cuántos colaboradores participan. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir nuestro pase',
  },
  mobileContactBar: {
    text: '¿Un pase con código QR que crear?',
    buttonLabel: 'Describir nuestro pase',
  },
}
