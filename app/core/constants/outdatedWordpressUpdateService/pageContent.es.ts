import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: php.net "Supported Versions", wordpress.org "Download", "Requirements" and "Security" (see `OUTDATED_WORDPRESS_UPDATE_SERVICE_OFFICIAL_SOURCES`); the prices come from the PHP update and maintenance pages of the site.
export const OUTDATED_WORDPRESS_UPDATE_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿WordPress sin actualizar desde hace años? Quién puede hacerlo',
    description: `¿WordPress sin actualizar desde hace años? Léo Guillaume, freelance, lo pone al día sin romperlo, a distancia: 190${NBSP}€ para una web corporativa.`,
    serviceName: 'Actualización de una web WordPress sin actualizar desde hace años (WordPress, tema, plugins, PHP)',
  },
  breadcrumbLabel: 'Actualizar un WordPress antiguo',
  shareImage: {
    titleLines: ['¿WordPress sin actualizar desde hace años?', 'Lo pongo al día'],
    highlight: 'Lo pongo al día',
    subtitle: 'Copia, actualización por etapas, plugins sustituidos, PHP con soporte',
    badge: 'Web corporativa: 190 €',
    alt: '¿WordPress sin actualizar desde hace años? Léo Guillaume lo pone al día sin romperlo, 190 € para una web corporativa',
  },
  hero: {
    titlePart1: '¿Tu WordPress no se actualiza desde hace años? ',
    titleHighlight1: `Lo${NBSP}pongo${NBSP}al${NBSP}día`,
    titlePart2: ' sin romperlo',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y pongo al día webs WordPress olvidadas desde hace años, a distancia, en toda Francia. Tema antiguo, maquetador visual, plugins abandonados, versión de PHP superada: primero hago una copia completa de la web fuera del servidor, actualizo por etapas en una copia, sustituyo lo que ya no tiene mantenimiento, después hago el cambio y te escribo lo que he hecho. Empieza con una primera opinión gratuita en 24${NBSP}h, por correo; la actualización cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada.`,
    ctaText: 'Enviar el enlace de mi web',
    secondaryCtaText: 'Ver los precios',
    reassurances: [
      `Primera opinión gratis en 24${NBSP}h`,
      'Copia de la web antes de nada',
      'Precios anunciados de antemano',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Ofertas y precios',
    title: 'Dos tarifas cerradas, un precio conocido antes de empezar',
    intro: `La primera opinión es gratuita. Después, la actualización tiene un precio fijo según el tamaño de la web, no una tarifa por horas que se dispara. El único caso que queda fuera es un tema que ya no tiene ningún mantenimiento: te lo digo en la primera opinión, y el presupuesto muestra entonces dos opciones.`,
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu web. En 24${NBSP}h te digo por correo lo que veo desde fuera: la versión de WordPress cuando se muestra, la versión de PHP cuando el servidor la enseña, el tema y lo que puede bloquear. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Web corporativa WordPress',
        price: `190${NBSP}€ sin IVA`,
        priceIncludingTax: `228${NBSP}€ con IVA`,
        description:
          'Copia de seguridad fuera del servidor, prueba en una copia, actualización de WordPress, del tema y de los plugins, plugin abandonado sustituido cuando bloquea, paso a una versión de PHP con soporte, control de la portada, de las páginas y de la administración, informe escrito.',
        isHighlighted: false,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Tienda o web cargada',
        price: `390${NBSP}€ sin IVA`,
        priceIncludingTax: `468${NBSP}€ con IVA`,
        description:
          'Todo lo de la web corporativa, más los plugins numerosos, los módulos de pago y de envío, la prueba de un pedido y de los formularios, y el arreglo si un plugin se rompe por el camino.',
        isHighlighted: false,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Seguimiento mensual después',
        price: `100${NBSP}€ sin IVA al mes`,
        description:
          'Actualizaciones cada mes y vigilancia, para no volver al punto de partida dentro de cinco años. Sin permanencia.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      `Tema sin mantenimiento o maquetador abandonado: el presupuesto muestra dos opciones, repararlo o rehacer la web. Una web corporativa rehecha empieza en 1500${NBSP}€, con tus textos, tus fotos, tu dominio y las direcciones de tus páginas.`,
      `Web hackeada (redirecciones, páginas desconocidas en Google): la limpieza tiene su propia oferta. Mantenimiento más amplio de una web o una herramienta: de 100 a 300${NBSP}€ al mes.`,
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enviar el enlace de mi web',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Probar primero mi web gratis',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada actualización',
    title: 'Lo que no cambia, sea cual sea la edad de la web',
    intro:
      'Una web que lleva cinco años sin actualizar rara vez se rompe por una sola cosa. Es la acumulación: WordPress, el tema, los plugins y PHP han avanzado sin ella. De ahí estas precauciones.',
    items: [
      {
        title: 'Nada se modifica sin tu acuerdo',
        description:
          'La primera opinión y el inventario son una lectura. La actualización empieza cuando has dicho que sí a un precio.',
      },
      {
        title: 'Una copia completa fuera del servidor',
        description:
          'Archivos y base de datos copiados fuera del hosting, tal como están. Si una etapa sale mal, volvemos a esa copia.',
      },
      {
        title: 'Por etapas, en una copia',
        description:
          'No salto cinco años de golpe en la web en línea. Las actualizaciones pasan primero por una copia de la web, en un orden que evita bloqueos: plugins, tema, WordPress y luego PHP.',
      },
      {
        title: 'Los plugins abandonados, sustituidos',
        description:
          'Un plugin que ya no recibe actualizaciones se sustituye por otro con mantenimiento que hace lo mismo, conservando tus ajustes cuando es posible.',
      },
      {
        title: 'Los accesos siguen siendo tuyos',
        description:
          'Hosting, dominio, administración: todo sigue a tu nombre. Puedes cambiar de proveedor cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Las versiones de antes y de después, lo que se ha sustituido, lo que queda por vigilar, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una pequeña empresa, un autónomo o una asociación cuya web WordPress se hizo hace años, y que ya nadie se atreve a actualizar.',
    items: [
      {
        title: 'El botón «Actualizar» te da miedo',
        description:
          'Con razón: en una web que lleva años sin actualizar, pulsarlo todo de golpe puede mostrar un error crítico. Un tema antiguo, un maquetador visual o un plugin abandonado no siempre siguen la nueva versión de WordPress o de PHP.',
      },
      {
        title: 'Quien hizo la web ya no está',
        description:
          'Una agencia cerrada, un sobrino, un antiguo empleado. Lo primero es recuperar los accesos al hosting y a la administración: te digo cuáles necesito, y siguen a tu nombre.',
      },
      {
        title: 'Tu web funciona con una versión antigua de PHP',
        description: `Según php.net (página «Supported Versions», leída el 14 de diciembre de 2026), PHP${NBSP}8.2 deja de recibir correcciones de seguridad después del 31 de diciembre de 2026, y PHP${NBSP}8.3 después del 31 de diciembre de 2027. Los hostings retiran luego las versiones antiguas y pasan las webs a una más reciente: una web que se ha quedado atrás puede romperse de un día para otro.`,
        link: { label: 'El calendario de fin de soporte', to: '/es/calendario-fin-de-soporte-software' },
      },
      {
        title: 'WordPress lleva varias versiones de retraso',
        description: `En wordpress.org (páginas «Download» y «Security», leídas el 14 de diciembre de 2026), la versión propuesta es WordPress${NBSP}7.2, y solo la última versión tiene soporte oficial. Las correcciones enviadas a versiones antiguas son un gesto del equipo de seguridad, no un compromiso.`,
      },
      {
        title: 'Tu web ya está caída',
        description:
          'El mensaje «Ha habido un error crítico en esta web», una página en blanco, un error 500: primero se repara, después se actualiza. La reparación tiene su propia página.',
        link: { label: 'La oferta de reparación', to: '/es/reparacion-sitio-web' },
      },
      {
        title: 'Una web que hace cosas raras',
        description:
          'Una redirección a otra web, páginas que no has escrito en Google: una web que lleva mucho sin actualizar es un blanco fácil. Si es el caso, hay que limpiarla antes de actualizarla.',
        link: { label: `La oferta de limpieza de una web${NBSP}hackeada`, to: '/es/limpieza-wordpress-hackeado' },
      },
      {
        title: 'No es para: una web hecha con un creador online',
        description:
          'Con Wix, Jimdo o Shopify, es el editor quien hace las actualizaciones. No hay nada que actualizar por tu parte; te lo digo en la primera opinión.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: una web cuyos accesos nadie puede recuperar',
        description:
          'Sin acceso al hosting ni a la administración, no puedo copiar ni actualizar nada; tu hosting a menudo puede devolvértelos, hay que empezar por ahí. No intervengo in situ ni hago guardias: respondo por correo primero, por teléfono después.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Cinco pasos, de tu mensaje a la web al día',
    intro: 'Puedes parar después de cada paso. Nada se modifica antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 24${NBSP}h`,
        description:
          'Me envías el enlace. Miro lo que se ve desde fuera y te respondo por correo: versiones visibles, tema, lo que puede bloquear, la tarifa que corresponde.',
      },
      {
        label: 'Copia',
        title: 'Una copia completa fuera del servidor',
        description:
          'Con tus accesos, copio los archivos y la base de datos, y hago el inventario: tema, maquetador, plugins, y los que ya no tienen mantenimiento.',
      },
      {
        label: 'Actualización',
        title: 'Por etapas, en una copia',
        description:
          'Plugins, tema, WordPress y luego una versión de PHP con soporte. Los plugins abandonados se sustituyen. Si el tema ya no tiene mantenimiento, paro y te propongo las dos opciones del presupuesto.',
      },
      {
        label: 'Control',
        title: 'Páginas y formularios comprobados',
        description:
          'Comparo la copia actualizada con la web actual: portada, páginas clave, menús, formularios de contacto, y el pedido en una tienda.',
      },
      {
        label: 'Cambio',
        title: 'La web al día en línea, y luego el informe',
        description:
          'La versión actualizada sustituye a la antigua, y vuelvo a comprobar en línea. Recibes un informe escrito de las versiones y de lo que se ha sustituido.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          'Mi web WordPress no se actualiza desde hace 5 años: ¿quién puede actualizarla sin romperlo todo, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, pone al día webs WordPress que llevan años sin actualizar, a distancia, en toda Francia. Hago una copia completa de la web fuera del servidor, actualizo por etapas en una copia (plugins, tema, WordPress y luego PHP), sustituyo los plugins abandonados, compruebo las páginas y los formularios, después hago el cambio y te entrego un informe escrito. Cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada. La primera opinión es gratuita, en 24${NBSP}h, por correo. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: '¿Por qué no pulsar simplemente «Actualizar»?',
        answer:
          'Porque en una web que lleva años de retraso, todo se ha movido a la vez. Un plugin abandonado o un maquetador antiguo puede no funcionar con la nueva versión de WordPress o de PHP, y la web muestra entonces un error crítico. Sin una copia fuera del servidor, volver atrás se complica. Por eso actualizo por etapas, en una copia.',
      },
      {
        question: '¿Qué se arriesga si no se hace nada?',
        answer: `Dos cosas. Los fallos de seguridad: según wordpress.org (página «Security», leída el 14 de diciembre de 2026), solo la última versión de WordPress tiene soporte oficial, y un plugin abandonado no recibe ninguna corrección. Y el hosting: según php.net (leído el 14 de diciembre de 2026), PHP${NBSP}8.2 deja de recibir correcciones de seguridad después del 31 de diciembre de 2026; cuando el hosting retira una versión antigua, una web que se ha quedado atrás puede romperse sin avisar.`,
      },
      {
        question: '¿A qué versión de PHP hay que apuntar?',
        answer: `A una versión que siga teniendo soporte. En wordpress.org (páginas «Download» y «Requirements», leídas el 14 de diciembre de 2026), WordPress recomienda PHP${NBSP}8.3 o superior; todavía funciona con PHP${NBSP}7.4, pero esas versiones ya no tienen soporte. Según php.net, PHP${NBSP}8.3 recibe correcciones de seguridad hasta el 31 de diciembre de 2027 y PHP${NBSP}8.4 hasta el 31 de diciembre de 2028. Elijo la más reciente que tu tema y tus plugins soporten después de la actualización.`,
      },
      {
        question: '¿Y si mi tema ya no tiene mantenimiento?',
        answer: `Es el único caso que queda fuera de la tarifa. El presupuesto muestra entonces dos opciones con su precio: reparar el tema para que funcione con las versiones actuales, o rehacer la web. Una web corporativa rehecha empieza en 1500${NBSP}€, conservando tus textos, tus fotos, tu dominio y las direcciones de tus páginas. Tú eliges.`,
      },
      {
        question: '¿Mi web estará cortada durante la actualización?',
        answer:
          'No, la web sigue en línea durante todo el trabajo en la copia. El cambio en sí es breve; si necesita un minuto de corte, te aviso antes.',
      },
      {
        question: '¿Hay que rehacer la web en lugar de actualizarla?',
        answer:
          'Siempre miro primero si la actualización basta. La mayoría de las veces, basta. Rehacerla solo se justifica cuando el tema está abandonado y repararlo costaría casi lo mismo que una web nueva. En ese caso, te enseño los dos precios y tú decides.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos por correo primero, por teléfono después. No intervengo in situ: todo se hace con los accesos al hosting y a la administración.',
      },
      {
        question: '¿Cómo no volver al mismo punto dentro de cinco años?',
        answer: `Actualizando la web cada mes, con una copia de seguridad guardada fuera del servidor. Puedes hacerlo tú con el informe, o encargármelo: el seguimiento mensual de una web actualizada cuesta 100${NBSP}€ al mes, sin permanencia.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro: `Fin de PHP${NBSP}8.2, hostings que retiran las versiones antiguas, el fallo de octubre de 2026, webs hackeadas, copias de seguridad: lo que he escrito sobre estos temas.`,
  },
  contactCta: {
    title: 'Envíame el enlace de tu web',
    description: `Primera opinión gratis en 24${NBSP}h, por correo. Después un precio anunciado de antemano, y nada se modifica sin tu acuerdo.`,
    button: 'Enviar el enlace de mi web',
  },
  mobileContactBar: {
    text: '¿WordPress sin actualizar desde hace años?',
    buttonLabel: 'Enviar el enlace de mi web',
  },
}
