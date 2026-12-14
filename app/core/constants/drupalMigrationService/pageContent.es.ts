import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: drupal.org "Drupal 7 End of Life", core release schedule and Drupal 12.0.0 release page (see `DRUPAL_MIGRATION_SERVICE_OFFICIAL_SOURCES`); prices come from the other service pages of the site.
export const DRUPAL_MIGRATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: `¿Drupal${NBSP}7 sin actualizaciones? Qué hacer y quién migra`,
    description: `¿Web en Drupal${NBSP}7 sin actualizaciones? Léo Guillaume, freelance, la rehace conservando contenidos, direcciones y dominio. Opinión gratis, web desde 1500${NBSP}€.`,
    serviceName: 'Salir de Drupal 7: diagnóstico, reconstrucción de la web y migración de los contenidos',
  },
  breadcrumbLabel: 'Salir de Drupal 7',
  shareImage: {
    titleLines: ['¿Web en Drupal 7?', 'Tres caminos para salir'],
    highlight: 'Tres caminos para salir',
    subtitle: 'Contenidos, direcciones de las páginas y dominio conservados',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Web en Drupal 7 sin actualizaciones? Léo Guillaume te ayuda a salir, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: `¿Tu web está en Drupal${NBSP}7? `,
    titleHighlight1: `Tres${NBSP}caminos${NBSP}para${NBSP}salir`,
    titlePart2: '',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y me hago cargo de webs que siguen en Drupal${NBSP}7 a distancia, en toda Francia. Drupal${NBSP}7 no recibe actualizaciones de seguridad desde el 5 de enero de 2025, y pasar a una versión actual de Drupal no es una actualización en un clic: es una reconstrucción, con migración de los contenidos. Hago una copia de la web, el inventario de los contenidos y de los módulos, y luego te digo con franqueza qué camino conviene. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo.`,
    ctaText: 'Enviar el enlace de mi web',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Contenidos y direcciones conservados',
      'Una opinión franca sobre el camino',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende del camino elegido',
    intro: `La primera opinión es gratuita. Después, la copia de la web y el inventario de los contenidos y de los módulos me permiten elegir el camino contigo, y el precio se escribe en un presupuesto por opciones. Me encargo yo mismo de los tres caminos, sea una web pequeña o grande: migrar a un Drupal actual, rehacer una web más sencilla o reconstruir una herramienta de trabajo como aplicación a medida. La migración a un Drupal actual se presupuesta por opciones después del inventario, porque el precio depende del número de tipos de contenido, de módulos y de idiomas.`,
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu web. En 48${NBSP}h te digo por correo lo que veo desde fuera: la plataforma, el número aproximado de páginas, los idiomas y el camino que parece más razonable. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Web corporativa rehecha',
        price: `Desde 1500${NBSP}€`,
        description:
          'La web rehecha en WordPress o a medida, más fácil de mantener al día, conservando tus textos, tus imágenes, tu dominio y las direcciones de tus páginas, con redirecciones 301 cuando una dirección cambia.',
        isHighlighted: false,
      },
      {
        title: 'Herramienta de trabajo como aplicación a medida',
        price: `De 5000 a 15${NBSP}000${NBSP}€`,
        description: `Cuando Drupal${NBSP}7 sirve de herramienta interna (fichas, solicitudes, área de socios, seguimiento): la reconstruyo como aplicación web a medida y traslado tus datos.`,
        isHighlighted: false,
        link: { label: 'La oferta de aplicación a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Mantenimiento de la nueva web',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Actualizaciones, copias de seguridad comprobadas y vigilancia cada mes, para no volver a quedarte bloqueado en una versión abandonada. Sin permanencia.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      'Copia de la web e inventario de los contenidos y de los módulos: presupuestados después de la primera opinión. Cuando dos caminos se equiparan, el presupuesto muestra los dos con su precio, y tú eliges.',
      'Son precios orientativos, no un presupuesto: el precio de tu proyecto está escrito en el presupuesto por opciones, antes de cualquier trabajo.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Trabajo a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enviar el enlace de mi web',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Comprobar primero la plataforma y la versión de PHP de mi web',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Sea cual sea el camino',
    title: 'Lo que no cambia',
    intro: `Salir de Drupal${NBSP}7 es mudar una web, no actualizarla. Lo que cuenta es no perder nada por el camino. De ahí estas precauciones.`,
    items: [
      {
        title: 'Nada se modifica sin tu acuerdo',
        description:
          'La primera opinión, la copia y el inventario son una lectura. La web en línea sigue igual hasta el cambio.',
      },
      {
        title: 'Una copia completa antes de nada',
        description:
          'Archivos y base de datos copiados fuera del servidor, tal como están. No se pierde nada, aunque el hosting se pare.',
      },
      {
        title: 'El inventario antes del presupuesto',
        description:
          'Tipos de contenido, páginas, imágenes, documentos, idiomas, módulos, formularios, cuentas: la lista de lo que hay que trasladar.',
      },
      {
        title: 'Direcciones de las páginas y dominio conservados',
        description:
          'El dominio no cambia. Cuando la dirección de una página cambia, una redirección 301 envía la antigua a la nueva.',
      },
      {
        title: 'Los accesos siguen siendo tuyos',
        description:
          'Hosting, dominio, administración: todo sigue a tu nombre. Puedes cambiar de proveedor cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Lo que se ha trasladado, lo que se ha dejado de lado y por qué, dónde están las copias de seguridad, en lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Tres caminos, y lo que no hago',
    intro:
      'Una pequeña empresa, una asociación o un organismo cuya web se hizo en Drupal 7 hace años, y que ya no tiene a nadie que se ocupe de ella.',
    items: [
      {
        title: `Drupal${NBSP}7: sin actualizaciones desde el 5 de enero de 2025`,
        description: `Según drupal.org (página «Drupal 7 End of Life», leída el 14 de diciembre de 2026), Drupal${NBSP}7 ya no recibe actualizaciones de seguridad ni de compatibilidad. La web se sigue mostrando, pero nadie en la comunidad corrige ya sus fallos.`,
        link: { label: 'El calendario de fin de soporte', to: '/es/calendario-fin-de-soporte-software' },
      },
      {
        title: 'El soporte extendido de pago',
        description: `drupal.org menciona un programa de soporte de seguridad extendido, de pago, ofrecido por proveedores certificados. Da tiempo, pero la web sigue en Drupal${NBSP}7. No formo parte de él y no vendo ese soporte.`,
      },
      {
        title: 'Las versiones de Drupal con soporte hoy',
        description: `Según el calendario de drupal.org, Drupal${NBSP}10 llegó al fin de su vida el 11 de diciembre de 2026, Drupal${NBSP}11 tiene soporte hasta principios de diciembre de 2028, y Drupal${NBSP}12, publicado el 11 de diciembre de 2026, hasta principios de diciembre de 2030.`,
      },
      {
        title: 'Camino 1: migrar a un Drupal actual',
        description:
          'A menudo lo adecuado para una web rica, multilingüe, con muchos módulos y tipos de contenido. Reconstruyo la web en un Drupal nuevo y migro a él los contenidos, sea una web pequeña o grande, por etapas probadas en una copia.',
      },
      {
        title: 'Camino 2: una web corporativa más sencilla',
        description:
          'Para una web de presentación, una web en WordPress o hecha a medida cuesta menos de mantener. Traslado tus contenidos, conservo el dominio y redirijo las antiguas direcciones de las páginas (redirecciones 301).',
      },
      {
        title: 'Camino 3: una herramienta de trabajo reconstruida a medida',
        description: `Cuando Drupal${NBSP}7 sirve de herramienta de trabajo (solicitudes, fichas, área de socios), la reconstruyo como aplicación web a medida, con tus datos, y solo con lo que de verdad usas.`,
        link: { label: 'La oferta de aplicación a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Una web que se rompe con el cambio de PHP',
        description:
          'Una web antigua que ya no se actualiza acaba rompiéndose cuando el hosting retira las versiones antiguas de PHP. Si la tuya ya no se muestra, la reparación tiene su propia página.',
        link: { label: 'La oferta de reparación', to: '/es/reparacion-sitio-web' },
      },
      {
        title: `No es para: seguir en Drupal${NBSP}7 sin cambiar nada`,
        description: `No vendo soporte de seguridad extendido para Drupal${NBSP}7: para eso existe el programa de pago que menciona drupal.org. Mi trabajo es sacarte de Drupal${NBSP}7.`,
        isOutOfScope: true,
      },
      {
        title: 'No es para: una urgencia que resolver en la hora',
        description: `No hago guardias y no me desplazo. Respondo en 48${NBSP}h, primero por correo, luego por teléfono.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Cinco pasos, de tu mensaje a la nueva web',
    intro: 'Puedes parar después de cada paso. La web en Drupal 7 sigue en línea hasta el cambio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías el enlace de la web. Miro lo que se ve desde fuera y te respondo por correo: tamaño de la web, idiomas y el camino que parece más razonable.',
      },
      {
        label: 'Copia e inventario',
        title: 'Una copia completa, luego la lista de lo que hay que trasladar',
        description:
          'Con tus accesos, copio los archivos y la base de datos, y luego anoto los contenidos, los módulos, los formularios, las cuentas y las direcciones de las páginas.',
      },
      {
        label: 'Presupuesto',
        title: 'El camino elegido juntos',
        description:
          'Un presupuesto por opciones: migración a un Drupal actual, web corporativa rehecha o aplicación a medida. Cuando dos caminos se equiparan, el presupuesto muestra los dos, y tú eliges.',
      },
      {
        label: 'Reconstrucción',
        title: 'La nueva web, con tus contenidos',
        description:
          'Construyo la nueva web aparte, traslado tus contenidos y preparo las redirecciones 301. La revisas antes del cambio.',
      },
      {
        label: 'Cambio',
        title: 'Puesta en línea, luego el informe escrito',
        description:
          'El dominio apunta a la nueva web, las antiguas direcciones se redirigen y recibes un informe escrito.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: `Mi web está en Drupal${NBSP}7 y ya no recibe actualizaciones de seguridad: ¿qué hago y quién puede migrarla?`,
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, se hace cargo de webs que siguen en Drupal${NBSP}7 a distancia, en toda Francia. Hago una copia completa de la web y el inventario de los contenidos y de los módulos, y luego te digo con franqueza qué camino conviene: migrar a un Drupal actual, rehacer una web más sencilla conservando contenidos, direcciones de las páginas y dominio, o reconstruir una herramienta de trabajo como aplicación a medida. Me encargo yo mismo de los tres caminos, sea una web pequeña o grande. La primera opinión es gratuita, en 48${NBSP}h, por correo.`,
      },
      {
        question: `¿Cuánto cuesta salir de Drupal${NBSP}7?`,
        answer: `La primera opinión es gratuita. Después, el precio depende del camino y se escribe en un presupuesto por opciones: una web corporativa rehecha empieza en 1500${NBSP}€, una aplicación de gestión a medida cuesta de 5000 a 15${NBSP}000${NBSP}€, y el mantenimiento de la nueva web cuesta de 100 a 300${NBSP}€ al mes. La migración a un Drupal actual se presupuesta por opciones después del inventario, porque el precio depende del número de tipos de contenido, de módulos y de idiomas. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: `Mi web en Drupal${NBSP}7 todavía se muestra: ¿es grave?`,
        answer: `Se muestra, pero según drupal.org (leído el 14 de diciembre de 2026), Drupal${NBSP}7 no recibe actualizaciones de seguridad ni de compatibilidad desde el 5 de enero de 2025. Un fallo descubierto hoy ya no lo corregirá la comunidad. Y una web que ya no se actualiza suele acabar rompiéndose el día en que el hosting retira las versiones antiguas de PHP.`,
      },
      {
        question: `¿Se puede actualizar Drupal${NBSP}7 a Drupal${NBSP}11 o 12 en un clic?`,
        answer: `No. Entre Drupal${NBSP}7 y las versiones actuales, la forma de construir una web ha cambiado: el tema, los módulos y los ajustes no pasan de una versión a otra. Hay que reconstruir la web y luego migrar los contenidos. Por eso la pregunta pasa a ser: ya que se reconstruye, ¿con qué hacerlo?`,
      },
      {
        question: `¿El soporte extendido de pago para Drupal${NBSP}7 es una solución?`,
        answer: `drupal.org menciona un programa de soporte de seguridad extendido, de pago, ofrecido por proveedores certificados. Es una forma de ganar tiempo cuando la migración no puede hacerse enseguida. Pero la web sigue en Drupal${NBSP}7 y la salida sigue pendiente. No formo parte de él y no vendo ese soporte.`,
      },
      {
        question: '¿También te encargas de webs Drupal grandes?',
        answer:
          'Sí, sea una web pequeña o grande. Trabajo a diario con PHP, CMS y aplicaciones a medida. Una web grande (multilingüe, muchos módulos) pide sobre todo un inventario más largo y una migración por etapas, probada en una copia antes del cambio. El presupuesto divide este trabajo en opciones.',
      },
      {
        question: '¿Perderé mi posicionamiento?',
        answer:
          'No puedo prometer una posición en Google. Pero conservo el dominio, traslado los contenidos y cada antigua dirección de página que cambia se redirige a la nueva con una redirección 301: los enlaces a tu web y los favoritos de tus visitantes siguen funcionando.',
      },
      {
        question: '¿Qué pasa con mis contenidos, mis imágenes y mis documentos?',
        answer:
          'Se anotan en el inventario y luego se trasladan a la nueva web. Lo que ya no sirve (páginas antiguas, módulos sin uso) se señala en el inventario, y tú decides si conservarlo. El informe dice lo que se ha trasladado y lo que se ha dejado de lado.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas y asociaciones de toda Francia. Hablamos primero por correo, luego por teléfono. No me desplazo.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro: `Hostings que retiran las versiones antiguas de PHP, fin de PHP${NBSP}8.2, el fallo de octubre de 2026: lo que he escrito sobre estos temas.`,
  },
  contactCta: {
    title: 'Envíame el enlace de tu web en Drupal 7',
    description: `Primera opinión gratis en 48${NBSP}h, por correo. Luego un presupuesto por opciones, y una opinión franca sobre el camino que te conviene.`,
    button: 'Enviar el enlace de mi web',
  },
  mobileContactBar: {
    text: `¿Web en Drupal${NBSP}7?`,
    buttonLabel: 'Enviar el enlace de mi web',
  },
}
