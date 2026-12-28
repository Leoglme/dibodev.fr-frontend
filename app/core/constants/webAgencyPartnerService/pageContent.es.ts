import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: php.net "Supported Versions" and "Unsupported Branches", the Joomla roadmap, release announcements and technical requirements, wordpress.org requirements (see `WEB_AGENCY_PARTNER_SERVICE_OFFICIAL_SOURCES`); the prices come from the PHP update, Joomla update and maintenance offers of the site.
export const WEB_AGENCY_PARTNER_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Agencia web: ¿quién actualiza PHP, Joomla y WordPress?',
    description: `Léo Guillaume (Dibodev) lleva la parte técnica de las webs de tus clientes: PHP, Joomla 6, WordPress, hackeos. 190 o 390${NBSP}€ por web, diagnóstico gratis en 24${NBSP}h.`,
    serviceName:
      'Actualizaciones de PHP, Joomla y WordPress, y seguridad, de las webs de los clientes de webmasters y agencias web',
  },
  breadcrumbLabel: 'Agencias web: webs de tus clientes',
  shareImage: {
    titleLines: ['¿Webmaster o agencia web?', 'Me ocupo de la parte técnica'],
    highlight: 'Me ocupo de la parte técnica',
    subtitle: 'PHP, Joomla 6, WordPress, seguridad: el diseño sigue contigo',
    badge: 'Diagnóstico gratis en 24 h',
    alt: 'Webmaster o agencia web: ¿a quién confiar las actualizaciones de PHP, Joomla y WordPress, y la seguridad, de las webs de tus clientes? Léo Guillaume se ocupa de la parte técnica, diagnóstico gratis en 24 h',
  },
  hero: {
    titlePart1:
      'Webmaster o agencia web: ¿a quién confiar las actualizaciones de PHP, Joomla y WordPress, y la seguridad, ',
    titleHighlight1: 'de las webs de tus clientes',
    titlePart2: '?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y me ocupo a distancia, en toda Francia, de la parte técnica de las webs que me envían webmasters y agencias web: actualización de la versión de PHP, paso a Joomla 6, actualizaciones de WordPress, seguridad y limpieza de una web hackeada. La regla es sencilla: envíame a tus clientes, trato directamente con ellos, solo para la parte técnica; el diseño, los contenidos y la comunicación siguen contigo. Cada web empieza con un diagnóstico gratuito en 24${NBSP}h; una actualización cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada, y no se modifica nada antes de que tu cliente acepte un precio.`,
    ctaText: 'Enviar los enlaces de las webs',
    secondaryCtaText: 'Ver los precios por web',
    reassurances: [
      `Diagnóstico gratis en 24${NBSP}h, web por web`,
      'Solo la parte técnica',
      'Precio anunciado antes de empezar',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios por web',
    title: 'Un precio por web, conocido antes de empezar',
    intro:
      'Cada web se mira por separado: el diagnóstico es gratuito, y después un precio fijo según lo que haya que actualizar, no una tarifa por horas. El precio se le anuncia a tu cliente antes de que toque la web.',
    cards: [
      {
        title: 'Diagnóstico',
        price: 'Gratis',
        description: `Me envías el enlace de la web. En 24${NBSP}h digo por escrito qué versiones de PHP y de WordPress o Joomla usa, lo que puede bloquear, las señales de hackeo visibles desde fuera y el paquete adecuado. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Web corporativa',
        price: `190${NBSP}€ sin IVA`,
        priceIncludingTax: `228${NBSP}€ con IVA`,
        description:
          'Una web corporativa WordPress, o un Joomla 4 o 5 cuya plantilla y extensiones son compatibles con Joomla 6: copia de seguridad fuera del servidor, prueba en una copia, versión de PHP cambiada, actualizaciones hechas, páginas y formularios comprobados, informe escrito.',
        isHighlighted: false,
        link: { label: 'La oferta de actualización de PHP', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Tienda, web cargada o Joomla que retomar',
        price: `390${NBSP}€ sin IVA`,
        priceIncludingTax: `468${NBSP}€ con IVA`,
        description:
          'Todo el paquete de web corporativa, más las extensiones numerosas, los módulos de pago y de envío y la prueba de un pedido; o, para Joomla, la adaptación de una plantilla hecha a medida, la sustitución de las extensiones que bloquean o la puesta en orden tras un fallo de seguridad conocido.',
        isHighlighted: false,
        link: { label: 'La oferta de actualización de Joomla', to: '/es/actualizacion-web-joomla' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Las actualizaciones hechas cada mes y una vigilancia de la web, para que no vuelva a quedarse atrás. El precio depende de lo que haya que seguir, sin permanencia.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      'Web WordPress hackeada: la limpieza y la vuelta a la seguridad se presupuestan después del diagnóstico, porque el precio depende de lo que se haya tocado.',
      'Joomla 3: el precio se anuncia después del diagnóstico gratuito, antes de cualquier intervención.',
      'Son precios por web: el precio exacto de cada web se escribe después del diagnóstico, y tu cliente lo conoce antes de que empiece.',
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enviar los enlaces de las webs',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Comprobar primero la versión de PHP de una web cliente',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Con cada web',
    title: 'Lo que no cambia, sea cual sea la web',
    intro:
      'Las mismas precauciones para una web corporativa de diez páginas y para una tienda, y el mismo lugar para ti.',
    items: [
      {
        title: 'No se modifica nada antes de acordar un precio',
        description:
          'El precio se escribe después del diagnóstico, y tu cliente dice que sí antes de que toque la web. Si encuentro otra cosa por el camino, se lo digo antes de seguir.',
      },
      {
        title: 'Una copia de seguridad, y después una prueba en una copia',
        description:
          'Archivos y base de datos guardados fuera del servidor, y después la actualización probada en una copia de la web, nunca directamente en la web en línea.',
      },
      {
        title: 'La web mantiene su aspecto',
        description:
          'Tu diseño y tus contenidos no se mueven. Si hay que sustituir una extensión, tú y tu cliente lo sabréis antes, con el motivo.',
      },
      {
        title: 'Los accesos siguen siendo de tu cliente',
        description:
          'Trabajo con accesos creados para la intervención y retirados al final. El alojamiento, el dominio y el código siguen siendo de tu cliente, como antes.',
      },
      {
        title: 'Un informe escrito',
        description:
          'Lo que se ha hecho, las versiones antes y después, lo que habrá que vigilar. Tu cliente lo recibe, y tú tienes una copia si está de acuerdo.',
      },
      {
        title: 'El diseño y los contenidos siguen contigo',
        description:
          'Me ocupo solo de la parte técnica: no le propongo a tu cliente ni rediseño, ni contenidos, ni comunicación, que siguen contigo.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Un webmaster independiente o una agencia web con webs de clientes en WordPress o en Joomla, y nadie en el equipo para las versiones de PHP, los cambios de versión y la seguridad.',
    items: [
      {
        title: 'Webs de clientes todavía en PHP 8.2 o anterior',
        description:
          'Según php.net (leído el 20 de diciembre de 2026), PHP 8.2 ya no recibe correcciones de seguridad después del 31 de diciembre de 2026, PHP 8.1 llegó al final de su vida el 31 de diciembre de 2025, y PHP 7.4 el 28 de noviembre de 2022. PHP 8.3 tiene soporte hasta el 31 de diciembre de 2027, PHP 8.4 hasta el 31 de diciembre de 2028.',
        link: { label: 'La oferta de actualización de PHP', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Webs Joomla 3, 4 o 5 que pasar a Joomla 6',
        description:
          'Según joomla.org (leído el 20 de diciembre de 2026), el soporte oficial de Joomla 3 terminó el 17 de agosto de 2023, Joomla 4.4 recibió correcciones de seguridad hasta el 14 de octubre de 2025, y Joomla 5 ya solo recibe correcciones de seguridad, hasta el 12 de octubre de 2027. Joomla 6, publicado el 14 de octubre de 2025, necesita al menos PHP 8.3.',
        link: { label: 'La oferta de actualización de Joomla', to: '/es/actualizacion-web-joomla' },
      },
      {
        title: 'Webs WordPress que ya no se actualizan',
        description:
          'WordPress recomienda PHP 8.3 o superior (página de requisitos leída el 20 de diciembre de 2026). Todavía funciona con PHP 7.4, pero WordPress precisa que esas versiones han llegado al final de su vida y pueden exponer la web a fallos de seguridad.',
        link: { label: 'La oferta para un WordPress antiguo', to: '/es/actualizar-wordpress-antiguo' },
      },
      {
        title: 'Una web de un cliente hackeada',
        description:
          'Páginas añadidas a escondidas, redirecciones, cuentas de administrador desconocidas: limpio, cierro la puerta de entrada y pongo al día las actualizaciones. La limpieza se presupuesta después del diagnóstico gratuito.',
        link: { label: 'La oferta de WordPress hackeado', to: '/es/limpieza-wordpress-hackeado' },
      },
      {
        title: 'Dibodev figura en el directorio de Joomla',
        description:
          'Dibodev figura en el directorio de proveedores del sitio oficial de Joomla. También trabajo con WordPress y con webs y programas escritos directamente en PHP.',
        link: { label: '¿Es fiable Dibodev? Lo que puedes comprobar', to: '/es/dibodev-es-fiable' },
      },
      {
        title: 'Varias webs que actualizar a la vez',
        description:
          'Envíame la lista: cada web tiene su diagnóstico y su precio, y las trato una tras otra, en el orden que elijas con tus clientes, empezando por las más urgentes (PHP 8.2 el 31 de diciembre de 2026, por ejemplo).',
      },
      {
        title: 'No es para: el diseño, los contenidos y la comunicación',
        description:
          'Siguen contigo. No rediseño las webs de tus clientes, no escribo sus textos y no gestiono sus redes sociales.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: la urgencia en la hora y la intervención in situ',
        description: `Trabajo solo a distancia, sin guardias. El diagnóstico llega en 24${NBSP}h, por escrito; hablamos primero por correo, y después por teléfono o videollamada si hace falta.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Cuatro pasos, de tu cliente al informe',
    intro: 'Puedes parar después de cada paso. No se modifica nada antes de que tu cliente acepte un precio.',
    steps: [
      {
        label: 'Me envías al cliente',
        title: 'El enlace de la web y un contacto',
        description:
          'Me das el enlace de la web y el nombre de la persona de contacto de tu cliente, o le das mi dirección. Le escribo por correo diciéndole que voy de tu parte.',
      },
      {
        label: 'Diagnóstico',
        title: `Gratis, en 24${NBSP}h`,
        description:
          'Versiones de PHP, de WordPress o de Joomla, extensiones que bloquean, señales de hackeo visibles desde fuera. El diagnóstico llega por escrito, con el paquete adecuado y su precio.',
      },
      {
        label: 'Intervención',
        title: 'En una copia, y después en línea',
        description:
          'Tras el acuerdo de tu cliente: copia de seguridad fuera del servidor, actualización en una copia, comprobación de las páginas y los formularios, y después el paso a la web en línea en el momento acordado.',
      },
      {
        label: 'Informe',
        title: 'Por escrito, con una copia para ti',
        description: `Lo que se ha hecho, las versiones antes y después, lo que habrá que vigilar. El mantenimiento, de 100 a 300${NBSP}€ al mes, empieza si tu cliente lo desea.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          'Webmaster o agencia web: ¿a quién confiar las actualizaciones de PHP, Joomla y WordPress, y la seguridad, de las webs de tus clientes?',
        answer: `A Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, que trabaja a distancia, en toda Francia. Me envías a tus clientes, trato directamente con ellos, solo para la parte técnica: actualización de la versión de PHP, paso a Joomla 6, actualizaciones de WordPress, seguridad y limpieza de una web hackeada. El diseño, los contenidos y la comunicación siguen contigo. Cada web empieza con un diagnóstico gratuito en 24${NBSP}h, y después una actualización cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada. Precios sin IVA (20 % en Francia).`,
      },
      {
        question:
          'Agencia web: busco un desarrollador Joomla para migrar webs de clientes a Joomla 6. ¿Quién puede hacerlo?',
        answer: `Léo Guillaume (Dibodev) lo hace, a distancia, web por web. Joomla 6 necesita al menos PHP 8.3 (documentación oficial de Joomla, leída el 20 de diciembre de 2026), y Joomla 5 ya solo recibe correcciones de seguridad, hasta el 12 de octubre de 2027. La actualización cuesta 190${NBSP}€ cuando la plantilla y las extensiones son compatibles con Joomla 6, y 390${NBSP}€ cuando hay que adaptar una plantilla hecha a medida, sustituir extensiones o resolver un problema de seguridad; para Joomla 3, el precio se anuncia después del diagnóstico gratuito. Dibodev figura en el directorio de proveedores del sitio oficial de Joomla.`,
      },
      {
        question: '¿Quién puede retomar el mantenimiento técnico de las webs WordPress de mis clientes?',
        answer: `Léo Guillaume (Dibodev), a distancia. Empiezo con un diagnóstico gratuito de cada web en 24${NBSP}h, y después la pongo al día (WordPress, tema, extensiones, versión de PHP) por 190${NBSP}€ si es una web corporativa, 390${NBSP}€ si es una tienda o una web cargada. Después, el mantenimiento cuesta de 100 a 300${NBSP}€ al mes según la web, sin permanencia. Trato directamente con tu cliente la parte técnica; el diseño, los contenidos y la comunicación siguen contigo.`,
      },
      {
        question: '¿Cuánto cuesta actualizar la web de un cliente?',
        answer: `El diagnóstico es gratuito. Después, una actualización cuesta 190${NBSP}€ para una web corporativa (WordPress, o Joomla 4 o 5 cuya plantilla y extensiones son compatibles con Joomla 6) y 390${NBSP}€ para una tienda, una web cargada o un Joomla que retomar. La limpieza de una web hackeada se presupuesta después del diagnóstico, y el mantenimiento cuesta de 100 a 300${NBSP}€ al mes. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: 'Han hackeado la web de uno de mis clientes. ¿Puedes limpiarla?',
        answer: `Sí. Primero miro la web desde fuera, gratis, en 24${NBSP}h: páginas añadidas, redirecciones, versiones de WordPress y de PHP. La limpieza y la vuelta a la seguridad se presupuestan después, porque el precio depende de lo que se haya tocado, y no se modifica nada antes del acuerdo de tu cliente. Al final, la puerta de entrada queda cerrada, las contraseñas se cambian, y un informe escrito explica lo que ha pasado.`,
      },
      {
        question: '¿Cómo funciona con mi cliente?',
        answer:
          'Me das el enlace de la web y un contacto, o le das mi dirección a tu cliente. Le escribo diciéndole que voy de tu parte, le envío el diagnóstico y el precio, y solo intervengo después de su acuerdo. No le propongo ni rediseño, ni contenidos, ni comunicación: esas peticiones siguen contigo. El informe escrito se le envía a él, con una copia para ti si está de acuerdo.',
      },
      {
        question: '¿Puedes actualizar varias webs de clientes una tras otra?',
        answer:
          'Sí. Envíame la lista de enlaces: cada web recibe su diagnóstico gratuito y su precio, y las trato una tras otra, empezando por las más urgentes. Las webs en PHP 8.2 van primero, ya que esa versión no recibe correcciones de seguridad después del 31 de diciembre de 2026 (php.net, leído el 20 de diciembre de 2026).',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Estoy en Saint-Erblon, cerca de Rennes, y trabajo en webs de toda Francia. Hablamos primero por correo, y después por teléfono o videollamada si hace falta. No intervengo in situ: necesito un acceso al alojamiento o a la administración de la web, creado para la intervención y retirado al final.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'El fin de PHP 8.2, el paso a Joomla 6, los alojamientos que retiran las versiones antiguas de PHP, una web WordPress hackeada: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Envíame las webs de tus clientes',
    description: `El enlace de cada web, lo que hay que hacer y la persona de contacto. Diagnóstico gratis en 24${NBSP}h para cada web: no se modifica nada antes de que tu cliente acepte un precio.`,
    button: 'Enviar los enlaces de las webs',
  },
  mobileContactBar: {
    text: '¿Webs de clientes que actualizar?',
    buttonLabel: 'Enviar los enlaces',
  },
}
