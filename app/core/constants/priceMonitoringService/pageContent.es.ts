import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Outside facts read on 29 November 2026: articles L341-1 and L342-1 of the intellectual property code on Légifrance, the CNIL sheet on web scraping (19 June 2025), the official sites of Prisync, Price2Spy and Lengow (NetRivals).
export const PRICE_MONITORING_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Seguimiento de precios de la competencia, a medida',
    description: `¿Quién puede crear una herramienta para seguir los precios de tu competencia? Léo Guillaume, freelance: lectura, panel y Excel. Opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Desarrollo de herramientas a medida de seguimiento de precios de la competencia y vigilancia de precios',
  },
  breadcrumbLabel: 'Seguimiento de precios de la competencia',
  shareImage: {
    titleLines: ['¿Seguir los precios de tu competencia?', 'Una herramienta a medida'],
    highlight: 'Una herramienta a medida',
    subtitle: 'Lectura automática, historial, alertas, panel y exportación a Excel',
    badge: 'Primera opinión gratis en 48 h',
    alt: 'Seguir los precios de tu competencia en tus distribuidores: una herramienta a medida, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Seguir los precios de tu competencia en tus distribuidores: ',
    titleHighlight1: 'una herramienta a medida',
    titlePart2: '',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y trabajo a distancia en toda Francia. Desarrollo herramientas a medida que leen cada día o cada semana los precios, las promociones y la disponibilidad de tus productos y de los de tu competencia en las webs de tus distribuidores, y los ordenan en un panel con historial, alertas y exportación a Excel. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo, con una prueba real en algunas de tus páginas; después un presupuesto por opciones, con una referencia de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas a medida de pymes y autónomos.`,
    ctaText: 'Pedir una primera opinión',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Prueba real en tus páginas antes del presupuesto',
      'Código y datos a tu nombre',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de tus páginas, no de una tarifa',
    intro:
      'No puedo poner precio a una lectura de precios sin haber leído tus páginas: diez webs bien ordenadas cuestan menos que tres webs complicadas. La primera opinión es gratuita, e incluye una prueba real. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios que ya aparecen en este sitio.',
    cards: [
      {
        title: 'Primera opinión y prueba real',
        price: 'Gratis',
        description: `Me envías tu hoja de cálculo o algunas direcciones de páginas. En 48${NBSP}h te digo por correo qué se puede leer, qué no, y te enseño los precios leídos en algunas de tus páginas. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Automatización sencilla',
        price: `Desde 2.500${NBSP}€`,
        description:
          'Es mi precio de partida para una automatización. Por ejemplo: una lista corta de páginas leída a horas fijas, y un archivo Excel que se rellena solo, sin panel.',
        isHighlighted: false,
      },
      {
        title: 'Herramienta de seguimiento de precios a medida',
        price: `De 5.000 a 15.000${NBSP}€`,
        description:
          'Es mi referencia para la mayoría de las herramientas de gestión a medida de pymes y autónomos. Lectura por producto, distribuidor y país, historial, comparaciones, alertas, panel web y exportación a Excel. El número de webs y de países marca el precio.',
        isHighlighted: false,
        link: { label: 'Cómo pongo precio a una herramienta a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Mantenimiento',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Las webs de tus distribuidores cambian: una página rehecha, y la herramienta ya no lee el precio. Para eso sirve el mantenimiento. Forma parte del tema, y lo incluyo en el presupuesto desde el principio.',
        isHighlighted: false,
      },
    ],
    notes: [
      'Son precios orientativos, no un presupuesto: el precio de tu herramienta está escrito en el presupuesto por opciones, antes de cualquier desarrollo.',
      'El presupuesto separa lo que hace falta para empezar (la lectura, el historial, la exportación) de lo que puede esperar (alertas, otros países, un panel con tus colores).',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Pedir una primera opinión',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Ver si una ayuda pública puede financiar mi software',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada proyecto',
    title: 'Lo que no cambia, sea cual sea la herramienta',
    intro:
      'Una lectura de precios lee las webs de otros. Por eso se hace con precauciones, y son las mismas en todos los proyectos.',
    items: [
      {
        title: 'Una prueba real antes del presupuesto',
        description:
          'Leo algunas de tus páginas de verdad antes de hablar de precio. Tú ves lo que lee la herramienta, y yo sé a qué le pongo precio.',
      },
      {
        title: 'No se desarrolla nada antes de tu acuerdo',
        description:
          'La primera opinión y la prueba son gratuitas. El trabajo empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'Las condiciones de cada web, revisadas contigo',
        description:
          'Antes de proponer una lectura, leo las condiciones de uso y el archivo robots.txt de cada web, y repasamos la lista juntos. Una web que se niega sale de la lista.',
      },
      {
        title: 'Una lectura lenta, a horas fijas',
        description:
          'Cuando una web ofrece un archivo o un acceso oficial, lo prefiero. Si no, la herramienta lee las páginas una a una, despacio, a horas fijas, y se detiene limpiamente cuando una web se niega.',
      },
      {
        title: 'El código, los datos y los accesos siguen siendo tuyos',
        description:
          'El código, el hosting y el historial de precios están a tu nombre. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Qué lee la herramienta, con qué frecuencia, dónde están los accesos y qué mirar cuando falta un precio, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una marca, un fabricante, un mayorista o una tienda en línea que hoy apunta los precios a mano, en una hoja de cálculo.',
    items: [
      {
        title: 'Apuntas los precios a mano, en una hoja de cálculo',
        description:
          'Alguien abre las webs de los distribuidores una por una, copia los precios en Excel y vuelve a empezar la semana siguiente. La hoja tiene una fila por página, y nadie tiene tiempo de mantenerla al día.',
      },
      {
        title: 'Una marca o un fabricante que vende a través de distribuidores',
        description:
          'Quieres ver a qué precio aparecen tus productos y los de tu competencia en cada distribuidor, qué promociones hay en marcha y qué está agotado.',
      },
      {
        title: 'Una lista precisa de distribuidores, en varios países',
        description:
          'No todos tus distribuidores están en los grandes marketplaces. La herramienta sigue tu propia lista, página por página, y ordena las lecturas por producto, por distribuidor y por país.',
      },
      {
        title: 'Un cálculo propio de tu sector',
        description: `Comparar un formato de 250${NBSP}ml con uno de 500${NBSP}ml solo tiene sentido con el precio por 100${NBSP}ml. Precio por kilo, por litro, por unidad dentro de un lote: la herramienta hace el cálculo que hoy haces en una columna de la hoja.`,
      },
      {
        title: 'Un panel para enseñar en una reunión',
        description:
          'Un panel web con tus colores, con el historial de cada precio, una alerta cuando una diferencia supera el umbral que fijas, y una exportación a Excel para quien prefiera la hoja de cálculo.',
      },
      {
        title: 'Lo que ya he hecho en este campo',
        description:
          'GoupixDex, mi propio software, lee cada día los precios de cartas coleccionables en Cardmarket y sigue anuncios en Vinted, eBay y Leboncoin, con el stock y los márgenes. Aplico allí las mismas reglas que aquí.',
        link: { label: 'Ver la ficha del proyecto GoupixDex', to: '/es/project/goupixdex' },
      },
      {
        title: 'No es para: miles de referencias en los grandes marketplaces',
        description:
          'Para esa necesidad existen programas de vigilancia de precios por suscripción, por ejemplo Prisync, Price2Spy o NetRivals de Lengow, que se presentan los tres como software de seguimiento de precios de la competencia para el comercio en línea (sitios oficiales leídos el 29 de noviembre de 2026). Si uno de ellos cubre tu necesidad, te lo digo en la primera opinión.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: forzar una web que se niega, ni la lectura al minuto',
        description:
          'No leo una web que se opone, ni páginas reservadas a una cuenta que no es la tuya. Y la herramienta lee cada día o cada semana, no de forma continua.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo va',
    title: 'Cuatro pasos, de tu hoja de cálculo al panel',
    intro: 'Puedes parar después de cada paso. Tu hoja de cálculo sigue en uso durante todo el trabajo.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías tu hoja de cálculo, o la lista de páginas que sigues. Te respondo por correo: qué se puede leer, qué plantea dudas, y si un programa del mercado sería suficiente.',
      },
      {
        label: 'Prueba real',
        title: 'Algunas de tus páginas, de verdad',
        description:
          'Leo algunas páginas de tu lista y te envío el resultado. Revisamos juntos las condiciones de cada web, y apartamos las que se niegan.',
      },
      {
        label: 'Presupuesto',
        title: 'Un presupuesto por opciones',
        description:
          'Primero la lectura, el historial y la exportación; las alertas, los otros países y el panel con tus colores como opciones. Cada línea tiene su precio, mantenimiento incluido, y tú eliges.',
      },
      {
        label: 'Desarrollo',
        title: 'Puesta en línea, informe y seguimiento',
        description:
          'Desarrollo, tú comparas las primeras lecturas con tu hoja de cálculo, y publico cuando las cifras cuadran. Recibes un informe escrito. Después, el mantenimiento repara la lectura cuando una web cambia.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede desarrollarme una herramienta para seguir los precios de mi competencia en mis distribuidores?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, desarrolla este tipo de herramienta a distancia, en toda Francia. La herramienta lee cada día o cada semana los precios, las promociones y la disponibilidad en tu lista de páginas, los ordena por producto, distribuidor y país, guarda el historial y avisa cuando hay una diferencia. Todo se consulta en un panel web, con exportación a Excel. La primera opinión es gratuita en 48${NBSP}h, con una prueba real en algunas de tus páginas antes de cualquier presupuesto.`,
      },
      {
        question: '¿Cuánto cuesta una herramienta a medida de seguimiento de precios de la competencia?',
        answer: `Depende del número de webs, de países y de lo que quieras ver, y solo lo sé después de la prueba en tus páginas. Para que te sitúes, estos son los precios que aparecen en este sitio: una automatización empieza en 2.500${NBSP}€, y la mayoría de las herramientas de gestión a medida de pymes y autónomos cuestan de 5.000 a 15.000${NBSP}€. El mantenimiento cuesta de 100 a 300${NBSP}€ al mes. Tu precio está escrito en un presupuesto por opciones, antes de cualquier desarrollo.`,
      },
      {
        question: '¿Hace falta una herramienta a medida o un programa de vigilancia de precios por suscripción?',
        answer: `Si sigues miles de referencias en grandes marketplaces, un programa por suscripción suele ser la buena elección: Prisync, Price2Spy o NetRivals de Lengow se presentan como software de seguimiento de precios de la competencia para el comercio en línea (sitios oficiales leídos el 29 de noviembre de 2026). Lo hecho a medida se justifica en tres casos: una lista precisa de distribuidores y países, un cálculo propio de tu sector como el precio por 100${NBSP}ml, o un panel con tus colores. En la primera opinión te digo cuál de los dos te conviene, aunque la respuesta sea «contrata una suscripción».`,
      },
      {
        question: '¿Es legal leer los precios que aparecen en las webs de mis distribuidores?',
        answer:
          'En derecho francés, depende de cada web, y no soy jurista. Hay dos textos que conviene conocer. Los artículos L341-1 y L342-1 del Código de la propiedad intelectual francés (leídos en Légifrance el 29 de noviembre de 2026) protegen al productor de una base de datos que ha exigido una inversión sustancial: puede prohibir la extracción o la reutilización de una «parte cualitativa o cuantitativamente sustancial» de su contenido. La CNIL, la autoridad francesa de protección de datos, en su ficha sobre la recogida por web scraping (publicada el 19 de junio de 2025, leída el 29 de noviembre de 2026, escrita a propósito de los datos personales y de los sistemas de IA), recuerda que el scraping puede estar prohibido por otras normativas y pide excluir las webs que se oponen claramente. Por eso leo contigo las condiciones de uso y el archivo robots.txt de cada web antes de proponer una lectura, y por eso la herramienta solo lee precios, promociones y disponibilidad, nunca información sobre personas. Si tienes dudas sobre una web, consulta a un jurista antes de añadirla a la lista.',
      },
      {
        question: '¿Qué pasa cuando la web de un distribuidor cambia o rechaza la lectura?',
        answer: `Cuando un distribuidor rehace su página de producto, la herramienta ya no encuentra el precio en el mismo sitio. La herramienta lo señala en lugar de guardar un precio falso, y yo corrijo la lectura: es el trabajo del mantenimiento, de 100 a 300${NBSP}€ al mes. Cuando una web rechaza la lectura, la herramienta se detiene limpiamente en esa web y te avisa. No intento pasar de todos modos: miramos si existe un archivo o un acceso oficial, y si no, ese distribuidor se sigue a mano.`,
      },
      {
        question: '¿Se pueden seguir varios países y comparar con el precio por 100 ml o por kilo?',
        answer: `Sí, y es una de las razones para hacerlo a medida. Cada lectura se ordena por producto, por distribuidor y por país, y la herramienta lleva cada precio a la unidad que elijas: por 100${NBSP}ml, por kilo, por pieza dentro de un lote. Las reglas de cálculo se escriben contigo, a partir de las columnas de tu hoja de cálculo actual.`,
      },
      {
        question: '¿Podemos conservar nuestro archivo Excel?',
        answer:
          'Sí. Tu hoja de cálculo es el punto de partida: la lista de páginas, los productos, los distribuidores y tus fórmulas. El panel tiene una exportación a Excel, para seguir trabajando en la hoja cuando resulte más práctico. Lo que cambia es que ya nadie copia los precios a mano.',
      },
      {
        question: '¿Has desarrollado ya una herramienta de lectura de precios?',
        answer:
          'Sí: GoupixDex, mi propio software. GoupixDex lee cada día los precios de cartas coleccionables en Cardmarket y sigue anuncios en Vinted, eBay y Leboncoin, con el stock y los márgenes. De ahí saqué cuatro reglas: preferir el archivo o el acceso oficial de una web cuando existe, leer las páginas despacio y a horas fijas, detenerse limpiamente cuando una web se niega, y guardar el historial.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No intervengo in situ: para una herramienta de seguimiento de precios, todo se hace con tu lista de páginas y un acceso al panel.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Programa del mercado o a medida, precio de un software, cuándo dejar Excel, freelance o agencia: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Envíame tu hoja de cálculo o algunas direcciones de páginas',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo, con una prueba real en algunas de tus páginas. Después un presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    button: 'Pedir una primera opinión',
  },
  mobileContactBar: {
    text: '¿Precios que seguir en tus distribuidores?',
    buttonLabel: 'Pedir una primera opinión',
  },
}
