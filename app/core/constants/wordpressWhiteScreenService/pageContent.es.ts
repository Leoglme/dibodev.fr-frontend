import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: developer.wordpress.org "Common WordPress Errors" and "wp-config.php", make.wordpress.org "Fatal Error Recovery Mode in 5.2", translate.wordpress.org (Spanish wording of the maintenance message), php.net "Supported Versions" (see `WORDPRESS_WHITE_SCREEN_SERVICE_OFFICIAL_SOURCES`); the rest comes from the other service pages of the site.
export const WORDPRESS_WHITE_SCREEN_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿WordPress en pantalla blanca? Quién puede repararlo',
    description: `¿Tu web WordPress muestra una página en blanco? Léo Guillaume, freelance, encuentra la causa y la repara a distancia. Opinión gratis en 24${NBSP}h, desde 190${NBSP}€.`,
    serviceName: 'Reparación de webs WordPress que muestran una página en blanco (pantalla blanca, wp-admin en blanco)',
  },
  breadcrumbLabel: 'WordPress en pantalla blanca',
  shareImage: {
    titleLines: ['¿Tu WordPress está en blanco?', 'Te lo reparo'],
    highlight: 'Te lo reparo',
    subtitle: 'Pantalla blanca, administración en blanco, error crítico, modo de recuperación',
    badge: 'Primera opinión gratis en 24 h',
    alt: '¿Tu WordPress está en blanco? Léo Guillaume lo repara a distancia, primera opinión gratis en 24 h',
  },
  hero: {
    titlePart1: '¿Tu web WordPress está en blanco? ',
    titleHighlight1: `Te${NBSP}la${NBSP}reparo`,
    titlePart2: ' a distancia',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y reparo webs WordPress que solo muestran una página en blanco, a distancia, en toda Francia. Pantalla blanca para los visitantes, administración en blanco, mensaje de error crítico, correo de WordPress sobre el «modo de recuperación»: primero hago una copia de la web fuera del servidor, busco la causa (un plugin, el tema, la memoria de PHP, la versión de PHP, un archivo modificado), la corrijo y te escribo lo que he encontrado y hecho. Empieza con una primera opinión gratuita en 24${NBSP}h, por correo; la reparación empieza en 190${NBSP}€, con el precio escrito en un presupuesto después del diagnóstico.`,
    ctaText: 'Enviar el enlace de mi web',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 24${NBSP}h`,
      'Copia de la web antes de nada',
      'Informe escrito de la causa',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'La reparación se presupuesta después del diagnóstico',
    intro: `Una página en blanco es un síntoma, no una causa. Un plugin que desactivar no pide el mismo trabajo que un tema que ya no soporta la versión de PHP del hosting. La primera opinión es gratuita. La reparación empieza en 190${NBSP}€ y tiene un presupuesto por opciones, después del diagnóstico. Para que te sitúes, estos son los precios que muestro para las intervenciones más parecidas.`,
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu web, lo que ves y lo que cambió justo antes. En 24${NBSP}h te digo por correo lo que veo desde fuera, la pista más probable y por dónde empezar. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Reparación de la página en blanco',
        price: `Desde 190${NBSP}€ sin IVA`,
        priceIncludingTax: `228${NBSP}€ con IVA`,
        description:
          'Copia de la web, lectura de los registros de errores, corrección de lo que bloquea (plugin, tema, memoria, archivo modificado), comprobación de la web y de la administración, informe escrito. Precio exacto en el presupuesto, después del diagnóstico.',
        isHighlighted: false,
        link: { label: 'Reparación de web caída', to: '/es/reparacion-sitio-web' },
      },
      {
        title: 'Actualización de WordPress y PHP',
        price: `De 190 a 390${NBSP}€ sin IVA`,
        priceIncludingTax: `228 a 468${NBSP}€ con IVA`,
        description: `Cuando la página en blanco viene de una web demasiado antigua para la versión de PHP del hosting: WordPress, el tema, los plugins y PHP, 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada.`,
        isHighlighted: false,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Seguimiento y mantenimiento',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Después de la reparación, si quieres: las actualizaciones hechas cada mes, probadas, con una copia de seguridad fuera del servidor, para que la página en blanco no vuelva en la próxima actualización.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      `Reparación de una web caída: desde 190${NBSP}€. El precio exacto está escrito en un presupuesto después del diagnóstico, porque depende de la causa.`,
      `Son precios orientativos, no un presupuesto: el precio de tu intervención está escrito en el presupuesto por opciones, antes de cualquier cambio. Si la web es demasiado antigua para repararla a un precio razonable, una web corporativa rehecha empieza en 1500${NBSP}€.`,
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enviar el enlace de mi web',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Probar primero mi web gratis',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada reparación',
    title: 'Lo que no cambia, sea cual sea la causa',
    intro:
      'Ante una pantalla blanca, dan ganas de borrar plugins al azar o de reinstalarlo todo. Así es como se pierden ajustes, o el rastro de la causa. De ahí estas precauciones.',
    items: [
      {
        title: 'No se modifica nada antes de que aceptes',
        description:
          'La primera opinión y el diagnóstico son una lectura. La reparación empieza cuando has dicho que sí a un precio.',
      },
      {
        title: 'Una copia completa antes de nada',
        description:
          'Archivos y base de datos copiados fuera del servidor, en el estado en que están. Si una corrección sale mal, volvemos a esa copia.',
      },
      {
        title: 'La causa, no solo el síntoma',
        description:
          'Busco lo que provocó la página en blanco (un plugin, el tema, la memoria, la versión de PHP, un archivo modificado) para que no vuelva en la próxima actualización.',
      },
      {
        title: 'Los plugins desactivados, no borrados',
        description:
          'Para encontrar al culpable, desactivo los plugins uno a uno. Tus ajustes siguen en su sitio, y cada plugin se puede volver a activar.',
      },
      {
        title: 'Los accesos siguen siendo tuyos',
        description:
          'Hosting, dominio, administración: todo sigue a tu nombre. Puedes cambiar de proveedor cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description: 'Lo que bloqueaba, por qué, lo que he cambiado y lo que habrá que vigilar, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña empresa, un autónomo o una asociación cuya web WordPress solo muestra una página en blanco, y que ya no tiene a nadie que se ocupe de ella.',
    items: [
      {
        title: 'La web está en blanco para los visitantes',
        description: `Ni texto, ni error, nada. Es lo que se llama «la pantalla blanca de la muerte». Según la documentación oficial de WordPress («Common WordPress Errors», leída el 14${NBSP}de${NBSP}diciembre de 2026), la causa más frecuente es un plugin o el tema; un error de PHP detiene la página antes de que se muestre.`,
      },
      {
        title: 'La administración también está en blanco',
        description:
          'Ya no puedes entrar en wp-admin, así que tampoco desactivar el plugin culpable desde el escritorio. Hay que pasar por los archivos de la web, en el hosting: ahí es donde trabajo, primero en una copia.',
      },
      {
        title: 'Has recibido un correo sobre el «modo de recuperación»',
        description: `Desde WordPress${NBSP}5.2, cuando un plugin o el tema provoca un error fatal, WordPress envía un correo a la dirección de administración con un enlace al modo de recuperación. Este modo pone en pausa el plugin culpable solo para ti: tus visitantes siguen viendo la web rota. Guarda ese correo, suele nombrar el plugin.`,
      },
      {
        title: 'Una página en blanco tras una actualización o un cambio de PHP',
        description: `Basta con un plugin o un tema demasiado antiguo para la nueva versión de PHP. Según php.net (página «Supported Versions», leída el 14${NBSP}de${NBSP}diciembre de 2026), PHP${NBSP}8.2 deja de recibir correcciones de seguridad después del 31${NBSP}de${NBSP}diciembre de 2026: los hostings van a pasar webs a una versión más reciente.`,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: '«No disponible temporalmente por mantenimiento programado»',
        description:
          'Este mensaje se queda en pantalla cuando una actualización se ha interrumpido. WordPress coloca un archivo .maintenance en la raíz de la web durante cada actualización; si no se retira, la web se queda bloqueada. Borrarlo devuelve la web a internet, pero después hay que comprobar que la actualización terminó de verdad.',
      },
      {
        title: 'Una página en blanco que aparece sin ninguna actualización',
        description:
          'Nadie ha tocado la web y, sin embargo, está en blanco, o redirige a otro sitio: puede que esté hackeada. La limpieza tiene su propia página.',
        link: { label: `La oferta de limpieza de una web${NBSP}hackeada`, to: '/es/limpieza-wordpress-hackeado' },
      },
      {
        title: 'No está pensado para: una web que no responde en absoluto',
        description:
          'Si el navegador ni siquiera consigue llegar a la web, puede que la caída venga del hosting, no de WordPress. La herramienta gratuita «¿Tu hosting está caído?» de este sitio muestra el estado anunciado por seis hostings.',
        link: { label: 'Ver si mi hosting está caído', to: '/es/herramientas/hosting-caido' },
        isOutOfScope: true,
      },
      {
        title: 'No está pensado para: la urgencia que hay que resolver en una hora',
        description: `No hago guardias y no me desplazo. Respondo en 24${NBSP}h, primero por correo y después por teléfono. Una gran plataforma que no puede esperar necesita un equipo con servicio de guardia.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo se hace',
    title: 'Cuatro pasos, de la página en blanco a la web reparada',
    intro: 'Puedes parar después de cada paso. No se modifica nada antes de que aceptes un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 24${NBSP}h`,
        description:
          'Me envías el enlace, lo que ves y lo que cambió justo antes. Miro lo que se ve desde fuera y te respondo por correo: la pista más probable, por dónde empezar.',
      },
      {
        label: 'Copia y diagnóstico',
        title: 'Una copia fuera del servidor, y después la causa',
        description:
          'Con tus accesos al hosting, copio los archivos y la base de datos. Después leo los registros de errores, que a menudo nombran el archivo culpable. Recibes un presupuesto por opciones.',
      },
      {
        label: 'Reparación',
        title: 'Corregir lo que bloquea',
        description:
          'Desactivo o sustituyo el plugin culpable, corrijo el tema o el archivo modificado, ajusto la memoria de PHP si es ella. Lo que toca a las versiones pasa primero por una copia.',
      },
      {
        label: 'Comprobación',
        title: 'La web revisada, y después el informe escrito',
        description:
          'Compruebo la página de inicio, las páginas clave, los formularios y la administración. Recibes un informe escrito de la causa y de lo que se ha hecho.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: 'Mi web WordPress muestra una página en blanco (pantalla blanca): ¿quién puede repararla?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, repara webs WordPress que muestran una página en blanco, a distancia, en toda Francia: pantalla blanca para los visitantes, administración en blanco, error crítico, web bloqueada en mantenimiento. Hago una copia completa de la web fuera del servidor, busco la causa (plugin, tema, memoria, versión de PHP, archivo modificado), la corrijo y te entrego un informe escrito. La primera opinión es gratuita, en 24${NBSP}h, por correo; la reparación empieza en 190${NBSP}€.`,
      },
      {
        question: '¿Cuánto cuesta reparar un WordPress en pantalla blanca?',
        answer: `La primera opinión es gratuita. La reparación empieza en 190${NBSP}€; el precio exacto está escrito en un presupuesto después del diagnóstico, porque depende de la causa. Si la página en blanco viene de una web demasiado antigua para la versión de PHP del hosting, la actualización de WordPress, del tema, de los plugins y de PHP cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada. Una web corporativa rehecha empieza en 1500${NBSP}€, y el mantenimiento cuesta de 100 a 300${NBSP}€ al mes. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: 'Mi web está en blanco: ¿qué hago primero?',
        answer:
          'Apunta lo que cambió justo antes: una actualización de un plugin o del tema, un cambio hecho en el editor de temas, un mensaje del hosting sobre la versión de PHP. Mira el buzón de la dirección de administración de la web: WordPress suele enviar ahí un correo que nombra el plugin o el tema culpable. Después, envíame el enlace de la web y lo que has apuntado.',
      },
      {
        question: '¿Qué hay que evitar ante una página en blanco?',
        answer:
          'No borres plugins ni carpetas a mano: pierdes sus ajustes, y a veces el rastro de la causa. No reinstales WordPress encima sin copia. No restaures una copia de seguridad antigua sin saber qué provocó la caída: si es la versión de PHP, vuelve el mismo error. Y no dejes la visualización de errores activada en la web en línea, muestra rutas de archivos a todo el mundo.',
      },
      {
        question: 'He recibido un correo de WordPress sobre el «modo de recuperación»: ¿qué es?',
        answer: `Es una protección añadida en WordPress${NBSP}5.2. Cuando un plugin o el tema provoca un error fatal, WordPress envía a la dirección de administración un correo con un enlace. Ese enlace te permite entrar con el plugin culpable en pausa, solo para ti: la web sigue rota para tus visitantes hasta que el plugin se desactive, se corrija o se sustituya. Si no sabes cuál elegir, reenvíame ese correo.`,
      },
      {
        question: '¿La página en blanco puede venir de una falta de memoria?',
        answer: `Sí. Cuando PHP se queda sin memoria, la página se detiene, y el registro de errores muestra «Allowed memory size of … bytes exhausted». Según la documentación de WordPress (leída el 14${NBSP}de${NBSP}diciembre de 2026), WordPress intenta dar por defecto 40${NBSP}MB a PHP, y la constante WP_MEMORY_LIMIT del archivo wp-config.php permite pedir más, dentro del límite que fija el hosting. Pero si un plugin consume de forma anormal, aumentar la memoria solo aplaza la caída.`,
      },
      {
        question: 'He modificado el archivo functions.php y todo está en blanco: ¿qué hago?',
        answer:
          'Una sola errata en este archivo del tema basta para detener toda la web, administración incluida. Hay que volver a poner la versión anterior desde el hosting (gestor de archivos o FTP), ya que el editor de WordPress ya no es accesible. Si no guardaste la versión anterior, la copia original del tema o una copia de seguridad permiten recuperarla. Envíame lo que cambiaste y te digo qué volver a poner.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No me desplazo: para reparar una web, todo se hace con los accesos al hosting y a la administración.',
      },
      {
        question: '¿Cómo evito que vuelva la página en blanco?',
        answer: `Haciendo las actualizaciones cada mes, en una copia cuando tocan las versiones, con una copia de seguridad guardada fuera del servidor y comprobada. Borra también los plugins que ya no uses. Puedes hacerlo tú con el informe, o encargármelo: el mantenimiento cuesta de 100 a 300${NBSP}€ al mes, según lo que haya que seguir.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro: `Fin de PHP${NBSP}8.2, hostings que retiran las versiones antiguas, webs hackeadas, copias de seguridad: lo que he escrito sobre estos temas.`,
  },
  contactCta: {
    title: 'Envíame el enlace de tu web',
    description: `Primera opinión gratuita en 24${NBSP}h, por correo. Después, un presupuesto por opciones, y no se modifica nada antes de que aceptes un precio.`,
    button: 'Enviar el enlace de mi web',
  },
  mobileContactBar: {
    text: '¿Tu WordPress está en blanco?',
    buttonLabel: 'Enviar el enlace de mi web',
  },
}
