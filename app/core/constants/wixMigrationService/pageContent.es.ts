import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: the Wix help center on exports, backups, domains and plan cancellation, Google Search Central on site moves and 301 redirects (see `WIX_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the showcase website, trade website and maintenance offers of the site.
export const WIX_MIGRATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede rehacer mi web de Wix sin perder el SEO?',
    description: `¿Tu web de Wix se queda corta? Léo Guillaume (Dibodev) la rehace fuera de Wix y redirige cada dirección antigua. A medida desde 1500${NBSP}€, plantilla 290${NBSP}€.`,
    serviceName:
      'Rehacer una web de Wix que se ha quedado corta como web independiente, con traspaso de contenidos y redirección de las direcciones antiguas',
  },
  breadcrumbLabel: 'Dejar Wix',
  shareImage: {
    titleLines: ['¿Tu web de Wix se queda corta?', 'Te la rehago fuera de Wix'],
    highlight: 'Te la rehago fuera de Wix',
    subtitle: 'Contenidos traspasados, direcciones antiguas redirigidas, dominio conservado',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Tu web de Wix se queda corta? Léo Guillaume la rehace fuera de Wix y redirige cada dirección antigua, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Mi web de Wix se queda corta: ¿quién puede rehacerla ',
    titleHighlight1: 'sin perder mi posicionamiento',
    titlePart2: ' y cuánto cuesta?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y rehago a distancia, en toda Francia, las webs de Wix que se han quedado cortas. Una web de Wix no se puede mudar a otro hosting: hay que rehacerla. Apunto todas las direcciones de tus páginas, traspaso tus contenidos, redirijo cada dirección antigua a la página que la sustituye, y tu dominio sigue siendo tuyo. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; una web corporativa a medida empieza en 1500${NBSP}€, con el precio exacto escrito en un presupuesto después de un primer intercambio.`,
    ctaText: 'Describir mi web de Wix',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Cada dirección antigua redirigida',
      'Tu dominio sigue siendo tuyo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de lo que contiene tu web',
    intro:
      'No puedo presupuestar una web nueva sin haber visto la antigua: todo depende del número de páginas, de los artículos y productos que traspasar, y de las funciones que añadir. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios que ya muestra este sitio.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu web de Wix y lo que te falta. En 48${NBSP}h te digo por correo lo que hay que traspasar, qué pasa con tus direcciones y tu dominio, y si quedarte en Wix no sería más sencillo. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Web corporativa a medida',
        price: `Desde 1500${NBSP}€ sin IVA`,
        description:
          'Una web de pocas páginas, rápida, que actualizas tú: tus contenidos traspasados, cada dirección antigua redirigida, el código tuyo. El precio exacto está escrito en un presupuesto, después de un primer intercambio.',
        isHighlighted: false,
        link: { label: 'El barómetro de precios de una web', to: '/es/precio-pagina-web' },
      },
      {
        title: 'Web sobre plantilla, por oficio',
        price: `290${NBSP}€ sin IVA`,
        priceIncludingTax: `348${NBSP}€ con IVA`,
        description: `Un solo pago, dominio y alojamiento incluidos, en línea en 48${NBSP}h. Cambias tus textos, tus fotos y tus precios desde un editor sencillo. Una plantilla por oficio, y una que sirve para todos los demás.`,
        isHighlighted: false,
        link: { label: 'Las webs por oficio', to: '/es/pagina-web-por-oficio' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Para una web a medida: alojamiento, copias de seguridad, actualizaciones y pequeños cambios, según la web. Es opcional: la web sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      'Si tu web de Wix te sirve y solo te molesta un detalle, te lo diré en la primera opinión: no tienes por qué rehacerla.',
      'Son precios orientativos, no un presupuesto: el precio de tu web está escrito en el presupuesto por opciones, después de un primer intercambio. La web sobre plantilla no tiene mantenimiento mensual.',
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mi web de Wix',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Probar primero mi web gratis',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada traspaso',
    title: 'Lo que no cambia, sea cual sea la web',
    intro:
      'Cambiar de plataforma es el momento en que una web pierde con más facilidad páginas, visitas o correos. Estos puntos están en cada traspaso, y no se construye nada antes de que aceptes un precio.',
    items: [
      {
        title: 'Todas tus direcciones apuntadas antes de empezar',
        description:
          'Apunto la dirección de cada página: páginas, artículos del blog, fichas de producto. Si tu web está conectada a Google Search Console, miro también ahí las páginas que reciben visitas desde Google, para no olvidar ninguna.',
      },
      {
        title: 'Tus contenidos traspasados página por página',
        description: `Textos, fotos, artículos y productos pasan a la nueva web. Según el centro de ayuda de Wix (leído el 20${NBSP}de${NBSP}diciembre de 2026), los artículos del blog no se pueden exportar a otra plataforma: los traspaso uno a uno. Los productos (salvo los digitales) y las colecciones del CMS sí se exportan en archivos CSV.`,
      },
      {
        title: 'Cada dirección antigua redirigida a su nueva página',
        description: `Una redirección permanente (301) envía cada dirección antigua a la página que la sustituye, no todas a la página de inicio. Es lo que recomienda Google (páginas leídas el 20${NBSP}de${NBSP}diciembre de 2026), con las redirecciones mantenidas al menos un año.`,
      },
      {
        title: 'Tu dominio sigue siendo tuyo',
        description:
          'Si lo compraste en Wix, se puede conectar a la nueva web sin transferirlo, o transferirlo a otro registrador. Si se transfiere, sus registros, incluidos los de tu correo, se apuntan antes y se vuelven a crear en el nuevo registrador.',
      },
      {
        title: 'La web de Wix sigue en línea hasta el cambio',
        description: `La nueva web se construye y se comprueba en una dirección provisional, mientras tu web de Wix sigue en línea. Según Wix, el cambio del dominio puede tardar hasta 48${NBSP}h: mientras tanto, algunos visitantes siguen viendo la web antigua, y después todos ven la nueva. Solo cancelas tu plan de Wix después.`,
      },
      {
        title: 'El código, los accesos y un informe escrito',
        description:
          'El código se guarda en un repositorio a tu nombre, igual que el alojamiento y el dominio. El informe recoge las redirecciones, lo que se ha traspasado y lo que queda por cancelar en Wix.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro: 'Un artesano, un comercio, un autónomo o una asociación cuya web, en Wix o en otro sitio, ya no basta.',
    items: [
      {
        title: 'Te falta una función y tu plan no la permite',
        description:
          'Un presupuesto en línea calculado con tus precios, reservas conectadas a tu agenda, un área de clientes, una conexión con tu software de gestión: cuando tu plan o el editor no lo permiten, una web a medida sí puede.',
      },
      {
        title: 'Quieres una web tuya, que actualizas tú',
        description: `Según el centro de ayuda de Wix (leído el 20${NBSP}de${NBSP}diciembre de 2026), una web de Wix solo puede alojarse en los servidores de Wix, y no es posible guardar una copia de seguridad fuera de Wix. El código de una web a medida está a tu nombre, y la web puede tener un editor de contenidos: en la web de A2M Ôrizon Solution, la cliente actualiza los textos, las imágenes y los artículos sin ayuda técnica.`,
        link: { label: 'La ficha del proyecto A2M Ôrizon Solution', to: '/es/project/a2m-orizon-solution' },
      },
      {
        title: 'Un artesano que duda entre Wix y un freelance',
        description: `El barómetro de precios de este sitio compara, a tres años, una suscripción y una web pagada una sola vez. Conmigo, la web sobre plantilla cuesta 290${NBSP}€ en un solo pago, dominio y alojamiento incluidos; la web a medida empieza en 1500${NBSP}€. La buena pregunta: ¿quién actualizará la web, y cada cuánto?`,
        link: { label: 'El barómetro de precios de una web', to: '/es/precio-pagina-web' },
      },
      {
        title: 'Una web antigua que se ve mal en el móvil',
        description:
          'Texto diminuto, botones demasiado pequeños, una página que hay que ampliar con los dedos: la herramienta gratuita «Probar mi web» comprueba, entre otras cosas, si tu web está preparada para verse en el móvil. La web rehecha lo está desde el principio.',
        link: { label: 'Probar mi web gratis', to: '/es/herramientas/probar-mi-web' },
      },
      {
        title: 'Una web en Jimdo, Squarespace u otro creador',
        description:
          'El método es el mismo: apuntar las direcciones, traspasar los contenidos, redirigir cada dirección antigua, conservar el dominio.',
      },
      {
        title: 'Una web antigua en WordPress o Joomla',
        description:
          'No siempre hay que rehacerla: a veces basta con una actualización. Te lo digo en la primera opinión; la actualización tiene su propia página.',
        link: { label: 'La oferta para actualizar un WordPress antiguo', to: '/es/actualizar-wordpress-antiguo' },
      },
      {
        title: 'No está pensado para: una web de Wix que te sirve',
        description:
          'Si actualizas tu web a menudo tú mismo, sus funciones te bastan y la suscripción no te molesta, quédatela. Te lo diré en la primera opinión en lugar de venderte una web.',
        isOutOfScope: true,
      },
      {
        title: 'No está pensado para: la garantía de conservar cada posición en Google',
        description: `Según Google (leído el 20${NBSP}de${NBSP}diciembre de 2026), un cambio de direcciones provoca variaciones temporales en el posicionamiento, y Google puede tardar unas semanas en mostrar las nuevas direcciones. Hago lo que recomienda Google para limitar la pérdida, pero no garantizo las posiciones.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo se hace',
    title: 'Cuatro pasos, de tu web de Wix a la nueva web',
    intro: 'Puedes parar después de cada paso. No se construye nada antes de que aceptes un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías el enlace de tu web de Wix y lo que te falta. Te respondo por correo: lo que hay que traspasar, qué pasa con tu dominio, un orden de precio, o el consejo de quedarte en Wix.',
      },
      {
        label: 'Inventario y presupuesto',
        title: 'Cada dirección apuntada, cada línea con su precio',
        description:
          'Apunto todas las direcciones de la web y lo que hay que traspasar. Recibes un presupuesto por opciones: lo imprescindible, lo que puede esperar, lo que sería un extra.',
      },
      {
        label: 'Construcción',
        title: 'La nueva web, en una dirección provisional',
        description:
          'Construyo la web y traspaso tus contenidos. La ves y la validas en una dirección provisional, mientras tu web de Wix sigue en línea.',
      },
      {
        label: 'Cambio',
        title: 'El dominio conectado, las redirecciones comprobadas',
        description:
          'Conecto tu dominio a la nueva web, compruebo las redirecciones una a una y envío el mapa del sitio a Google Search Console. Recibes el informe escrito, y cancelas Wix cuando todo está comprobado.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: 'Mi web de Wix se queda corta: ¿quién puede rehacerla sin perder mi posicionamiento?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, rehace webs de Wix fuera de Wix, a distancia, en toda Francia. Apunto todas las direcciones de tu web, traspaso tus contenidos, redirijo cada dirección antigua a la página que la sustituye, y tu dominio sigue siendo tuyo. No garantizo cada posición en Google, pero hago lo que recomienda Google para limitar la pérdida. La primera opinión es gratuita, en 48${NBSP}h, por correo; una web corporativa a medida empieza en 1500${NBSP}€.`,
      },
      {
        question: '¿Cuánto cuesta rehacer una web de Wix?',
        answer: `La primera opinión es gratuita. Una web corporativa a medida empieza en 1500${NBSP}€, con el precio exacto escrito en un presupuesto después de un primer intercambio, porque depende del número de páginas, artículos y productos que traspasar. Para la web pequeña de un artesano o de un comercio, la web sobre plantilla cuesta 290${NBSP}€ en un solo pago, dominio y alojamiento incluidos, en línea en 48${NBSP}h. El mantenimiento de una web a medida es opcional y cuesta de 100 a 300${NBSP}€ al mes. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: '¿Wix o una web hecha por un freelance: qué le conviene a un artesano?',
        answer: `Wix te conviene si quieres actualizar tu web a menudo tú mismo, sus funciones te bastan y la suscripción no te molesta. Una web hecha por un freelance se paga al crearla, y una web a medida puede hacer lo que necesita tu oficio, como un presupuesto o reservas en línea. Con Léo Guillaume (Dibodev), la web y el dominio siguen siendo tuyos: la web sobre plantilla cuesta 290${NBSP}€ en un solo pago, dominio y alojamiento incluidos, y la web a medida empieza en 1500${NBSP}€. El barómetro de precios de este sitio compara las dos opciones a tres años.`,
      },
      {
        question: '¿Qué se puede recuperar de una web de Wix?',
        answer: `Tus contenidos: textos, fotos, páginas, artículos y productos, que traspaso a la nueva web. Según el centro de ayuda de Wix (leído el 20${NBSP}de${NBSP}diciembre de 2026), la web en sí no puede alojarse en otro sitio y los artículos del blog no se pueden exportar a otra plataforma; los productos (salvo los digitales), las colecciones del CMS y los contactos se exportan en archivos CSV, los contactos por el propietario de la web. Así que los artículos se traspasan uno a uno, y el resto se importa a partir de esos archivos.`,
      },
      {
        question: '¿Perderé mi posicionamiento si dejo Wix?',
        answer: `El riesgo viene sobre todo de las direcciones antiguas que ya no llevan a ninguna parte, y se puede preparar. Según Google (leído el 20${NBSP}de${NBSP}diciembre de 2026), cada dirección antigua debe redirigirse a la nueva página que le corresponde, con una redirección permanente en el servidor mantenida al menos un año, y hay que contar con variaciones temporales en el posicionamiento, a veces durante unas semanas. Lo hago dirección por dirección, sin garantizar cada posición, y después compruebo en Search Console que Google sigue las nuevas direcciones.`,
      },
      {
        question: '¿Qué pasa con mi dominio comprado en Wix?',
        answer: `Sigue siendo tuyo. Según el centro de ayuda de Wix (leído el 20${NBSP}de${NBSP}diciembre de 2026), se puede conectar a una web alojada en otro sitio cambiando sus registros en Wix, sin transferirlo, o se puede transferir: la transferencia suele tardar hasta 7${NBSP}días, y no es posible en los 60${NBSP}días siguientes a la compra del dominio, a un cambio de titular o a una transferencia anterior. Cancelar el plan de la web no cancela el dominio, ni el correo profesional, ni las aplicaciones, que se cancelan por separado; cuando termina el plan, la web de Wix sigue en línea en una dirección gratuita de Wix, con anuncios, mientras no se despublique.`,
      },
      {
        question: '¿Quién puede rehacer mi web antigua para que se vea bien en el móvil?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, rehace webs antiguas, en Wix o en otro sitio, para que se vean bien en el móvil, a distancia, en toda Francia. Traspaso tus textos y tus fotos, conservo tu dominio y redirijo cada dirección antigua; una web corporativa a medida empieza en 1500${NBSP}€. Antes de decidir, la herramienta gratuita «Probar mi web» comprueba, entre otras cosas, si tu web está preparada para verse en el móvil. Y si es un WordPress antiguo, a veces basta con una actualización: te lo digo en la primera opinión.`,
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No me desplazo: para rehacer una web, necesito tus contenidos y el acceso a tu dominio, y todo se hace a distancia.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'La web de un artesano que atrae clientes, web corporativa o herramienta a medida, ayudas para financiar una web, actualizaciones de Google, aparecer en ChatGPT: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu web de Wix',
    description: `Su enlace, lo que te falta y lo que quieres conservar. Primera opinión gratuita en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se construye nada antes de que aceptes un precio.`,
    button: 'Describir mi web de Wix',
  },
  mobileContactBar: {
    text: '¿Tu web de Wix se queda corta?',
    buttonLabel: 'Describir mi web',
  },
}
