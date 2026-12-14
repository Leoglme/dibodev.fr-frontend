import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: PrestaShop news posts and devdocs, GitHub releases, php.net (see `PRESTASHOP_UPDATE_SERVICE_OFFICIAL_SOURCES`); prices come from the other service pages of the site.
export const PRESTASHOP_UPDATE_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: `¿PrestaShop${NBSP}1.7 sin mantenimiento? Quién actualiza mi tienda`,
    description: `¿Tienda en PrestaShop${NBSP}1.7 sin mantenimiento? Léo Guillaume, freelance, la pasa a una versión con soporte a distancia, en una copia. Opinión gratis en 48${NBSP}h.`,
    serviceName: 'Actualización de tiendas PrestaShop 1.7 a PrestaShop 8 o 9',
  },
  breadcrumbLabel: 'Actualización de PrestaShop 1.7',
  shareImage: {
    titleLines: ['¿Tienda en PrestaShop 1.7?', 'Te la actualizo'],
    highlight: 'Te la actualizo',
    subtitle: 'A PrestaShop 8 o 9, en una copia, pedidos y pago probados',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Tienda en PrestaShop 1.7? Léo Guillaume la actualiza a distancia, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: `¿Tu tienda está en PrestaShop${NBSP}1.7? `,
    titleHighlight1: `Te${NBSP}la${NBSP}actualizo`,
    titlePart2: ' a distancia',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y actualizo tiendas PrestaShop a distancia, en toda Francia. La 1.7 ya no tiene mantenimiento desde la salida de PrestaShop${NBSP}9, y no funciona con PHP${NBSP}8: hago una copia completa de la tienda, la actualizo en esa copia, pruebo los pedidos, el pago y los correos, y luego hacemos el cambio. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; la actualización se presupuesta después del diagnóstico, porque depende de tu tema y de tus módulos.`,
    ctaText: 'Enviar el enlace de mi tienda',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [`Primera opinión gratis en 48${NBSP}h`, 'Copia completa antes de nada', 'Pedidos y pago probados'],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'La actualización se presupuesta después del diagnóstico',
    intro: `No puedo darte un precio fijo para pasar de PrestaShop${NBSP}1.7 a 8 o 9: una tienda con el tema Classic y cinco módulos no pide el mismo trabajo que una tienda con un tema comprado, veinte módulos y overrides en el código. La primera opinión es gratuita. La actualización tiene un presupuesto por opciones, después del diagnóstico. Para que te sitúes, estos son los precios que muestro para las intervenciones más parecidas.`,
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu tienda. En 48${NBSP}h te digo por correo lo que veo desde fuera: la plataforma, la versión de PHP cuando el servidor la muestra, el tema y por dónde empezar. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Actualización de una tienda que mantiene su versión',
        price: `390${NBSP}€`,
        description: `Para una tienda que ya está en PrestaShop${NBSP}8 o 9: PHP, módulos y tema actualizados, módulos de pago y envío revisados, un pedido de prueba, copia de seguridad e informe incluidos. No es el precio de pasar de 1.7 a 8 o 9.`,
        isHighlighted: false,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Mantenimiento después de la actualización',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Actualizaciones mensuales de PrestaShop, de los módulos y de PHP, copias de seguridad comprobadas, vigilancia, según lo que haya que seguir. Sin permanencia.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      `Actualización de PrestaShop${NBSP}1.7 a 8 o 9: presupuesto después del diagnóstico. Cuando demasiados módulos no existen para la versión objetivo, el presupuesto muestra dos opciones con su precio, y tú eliges.`,
      'Son precios orientativos, no un presupuesto: el precio de tu intervención está escrito en el presupuesto por opciones, antes de cualquier cambio.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enviar el enlace de mi tienda',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Comprobar primero la plataforma y la versión de PHP de mi tienda',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada actualización',
    title: 'Lo que no cambia, sea cual sea la tienda',
    intro:
      'Una tienda son pedidos, clientes y pagos. No se actualiza directamente en línea esperando que todo salga bien. De ahí estas precauciones.',
    items: [
      {
        title: 'Nada se modifica sin tu acuerdo',
        description:
          'La primera opinión y el diagnóstico son una lectura. La actualización empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'Una copia completa antes de nada',
        description: 'Archivos y base de datos copiados fuera del servidor. Si algo sale mal, volvemos a esa copia.',
      },
      {
        title: 'La actualización hecha en una copia',
        description:
          'Toda la actualización se hace primero en una copia de la tienda, nunca directamente en la tienda en línea.',
      },
      {
        title: 'Pedidos, pago y correos probados',
        description:
          'Un pedido hecho de principio a fin en la copia: carrito, transportista, pago, correo de confirmación, factura.',
      },
      {
        title: 'Tus datos se conservan',
        description:
          'Productos, clientes, pedidos, direcciones de las páginas: todo se queda. El hosting y los accesos siguen a tu nombre.',
      },
      {
        title: 'Informe escrito',
        description:
          'Versiones antes y después, módulos actualizados o sustituidos, lo que habrá que vigilar, en lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una pequeña empresa o un comercio cuya tienda PrestaShop se hizo hace varios años, y que ya no tiene a nadie para actualizarla.',
    items: [
      {
        title: `PrestaShop${NBSP}1.7: sin mantenimiento`,
        description: `En enero de 2023, PrestaShop escribió que el mantenimiento de la 1.7.8 terminaría con la salida de PrestaShop${NBSP}9; la 9 se anunció el 10 de junio de 2025. La última versión publicada es la 1.7.8.11 (fuentes oficiales leídas el 14 de diciembre de 2026).`,
        link: { label: 'El calendario de fin de soporte', to: '/es/calendario-fin-de-soporte-software' },
      },
      {
        title: `La 1.7 no funciona con PHP${NBSP}8`,
        description: `Según la documentación de PrestaShop, la 1.7.8 acepta PHP${NBSP}7.1 a 7.4. Y php.net indica que PHP${NBSP}7.4 no recibe ninguna corrección desde el 28 de noviembre de 2022. La tienda funciona, por tanto, sobre un PHP que ya nadie corrige.`,
      },
      {
        title: `PrestaShop${NBSP}8: en soporte extendido`,
        description: `Desde el 4 de julio de 2025, la 8.2 solo recibe correcciones críticas y de seguridad, hasta la salida de PrestaShop${NBSP}10. Su documentación indica PHP${NBSP}7.2 a 8.1, y PHP${NBSP}8.1 ya no se corrige desde el 31 de diciembre de 2025.`,
      },
      {
        title: `PrestaShop${NBSP}9: la versión con soporte`,
        description: `Funciona con PHP${NBSP}8.1 a 8.4. Según php.net, PHP${NBSP}8.2 se corrige hasta el 31 de diciembre de 2026, 8.3 hasta el 31 de diciembre de 2027 y 8.4 hasta el 31 de diciembre de 2028. Es la versión a la que apunto cuando tus módulos existen para ella.`,
      },
      {
        title: 'Tema, módulos y overrides',
        description:
          'Ahí es donde se rompe: un tema comprado para la 1.7, módulos cuyo editor ha desaparecido, archivos «override» que modifican el núcleo de PrestaShop. Los reviso uno por uno en la copia antes de presupuestar.',
      },
      {
        title: 'Módulos de pago y de transporte',
        description:
          'Los módulos del banco y de los transportistas tienen que existir para la versión objetivo. Reviso cada uno y luego pruebo un pago y un envío en la copia.',
      },
      {
        title: 'Un hosting que retira las versiones antiguas de PHP',
        description: `Cuando el hosting retira PHP${NBSP}7.4, una tienda en 1.7 puede pararse de un día para otro. Mejor actualizar antes, en una copia, que después de una caída.`,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'No es para: una tienda grande con mucho desarrollo a medida',
        description:
          'Decenas de módulos hechos para ti, una conexión con un software de gestión o con marketplaces: una agencia PrestaShop con un equipo está mejor situada. Te lo digo desde la primera opinión.',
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
    title: 'Cinco pasos, de tu mensaje a la tienda actualizada',
    intro: 'Puedes parar después de cada paso. Nada se modifica antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías el enlace de la tienda. Miro lo que se ve desde fuera y te respondo por correo: plataforma, versión de PHP cuando se muestra, tema, por dónde empezar.',
      },
      {
        label: 'Copia e inventario',
        title: 'Una copia completa, luego la lista de lo que bloquea',
        description:
          'Con tus accesos, copio los archivos y la base de datos. Anoto la versión exacta, el tema, cada módulo y cada override, y lo que existe para la versión objetivo.',
      },
      {
        label: 'Presupuesto',
        title: 'Un presupuesto por opciones',
        description:
          'El precio de la actualización y, cuando demasiados módulos no existen para la versión objetivo, dos opciones con su precio. Tú eliges.',
      },
      {
        label: 'Actualización en la copia',
        title: 'Actualización y pruebas en la copia',
        description:
          'PrestaShop, PHP, tema y módulos actualizados en la copia. Luego las pruebas: pedidos, pago, transportistas, correos, administración.',
      },
      {
        label: 'Cambio',
        title: 'La tienda actualizada en línea, luego el informe',
        description:
          'El cambio se hace a la hora acordada, con una nueva copia de seguridad justo antes. Recibes un informe escrito de lo que se ha hecho.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: `Mi tienda está en PrestaShop${NBSP}1.7 y ya no tiene mantenimiento: ¿quién puede actualizarla a PrestaShop${NBSP}8 o 9?`,
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, actualiza tiendas PrestaShop a distancia, en toda Francia. Hago una copia completa de la tienda, reviso el tema, los módulos y los overrides, luego hago la actualización en la copia y pruebo los pedidos, el pago y los correos antes del cambio. Recibes un informe escrito. La primera opinión es gratuita, en 48${NBSP}h, por correo, y la actualización se presupuesta después del diagnóstico.`,
      },
      {
        question: `¿Cuánto cuesta actualizar una tienda PrestaShop${NBSP}1.7?`,
        answer: `La primera opinión es gratuita. El paso de 1.7 a 8 o 9 se presupuesta después del diagnóstico, porque depende del tema, del número de módulos y de los overrides. Para que te sitúes, estos son los precios que muestro para las intervenciones más parecidas: la actualización de PHP, de los módulos y del tema de una tienda que mantiene su versión cuesta 390${NBSP}€; el mantenimiento cuesta de 100 a 300${NBSP}€ al mes. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: 'Mi tienda en 1.7 todavía funciona: ¿por qué cambiar?',
        answer: `Porque ya no recibe correcciones, y el PHP sobre el que funciona tampoco. Según la documentación de PrestaShop, la 1.7.8 acepta PHP${NBSP}7.1 a 7.4, y php.net indica que PHP${NBSP}7.4 no se corrige desde el 28 de noviembre de 2022 (fuentes leídas el 14 de diciembre de 2026). Una tienda cobra pagos y guarda datos de clientes: es lo primero que hay que mantener al día. Y el día en que el hosting retire las versiones antiguas de PHP, la tienda puede pararse.`,
      },
      {
        question: `¿Hay que pasar a PrestaShop${NBSP}8 o directamente a la 9?`,
        answer: `Apunto a la 9 cuando tus módulos existen para ella. La 8.2 está en soporte extendido desde el 4 de julio de 2025 (solo correcciones críticas y de seguridad, hasta la salida de PrestaShop${NBSP}10), y su documentación indica PHP${NBSP}7.2 a 8.1, una versión de PHP que ya no se corrige desde el 31 de diciembre de 2025. La 9 funciona con PHP${NBSP}8.1 a 8.4, versiones que todavía se corrigen. El diagnóstico te dice cuál es realista para tu tienda.`,
      },
      {
        question: '¿Puedo usar yo mismo el módulo oficial de actualización?',
        answer:
          'Sí, PrestaShop ofrece un módulo oficial, «Update Assistant» (antes «1-Click Upgrade»). Pasa PrestaShop a una versión más reciente, pero no hace compatibles un tema o unos módulos comprados hace años, y el propio PrestaShop aconseja probar bien antes. Por eso lo uso en una copia, nunca directamente en la tienda en línea.',
      },
      {
        question: `¿Y si mi tema o algunos módulos no existen para PrestaShop${NBSP}9?`,
        answer:
          'Es el caso más frecuente en una tienda antigua. Un módulo abandonado se puede sustituir por uno equivalente, un tema comprado se puede adaptar o sustituir. Cuando faltan demasiados módulos, el presupuesto muestra dos opciones con su precio, por ejemplo conservar el tema sustituyendo los módulos, o partir de un tema reciente, y tú eliges.',
      },
      {
        question: '¿Conservaré mis productos, mis clientes y mis pedidos?',
        answer:
          'Sí. Una actualización conserva la base de datos: productos, categorías, clientes, pedidos, direcciones de las páginas. Lo compruebo en la copia antes del cambio, con un pedido hecho de principio a fin.',
      },
      {
        question: '¿Mi tienda estará cerrada?',
        answer:
          'No durante la preparación, que se hace en una copia. El cambio se hace a la hora acordada contigo, fuera de tus horas de venta, con una nueva copia de seguridad justo antes.',
      },
      {
        question: '¿Qué accesos necesitas?',
        answer:
          'Una cuenta de administrador de PrestaShop y un acceso al hosting (archivos y base de datos), para la copia y la versión de PHP. Si los tiene tu antiguo proveedor, tu hosting puede devolvértelos. Los retiras al final.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo, luego por teléfono. No me desplazo: todo se hace con los accesos al hosting y a la administración.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro: `Fin de PHP${NBSP}8.2, hostings que retiran las versiones antiguas, el fallo de octubre de 2026: lo que he escrito sobre estos temas.`,
  },
  contactCta: {
    title: 'Envíame el enlace de tu tienda',
    description: `Primera opinión gratis en 48${NBSP}h, por correo. Luego un presupuesto por opciones, y nada se modifica antes de tu acuerdo sobre un precio.`,
    button: 'Enviar el enlace de mi tienda',
  },
  mobileContactBar: {
    text: `¿Tienda en PrestaShop${NBSP}1.7?`,
    buttonLabel: 'Enviar el enlace de mi tienda',
  },
}
