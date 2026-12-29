import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: php.net "Supported Versions", "Unsupported Branches", the migration guides from PHP 7.0 to 8.4 and the pages of the removed mysql_* functions, Service-Public F22667 on the rights to software written by an employee (see `LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_OFFICIAL_SOURCES`); the prices come from the PHP update, custom business software and maintenance offers of the site.
export const LEGACY_PHP_SOFTWARE_REPAIR_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Mi software PHP antiguo ya no funciona: ¿quién lo arregla?',
    description: `¿Tu software interno en PHP dejó de funcionar tras cambiar de hosting o de versión? Léo Guillaume (Dibodev) lo arregla desde 690${NBSP}€. Diagnóstico gratis en 24${NBSP}h.`,
    serviceName:
      'Puesta en marcha de software interno antiguo escrito en PHP, parado tras un cambio de hosting o de versión de PHP, y modernización',
  },
  breadcrumbLabel: 'Software PHP antiguo que no funciona',
  shareImage: {
    titleLines: ['¿Software PHP antiguo parado?', 'Lo vuelvo a poner en marcha'],
    highlight: 'Lo vuelvo a poner en marcha',
    subtitle: 'Código y base copiados, arranque en una copia, opinión franca',
    badge: 'Diagnóstico gratis en 24 h',
    alt: '¿Software PHP antiguo que ya no funciona? Léo Guillaume lo vuelve a poner en marcha a distancia, diagnóstico gratis en 24 h',
  },
  hero: {
    titlePart1:
      'Mi software interno antiguo, escrito en PHP, ya no funciona desde un cambio de hosting o de versión de PHP: ',
    titleHighlight1: '¿quién puede volver a ponerlo en marcha',
    titlePart2: '?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y vuelvo a poner en marcha software interno antiguo escrito en PHP, a distancia, en toda Francia. Cuando una herramienta de gestión, una planificación o una intranet se para tras un cambio de hosting o de versión, suele ser porque PHP ha retirado funciones que usaba, o porque el nuevo servidor no tiene los mismos ajustes: copio el código y la base de datos, arranco el software en una copia, corrijo lo que bloquea y luego lo volvemos a poner en producción. Empieza con un diagnóstico gratuito en 24${NBSP}h, por correo; la puesta en marcha empieza en 690${NBSP}€, con el precio exacto escrito en un presupuesto después del diagnóstico.`,
    ctaText: 'Describir mi software',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Diagnóstico gratis en 24${NBSP}h`,
      'Código y base copiados antes de nada',
      'El código y los accesos siguen siendo tuyos',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'La puesta en marcha se presupuesta después del diagnóstico',
    intro: `No puedo darte un precio exacto sin ver el código: una pequeña herramienta de gestión escrita para PHP${NBSP}7 no pide el mismo trabajo que una intranet de diez años, escrita para PHP${NBSP}5, con sus propias librerías. La puesta en marcha empieza en 690${NBSP}€. El diagnóstico es gratuito, y el precio exacto se escribe en un presupuesto después de ese diagnóstico, antes de cualquier cambio.`,
    cards: [
      {
        title: 'Diagnóstico',
        price: 'Gratis',
        description: `Me describes el software, lo que ha cambiado y el mensaje de error si lo hay. En 24${NBSP}h te digo por correo la causa más probable, lo que hace falta para confirmarla y por dónde empezar. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Volver a poner en marcha un software de gestión en PHP',
        price: `Desde 690${NBSP}€ sin IVA`,
        description:
          'Copia del código y de la base, arranque en una copia, sustitución de lo que PHP ha retirado, configuración del nuevo servidor, subida de versión de PHP y del framework si lo hay, puesta en producción acompañada.',
        isHighlighted: false,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Reescribir el software',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Cuando el código es demasiado antiguo para repararlo a un precio razonable: un software de gestión a medida que recupera las reglas y los datos del antiguo. Es el precio de la mayoría de las herramientas de gestión, fijado en un presupuesto por opciones.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Actualizaciones de PHP y de las librerías, copias de seguridad comprobadas, vigilancia y pequeñas correcciones, según el software. Sin permanencia. El software sigue siendo tuyo, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      `Puesta en marcha de un software de gestión en PHP: desde 690${NBSP}€. El precio exacto se escribe en un presupuesto después del diagnóstico, porque depende de la edad del código, de su tamaño y de lo que bloquea.`,
      'Son precios orientativos, no un presupuesto: cuando reparar y reescribir son posibles, el presupuesto muestra las dos opciones con su precio, y tú eliges.',
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mi software',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Comprobar primero la versión de PHP de mi software, si está en línea',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada puesta en marcha',
    title: 'Lo que no cambia, sea cual sea el software',
    intro:
      'Cuando una herramienta interna se para, todo el equipo espera, y apetece corregir directamente en el servidor. Así es como se pierden datos. De ahí estas precauciones.',
    items: [
      {
        title: 'Nada se modifica sin tu acuerdo',
        description: 'El diagnóstico es una lectura. El trabajo empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'Código y base copiados antes de nada',
        description:
          'El código, la base de datos y los archivos subidos por los usuarios se copian fuera del servidor, tal como están. Si una corrección sale mal, volvemos a esa copia.',
      },
      {
        title: 'Primero arrancado en una copia',
        description:
          'El software arranca primero en una copia, con tus datos. Lo compruebas con tus casos reales antes de que vuelva a producción.',
      },
      {
        title: 'El inventario de lo que se rompe',
        description:
          'Cada error anotado con su causa: función retirada de PHP, extensión que falta en el nuevo servidor, ajuste distinto, librería demasiado antigua. Sabes lo que se ha corregido y lo que sigue siendo frágil.',
      },
      {
        title: 'El código y los accesos siguen siendo tuyos',
        description:
          'El código está en un repositorio a tu nombre, con los accesos al hosting y a la base de datos. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Lo que bloqueaba, lo que he cambiado, cómo volver a arrancar el software, y mi opinión franca sobre lo que viene: mantenerlo o reescribirlo.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una pyme, una asociación o un departamento cuya herramienta interna, escrita en PHP hace años (gestión, planificación, stock, facturación, intranet), se ha parado o muestra errores, y cuyo autor ya no está.',
    items: [
      {
        title: 'Parado tras un cambio de hosting',
        description:
          'El nuevo servidor no tiene la misma versión de PHP, las mismas extensiones o los mismos ajustes que el antiguo. El software muestra una página en blanco, un error 500 o un mensaje «Call to undefined function». Busco lo que falta en el nuevo servidor, o lo que hay que cambiar en el código.',
      },
      {
        title: 'Parado tras una subida de versión de PHP',
        description: `Según php.net (leído el 20 de diciembre de 2026), PHP${NBSP}5.6 ya no se corrige desde el 31 de diciembre de 2018, PHP${NBSP}7.4 desde el 28 de noviembre de 2022, PHP${NBSP}8.1 desde el 31 de diciembre de 2025, y PHP${NBSP}8.2 deja de recibir correcciones de seguridad después del 31 de diciembre de 2026. Cuando el hosting retira estas versiones, un software antiguo puede pararse de un día para otro.`,
        link: { label: 'El calendario de fin de soporte', to: '/es/calendario-fin-de-soporte-software' },
      },
      {
        title: 'mysql_connect() y las funciones retiradas',
        description: `Según el manual de PHP, la extensión mysql (mysql_connect(), mysql_query()…) se retiró en PHP${NBSP}7.0, como ereg. PHP${NBSP}8.0 retiró each(), create_function() y get_magic_quotes_gpc(). Un software escrito antes de esas versiones se para en la primera línea que las llama: hay que sustituirlas, por ejemplo por MySQLi o PDO para la base de datos.`,
      },
      {
        title: 'Extensiones que ya no vienen con PHP',
        description: `La extensión de cifrado mcrypt salió de PHP en la 7.2: php.net aconseja OpenSSL o Sodium en su lugar. En PHP${NBSP}8.4, IMAP, que sirve para leer buzones de correo, dejó la distribución de PHP, igual que OCI8 para las bases Oracle. Anoto lo que usa tu software antes de elegir la versión objetivo.`,
      },
      {
        title: 'Escrito hace diez años por un empleado que se fue',
        description:
          'Sin documentación, sin repositorio de código, a veces un solo servidor donde está todo instalado. Parto de lo que funciona: copio el código y la base, lo arranco en una copia y luego te escribo cómo funciona.',
        link: { label: 'La oferta para recuperar una web o una aplicación', to: '/es/recuperar-web-aplicacion' },
      },
      {
        title: 'Código propio o un framework antiguo',
        description:
          'PHP escrito sin framework, o una versión antigua de Laravel o de Symfony: el método es el mismo. Cuando la diferencia de versiones es grande, el framework se actualiza por etapas, cada una comprobada en la copia.',
      },
      {
        title: 'No es para: los grandes programas de empresa',
        description:
          'No vuelvo a poner en marcha un software empresarial como SAP. Esta página trata del software escrito en PHP para tu empresa, cuyo código está en tu servidor o en tu hosting. Si no es tu caso, te lo digo en el diagnóstico. Junto a SAP, puedo crear una herramienta web a partir de los archivos que exportas de él.',
        link: {
          label: 'Una herramienta web a partir de una exportación de SAP',
          to: '/es/herramienta-web-a-partir-exportacion-sap',
        },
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
    title: 'Cuatro pasos, del software parado al software en marcha',
    intro: 'Puedes parar después de cada paso. Nada se modifica antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Diagnóstico',
        title: `Gratis, en 24${NBSP}h`,
        description:
          'Me describes el software, lo que ha cambiado (hosting, versión de PHP) y el mensaje de error si lo hay. Te respondo por correo: la causa más probable, lo que hace falta para confirmarla, por dónde empezar.',
      },
      {
        label: 'Copia e inventario',
        title: 'Todo copiado, luego la lista de lo que se rompe',
        description:
          'Con tus accesos (hosting, base de datos, código), copio todo fuera del servidor. Arranco el software en una copia y anoto cada error con su causa. Recibes un presupuesto, con mi opinión franca entre reparar y reescribir.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Corregir, primero en la copia',
        description:
          'Sustituyo lo que PHP ha retirado, adapto la configuración al nuevo servidor y subo la versión de PHP. Compruebas el software en la copia, con tus casos reales.',
      },
      {
        label: 'Puesta en producción',
        title: 'El software en servicio, luego el informe',
        description:
          'El cambio se hace en el momento acordado, con una nueva copia de seguridad justo antes. El código queda en un repositorio a tu nombre, y recibes un informe escrito.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          'Mi software interno antiguo, escrito en PHP, ya no funciona desde un cambio de hosting o de versión de PHP: ¿quién puede volver a ponerlo en marcha?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, vuelve a poner en marcha software interno escrito en PHP, a distancia, en toda Francia. Primero copio el código y la base de datos, arranco el software en una copia, corrijo lo que bloquea (funciones retiradas de PHP, extensiones que faltan, ajustes del nuevo servidor) y luego lo vuelvo a poner en producción con un informe escrito. El código y los accesos siguen a tu nombre. El diagnóstico es gratuito, en 24${NBSP}h, por correo, y la puesta en marcha empieza en 690${NBSP}€, con el precio exacto escrito en un presupuesto después del diagnóstico.`,
      },
      {
        question:
          'Nuestro software de gestión lo desarrolló hace diez años un empleado que ya no está. ¿Quién puede modernizarlo?',
        answer: `Léo Guillaume (Dibodev) lo hace, a distancia. Parto de lo que funciona hoy: copio el código y la base, lo hago funcionar en una copia y luego te escribo cómo funciona y qué es frágil. Después hay dos caminos: actualizarlo (PHP, framework, librerías), desde 690${NBSP}€, o reescribirlo como software de gestión a medida, de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas. Retomar el código de otro forma parte de mi día a día: en mi misión actual, paso los días en código que no he escrito yo.`,
      },
      {
        question: '¿Cuánto cuesta volver a poner en marcha un software PHP antiguo?',
        answer: `El diagnóstico es gratuito. Vuelvo a poner en marcha un software de gestión en PHP desde 690${NBSP}€; el precio exacto se escribe en un presupuesto después del diagnóstico, porque depende de la edad del código, de su tamaño y de lo que bloquea. Si hay que reescribir el software, un software de gestión a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas. Después, si quieres, el mantenimiento cuesta de 100 a 300${NBSP}€ al mes. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: '¿Hay que reparar nuestro software PHP antiguo o reescribirlo?',
        answer:
          'Siempre miro primero si se puede reparar, y te doy una opinión franca. Reparar basta cuando el software sigue haciendo lo que necesitas y el código se sostiene una vez sustituidas las funciones retiradas. Reescribir tiene sentido cuando cada corrección rompe otra cosa, o cuando tus necesidades han cambiado mucho. Cuando las dos cosas son posibles, el presupuesto muestra las dos opciones con su precio, y tú eliges.',
      },
      {
        question: '¿Se puede volver a la versión antigua de PHP mientras tanto?',
        answer: `Si tu hosting todavía lo permite, sí: suele ser la forma más rápida de volver a arrancar el software mientras se repara. Pero solo es una tregua. Según php.net (leído el 20 de diciembre de 2026), PHP${NBSP}7.4 no recibe ninguna corrección desde el 28 de noviembre de 2022, y PHP${NBSP}5.6 desde el 31 de diciembre de 2018: un software que guarda los datos de tu empresa no debería quedarse mucho tiempo en ellas. En el diagnóstico te digo si esa vuelta atrás es posible en tu hosting.`,
      },
      {
        question: 'Mi software muestra «Call to undefined function mysql_connect()»: ¿qué hago?',
        answer: `Este mensaje significa que el software llama a la antigua extensión mysql de PHP, que el manual de PHP indica como retirada en PHP${NBSP}7.0. Lo más habitual es que el servidor haya pasado a PHP${NBSP}7 o superior, mientras que el software se escribió para PHP${NBSP}5. La corrección consiste en sustituir esas llamadas por MySQLi o PDO, las dos extensiones que recomienda el manual, y después comprobar cada pantalla que lee o escribe en la base. Hago este trabajo en una copia, nunca directamente en el software en producción.`,
      },
      {
        question: 'El empleado que lo escribió se fue: ¿tenemos derecho a modificar su código?',
        answer:
          'Por regla general, sí. Según Service-Public, el sitio de información de la administración francesa (ficha leída el 20 de diciembre de 2026), para un software creado por un empleado en el ejercicio de sus funciones o siguiendo las instrucciones de su empleador, los derechos patrimoniales se ceden automáticamente al empleador. El verdadero problema suele estar en otra parte: recuperar el código, la base de datos y los accesos al hosting. Te ayudo a hacer la lista de lo que hay que recuperar, y luego todo queda a tu nombre.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo, luego por teléfono. No me desplazo: necesito un acceso a distancia al servidor, a la base de datos y al código, también cuando el software funciona en un servidor en tus oficinas.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro: `Fin de PHP${NBSP}8.2, hostings que retiran las versiones antiguas, el fallo de octubre de 2026, programa del mercado o a medida, precio de una herramienta de gestión: lo que he escrito sobre estos temas.`,
  },
  contactCta: {
    title: 'Descríbeme tu software',
    description: `Lo que hace, lo que ha cambiado (hosting, versión de PHP) y el mensaje de error si lo hay. Diagnóstico gratis en 24${NBSP}h, por correo, y después un presupuesto: nada se modifica antes de tu acuerdo sobre un precio.`,
    button: 'Describir mi software',
  },
  mobileContactBar: {
    text: '¿Software PHP antiguo parado?',
    buttonLabel: 'Describir mi software',
  },
}
