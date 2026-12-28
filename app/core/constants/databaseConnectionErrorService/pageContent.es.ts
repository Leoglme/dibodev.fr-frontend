import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: developer.wordpress.org "Common WordPress Errors" and "wp-config.php", translate.wordpress.org (Spanish wording of the message) (see `DATABASE_CONNECTION_ERROR_SERVICE_OFFICIAL_SOURCES`); the rest comes from the other service pages of the site.
export const DATABASE_CONNECTION_ERROR_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Error de conexión a la base de datos? Quién lo repara',
    description: `¿«Error al establecer una conexión con la base de datos»? Léo Guillaume, freelance, repara tu web a distancia. Opinión gratis en 24${NBSP}h, desde 190${NBSP}€.`,
    serviceName: 'Reparación de webs que muestran «Error al establecer una conexión con la base de datos»',
  },
  breadcrumbLabel: 'Error de conexión a la base de datos',
  shareImage: {
    titleLines: ['¿Error de base de datos?', 'Te lo reparo'],
    highlight: 'Te lo reparo',
    subtitle: 'Error al establecer una conexión con la base de datos, WordPress, Joomla, PHP',
    badge: 'Primera opinión gratis en 24 h',
    alt: '¿Error de conexión a la base de datos? Léo Guillaume repara la web a distancia, primera opinión gratis en 24 h',
  },
  hero: {
    titlePart1: '¿Error de conexión a la base de datos? ',
    titleHighlight1: `Te${NBSP}lo${NBSP}reparo`,
    titlePart2: ' a distancia',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y reparo webs que muestran «Error al establecer una conexión con la base de datos», a distancia, en toda Francia. Datos de acceso del archivo wp-config.php que ya no coinciden, contraseña cambiada en el hosting, servidor de base de datos saturado, tablas dañadas, mudanza de hosting a medio terminar: primero compruebo si el hosting está caído, hago una copia de la web, busco la causa, la corrijo y te escribo lo que he encontrado y hecho. Empieza con una primera opinión gratuita en 24${NBSP}h, por correo; la reparación empieza en 190${NBSP}€, con el precio escrito en un presupuesto después del diagnóstico.`,
    ctaText: 'Enviar el enlace de mi web',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 24${NBSP}h`,
      'Copia de la web y de la base antes de nada',
      'Informe escrito de la causa',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'La reparación se presupuesta después del diagnóstico',
    intro: `El mensaje siempre es el mismo, pero la causa lo cambia todo: volver a poner una contraseña en un archivo no pide el mismo trabajo que unas tablas dañadas o una mudanza de hosting que terminar. La primera opinión es gratuita. La reparación empieza en 190${NBSP}€ y tiene un presupuesto por opciones, después del diagnóstico. Para que te sitúes, estos son los precios que muestro para las intervenciones más parecidas.`,
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu web y lo que cambió justo antes. En 24${NBSP}h te digo por correo lo que veo desde fuera, si el hosting anuncia una incidencia, la pista más probable y por dónde empezar. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Reparación de la conexión',
        price: `Desde 190${NBSP}€ sin IVA`,
        priceIncludingTax: `228${NBSP}€ con IVA`,
        description:
          'Copia de los archivos y de la base, comprobación de los datos de acceso y del servidor de base de datos, reparación de las tablas si hace falta, revisión de la web y de la administración, informe escrito. Precio exacto en el presupuesto, después del diagnóstico.',
        isHighlighted: false,
        link: { label: 'Reparación de web caída', to: '/es/reparacion-sitio-web' },
      },
      {
        title: 'Software de gestión, intranet, aplicación',
        price: `Desde 690${NBSP}€ sin IVA`,
        description:
          'Cuando una herramienta a medida en PHP ya no llega a su base de datos, a menudo tras un cambio de servidor o de versión: diagnóstico, corrección, pruebas en una copia, vuelta al servicio acompañada.',
        isHighlighted: false,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Seguimiento y mantenimiento',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Después de la reparación, si quieres: las actualizaciones hechas cada mes, una copia de seguridad de los archivos y de la base guardada fuera del servidor y comprobada, y un ojo en el espacio que ocupa la base.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      `Reparación de una web caída: desde 190${NBSP}€. El precio exacto está escrito en un presupuesto después del diagnóstico, porque depende de la causa.`,
      `Son precios orientativos, no un presupuesto: el precio de tu intervención está escrito en el presupuesto por opciones, antes de cualquier cambio. Si la caída viene de una web demasiado antigua, la actualización de WordPress y de PHP cuesta de 190 a 390${NBSP}€.`,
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
      'Cuando la base de datos deja de responder, da miedo haberlo perdido todo, y dan ganas de reinstalar o de restaurar cualquier copia de seguridad. Casi siempre, los datos siguen ahí. De ahí estas precauciones.',
    items: [
      {
        title: 'No se modifica nada antes de que aceptes',
        description:
          'La primera opinión y el diagnóstico son una lectura. La reparación empieza cuando has dicho que sí a un precio.',
      },
      {
        title: 'Primero, el hosting',
        description:
          'Si su servidor de base de datos está caído, no hay nada que reparar en tu web: te lo digo, y esperamos a que termine la incidencia.',
      },
      {
        title: 'Una copia de la base antes de cualquier reparación',
        description:
          'Archivos y base de datos copiados fuera del servidor en cuanto la base responde. Si una reparación de tablas sale mal, volvemos a esa copia.',
      },
      {
        title: 'La causa, no solo el síntoma',
        description:
          'Contraseña cambiada, cuota alcanzada, servidor saturado, tablas dañadas: busco lo que cortó la conexión, para que no vuelva a caerse el mes que viene.',
      },
      {
        title: 'Los accesos siguen siendo tuyos',
        description:
          'Hosting, base de datos, dominio, administración: todo sigue a tu nombre, y recibes las nuevas contraseñas si alguna cambia.',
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
      'Una pequeña empresa, un autónomo o una asociación cuya web solo muestra un mensaje de error de base de datos, y que ya no tiene a nadie que se ocupe de ella.',
    items: [
      {
        title: '«Error al establecer una conexión con la base de datos»',
        description: `Es el mensaje exacto de WordPress en español. La web ya no consigue llegar a su base de datos, donde se guardan tus páginas, tus entradas, tus ajustes y tus pedidos. Según la documentación oficial de WordPress («Common WordPress Errors», leída el 14${NBSP}de${NBSP}diciembre de 2026), suele venir de un error en el archivo wp-config.php.`,
      },
      {
        title: 'Tras un cambio de contraseña en el hosting',
        description:
          'La contraseña de la base se cambió en el panel del hosting, pero no en el archivo wp-config.php, que guarda el nombre de la base, el usuario, la contraseña y la dirección del servidor. Los cuatro tienen que coincidir exactamente.',
      },
      {
        title: 'Tras una mudanza de hosting',
        description:
          'Base todavía sin importar, una dirección del servidor de base de datos que ya no es la misma, un dominio que todavía apunta al hosting antiguo: una mudanza a medio terminar suele dar este mensaje.',
      },
      {
        title: 'Un error que va y viene',
        description:
          'La web funciona, luego muestra el error, luego vuelve a funcionar: puede que el servidor de base de datos esté saturado, o que la base haya alcanzado la cuota del hosting. La documentación de WordPress cita los dos casos, que hay que ver con el hosting.',
      },
      {
        title: 'Una web Joomla o una web en PHP',
        description:
          'La misma avería existe fuera de WordPress, con otro mensaje: el archivo de configuración y los datos de acceso se llaman de otra forma, el método es el mismo. Copia, búsqueda de la causa, corrección, informe escrito.',
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Un error que aparece sin motivo',
        description:
          'Nadie ha tocado nada y, sin embargo, han cambiado contraseñas o aparecen cuentas desconocidas: puede que la web esté hackeada. La limpieza tiene su propia página.',
        link: { label: `La oferta de limpieza de una web${NBSP}hackeada`, to: '/es/limpieza-wordpress-hackeado' },
      },
      {
        title: 'No está pensado para: una caída anunciada por el hosting',
        description:
          'Si el hosting anuncia una incidencia, no hay nada que reparar en la web, hay que esperar. La herramienta gratuita «¿Tu hosting está caído?» de este sitio muestra el estado anunciado por seis hostings.',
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
    title: 'Cuatro pasos, del error a la web de nuevo en línea',
    intro: 'Puedes parar después de cada paso. No se modifica nada antes de que aceptes un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 24${NBSP}h`,
        description:
          'Me envías el enlace y lo que cambió justo antes. Miro si el hosting anuncia una incidencia y lo que se ve desde fuera, y te respondo por correo: la pista más probable, por dónde empezar.',
      },
      {
        label: 'Copia y diagnóstico',
        title: 'Una copia fuera del servidor, y después la causa',
        description:
          'Con tus accesos al hosting, copio los archivos, y la base en cuanto responde. Comparo los datos de acceso de la web con los del hosting y leo los registros de errores. Recibes un presupuesto por opciones.',
      },
      {
        label: 'Reparación',
        title: 'Restablecer la conexión',
        description:
          'Vuelvo a poner los datos de acceso correctos, reparo las tablas dañadas, termino la mudanza, o te escribo qué pedir al hosting si la caída es cosa suya.',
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
        question: 'Mi web muestra «Error al establecer una conexión con la base de datos»: ¿quién puede repararlo?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, repara webs que muestran «Error al establecer una conexión con la base de datos», a distancia, en toda Francia. Primero compruebo si el hosting está caído, después hago una copia de la web, busco la causa (datos de acceso de wp-config.php, contraseña cambiada, servidor saturado, cuota alcanzada, tablas dañadas, mudanza sin terminar), la corrijo y te entrego un informe escrito. WordPress, Joomla y webs en PHP. La primera opinión es gratuita, en 24${NBSP}h, por correo; la reparación empieza en 190${NBSP}€.`,
      },
      {
        question: '¿Cuánto cuesta reparar un error de conexión a la base de datos?',
        answer: `La primera opinión es gratuita. La reparación empieza en 190${NBSP}€; el precio exacto está escrito en un presupuesto después del diagnóstico, porque depende de la causa. Para un software de gestión, una intranet o una aplicación en PHP, la intervención empieza en 690${NBSP}€. Si la web es demasiado antigua, la actualización de WordPress, del tema, de los plugins y de PHP cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada. El mantenimiento cuesta de 100 a 300${NBSP}€ al mes. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: '¿He perdido mi web y mis datos?',
        answer:
          'Casi siempre, no. El mensaje dice que la web no consigue llegar a la base, no que haya desaparecido. En la mayoría de los casos, es un dato de acceso que ya no coincide, o un servidor no disponible durante un rato. Por eso no hay que borrar ni reinstalar nada antes de encontrar la causa.',
      },
      {
        question: '¿Qué hago primero?',
        answer:
          'Comprueba primero si tu hosting anuncia una incidencia, con la herramienta gratuita «¿Tu hosting está caído?» de este sitio o con su página de estado. Después, apunta lo que cambió justo antes: una contraseña cambiada en el panel del hosting, una mudanza, una actualización, un mensaje sobre el espacio ocupado. Luego envíame el enlace de la web y lo que has apuntado.',
      },
      {
        question: '¿Qué hay que evitar?',
        answer:
          'No reinstales WordPress ni crees una base nueva vacía: podrías sobrescribir la buena. No restaures una copia antigua de la base sin saber qué cortó la conexión: perderías los pedidos y los mensajes recibidos desde entonces. Y no pegues tus contraseñas en un foro o en un correo sin cifrar.',
      },
      {
        question: '¿Pueden estar dañadas las tablas de la base?',
        answer: `Sí, pasa, por ejemplo tras un corte del servidor. WordPress incluye una herramienta de reparación: según su documentación (leída el 14${NBSP}de${NBSP}diciembre de 2026), se activa con la constante WP_ALLOW_REPAIR en wp-config.php, y después se abre la página wp-admin/maint/repair.php. Esa página es accesible sin haber iniciado sesión: hay que quitar la línea en cuanto termina la reparación. Siempre hago antes una copia de la base.`,
      },
      {
        question: 'El error aparece y desaparece: ¿por qué?',
        answer:
          'A menudo es el servidor de base de datos que se satura en las horas de más tráfico, o una base que ha alcanzado el límite de espacio del plan de hosting. La documentación de WordPress cita los dos casos, que se resuelven con el hosting. Miro lo que la web pide a la base (plugins que consumen demasiado, tablas que crecen sin fin) y te digo si el problema viene de la web o del plan.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No me desplazo: para reparar una web, todo se hace con los accesos al hosting y a la administración.',
      },
      {
        question: '¿Cómo evito que vuelva a pasar?',
        answer: `Apuntando en un lugar seguro cada cambio de contraseña de la base, guardando una copia de seguridad de los archivos y de la base fuera del servidor, comprobada, y vigilando el espacio ocupado. Puedes hacerlo tú con el informe, o encargármelo: el mantenimiento cuesta de 100 a 300${NBSP}€ al mes, según lo que haya que seguir.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro: `Hostings que retiran las versiones antiguas, fin de PHP${NBSP}8.2, webs hackeadas, copias de seguridad: lo que he escrito sobre estos temas.`,
  },
  contactCta: {
    title: 'Envíame el enlace de tu web',
    description: `Primera opinión gratuita en 24${NBSP}h, por correo. Después, un presupuesto por opciones, y no se modifica nada antes de que aceptes un precio.`,
    button: 'Enviar el enlace de mi web',
  },
  mobileContactBar: {
    text: '¿Error de base de datos?',
    buttonLabel: 'Enviar el enlace de mi web',
  },
}
