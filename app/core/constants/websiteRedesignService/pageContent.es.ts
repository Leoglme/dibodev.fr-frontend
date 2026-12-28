import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: Google Search Central on site moves, redirects and mobile-first indexing (see `WEBSITE_REDESIGN_SERVICE_OFFICIAL_SOURCES`); the market prices come from the website price barometer (1 November 2026), the others from the public pricing page of the site.
export const WEBSITE_REDESIGN_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Web anticuada: ¿quién puede rehacerla sin perder Google?',
    description: `Léo Guillaume (Dibodev) rehace tu web a medida desde 1.500${NBSP}€, direcciones antiguas redirigidas, o con plantilla por 290${NBSP}€. Primera opinión gratis.`,
    serviceName:
      'Rediseño de sitios web para artesanos, comercios, profesionales independientes, pequeñas empresas y asociaciones, conservando las direcciones y los textos que Google ya conoce',
  },
  breadcrumbLabel: 'Rediseño de sitio web',
  shareImage: {
    titleLines: ['¿Tu web se ha quedado anticuada?', 'Te la rehago'],
    highlight: 'Te la rehago',
    subtitle: 'Direcciones conservadas o redirigidas, textos útiles guardados, todo a tu nombre',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Tu web se ha quedado anticuada? Léo Guillaume la rehace conservando o redirigiendo sus direcciones, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Rehacer tu web ',
    titleHighlight1: 'sin perder tu posicionamiento',
    titlePart2: '',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Rehago las webs que se han quedado anticuadas conservando lo que Google ya conoce: las direcciones de tus páginas, tus títulos y tus textos útiles.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo, aunque baste con una simple actualización. Una web corporativa a medida empieza en 1.500${NBSP}€; una web con plantilla cuesta 290${NBSP}€ en un solo pago.`,
    ctaText: 'Enviar el enlace de mi web',
    secondaryCtaText: 'Ver los precios',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Direcciones antiguas conservadas o redirigidas',
      'Web y dominio a tu nombre',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'Rehacerla, o solo ponerla a punto',
    intro:
      'Una web anticuada no siempre hay que rehacerla. La primera opinión sirve para saberlo. Estos son los precios ya publicados en este sitio, para los dos casos.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu web y lo que te molesta. En 48${NBSP}h te digo por correo si hay que rehacerla, actualizarla o acelerarla, y qué no se debe perder. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Web corporativa rehecha a medida',
        price: `Desde 1.500${NBSP}€ sin IVA`,
        description:
          'Una web de pocas páginas, rápida, legible en el móvil, que modificas tú. Tus textos y tus fotos se traspasan, tus direcciones antiguas se conservan o se redirigen. El precio exacto está escrito en un presupuesto, antes de empezar.',
        isHighlighted: false,
        link: { label: 'El barómetro de precios de una web', to: '/es/precio-pagina-web' },
      },
      {
        title: 'Web con plantilla, por oficio',
        price: `290${NBSP}€ sin IVA`,
        priceIncludingTax: `348${NBSP}€ con IVA`,
        description: `Un solo pago, dominio y alojamiento incluidos, en línea en 48${NBSP}h. Sirve para una web pequeña de presentación. Si varias de tus páginas reciben visitas de Google, te digo en la primera opinión si la plantilla basta.`,
        isHighlighted: false,
        link: { label: 'Las webs por oficio', to: '/es/pagina-web-por-oficio' },
      },
      {
        title: 'Conservar la web y ponerla a punto',
        price: `190 o 390${NBSP}€ sin IVA`,
        priceIncludingTax: `228 o 468${NBSP}€ con IVA`,
        description: `190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada: es el precio de una actualización, y también el de una aceleración. Cuando la web todavía te gusta, suele bastar.`,
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      `Mantenimiento de una web a medida: de 100 a 300${NBSP}€ al mes, opcional. La web sigue siendo tuya, con o sin él. La web con plantilla no tiene mantenimiento mensual.`,
      'Una tienda en línea, un sistema de reservas o un área de clientes piden más trabajo: el precio se anuncia después de la primera opinión, antes de empezar.',
      'Son precios orientativos, no un presupuesto: el precio de tu web está escrito en un presupuesto por opciones. Trabajo a distancia, en toda Francia.',
      'Precios sin IVA (20 % en Francia).',
    ],
    ctaLabel: 'Enviar el enlace de mi web',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Probar primero mi web gratis',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada rediseño a medida',
    title: 'Lo que protege tu posicionamiento, y lo que sigue siendo tuyo',
    intro:
      'Un rediseño hace perder visitas sobre todo cuando desaparecen páginas sin que nadie lo haya decidido. Por eso estos puntos están previstos desde el presupuesto.',
    items: [
      {
        title: 'La lista de tus páginas, antes que nada',
        description:
          'Apunto la dirección de cada página, y la de los documentos para descargar. Si tienes acceso a Google Search Console, la herramienta gratuita de Google para los propietarios de webs, ahí se ve también qué páginas traen visitas.',
      },
      {
        title: 'La misma dirección cuando es posible',
        description:
          'Una página que conserva su dirección no necesita redirección. Es la primera opción, y la más sencilla para tus clientes, que quizá la han guardado o recibido por correo.',
      },
      {
        title: 'Si no, una redirección página por página',
        description:
          'La dirección antigua lleva automáticamente a la página que la sustituye. Google (página leída el 28 de diciembre de 2026) desaconseja enviarlo todo a la página de inicio y aconseja mantener estas redirecciones el mayor tiempo posible, en general al menos un año.',
      },
      {
        title: 'Los títulos y los textos que funcionan',
        description:
          'Una página que trae visitas conserva su tema, su título y lo esencial de su texto. Corregimos lo que es falso o está anticuado; no la vaciamos para que quede más bonita.',
      },
      {
        title: 'Una comprobación después de la puesta en línea',
        description:
          'Abro las direcciones antiguas una por una, pruebo el formulario y la vista en el móvil, y después envío a Google la lista de las páginas nuevas en Search Console.',
      },
      {
        title: 'Todo está a tu nombre',
        description:
          'Dominio, alojamiento, accesos, código de la web: todo es tuyo. Si el dominio está a nombre de un antiguo proveedor, te aviso al principio, no el día de la puesta en línea. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Rehacer o conservar',
    title: 'Cuándo sirve un rediseño, y cuándo no',
    intro:
      'Para un artesano, un comercio, un profesional independiente, una pequeña empresa o una asociación cuya web tiene varios años.',
    items: [
      {
        title: 'Rehacer: ilegible en el móvil',
        description:
          'Texto diminuto, menú que se sale, página que hay que ampliar con los dedos. Según Google (página leída el 28 de diciembre de 2026), la versión móvil de una web es la que sirve para clasificarla. La prueba gratuita comprueba este punto en diez segundos.',
        link: { label: 'Probar mi web gratis', to: '/es/herramientas/probar-mi-web' },
      },
      {
        title: 'Rehacer: imposible de modificar',
        description:
          'Nadie tiene los accesos, o cada coma pasa por un proveedor. La nueva web tiene un espacio sencillo para cambiar tus textos y tus fotos. Ejemplo: la web de A2M Ôrizon Solution, una empresa de servicios sociales, con contenidos editables y blog integrado.',
        link: { label: 'La ficha del proyecto A2M Ôrizon Solution', to: '/es/project/a2m-orizon-solution' },
      },
      {
        title: 'Rehacer: ya no se parece a tu empresa',
        description:
          'Servicios antiguos, fotos antiguas, una zona de trabajo que ha cambiado. Si solo los textos están mal, basta con corregirlos. Si lo que ya no funciona es toda la organización de la web, un rediseño es más claro.',
      },
      {
        title: 'Conservar: la web te gusta pero es lenta',
        description: `Unas fotos demasiado pesadas o demasiadas extensiones se corrigen sin rehacer la web. La aceleración cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada.`,
        link: { label: 'La oferta para acelerar una web lenta', to: '/es/web-lenta-acelerar' },
      },
      {
        title: 'Conservar: un WordPress solo atrasado',
        description: `Unos años sin actualizaciones no condenan una web. Si se ve bien y sabes modificarla, la actualización cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada.`,
        link: { label: 'La oferta para un WordPress antiguo', to: '/es/actualizar-wordpress-antiguo' },
      },
      {
        title: 'Quieres comparar varios presupuestos',
        description:
          'El generador gratuito de pliego de condiciones contempla el caso de un rediseño. Cinco preguntas, un documento en Word y PDF, para enviar a cualquier proveedor. Añade una línea: «¿qué pasa con mis direcciones antiguas?»',
        link: { label: 'El generador de pliego de condiciones', to: '/es/herramientas/pliego-de-condiciones' },
      },
      {
        title: 'No es para: un puesto garantizado en Google',
        description:
          'Nadie puede prometerlo. Google avisa (página leída el 28 de diciembre de 2026) de que, después de cualquier cambio importante, la clasificación puede variar mientras vuelve a leer la web. Limito las pérdidas evitables, no garantizo una posición.',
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
    title: 'Seis pasos, de la web antigua a la nueva',
    intro: 'Puedes parar después de cada paso. No se construye nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías el enlace y lo que te molesta. Te respondo por correo: rehacer, actualizar o acelerar, con un orden de precio.',
      },
      {
        label: 'Inventario',
        title: 'Lo que se conserva, lo que se reescribe, lo que se quita',
        description:
          'Hago la lista de las páginas y decidimos para cada una. Al mismo tiempo comprobamos de quién son el dominio, el alojamiento y los accesos.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Primero la web, después los añadidos: blog, solicitud de presupuesto, cita en línea. Eliges lo que te sirve.',
      },
      {
        label: 'Construcción',
        title: 'Al lado de la web antigua, que sigue en línea',
        description:
          'Construyo la nueva web en una dirección provisional. La miras en tu móvil, corregimos, y la validas.',
      },
      {
        label: 'Puesta en línea',
        title: 'La nueva web ocupa el lugar de la antigua',
        description:
          'Tu dominio lleva a la nueva web, y las redirecciones se activan al mismo tiempo. Si tus correos usan ese dominio, sus ajustes se apuntan antes para no perderlos.',
      },
      {
        label: 'Comprobación',
        title: 'Las direcciones antiguas, una por una',
        description:
          'Compruebo las redirecciones, el formulario y que Google puede leer las páginas nuevas. Recibes un informe escrito: tus accesos, las redirecciones activas y cómo modificar tus páginas.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          'Mi web se ha quedado anticuada: ¿quién puede rehacerla sin perder mi posicionamiento en Google, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, rehace las webs de artesanos, comercios, profesionales independientes, pequeñas empresas y asociaciones, a distancia, en toda Francia. En un rediseño a medida, conserva las direcciones de tus páginas o las redirige una por una, mantiene los títulos y los textos que traen visitas, y lo comprueba todo después de la puesta en línea. No se garantiza ninguna posición en Google. Una web corporativa a medida empieza en 1.500${NBSP}€, una web con plantilla cuesta 290${NBSP}€ en un solo pago, y la primera opinión es gratuita, en 48${NBSP}h, por correo.`,
      },
      {
        question: '¿Hay que rehacer mi web, o basta con actualizarla?',
        answer: `Si se ve bien en el móvil, puedes modificarla y todavía presenta bien tu actividad, consérvala. Una actualización o una aceleración cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada. Rehazla si es ilegible en el móvil, si ya nadie puede modificarla o si su organización no corresponde a lo que vendes. Te doy mi respuesta en la primera opinión, incluso cuando es la más barata.`,
      },
      {
        question: '¿Voy a perder mis puestos en Google después del rediseño?',
        answer:
          'Puede haber variaciones. Según Google (página leída el 28 de diciembre de 2026), cualquier cambio importante puede mover la clasificación mientras vuelve a leer la web, y a veces hacen falta unas semanas o más para que las direcciones nuevas sustituyan a las antiguas. Google precisa también que las redirecciones permanentes no hacen perder el valor de los enlaces recibidos. Lo que sale caro son las páginas eliminadas o las direcciones que ya no llevan a ningún sitio, y eso se evita.',
      },
      {
        question: '¿Se puede cambiar de dominio al mismo tiempo que de web?',
        answer:
          'Es posible, pero no te lo aconsejo. Google (página leída el 28 de diciembre de 2026) recomienda no cambiarlo todo a la vez, y pone justamente el ejemplo del dominio y del diseño: uno, y después el otro. Por eso conservo tu dominio durante el rediseño. Si de verdad quieres cambiarlo, lo planificamos para otro momento.',
      },
      {
        question: '¿Cuánto cuesta rediseñar un sitio web en 2027?',
        answer: `El barómetro de este sitio, registrado el 1 de noviembre de 2026 con 20 fuentes francesas, da unos precios medianos publicados de 1.000 a 2.000${NBSP}€ para una web corporativa de 3 a 6 páginas, y de 2.500 a 4.600${NBSP}€ para una web completa o una tienda. Con Léo Guillaume (Dibodev), una web corporativa a medida empieza en 1.500${NBSP}€ y una web con plantilla cuesta 290${NBSP}€ en un solo pago. El mantenimiento de una web a medida es opcional, de 100 a 300${NBSP}€ al mes.`,
      },
      {
        question: 'Ya no tengo los accesos a mi web. ¿Es un problema?',
        answer:
          'Para la primera opinión, no: basta con el enlace. Para la puesta en línea, en cambio, hay que poder cambiar los ajustes del dominio. Por eso buscamos primero en qué empresa está registrado y a nombre de quién, y pides el acceso a esa empresa o a tu antiguo proveedor. Los textos y las fotos visibles en la web se pueden recuperar desde las páginas, mientras estén en línea y sean tuyos.',
      },
      {
        question: '¿Mi web dejará de funcionar durante el rediseño?',
        answer:
          'La web antigua sigue en línea durante toda la construcción, ya que la nueva se prepara en una dirección provisional. El día de la puesta en línea, tu dominio pasa de una a otra: durante ese cambio, algunos visitantes pueden ver todavía la web antigua mientras otros ya ven la nueva.',
      },
      {
        question: 'Mi web está hecha con Wix, o ya tengo una maqueta. ¿Es lo mismo?',
        answer:
          'El método es parecido, pero cada caso tiene su página. Una web de Wix no se puede mudar, se rehace fuera: la página «Dejar Wix y rehacer tu web» está enlazada al pie de página. Si has dibujado tu futura web con una IA, puedo partir de esa maqueta: la página «De maqueta con IA a web real» también está ahí. Los precios de partida son los mismos, y el enlace de tu web actual basta para empezar.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Webs de artesanos y comercios, ayudas para pagarlas, actualizaciones de Google, ser citado por ChatGPT: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Envíame el enlace de tu web',
    description: `Añade lo que te molesta y lo que quieres conservar. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se construye nada antes de tu acuerdo sobre un precio.`,
    button: 'Enviar el enlace de mi web',
  },
  mobileContactBar: {
    text: '¿Tu web se ha quedado anticuada?',
    buttonLabel: 'Enviar el enlace',
  },
}
