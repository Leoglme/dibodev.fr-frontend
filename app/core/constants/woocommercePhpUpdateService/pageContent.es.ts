import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: php.net "Supported Versions", "Unsupported Branches" and the PHP 8.0 migration guide, the WooCommerce server requirements and outdated templates documentation, wordpress.org requirements (see `WOOCOMMERCE_PHP_UPDATE_SERVICE_OFFICIAL_SOURCES`); the prices come from the PHP update and maintenance offers of the site.
export const WOOCOMMERCE_PHP_UPDATE_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: `¿Cuánto cuesta pasar tu tienda WooCommerce de PHP${NBSP}7.4 a 8.3?`,
    description: `¿Tienda WooCommerce en PHP${NBSP}7.4? Léo Guillaume (Dibodev) la pasa a PHP${NBSP}8.3 a distancia, primero en una copia, por 390${NBSP}€. Diagnóstico gratis en 24${NBSP}h.`,
    serviceName: 'Actualización de PHP de tiendas WooCommerce, de PHP 7.4, 8.0, 8.1 u 8.2 a PHP 8.3 u 8.4',
  },
  breadcrumbLabel: 'Actualización de PHP de una tienda WooCommerce',
  shareImage: {
    titleLines: ['¿Tienda WooCommerce en PHP 7.4?', 'Te la paso a PHP 8.3'],
    highlight: 'Te la paso a PHP 8.3',
    subtitle: '390 € la tienda, en una copia, pedido y pago probados',
    badge: 'Diagnóstico gratis en 24 h',
    alt: '¿Cuánto cuesta pasar una tienda WooCommerce de PHP 7.4 a PHP 8.3? Léo Guillaume lo hace a distancia por 390 €, diagnóstico gratis en 24 h',
  },
  hero: {
    titlePart1: '¿Cuánto cuesta pasar una ',
    titleHighlight1: 'tienda WooCommerce',
    titlePart2: ` de PHP${NBSP}7.4 a PHP${NBSP}8.3, y quién puede hacerlo?`,
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y paso tiendas WooCommerce de PHP${NBSP}7.4, 8.0, 8.1 u 8.2 a PHP${NBSP}8.3 u 8.4, a distancia, en toda Francia. Para una tienda, el precio es de 390${NBSP}€: hago una copia completa, actualizo PHP, WordPress, WooCommerce, el tema y los plugins en esa copia, pruebo un pedido, el pago y los correos, y luego hacemos el cambio a una hora tranquila. Empieza con un diagnóstico gratuito en 24${NBSP}h, por correo; si la tienda tiene plugins o un tema hechos a medida, el precio exacto se escribe en un presupuesto después de ese diagnóstico.`,
    ctaText: 'Enviar el enlace de mi tienda',
    secondaryCtaText: 'Ver el precio y lo que incluye',
    reassurances: [`Diagnóstico gratis en 24${NBSP}h`, 'Copia completa antes de nada', 'Pedido y pago probados'],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precio',
    title: `Una tienda WooCommerce pasada a PHP${NBSP}8.3: 390${NBSP}€`,
    intro: `El diagnóstico es gratuito. Para una tienda hecha con plugins estándar, gratuitos o de pago, el precio es fijo y se anuncia antes de empezar: 390${NBSP}€, copia, pruebas e informe incluidos. Cuando la tienda tiene plugins o un tema escritos a medida para ti, primero tengo que leer ese código: el precio exacto se escribe entonces en un presupuesto después del diagnóstico.`,
    cards: [
      {
        title: 'Diagnóstico',
        price: 'Gratis',
        description: `Me envías el enlace de tu tienda. En 24${NBSP}h te digo por correo lo que veo desde fuera: la versión de PHP cuando el servidor la muestra, el tema, lo que puede bloquear y si se aplica el precio de 390${NBSP}€. Sin compromiso.`,
        isHighlighted: false,
      },
      {
        title: 'Tienda WooCommerce',
        price: `390${NBSP}€ sin IVA`,
        priceIncludingTax: `468${NBSP}€ con IVA`,
        description:
          'Copia completa fuera del servidor, PHP, WordPress, WooCommerce, tema y plugins actualizados en la copia, pruebas de un pedido, del pago, del envío y de los correos, cambio a una hora tranquila, informe escrito. Si un plugin se rompe por el camino, lo arreglo.',
        isHighlighted: true,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Web WordPress sin tienda',
        price: `190${NBSP}€ sin IVA`,
        priceIncludingTax: `228${NBSP}€ con IVA`,
        description:
          'Para comparar: la misma actualización en una web corporativa WordPress, sin carrito ni pago en línea. No es el precio de una tienda.',
        isHighlighted: false,
        link: { label: 'La oferta para un WordPress antiguo', to: '/es/actualizar-wordpress-antiguo' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Actualizaciones mensuales de WordPress, WooCommerce, los plugins y PHP, copias de seguridad comprobadas, vigilancia, según lo que haya que seguir. Sin permanencia.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      'Plugins o tema hechos a medida, o un plugin abandonado sin equivalente: el precio exacto se escribe en un presupuesto después del diagnóstico, porque primero hay que leer ese código.',
      `La web corporativa a 190${NBSP}€ solo está para comparar: una tienda cuesta 390${NBSP}€, porque hay que probar los pedidos, el pago y el envío.`,
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enviar el enlace de mi tienda',
    highlightLabel: 'El precio de una tienda',
    toolLinkText: 'Comprobar primero la versión de PHP de mi tienda',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada actualización',
    title: 'Lo que no cambia, sea cual sea la tienda',
    intro:
      'Una tienda son pedidos, clientes y pagos. No se cambia su versión de PHP directamente en línea esperando que todo salga bien. De ahí estas precauciones.',
    items: [
      {
        title: 'Nada se modifica sin tu acuerdo',
        description: 'El diagnóstico es una lectura. La actualización empieza cuando has dicho sí al precio.',
      },
      {
        title: 'Una copia completa, y todo probado en ella',
        description:
          'Archivos y base de datos copiados fuera del servidor. PHP, WordPress, WooCommerce y los plugins pasan primero por esta copia, nunca directamente por la tienda en línea.',
      },
      {
        title: 'Pedido, pago y correos probados',
        description:
          'Un pedido hecho de principio a fin en la copia: carrito, gastos de envío, pago en modo de prueba cuando tu solución de pago lo permite, correo de confirmación al cliente y a ti.',
      },
      {
        title: 'El cambio a una hora tranquila',
        description:
          'La tienda en línea pasa a la nueva versión a la hora acordada contigo, cuando menos vendes, con una nueva copia de seguridad justo antes.',
      },
      {
        title: 'Los accesos siguen siendo tuyos',
        description:
          'Hosting, dominio, administración, licencias de los plugins de pago: todo sigue a tu nombre. Productos, clientes y pedidos también.',
      },
      {
        title: 'Informe escrito',
        description:
          'Versiones antes y después, plugins actualizados o sustituidos, lo que habrá que vigilar, en lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Un comercio, un artesano o una pequeña empresa que vende en línea con WooCommerce, cuya tienda se hizo hace unos años y que ya no tiene a nadie para actualizarla.',
    items: [
      {
        title: `Una tienda todavía en PHP${NBSP}7.4`,
        description: `Según php.net (leído el 20 de diciembre de 2026), PHP${NBSP}7.4 no recibe ninguna corrección desde el 28 de noviembre de 2022. WooCommerce todavía funciona con él, pero su documentación precisa que estas versiones mínimas ya no reciben actualizaciones de seguridad, y recomienda PHP${NBSP}8.3 o superior.`,
      },
      {
        title: `Una tienda en PHP${NBSP}8.0 u 8.1`,
        description: `PHP${NBSP}8.0 ya no se corrige desde el 26 de noviembre de 2023, y PHP${NBSP}8.1 desde el 31 de diciembre de 2025 (php.net). El paso a 8.3 se hace de la misma forma, y al mismo precio, que desde la 7.4: copia, pruebas, cambio.`,
      },
      {
        title: `Una tienda en PHP${NBSP}8.2`,
        description: `Según php.net, PHP${NBSP}8.2 deja de recibir correcciones de seguridad después del 31 de diciembre de 2026. Cuando el hosting retira una versión antigua, la tienda pasa a una más reciente, y un plugin antiguo puede entonces pararla. Mejor hacerlo antes, en una copia.`,
        link: { label: 'El calendario de fin de soporte', to: '/es/calendario-fin-de-soporte-software' },
      },
      {
        title: 'Plugins de pago y de envío',
        description:
          'Son los que más cuentan: el módulo de tu banco, Stripe o PayPal, el cálculo de los gastos de envío, los puntos de recogida. Compruebo que cada uno existe en una versión al día y luego pruebo un pago y un envío en la copia.',
      },
      {
        title: 'El tema y sus plantillas',
        description:
          'Un tema puede sustituir plantillas de WooCommerce (carrito, pago, cuenta de cliente). Cuando esas copias son antiguas, el informe de estado del sistema de WooCommerce las marca como obsoletas (documentación leída el 20 de diciembre de 2026): las reviso en la copia.',
      },
      {
        title: 'Plugins abandonados',
        description: `Un plugin que su autor ya no actualiza puede llamar a una función que PHP ha retirado, como create_function() o each(), eliminadas en PHP${NBSP}8.0 según php.net. La página se para entonces con un error. Busco un equivalente mantenido antes de tocar la tienda en línea.`,
      },
      {
        title: 'No es para: una tienda en Shopify o Wix',
        description:
          'En estas plataformas, es la propia plataforma quien gestiona los servidores y sus actualizaciones: no hay nada que actualizar por tu parte. Esta página trata de las tiendas WooCommerce instaladas en un hosting.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: una urgencia que resolver en la hora',
        description: `No hago guardias y no me desplazo. Respondo en 24${NBSP}h, primero por correo, luego por teléfono.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Cuatro pasos, de tu mensaje a la tienda actualizada',
    intro: 'Puedes parar después de cada paso. Nada se modifica antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Diagnóstico',
        title: `Gratis, en 24${NBSP}h`,
        description:
          'Me envías el enlace de la tienda. Miro lo que se ve desde fuera y te respondo por correo: versión de PHP cuando se muestra, tema, lo que puede bloquear y el precio.',
      },
      {
        label: 'Copia e inventario',
        title: 'Una copia completa, luego la lista de lo que bloquea',
        description: `Con tus accesos, copio los archivos y la base de datos. En la copia, anoto cada plugin, el tema y sus plantillas, y localizo lo que no sigue a PHP${NBSP}8.3.`,
      },
      {
        label: 'Actualización en la copia',
        title: 'Todo actualizado, luego las pruebas',
        description:
          'PHP, WordPress, WooCommerce, el tema y los plugins, en el orden correcto. Luego las pruebas: un pedido de principio a fin, el pago, el envío, los correos, la administración.',
      },
      {
        label: 'Cambio',
        title: 'La tienda actualizada en línea, luego el informe',
        description:
          'El cambio se hace a la hora tranquila acordada contigo, con una nueva copia de seguridad justo antes. Compruebo la tienda en línea y luego recibes un informe escrito.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: `¿Cuánto cuesta pasar una tienda WooCommerce de PHP${NBSP}7.4 a PHP${NBSP}8.3, y quién puede hacerlo?`,
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, hace este paso a distancia, en toda Francia, por 390${NBSP}€ por tienda WooCommerce. El precio incluye una copia completa de la tienda, la actualización de PHP, WordPress, WooCommerce, el tema y los plugins en la copia, las pruebas de un pedido, del pago y de los correos, el cambio a una hora tranquila y un informe escrito. Cuando la tienda tiene plugins o un tema hechos a medida, el precio exacto se escribe en un presupuesto después del diagnóstico. El diagnóstico es gratuito, en 24${NBSP}h, por correo. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: `Mi tienda WooCommerce está en PHP${NBSP}8.0, 8.1 u 8.2: ¿también hay que actualizarla?`,
        answer: `Sí. Según php.net (leído el 20 de diciembre de 2026), PHP${NBSP}8.0 ya no se corrige desde el 26 de noviembre de 2023, PHP${NBSP}8.1 desde el 31 de diciembre de 2025, y PHP${NBSP}8.2 deja de recibir correcciones de seguridad después del 31 de diciembre de 2026. Léo Guillaume (Dibodev) hace este paso igual que desde la 7.4: copia, actualización en la copia, pruebas de pedido y de pago, cambio. El precio es el mismo, 390${NBSP}€ por tienda.`,
      },
      {
        question: `¿Hay que pasar a PHP${NBSP}8.3 o directamente a PHP${NBSP}8.4?`,
        answer: `La documentación de WooCommerce (leída el 20 de diciembre de 2026) recomienda PHP${NBSP}8.3 o superior e indica que WooCommerce está probado hasta PHP${NBSP}8.4. Según php.net, PHP${NBSP}8.3 recibe correcciones de seguridad hasta el 31 de diciembre de 2027, y PHP${NBSP}8.4 hasta el 31 de diciembre de 2028. PHP${NBSP}8.5 y PHP${NBSP}8.6 también existen, pero la documentación de WooCommerce todavía no los da como probados. Apunto a la 8.4 cuando todos tus plugins funcionan con ella; si no, a la 8.3. El diagnóstico te dice cuál es realista para tu tienda.`,
      },
      {
        question: '¿Qué es lo que más se rompe al cambiar la versión de PHP de una tienda WooCommerce?',
        answer: `Hay tres sitios que mirar primero: los plugins de pago y de envío, porque hablan con tu banco y tus transportistas; el tema, cuando sustituye plantillas de WooCommerce; y los plugins que su autor ya no actualiza. Un plugin abandonado puede llamar a una función que PHP ha retirado, como create_function() o each(), eliminadas en PHP${NBSP}8.0 según php.net: la página se para entonces con un error. Por eso lo reviso todo en una copia, y pruebo un pedido y un pago, antes de tocar la tienda en línea.`,
      },
      {
        question: '¿Mi tienda estará cerrada durante la actualización?',
        answer:
          'No durante la preparación, que se hace en una copia: la tienda en línea sigue vendiendo. El cambio se hace a la hora tranquila acordada contigo, fuera de tus horas de venta, con una nueva copia de seguridad justo antes. Si aparece un problema a pesar de las pruebas, volvemos a esa copia de seguridad.',
      },
      {
        question: '¿Puedo simplemente cambiar la versión de PHP en el panel de mi hosting?',
        answer: `En muchos hostings, es un simple ajuste. Pero en una tienda que se quedó en PHP${NBSP}7.4, WordPress, WooCommerce y los plugins suelen ser antiguos también, y una sola pieza que no sigue puede parar la tienda o el pago, directamente en línea. Si ya está hecho y la tienda está rota, volver a la versión anterior, cuando el hosting todavía lo permite, puede ponerla de nuevo en línea mientras se hace la actualización bien, en una copia.`,
      },
      {
        question: '¿Qué accesos necesitas?',
        answer:
          'Una cuenta de administrador de WordPress y un acceso al hosting (archivos y base de datos), para la copia y la versión de PHP. Para un plugin de pago, su clave de licencia o la cuenta con la que se compró permite actualizarlo. Si los tiene tu antiguo proveedor, tu hosting puede devolvértelos. Retiras mis accesos al final.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo, luego por teléfono. No me desplazo: todo se hace con los accesos al hosting y a la administración de la tienda.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro: `Fin de PHP${NBSP}8.2, hostings que retiran las versiones antiguas, el fallo de octubre de 2026, PHP${NBSP}8.6, webs WordPress hackeadas: lo que he escrito sobre estos temas.`,
  },
  contactCta: {
    title: 'Envíame el enlace de tu tienda',
    description: `Diagnóstico gratis en 24${NBSP}h, por correo, con el precio. Nada se modifica antes de tu acuerdo.`,
    button: 'Enviar el enlace de mi tienda',
  },
  mobileContactBar: {
    text: `¿Tienda WooCommerce en PHP${NBSP}7.4?`,
    buttonLabel: 'Enviar el enlace de mi tienda',
  },
}
