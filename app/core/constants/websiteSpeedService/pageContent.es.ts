import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: web.dev "Web Vitals", the Search Console help on the Core Web Vitals report, Google Search Central on page experience and Core Web Vitals, the PageSpeed Insights documentation, wordpress.org "Update PHP" (see `WEBSITE_SPEED_SERVICE_OFFICIAL_SOURCES`); the speed-up prices were set on 21 December 2026, the others come from the PHP update, showcase website and maintenance offers of the site.
export const WEBSITE_SPEED_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Mi web va muy lenta en el móvil: ¿quién puede acelerarla?',
    description: `¿Web lenta en el móvil? Léo Guillaume (Dibodev) la acelera a distancia: diagnóstico gratis en 24${NBSP}h, luego 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda.`,
    serviceName: 'Aceleración de webs demasiado lentas en el móvil (Core Web Vitals, PageSpeed Insights)',
  },
  breadcrumbLabel: 'Acelerar una web lenta',
  shareImage: {
    titleLines: ['¿Tu web va lenta en el móvil?', 'Te la acelero'],
    highlight: 'Te la acelero',
    subtitle: 'Imágenes, plugins, hosting, versión de PHP, caché, medidos antes y después',
    badge: 'Diagnóstico gratis en 24 h',
    alt: '¿Tu web va lenta en el móvil? Léo Guillaume la acelera a distancia, diagnóstico gratis en 24 h',
  },
  hero: {
    titlePart1: 'Mi web va muy lenta en el móvil y Google lo señala: ¿',
    titleHighlight1: 'quién puede acelerarla',
    titlePart2: ' y cuánto cuesta?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y acelero a distancia, en toda Francia, las webs que van demasiado lentas en el móvil. Primero mido tus páginas con PageSpeed Insights, la herramienta de Google, busco lo que las frena (imágenes demasiado pesadas, plugins, hosting, una versión antigua de PHP, falta de caché), corrijo después de hacer una copia completa de la web y vuelvo a medir las mismas páginas. Empieza con un diagnóstico gratuito en 24${NBSP}h, por correo; la aceleración cuesta después 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada, un precio fijo anunciado antes de cualquier cambio.`,
    ctaText: 'Enviar el enlace de mi web',
    secondaryCtaText: 'Ver los precios',
    reassurances: [`Diagnóstico gratis en 24${NBSP}h`, 'Copia de la web antes de nada', 'Medición antes y después'],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Ofertas y precios',
    title: `Un precio fijo: 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda`,
    intro: `El diagnóstico es gratuito. Después, la aceleración tiene un precio fijo, anunciado antes de cualquier cambio: 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada. Lo que pide otro trabajo tiene su propio precio, indicado en el diagnóstico: una versión antigua de PHP, un tema o un constructor de páginas que sustituir, un cambio de hosting.`,
    cards: [
      {
        title: 'Diagnóstico',
        price: 'Gratis',
        description: `Me envías el enlace de tu web. En 24${NBSP}h te digo por correo lo que mide PageSpeed Insights en el móvil para tus páginas principales, con qué está hecha la web, lo que más pesa y por dónde empezar. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Aceleración',
        price: `190 o 390${NBSP}€ sin IVA`,
        priceIncludingTax: `228 o 468${NBSP}€ con IVA`,
        description: `190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada, precio fijo anunciado después del diagnóstico. Incluido: la medición antes y después, las imágenes comprimidas, la caché, los plugins pesados retirados o sustituidos, una copia de la web y el informe escrito. La actualización de PHP, si hace falta, tiene su propio precio.`,
        isHighlighted: false,
        link: { label: 'La actualización de PHP y sus precios', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Web corporativa que rehacer',
        price: `Desde 1500${NBSP}€ sin IVA`,
        description:
          'Cuando la web es demasiado antigua o demasiado pesada para acelerarla a un precio razonable, la rehago conservando tus textos, tus fotos, tu dominio y las direcciones de tus páginas.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
      {
        title: 'Seguimiento y mantenimiento',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Después de la aceleración, si quieres: las actualizaciones hechas cada mes y una vigilancia de la web, para que siga siendo rápida. El precio depende de lo que haya que seguir.',
        isHighlighted: false,
      },
    ],
    notes: [
      `Aceleración: precio fijo, anunciado después del diagnóstico gratuito y antes de cualquier cambio. Una licencia de pago, por ejemplo para un plugin de caché, corre a tu cargo.`,
      `Aparte, con un precio indicado en el diagnóstico: la actualización de PHP (190 o 390${NBSP}€), y con presupuesto un tema o un constructor de páginas que sustituir, código a medida o un cambio de hosting.`,
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enviar el enlace de mi web',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Comprobar primero mi web gratis (PHP, visualización en el móvil)',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada intervención',
    title: 'Lo que no cambia, se acelere lo que se acelere',
    intro:
      'Para ganar unos segundos, dan ganas de acumular plugins de caché o de borrarlo todo de golpe. Así es como a menudo se rompe una página o un formulario. De ahí estas precauciones.',
    items: [
      {
        title: 'No se modifica nada antes de que aceptes',
        description: 'El diagnóstico es una lectura. La intervención empieza cuando has dicho que sí a un precio.',
      },
      {
        title: 'Una copia completa antes de nada',
        description:
          'Archivos y base de datos copiados fuera del servidor, en el estado en que están. Si un ajuste sale mal, volvemos a esa copia.',
      },
      {
        title: 'Medido antes y después, en las mismas páginas',
        description:
          'Las mismas páginas, la misma herramienta, la versión móvil: apunto las cifras antes de tocar nada, y después. Ves lo que ha cambiado, página por página.',
      },
      {
        title: 'Los cambios de versión probados en una copia',
        description:
          'Cuando la intervención toca las versiones de PHP, de WordPress o de los plugins, pasa primero por una copia de la web.',
      },
      {
        title: 'Los accesos siguen siendo tuyos',
        description:
          'Hosting, dominio, administración: todo sigue a tu nombre. Puedes cambiar de proveedor cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Lo que frenaba la web, lo que he cambiado, las cifras antes y después, y lo que habrá que vigilar, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña empresa, un autónomo o una asociación cuya web tarda demasiado en mostrarse en el móvil, o que Google señala como lenta.',
    items: [
      {
        title: 'Search Console marca tus páginas como «Deficiente»',
        description: `Según la ayuda de Google (leída el 20${NBSP}de${NBSP}diciembre de 2026), el informe Core Web Vitals de Search Console clasifica las páginas como «Buena», «Necesita una mejora» o «Deficiente», en móvil y en ordenador por separado, a partir de visitas reales. Una página pasa a «Deficiente» en cuanto una de las tres métricas supera su límite, por ejemplo cuando el elemento visible más grande tarda más de 4${NBSP}segundos en aparecer.`,
      },
      {
        title: 'Fotos demasiado pesadas',
        description:
          'Una foto subida tal como sale de la cámara pesa mucho más de lo que muestra la pantalla de un móvil. Redimensionada y comprimida, se ve igual de bien, y carga más rápido.',
      },
      {
        title: 'Demasiados plugins, o un constructor de páginas pesado',
        description:
          'Cada plugin de WordPress puede añadir sus propios archivos a cada página. Un constructor de páginas puede cargar mucho código para una maquetación sencilla. Localizo lo que pesa y lo que ya no sirve.',
      },
      {
        title: 'La web se volvió lenta cuando el hosting cambió de servidor',
        description:
          'Comparo lo que cambió antes y después de la mudanza: versión de PHP, caché, límites del plan (memoria, número de procesos). Si la causa está en el hosting, te escribo lo que hay que pedirle; si el plan ya no basta, cambiar de hosting tiene su propia página.',
        link: { label: 'La oferta para cambiar de hosting', to: '/es/cambiar-hosting-sitio-web' },
      },
      {
        title: 'Una versión antigua de PHP',
        description: `Según WordPress.org (página leída el 20${NBSP}de${NBSP}diciembre de 2026), una web puede ser más rápida con una versión reciente de PHP, y la versión recomendada para WordPress es hoy PHP${NBSP}8.3 o superior. La actualización cuesta 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada.`,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Cada página recalculada en cada visita',
        description:
          'Sin caché, WordPress rehace todo el trabajo para cada visitante: leer la base de datos, montar la página, enviarla. Con caché, la página se prepara una vez y se vuelve a servir. Compruebo que las páginas que deben estar al día, como un carrito o un formulario, lo sigan estando.',
      },
      {
        title: 'No está pensado para: una web de Wix o hecha con un creador online',
        description:
          'Con Wix, Jimdo o Shopify, la parte técnica la gestiona la plataforma, servidor incluido. Si la web es demasiado lenta o se queda corta, rehacerla en otro sitio tiene su propia página.',
        link: { label: 'Dejar Wix conservando las direcciones de tus páginas', to: '/es/dejar-wix-rehacer-web' },
        isOutOfScope: true,
      },
      {
        title: 'No está pensado para: la promesa de un 100 en la nota',
        description: `Según la documentación de PageSpeed Insights (leída el 20${NBSP}de${NBSP}diciembre de 2026), la nota sale de una prueba de laboratorio y varía de una medición a otra. Prometo una medición honesta antes y después, no una nota.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo se hace',
    title: 'Cuatro pasos, del enlace de tu web a páginas más rápidas',
    intro: 'Puedes parar después de cada paso. No se modifica nada antes de que aceptes un precio.',
    steps: [
      {
        label: 'Diagnóstico',
        title: `Gratis, en 24${NBSP}h`,
        description:
          'Me envías el enlace. Paso tus páginas principales por PageSpeed Insights, versión móvil, y miro con qué está hecha la web. Te respondo por correo: lo que más pesa, por dónde empezar.',
      },
      {
        label: 'Copia y precio',
        title: 'Una copia fuera del servidor, y después las causas',
        description: `Con tus accesos, copio los archivos y la base de datos. Después reviso los plugins, el hosting, la versión de PHP y la caché. Recibes el precio fijo, 190 o 390${NBSP}€, y aparte el de lo que pide otro trabajo.`,
      },
      {
        label: 'Aceleración',
        title: 'Corregir, primero en una copia',
        description:
          'Redimensiono las imágenes, retiro lo que ya no sirve, configuro la caché y actualizo lo que hace falta. Lo que toca a las versiones pasa primero por una copia.',
      },
      {
        label: 'Medición final',
        title: 'Las mismas páginas medidas, y después el informe escrito',
        description: `Mido las mismas páginas con la misma herramienta, y compruebo los formularios y la administración. Las cifras de las visitas reales cubren los últimos 28${NBSP}días: su efecto completo se ve al cabo de cuatro semanas.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: 'Mi web va muy lenta en el móvil: ¿quién puede acelerarla?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, acelera webs lentas a distancia, en toda Francia: WordPress, Joomla y webs en PHP. Mido tus páginas con PageSpeed Insights, busco lo que las frena (imágenes, plugins, hosting, versión de PHP, caché), corrijo después de una copia completa de la web y vuelvo a medir las mismas páginas. El diagnóstico es gratuito, en 24${NBSP}h, por correo, y después la aceleración cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada.`,
      },
      {
        question: '¿Cuánto cuesta acelerar una web lenta?',
        answer: `La aceleración cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada: un precio fijo, anunciado después del diagnóstico gratuito y antes de cualquier cambio. Incluye la medición antes y después, las imágenes comprimidas, la caché, los plugins pesados retirados o sustituidos, una copia de la web antes de nada y el informe escrito. Si la lentitud viene también de una versión antigua de PHP, la actualización tiene su propio precio, 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada; una web corporativa rehecha empieza en 1500${NBSP}€, y el mantenimiento cuesta después de 100 a 300${NBSP}€ al mes, si quieres. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: 'Mi web va muy lenta desde que mi hosting cambió de servidor. ¿Quién puede mirarla?',
        answer: `Léo Guillaume (Dibodev) puede mirarla, a distancia, con un diagnóstico gratuito en 24${NBSP}h. Comparo lo que cambió con la mudanza: la versión de PHP, la caché, los límites del plan como la memoria. Si la causa está en el hosting, te escribo lo que hay que pedirle; si el plan ya no basta, puedo mudar la web a otro hosting.`,
      },
      {
        question: '¿Qué significan LCP, INP y CLS?',
        answer: `Son las tres Core Web Vitals, las métricas de Google sobre la experiencia de una página. Según web.dev (leído el 20${NBSP}de${NBSP}diciembre de 2026), el LCP mide cuánto tarda en aparecer el elemento visible más grande (bueno hasta 2,5${NBSP}segundos), el INP lo rápido que reacciona la página cuando tocas o haces clic (bueno hasta 200${NBSP}milisegundos), y el CLS la estabilidad visual, lo que se mueve mientras carga (bueno hasta 0,1). Google las mide en visitas reales, en móvil y en ordenador por separado, y una página se considera buena cuando al menos tres visitas de cada cuatro se quedan dentro de esos límites.`,
      },
      {
        question: '¿Hay que aspirar a un 100 en PageSpeed Insights?',
        answer: `No. Según la documentación de PageSpeed Insights (leída el 20${NBSP}de${NBSP}diciembre de 2026), la nota sale de una prueba de laboratorio, con un dispositivo y una conexión simulados, y varía de una medición a otra; para la búsqueda, Google habla de las Core Web Vitals, medidas en visitas reales. Así que no prometo una nota: mido las mismas páginas antes y después, y te enseño lo que ha cambiado.`,
      },
      {
        question: '¿Una web más rápida sale mejor posicionada en Google?',
        answer: `Puede ayudar, sin garantía. Según Google Search Central (leído el 20${NBSP}de${NBSP}diciembre de 2026), sus sistemas de clasificación usan las Core Web Vitals, pero Google siempre busca mostrar el contenido más relevante, aunque la experiencia de la página sea peor. Así que no prometo posiciones en Google: prometo páginas más rápidas, medidas antes y después.`,
      },
      {
        question: '¿Hay que rehacer mi web para que sea rápida?',
        answer: `No necesariamente, y siempre miro primero si se puede acelerar. Rehacerla solo se justifica cuando es demasiado antigua o demasiado pesada para acelerarla a un precio razonable: tema abandonado, constructor de páginas que carga mucho código, versión de PHP que ya no se mantiene. En ese caso, el presupuesto muestra las dos opciones con su precio, y eliges tú; una web corporativa rehecha empieza en 1500${NBSP}€.`,
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No me desplazo: para acelerar una web, todo se hace con los accesos al hosting y a la administración.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Versiones de PHP, hostings que retiran las antiguas, actualizaciones de Google, webs de artesanos y de restaurantes: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Envíame el enlace de tu web',
    description: `Diagnóstico gratuito en 24${NBSP}h, por correo. Después, 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda, y no se modifica nada antes de que aceptes.`,
    button: 'Enviar el enlace de mi web',
  },
  mobileContactBar: {
    text: '¿Tu web va lenta en el móvil?',
    buttonLabel: 'Enviar el enlace de mi web',
  },
}
