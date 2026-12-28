import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: the OpenAI, Claude, v0 and Lovable help pages on publishing, Google Search Central on mobile-first indexing and crawling, Entreprendre.Service-Public on the legal notice and cookies (see `AI_MOCKUP_WEBSITE_SERVICE_OFFICIAL_SOURCES`); the prices come from the pricing, trade websites and maintenance pages of the site.
export const AI_MOCKUP_WEBSITE_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Maqueta de web hecha con IA: ¿quién la convierte en web real?',
    description: `Léo Guillaume (Dibodev) convierte tu maqueta de IA en una web de verdad, desde 1500${NBSP}€ a medida o 290${NBSP}€ con plantilla. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Convertir la maqueta de una web hecha con IA en una web en línea, que puedes modificar y que Google puede leer',
  },
  breadcrumbLabel: 'De maqueta con IA a web real',
  shareImage: {
    titleLines: ['¿Una maqueta hecha con IA?', 'La convierto en web real'],
    highlight: 'La convierto en web real',
    subtitle: 'Dominio, móvil, formulario, aviso legal, Google',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Has hecho la maqueta de tu web con una IA? Léo Guillaume la convierte en una web real, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Maqueta de web hecha con IA: ¿quién puede convertirla en ',
    titleHighlight1: 'una web de verdad',
    titlePart2: '?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Parto de tu maqueta tal como está (una imagen, un archivo HTML o un enlace) y la convierto en una web de verdad, en línea con tu propio dominio, que modificas tú. A distancia, en toda Francia.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo. Una web a medida empieza en 1500${NBSP}€; una web sobre plantilla cuesta 290${NBSP}€ en un solo pago.`,
    ctaText: 'Enseñar mi maqueta',
    secondaryCtaText: 'Ver los precios',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Precio anunciado antes de empezar',
      'Web y dominio a tu nombre',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'Dos formas de tener una web de verdad, según tu presupuesto',
    intro:
      'Si te importa el diseño de tu maqueta, es una web a medida. Si quieres sobre todo una web cuidada al menor precio, es una web sobre plantilla. Estos son los precios que ya muestra este sitio.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías la maqueta: imagen, archivo o enlace. En 48${NBSP}h te digo por correo lo que se puede conservar, lo que falta, y si no te bastaría con la herramienta de tu IA. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Tu maqueta en web a medida',
        price: `Desde 1500${NBSP}€ sin IVA`,
        description:
          'Una web corporativa de pocas páginas, rápida, construida a partir de tu maqueta y que actualizas tú. El código es tuyo. El precio exacto está escrito en un presupuesto, antes de empezar.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
      {
        title: 'Web sobre plantilla, por oficio',
        price: `290${NBSP}€ sin IVA`,
        priceIncludingTax: `348${NBSP}€ con IVA`,
        description: `Un solo pago, dominio y alojamiento incluidos, en línea en 48${NBSP}h. El diseño es el de la plantilla, no el de tu maqueta: incorpora tus textos, tus fotos y tu color.`,
        isHighlighted: false,
        link: { label: 'Las webs por oficio', to: '/es/pagina-web-por-oficio' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Para una web a medida: alojamiento, copias de seguridad, actualizaciones y pequeños cambios, según la web. Es opcional: la web sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      'Una tienda en línea, un sistema de reservas o un área de clientes dibujados en la maqueta piden más trabajo: el precio se anuncia después de la primera opinión, antes de empezar.',
      'La web sobre plantilla no tiene mantenimiento mensual. Para una web a medida, el dominio y el alojamiento se contratan a tu nombre, y su coste se indica en el presupuesto.',
      'Precios sin IVA (20 % en Francia). Trabajo a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enseñar mi maqueta',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: '¿Ya está en línea? Probar mi web gratis',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'De la maqueta a la web',
    title: 'Lo que le falta a una maqueta para ser una web',
    intro:
      'Una maqueta hecha con IA muestra un diseño, unos colores, un orden de lectura y a menudo textos de ejemplo. Es un buen comienzo, y lo conservo. Esto es lo que añado.',
    items: [
      {
        title: 'Un dominio tuyo y un alojamiento',
        description:
          'Un archivo en tu ordenador solo lo ves tú. Pongo la web en línea en una dirección tuya, con HTTPS. La web y el dominio están a tu nombre, no al mío.',
      },
      {
        title: 'Una web comprobada en el móvil',
        description: `Una imagen no dice cómo queda la página en una pantalla pequeña. Lo ajusto y lo compruebo. La versión móvil es también la que usa Google para clasificar una web (página leída el 28${NBSP}de${NBSP}diciembre de 2026).`,
      },
      {
        title: 'Un formulario que envía de verdad',
        description:
          'En una maqueta, el botón «Enviar» suele ser un simple dibujo. Lo conecto a tu buzón y hago un envío de prueba real antes de publicar la web.',
      },
      {
        title: 'El aviso legal y las cookies',
        description: `En Francia, la web de una empresa debe decir quién la publica, cómo contactarte y quién la aloja (Service-Public, página leída el 28${NBSP}de${NBSP}diciembre de 2026). Preparo esa página contigo. Solo añado un aviso de cookies si la web usa rastreadores que necesitan consentimiento.`,
        link: { label: 'El generador gratuito de aviso legal', to: '/es/herramientas/generador-aviso-legal' },
      },
      {
        title: 'Una web rápida y legible para Google',
        description:
          'Imágenes más ligeras, textos de verdad en lugar de textos dentro de una imagen, un título y una descripción por página, un mapa del sitio enviado a Google. No prometo una posición: nadie puede garantizarla.',
      },
      {
        title: 'Textos que cambias sin mí',
        description:
          'Cambias un horario, un precio o una foto desde un editor, sin tocar el código ni volver a pedírselo a la IA. El código se guarda en un repositorio a tu nombre: otro desarrollador puede continuar.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Un artesano, un comerciante o un autónomo que ha diseñado su futura web con una IA y se atasca a la hora de convertirla en una web.',
    items: [
      {
        title: 'Tienes una imagen de tu futura web',
        description:
          'ChatGPT u otra herramienta te ha dibujado una bonita página de inicio, pero es una imagen: no se puede pulsar nada. La reconstruyo como página real, con textos y botones de verdad.',
      },
      {
        title: 'Tienes un archivo HTML que funciona en tu ordenador',
        description:
          'Se abre en tu equipo, y nada más. Leo el código, conservo lo que está limpio, rehago el resto y lo pongo en línea.',
      },
      {
        title: 'Tu página está publicada, pero en la dirección de la herramienta',
        description: `Según sus páginas de ayuda (leídas el 28${NBSP}de${NBSP}diciembre de 2026), v0 publica por defecto en una dirección vercel.app y Lovable en una dirección lovable.app. Puedes conectar tu propio dominio; en Lovable hace falta un plan de pago.`,
      },
      {
        title: 'Has diseñado tu web en Canva o en un programa de diseño',
        description:
          'Envíame el enlace o una exportación. Los colores, las tipografías y el orden de los bloques me sirven de plano para construir la web.',
      },
      {
        title: 'Tu web hecha con IA está en línea, pero nadie la encuentra',
        description:
          'La herramienta gratuita «Probar mi web» lee tu página de inicio y comprueba ocho puntos, entre ellos cómo se ve en el móvil, el título, la descripción y el aviso legal.',
        link: { label: 'Probar mi web gratis', to: '/es/herramientas/probar-mi-web' },
      },
      {
        title: 'No es una web, es una aplicación',
        description:
          'Cuentas de usuario, una base de datos, pagos, hechos con Lovable, Bolt o Cursor: retomarla es otro trabajo, con sus propios precios.',
        link: {
          label: 'La oferta para retomar una aplicación hecha con IA',
          to: '/es/recuperar-aplicacion-lovable-bolt',
        },
      },
      {
        title: 'No está pensado para: una sola página sin formulario, o una prueba',
        description:
          'Para probar una idea o enseñar una página a unas pocas personas, basta con la herramienta de tu IA o un creador de webs. Guarda tu dinero: te lo diré en la primera opinión en lugar de venderte una web.',
        isOutOfScope: true,
      },
      {
        title: 'No está pensado para: urgencias ni intervenciones presenciales',
        description: `Trabajo solo a distancia, sin guardias. Respondo en 48${NBSP}h, primero por correo y después por teléfono.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo se hace',
    title: 'Cuatro pasos, de tu maqueta a la web en línea',
    intro: 'Puedes parar después de cada paso. No se construye nada antes de que aceptes un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías la maqueta y dos líneas sobre tu actividad. Te respondo por correo: lo que se puede conservar, lo que falta y el camino más barato para ti.',
      },
      {
        label: 'Presupuesto',
        title: 'Un precio escrito, con opciones',
        description:
          'Las páginas imprescindibles, lo que puede esperar, lo que sería un extra: tú eliges. El precio queda fijado antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'Tu maqueta se convierte en web',
        description:
          'Construyo las páginas en una dirección provisional. Las miras en tu móvil y en tu ordenador, sustituimos los textos de ejemplo por los tuyos, y das el visto bueno.',
      },
      {
        label: 'Publicación',
        title: 'En tu dirección, con todo comprobado',
        description:
          'Conecto tu dominio, pruebo el formulario y envío la web a Google. Recibes los accesos y unas instrucciones escritas para cambiar tus textos.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          'He hecho la maqueta de mi web con una IA. ¿Quién puede convertirla en una web de verdad con poco presupuesto?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, parte de tu maqueta tal como está (imagen, archivo HTML o enlace) y la convierte en una web de verdad, en línea, a distancia, en toda Francia. Una web corporativa a medida construida a partir de la maqueta empieza en 1500${NBSP}€. Si el presupuesto es menor, una web sobre plantilla cuesta 290${NBSP}€ en un solo pago, dominio y alojamiento incluidos, pero con el diseño de la plantilla. La primera opinión es gratuita, en 48${NBSP}h, por correo, y el precio se anuncia antes de empezar. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: 'ChatGPT me ha hecho el código de mi web, ¿cómo la pongo en línea?',
        answer: `Necesitas un dominio y un alojamiento, subir los archivos y comprobar la página en el móvil. Con un plan Plus o Pro, ChatGPT también puede publicar una web con ChatGPT Sites: según OpenAI (página leída el 28${NBSP}de${NBSP}diciembre de 2026), no está disponible en los planes Free y Go, una web nueva es privada por defecto y el dominio ya tiene que ser tuyo. Para una página sencilla, prueba primero eso. Si el formulario no envía nada, si la página se ve mal o si quieres cambiar tus textos por tu cuenta, me encargo yo: web a medida desde 1500${NBSP}€.`,
      },
      {
        question: '¿Por qué mi web hecha con IA no aparece en Google?',
        answer: `A menudo porque es muy reciente, sigue siendo privada, o porque Google tiene poco que leer en ella: textos dentro de imágenes, el mismo título en todas partes, ninguna página que hable de tu oficio y de tu ciudad. Según Google (página leída el 28${NBSP}de${NBSP}diciembre de 2026), rastrear una página tarda de unos días a unas semanas, y pedirlo no garantiza aparecer en los resultados. Compruebo que Google puede leer la web, escribo un título y una descripción por página y envío el mapa del sitio. No prometo una posición.`,
      },
      {
        question: '¿Cuánto cuesta una web hecha a partir de una maqueta de IA?',
        answer: `Una web corporativa a medida de pocas páginas empieza en 1500${NBSP}€, con el precio exacto escrito en un presupuesto. Una web sobre plantilla cuesta 290${NBSP}€ en un solo pago, dominio y alojamiento incluidos, en línea en 48${NBSP}h. El mantenimiento de una web a medida es opcional, de 100 a 300${NBSP}€ al mes. Una maqueta no siempre baja el precio: ahorra idas y venidas sobre el diseño, pero la web está por construir. Para una tienda o reservas en línea, el precio se anuncia después de la primera opinión, antes de empezar.`,
      },
      {
        question: '¿Vas a conservar mi maqueta o a rehacerlo todo?',
        answer:
          'Conservo el diseño: colores, orden de los bloques, tono. En cuanto al código, depende. Si está limpio, parto de él; si es una imagen, o un código difícil de ampliar, reconstruyo las páginas iguales o casi. Cuando un detalle no funciona en el móvil o se lee mal, te lo enseño y propongo otra cosa. Das el visto bueno antes de publicar.',
      },
      {
        question: '¿Puedo publicar directamente la página hecha con Claude, v0 o Lovable?',
        answer: `Sí, y para una prueba suele bastar. Según sus páginas de ayuda (leídas el 28${NBSP}de${NBSP}diciembre de 2026), una creación publicada desde Claude se abre con un enlace público, sin cuenta de Claude; v0 publica en una dirección vercel.app y permite añadir tu dominio; Lovable publica en una dirección lovable.app y pide un plan de pago para conectar el tuyo. Te queda a ti comprobar el formulario, el aviso legal, cómo se ve en el móvil y lo que Google puede leer.`,
      },
      {
        question: '¿Podré cambiar mis textos yo mismo?',
        answer:
          'Sí, tanto con la web a medida como con la web sobre plantilla: cambias tus textos, tus fotos y tus precios desde un editor, sin tocar el código. La web y el dominio están a tu nombre, y puedes confiar la continuación a otra persona cuando quieras.',
      },
      {
        question: '¿Qué tengo que enviarte, y trabajas a distancia?',
        answer:
          'Una imagen, un archivo o el enlace de la maqueta, tu oficio, tu ciudad y lo que debe conseguir la web: llamadas, solicitudes de presupuesto, enseñar tus trabajos. Si ya tienes un dominio, dímelo. Trabajo solo a distancia, desde Saint-Erblon, cerca de Rennes, con empresas de toda Francia: primero por correo y después por teléfono.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'La web de un artesano que atrae clientes, web corporativa o herramienta a medida, ayudas para financiar una web, aparecer en ChatGPT, salir de Lovable: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Enséñame tu maqueta',
    description: `Una imagen, un archivo o un enlace, y lo que la web debe hacer por ti. Primera opinión gratuita en 48${NBSP}h, por correo, y después un precio escrito: no se construye nada antes de que lo aceptes.`,
    button: 'Enseñar mi maqueta',
  },
  mobileContactBar: {
    text: '¿Una maqueta hecha con IA?',
    buttonLabel: 'Enseñar mi maqueta',
  },
}
