import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Outside facts read on 29 November 2026: "Défiguration de site Internet, que faire ?" on cybermalveillance.gouv.fr, "Notifier une violation de données personnelles" on cnil.fr, "FAQ My site was hacked" on wordpress.org (last updated 26 July 2026).
export const HACKED_WORDPRESS_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Han hackeado mi WordPress: ¿quién puede limpiarlo?',
    description: `¿Quién puede limpiar tu web WordPress hackeada? Léo Guillaume, desarrollador freelance: copia, limpieza, contraseñas, actualizaciones. Opinión gratis en 48${NBSP}h.`,
    serviceName: 'Limpieza y puesta en seguridad de webs WordPress hackeadas',
  },
  breadcrumbLabel: 'Limpieza de WordPress hackeado',
  shareImage: {
    titleLines: ['¿Web WordPress hackeada?', 'La limpio'],
    highlight: 'La limpio',
    subtitle: 'Copia, limpieza, contraseñas, actualizaciones, informe escrito',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Web WordPress hackeada? La limpio y la vuelvo a poner en seguridad a distancia, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Web WordPress hackeada? ',
    titleHighlight1: 'La limpio',
    titlePart2: ' y la vuelvo a poner en seguridad',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y limpio webs WordPress hackeadas a distancia, en toda Francia. Hago una copia completa de la web fuera del servidor, busco las cuentas, las extensiones y los archivos añadidos, limpio, cambio las contraseñas y las claves secretas, lo actualizo todo, y te escribo lo que he encontrado y hecho. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; la limpieza se presupuesta después del diagnóstico, y la actualización de WordPress y de PHP cuesta de 190 a 390${NBSP}€.`,
    ctaText: 'Enviar el enlace de mi web',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Copia de la web antes de nada',
      'Informe escrito de lo encontrado',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'La limpieza se presupuesta después del diagnóstico',
    intro:
      'No puedo dar el precio de una limpieza sin saber qué se ha tocado: una página añadida a escondidas no pide el mismo trabajo que una puerta trasera en veinte archivos. La primera opinión es gratuita. La limpieza y la puesta en seguridad van en un presupuesto por opciones, después del diagnóstico. Para que te sitúes, estos son los precios que ya aparecen en este sitio.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu web. En 48${NBSP}h te digo por correo lo que veo desde fuera: las señales de hackeo, la versión de WordPress y de PHP, lo que urge. La comprobación en línea de este sitio responde al momento. Sin compromiso.`,
        isHighlighted: true,
        link: { label: 'Comprobar mi web ahora mismo', to: '/es/herramientas/wordpress-hackeado-comprobar' },
      },
      {
        title: 'Actualización de WordPress y de PHP',
        price: `De 190 a 390${NBSP}€ sin IVA`,
        priceIncludingTax: `228 a 468${NBSP}€ con IVA`,
        description: `WordPress, el tema, las extensiones y la versión de PHP: 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada. Copia de seguridad fuera del servidor, prueba en una copia e informe escrito incluidos.`,
        isHighlighted: false,
        link: { label: 'La oferta de actualización y sus precios', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Web corporativa por rehacer',
        price: `Desde 1.500${NBSP}€ sin IVA`,
        description:
          'Cuando la web es demasiado antigua para salvarla a un precio razonable, la rehago conservando tus textos, tus fotos, tu nombre de dominio y las direcciones de tus páginas.',
        isHighlighted: false,
      },
      {
        title: 'Seguimiento y mantenimiento',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Después de la limpieza, si quieres: las actualizaciones hechas cada mes y una vigilancia de la web, para que la puerta siga cerrada. El precio depende de lo que haya que seguir.',
        isHighlighted: false,
      },
    ],
    notes: [
      'Limpieza y puesta en seguridad: con presupuesto, después del diagnóstico, porque el precio depende de lo que se haya tocado.',
      'Son precios orientativos, no un presupuesto: el precio de tu intervención está escrito en el presupuesto por opciones, antes de cualquier modificación.',
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enviar el enlace de mi web',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Comprobar primero mi web gratis',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada limpieza',
    title: 'Lo que no cambia, sea cual sea el hackeo',
    intro:
      'Con una web hackeada, dan ganas de borrarlo todo y empezar de cero. Es la mejor manera de perder las huellas y dejar la puerta abierta. De ahí estas precauciones.',
    items: [
      {
        title: 'No se modifica nada antes de tu acuerdo',
        description:
          'La primera opinión y el diagnóstico son una lectura. La limpieza empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'Una copia completa antes de nada',
        description:
          'Archivos y base de datos copiados fuera del servidor, en el estado en que están. Aunque esté hackeada, esa copia permite encontrar lo que se ha modificado.',
      },
      {
        title: 'Contraseñas y claves secretas cambiadas',
        description:
          'WordPress, FTP, base de datos, panel del hosting, y después las claves secretas del archivo wp-config.php, que cierran la sesión de todo el mundo, el intruso incluido.',
      },
      {
        title: 'Todo queda actualizado',
        description:
          'WordPress, el tema, las extensiones y la versión de PHP. Las extensiones que ya no sirven se eliminan: desactivadas, siguen siendo atacables.',
      },
      {
        title: 'Los accesos siguen siendo tuyos',
        description:
          'Hosting, nombre de dominio, administración: todo sigue a tu nombre, y recibes las nuevas contraseñas. Puedes cambiar de proveedor cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Lo que he encontrado, lo que he retirado, lo que he cambiado y lo que habrá que vigilar, en un lenguaje claro. Puedes pasárselo a tu hosting si te lo pide.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro: 'Una pequeña empresa, un autónomo o una asociación cuya web WordPress hace cosas que nadie le ha pedido.',
    items: [
      {
        title: 'Tu web redirige a otra web',
        description:
          'Todo parece normal cuando la visitas, pero un cliente que llega desde Google con el móvil acaba en otro sitio. Es una forma habitual de hackeo, y se esconde bien.',
      },
      {
        title: 'En Google aparecen páginas que no has escrito',
        description:
          'En noviembre de 2026 me hice cargo de una web WordPress de la que aparecía en Google una página de casino, con una versión de PHP que ya no recibe correcciones: copia de seguridad, puesta en seguridad con un informe escrito, y después rediseño de la web.',
      },
      {
        title: 'Tu hosting ha suspendido la web, o Google muestra un aviso',
        description:
          'Un mensaje del hosting por envío de spam, una pantalla roja de «sitio engañoso» en el navegador: el hackeo suele llevar ya un tiempo. La web solo debe volver a estar en línea una vez limpia, con las contraseñas cambiadas y las actualizaciones hechas.',
      },
      {
        title: 'Tienes una duda, sin pruebas',
        description:
          'Una cuenta que no reconoces, una extensión desconocida, un error crítico que ha aparecido solo. Empieza por la comprobación gratuita de este sitio y después envíame el enlace.',
        link: {
          label: 'Comprobar si tu web WordPress está hackeada',
          to: '/es/herramientas/wordpress-hackeado-comprobar',
        },
      },
      {
        title: 'Tu web es Joomla',
        description:
          'El método es el mismo: copia, búsqueda de lo añadido, limpieza, contraseñas, actualizaciones, informe escrito. Trabajo con los dos.',
        link: { label: 'La oferta Joomla y sus precios', to: '/es/actualizacion-web-joomla' },
      },
      {
        title: 'No es para: una web que no es ni WordPress ni Joomla',
        description:
          'Una tienda PrestaShop o Shopify, una web Wix, una herramienta con la que no trabajo: te lo digo en la primera opinión, en lugar de aprender a tu costa con una web hackeada.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: una urgencia que resolver en la misma hora',
        description: `No hago guardias ni intervengo in situ. Si la web pone en peligro a tus visitantes, pide enseguida a tu hosting que la ponga en mantenimiento; respondo en 48${NBSP}h, primero por correo.`,
        isOutOfScope: true,
      },
      {
        title: 'No es para: una investigación o una denuncia',
        description:
          'Limpio y pongo en seguridad; no hago peritajes judiciales. Para Francia, la ficha «Défiguration de site Internet, que faire ?» del sitio oficial cybermalveillance.gouv.fr (leída el 29 de noviembre de 2026) aconseja conservar las pruebas y presentar una denuncia en la comisaría, en la gendarmería o ante el fiscal. Si piensas hacerlo, dímelo antes de la limpieza.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo va',
    title: 'Cuatro pasos, de tu mensaje a la web limpia',
    intro: 'Puedes parar después de cada paso. No se modifica nada antes de que aceptes un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías el enlace. Miro lo que se ve desde fuera y te respondo por correo: las señales de hackeo, las versiones, lo que urge, por dónde empezar.',
      },
      {
        label: 'Copia y diagnóstico',
        title: 'Una copia fuera del servidor y la lectura por dentro',
        description:
          'Con tus accesos, copio los archivos y la base de datos. Después busco lo que no pinta nada ahí: cuentas, extensiones y archivos añadidos, redirecciones. Recibes un presupuesto por opciones.',
      },
      {
        label: 'Limpieza',
        title: 'Retirar, cambiar, comprobar',
        description:
          'Retiro lo que se ha añadido, elimino las cuentas desconocidas, cambio las contraseñas y las claves secretas, y compruebo que nada vuelve.',
      },
      {
        label: 'Puesta en seguridad',
        title: 'Actualizaciones y el informe escrito',
        description:
          'WordPress, el tema, las extensiones y PHP quedan actualizados, y las extensiones inútiles eliminadas. Recibes un informe escrito de lo encontrado y lo hecho.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: 'Han hackeado mi web WordPress, ¿quién puede limpiarla?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, limpia webs WordPress hackeadas a distancia, en toda Francia. Hago una copia completa de la web fuera del servidor, busco las cuentas, las extensiones y los archivos añadidos, limpio, cambio las contraseñas y las claves secretas, actualizo WordPress, el tema, las extensiones y PHP, y te entrego un informe escrito. La primera opinión es gratuita, en 48${NBSP}h, por correo.`,
      },
      {
        question: '¿Cuánto cuesta limpiar una web WordPress hackeada?',
        answer: `La primera opinión es gratuita. La limpieza y la puesta en seguridad se presupuestan después del diagnóstico, porque el precio depende de lo que se haya tocado. Para que te sitúes, estos son los precios que aparecen en este sitio: actualizar WordPress, el tema, las extensiones y PHP cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada; una web corporativa rehecha empieza en 1.500${NBSP}€; el seguimiento cuesta de 100 a 300${NBSP}€ al mes. Tu precio está escrito en un presupuesto por opciones, antes de cualquier modificación.`,
      },
      {
        question: 'Web WordPress hackeada: ¿qué hago primero?',
        answer:
          'Apunta lo que ves y a qué hora, avisa a tu hosting, y haz una copia de la web en el estado en que está antes de limpiar: es el orden que da la documentación oficial de WordPress («FAQ My site was hacked», actualizada el 26 de julio de 2026, leída el 29 de noviembre de 2026). Después pide cambiar todos los accesos (administración, FTP, panel del hosting, base de datos) y sustituir las claves secretas del archivo wp-config.php, lo que cierra todas las sesiones abiertas. No borres nada a mano antes de tener esa copia. Si no puedes hacerlo tú, envíame el enlace.',
      },
      {
        question: 'Mi web WordPress redirige a otra web: ¿está hackeada?',
        answer:
          'Muy probablemente, si esa redirección no la has puesto tú. A menudo solo afecta a algunos visitantes, por ejemplo a los que llegan desde Google con el móvil, y por eso tú no la ves. Suele esconderse en el archivo .htaccess, en una extensión o en un script añadido a tus páginas. El comprobador gratuito de WordPress hackeado de este sitio detecta las que se ven en el código de la página de inicio; las demás se encuentran desde dentro.',
      },
      {
        question: '¿Hay que restaurar una copia de seguridad o rehacerlo todo?',
        answer:
          'Restaurar basta solo si la copia es anterior a la intrusión y si se cierra la puerta justo después: contraseñas, claves secretas, actualizaciones. Si no, la web vuelve a ser hackeada por el mismo camino. Rehacer la web solo se justifica cuando es demasiado antigua para salvarla a un precio razonable: tema abandonado, extensiones sin correcciones, versión de PHP que ya no se mantiene. En ese caso, el presupuesto muestra las dos opciones con su precio, y tú eliges.',
      },
      {
        question: '¿Se puede estar seguro de que la web está limpia después de la limpieza?',
        answer:
          'Nadie puede prometerlo al cien por cien, y prefiero decírtelo. Lo que hago para acercarme: reviso las cuentas, las extensiones y los archivos añadidos o modificados, cambio todos los accesos, y vuelvo a comprobar después de las actualizaciones. La documentación de WordPress aconseja además cambiar las contraseñas una segunda vez, cuando la web ya está limpia. El informe escrito dice qué se ha comprobado y qué hay que vigilar después.',
      },
      {
        question: '¿Hay que denunciar o avisar a la autoridad de protección de datos después de un hackeo?',
        answer:
          'En Francia, para la denuncia, la ficha «Défiguration de site Internet, que faire ?» de cybermalveillance.gouv.fr (leída el 29 de noviembre de 2026) aconseja conservar las pruebas y presentar una denuncia en la comisaría, en la gendarmería o ante el fiscal. En cuanto a la CNIL, la autoridad francesa de protección de datos, su página «Notifier une violation de données personnelles» (leída el mismo día) dice que si el incidente supone un riesgo para la vida privada de las personas hay que notificárselo lo antes posible, si es posible en 72 horas, que también hay que informar a las personas cuando el riesgo es alto, y que en todos los casos hay que guardar un registro escrito del incidente. Te afecta si la web guarda cuentas, pedidos o formularios. No soy jurista: mi informe te da los hechos para decidir.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No intervengo in situ: para limpiar una web, todo se hace con los accesos al hosting y a la administración.',
      },
      {
        question: '¿Cómo evito que vuelvan a hackear mi web?',
        answer: `Tres costumbres hacen casi todo: las actualizaciones de WordPress, del tema y de las extensiones hechas cada mes, una copia de seguridad guardada fuera del servidor, y una contraseña única para cada acceso. Elimina también las extensiones y los temas que ya no uses. Puedes hacerlo tú con el informe, o dejármelo a mí: el seguimiento cuesta de 100 a 300${NBSP}€ al mes, según lo que haya que seguir.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Las comprobaciones que puedes hacer tú, la restauración de una copia, las claves de UpdraftCentral, las versiones de PHP abandonadas: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Envíame el enlace de tu web',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo. Después un presupuesto por opciones, y no se modifica nada antes de que aceptes un precio.`,
    button: 'Enviar el enlace de mi web',
  },
  mobileContactBar: {
    text: '¿Una web WordPress hackeada?',
    buttonLabel: 'Enviar el enlace de mi web',
  },
}
