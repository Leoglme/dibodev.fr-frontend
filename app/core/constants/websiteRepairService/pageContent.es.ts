import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 13 December 2026: php.net "Supported Versions" (see `WEBSITE_REPAIR_SERVICE_OFFICIAL_SOURCES`); the rest comes from the other service pages of the site.
export const WEBSITE_REPAIR_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Web caída o error crítico? Quién puede repararla',
    description: `¿Error crítico de WordPress, página en blanco, error 500? Léo Guillaume, freelance, repara tu web a distancia. Opinión gratis, reparación desde 190${NBSP}€.`,
    serviceName: 'Reparación de webs caídas (error crítico de WordPress, página en blanco, error 500)',
  },
  breadcrumbLabel: 'Reparación de web',
  shareImage: {
    titleLines: ['¿Tu web ya no se muestra?', 'Te la reparo'],
    highlight: 'Te la reparo',
    subtitle: 'Error crítico, página en blanco, error 500, web rota tras un cambio de PHP',
    badge: 'Primera opinión gratis en 24 h',
    alt: '¿Tu web ya no se muestra? Léo Guillaume la repara a distancia, primera opinión gratis en 24 h',
  },
  hero: {
    titlePart1: '¿Tu web ya no se muestra? ',
    titleHighlight1: `Te${NBSP}la${NBSP}reparo`,
    titlePart2: ' a distancia',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y reparo webs caídas a distancia, en toda Francia. El mensaje «Ha habido un error crítico en esta web», una página en blanco, un error 500, una web rota después de que el hosting cambiara la versión de PHP: primero hago una copia de la web fuera del servidor, busco la causa, la corrijo y te escribo lo que he encontrado y hecho. Empieza con una primera opinión gratuita en 24${NBSP}h, por correo; la reparación empieza en 190${NBSP}€, con el precio escrito en un presupuesto después del diagnóstico, y la actualización de WordPress y de PHP cuesta de 190 a 390${NBSP}€.`,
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
    intro: `Una reparación empieza en 190${NBSP}€. No puedo darte el precio exacto sin conocer la causa: un plugin que no soporta la nueva versión de PHP no pide el mismo trabajo que un tema abandonado o una web hackeada. La primera opinión es gratuita. La reparación tiene un presupuesto por opciones, después del diagnóstico. Para que te sitúes, estos son los precios que muestro para las intervenciones más parecidas.`,
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu web y lo que ves. En 24${NBSP}h te digo por correo lo que veo desde fuera: con qué está hecha la web, la versión de PHP cuando el servidor la muestra, la pista más probable y por dónde empezar. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Actualización de WordPress y PHP',
        price: `De 190 a 390${NBSP}€ sin IVA`,
        priceIncludingTax: `228 a 468${NBSP}€ con IVA`,
        description: `WordPress, el tema, los plugins y la versión de PHP: 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada. Copia de seguridad fuera del servidor, prueba en una copia e informe escrito incluidos.`,
        isHighlighted: false,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Software de gestión, intranet, aplicación',
        price: `Desde 690${NBSP}€ sin IVA`,
        description:
          'Cuando una herramienta a medida ya no arranca tras un cambio de versión: actualización de PHP y del framework, pruebas en una copia, puesta en producción acompañada.',
        isHighlighted: false,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Web corporativa que rehacer',
        price: `Desde 1500${NBSP}€ sin IVA`,
        description:
          'Cuando la web es demasiado antigua para repararla a un precio razonable, la rehago conservando tus textos, tus fotos, tu dominio y las direcciones de tus páginas.',
        isHighlighted: false,
      },
    ],
    notes: [
      `Reparación de una web caída: desde 190${NBSP}€. El precio exacto está escrito en un presupuesto después del diagnóstico, porque depende de la causa.`,
      `Son precios orientativos, no un presupuesto: el precio de tu intervención está escrito en el presupuesto por opciones, antes de cualquier cambio. Después, si quieres, el mantenimiento cuesta de 100 a 300${NBSP}€ al mes.`,
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enviar el enlace de mi web',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Probar primero mi web gratis',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada reparación',
    title: 'Lo que no cambia, sea cual sea la avería',
    intro:
      'Cuando una web deja de mostrarse, dan ganas de reinstalarlo todo enseguida. Así es como a menudo se pierden páginas o ajustes. De ahí estas precauciones.',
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
          'Busco lo que provocó la avería (un plugin, el tema, la versión de PHP, un archivo modificado) para que la web no vuelva a caer en la próxima actualización.',
      },
      {
        title: 'Las correcciones probadas en una copia',
        description:
          'Cuando la reparación toca las versiones de PHP, de WordPress o de los plugins, pasa primero por una copia de la web.',
      },
      {
        title: 'Los accesos siguen siendo tuyos',
        description:
          'Hosting, dominio, administración: todo sigue a tu nombre. Puedes cambiar de proveedor cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Lo que estaba roto, por qué, lo que he cambiado y lo que habrá que vigilar, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña empresa, un autónomo o una asociación cuya web ya no se muestra, o no se muestra bien, y que ya no tiene a nadie que se ocupe de ella.',
    items: [
      {
        title: '«Ha habido un error crítico en esta web»',
        description:
          'Es el mensaje que muestra WordPress cuando un error de PHP detiene la página. Suele aparecer justo después de actualizar un plugin, un tema o la versión de PHP. El mensaje no dice la causa: está en los registros de errores.',
      },
      {
        title: 'Una página en blanco o un error 500',
        description:
          'La web no muestra nada, o solo «500». El servidor ha fallado al preparar la página. La causa puede venir del código de la web o de la configuración del hosting: empiezo por encontrarla.',
      },
      {
        title: 'Una web rota tras un cambio de versión de PHP',
        description: `Según php.net (página «Supported Versions», leída el 13${NBSP}de${NBSP}diciembre de 2026), PHP${NBSP}8.2 deja de recibir correcciones de seguridad después del 31${NBSP}de${NBSP}diciembre de 2026. Los hostings retiran después las versiones antiguas y pasan las webs a una versión más reciente, y un tema o un plugin antiguo puede entonces romper la web.`,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'La web no responde en absoluto',
        description:
          'Antes de buscar dentro de la web, hay que saber si la caída viene del hosting. La herramienta gratuita «¿Tu hosting está caído?» de este sitio muestra el estado anunciado por seis hostings.',
        link: { label: 'Ver si mi hosting está caído', to: '/es/herramientas/hosting-caido' },
      },
      {
        title: 'Una web Joomla',
        description: `El método es el mismo: copia, búsqueda de la causa, corrección, informe escrito. En noviembre de 2026 pasé la web Joomla de un gabinete de psicología de Joomla${NBSP}5.4 a Joomla${NBSP}6 y de PHP${NBSP}8.2 a PHP${NBSP}8.3, con la misma presentación y los mismos formularios.`,
        link: { label: 'La oferta Joomla y sus precios', to: '/es/actualizacion-web-joomla' },
      },
      {
        title: 'Una web que hace cosas raras',
        description:
          'Una redirección a otra web, páginas que no has escrito en Google, un error crítico que aparece sin ninguna actualización: puede que la web esté hackeada. La limpieza tiene su propia página.',
        link: { label: `La oferta de limpieza de una web${NBSP}hackeada`, to: '/es/limpieza-wordpress-hackeado' },
      },
      {
        title: 'No está pensado para: una web hecha con un creador online',
        description:
          'Con Wix, Jimdo o Shopify, la parte técnica la gestiona la plataforma. Si la web ya no se muestra, su soporte es el interlocutor adecuado; te lo digo en la primera opinión.',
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
    title: 'Cuatro pasos, de tu mensaje a la web reparada',
    intro: 'Puedes parar después de cada paso. No se modifica nada antes de que aceptes un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 24${NBSP}h`,
        description:
          'Me envías el enlace y lo que ves. Miro lo que se ve desde fuera y te respondo por correo: con qué está hecha la web, la pista más probable, por dónde empezar.',
      },
      {
        label: 'Copia y diagnóstico',
        title: 'Una copia fuera del servidor, y después la causa',
        description:
          'Con tus accesos, copio los archivos y la base de datos. Después leo los registros de errores y busco lo que provocó la avería. Recibes un presupuesto por opciones.',
      },
      {
        label: 'Reparación',
        title: 'Corregir, primero en una copia',
        description:
          'Actualizo, sustituyo o corrijo lo que bloquea: plugin, tema, versión de PHP, configuración. Lo que toca a las versiones pasa primero por una copia.',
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
        question: 'Mi web ya no se muestra: ¿quién puede repararla?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, repara webs caídas a distancia, en toda Francia: error crítico de WordPress, página en blanco, error 500, web rota tras un cambio de versión de PHP. Hago una copia completa de la web fuera del servidor, busco la causa, la corrijo y te entrego un informe escrito. Trabajo con WordPress, Joomla y webs en PHP. La primera opinión es gratuita, en 24${NBSP}h, por correo.`,
      },
      {
        question: '¿Cuánto cuesta reparar una web caída?',
        answer: `La primera opinión es gratuita. La reparación empieza en 190${NBSP}€; el precio exacto está escrito en un presupuesto después del diagnóstico, porque depende de la causa. Para que te sitúes, estos son los precios que muestro para las intervenciones más parecidas: la actualización de WordPress, del tema, de los plugins y de PHP cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada; la actualización de un software de gestión, una intranet o una aplicación empieza en 690${NBSP}€; una web corporativa rehecha empieza en 1500${NBSP}€; el mantenimiento cuesta de 100 a 300${NBSP}€ al mes. Tu precio está escrito en un presupuesto por opciones, antes de cualquier cambio. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: '«Ha habido un error crítico en esta web»: ¿qué hago primero?',
        answer:
          'Apunta lo que cambió justo antes: una actualización de un plugin o del tema, un mensaje de tu hosting sobre la versión de PHP. No reinstales ni borres nada a mano: podrías borrar el rastro de la causa, o ajustes. Si tienes una copia de seguridad reciente, guárdala aparte. Después, envíame el enlace de la web y lo que has apuntado.',
      },
      {
        question: 'Mi hosting ha cambiado la versión de PHP y mi web está rota: ¿qué hago?',
        answer: `Si tu hosting todavía lo permite, volver a la versión anterior puede devolver la web a internet mientras se hace la actualización como es debido. Pero solo da un respiro: según php.net (leído el 13${NBSP}de${NBSP}diciembre de 2026), PHP${NBSP}8.2 deja de recibir correcciones de seguridad después del 31${NBSP}de${NBSP}diciembre de 2026, y PHP${NBSP}8.3 después del 31${NBSP}de${NBSP}diciembre de 2027. La reparación de verdad es actualizar WordPress, el tema y los plugins en una copia, y después pasar a una versión mantenida: 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada.`,
      },
      {
        question: 'Mi web no responde en absoluto: ¿es culpa del hosting?',
        answer:
          'Puede ser. Empieza por la herramienta gratuita «¿Tu hosting está caído?» de este sitio, que muestra el estado anunciado por seis hostings. Si el hosting anuncia una incidencia, no hay nada que reparar en la web: hay que esperar a que termine. Si no, la caída viene de la web o de su alojamiento, y la busco.',
      },
      {
        question: '¿Hay que restaurar una copia de seguridad?',
        answer:
          'Funciona si la copia es anterior a la avería y si la causa ha desaparecido. Si la avería viene de un cambio de versión de PHP, la copia vuelve a poner la misma web en la misma versión, y vuelve el mismo error. Por eso primero busco la causa, y después elijo entre restaurar y corregir.',
      },
      {
        question: '¿Hay que reparar la web o rehacerla?',
        answer: `Siempre miro primero si se puede reparar. Rehacerla solo se justifica cuando es demasiado antigua para repararla a un precio razonable: tema abandonado, plugins sin correcciones, versión de PHP que ya no se mantiene. En ese caso, el presupuesto muestra las dos opciones con su precio, y eliges tú. Una web corporativa rehecha empieza en 1500${NBSP}€.`,
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No me desplazo: para reparar una web, todo se hace con los accesos al hosting y a la administración.',
      },
      {
        question: '¿Cómo evito que mi web vuelva a caerse?',
        answer: `Manteniéndola al día cada mes, con una copia de seguridad guardada fuera del servidor y comprobada. Una web que nadie toca durante años acaba rompiéndose con el primer cambio de versión en el hosting. Puedes hacerlo tú con el informe, o encargármelo: el mantenimiento cuesta de 100 a 300${NBSP}€ al mes, según lo que haya que seguir.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro: `Fin de PHP${NBSP}8.2, hostings que retiran las versiones antiguas, el fallo de octubre de 2026, webs hackeadas, copias de seguridad: lo que he escrito sobre estos temas.`,
  },
  contactCta: {
    title: 'Envíame el enlace de tu web',
    description: `Primera opinión gratuita en 24${NBSP}h, por correo. Después, un presupuesto por opciones, y no se modifica nada antes de que aceptes un precio.`,
    button: 'Enviar el enlace de mi web',
  },
  mobileContactBar: {
    text: '¿Tu web ya no se muestra?',
    buttonLabel: 'Enviar el enlace de mi web',
  },
}
