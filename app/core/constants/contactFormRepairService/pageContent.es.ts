import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: the WordPress source code of `wp_mail()` (see `CONTACT_FORM_REPAIR_SERVICE_OFFICIAL_SOURCES`); prices come from the other service pages of the site.
export const CONTACT_FORM_REPAIR_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Formulario de contacto que no envía? Quién puede repararlo',
    description: `¿El formulario de contacto de tu web ya no envía nada? Léo Guillaume, freelance, lo repara a distancia. Opinión gratis en 24${NBSP}h, desde 190${NBSP}€.`,
    serviceName: 'Reparación de formularios de contacto que ya no envían los mensajes (WordPress, Joomla, webs en PHP)',
  },
  breadcrumbLabel: 'Formulario de contacto que no funciona',
  shareImage: {
    titleLines: ['¿Tu formulario ya no envía?', 'Te lo reparo'],
    highlight: 'Te lo reparo',
    subtitle: 'Mensaje «enviado» pero nada recibido, correos en spam, plugin roto',
    badge: 'Primera opinión gratis en 24 h',
    alt: '¿Tu formulario de contacto ya no envía? Léo Guillaume lo repara a distancia, primera opinión gratis en 24 h',
  },
  hero: {
    titlePart1: '¿El formulario de contacto de tu web ya no envía nada? ',
    titleHighlight1: `Te${NBSP}lo${NBSP}reparo`,
    titlePart2: ' a distancia',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y reparo los formularios de contacto que ya no envían a distancia, en toda Francia. El visitante ve «Mensaje enviado», pero no llega nada a tu buzón: busco dónde se pierde el mensaje (la web, el hosting, la configuración de tu dominio, el buzón que recibe), lo corrijo, después hago envíos de prueba reales y te escribo lo que he encontrado. Empieza con una primera opinión gratuita en 24${NBSP}h, por correo; la reparación empieza en 190${NBSP}€, con el precio escrito en un presupuesto después del diagnóstico.`,
    ctaText: 'Enviar el enlace de mi web',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [`Primera opinión gratis en 24${NBSP}h`, 'Envíos de prueba reales', 'Informe escrito de la causa'],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'La reparación se presupuesta después del diagnóstico',
    intro: `Una reparación empieza en 190${NBSP}€. No puedo darte el precio exacto sin conocer la causa: corregir una dirección de remitente no pide el mismo trabajo que un plugin roto por una actualización o un envío que hay que rehacer entero por SMTP. La primera opinión es gratuita. La reparación tiene un presupuesto por opciones, después del diagnóstico. Para que te sitúes, estos son los precios que muestro para las intervenciones más parecidas.`,
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu web y lo que pasa cuando envías un mensaje. En 24${NBSP}h te digo por correo lo que veo desde fuera: con qué están hechos la web y el formulario, qué dice la configuración de correo de tu dominio y la pista más probable. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Reparación del formulario',
        price: `Desde 190${NBSP}€ sin IVA`,
        priceIncludingTax: `228${NBSP}€ con IVA`,
        description:
          'Búsqueda del punto donde se pierde el mensaje, corrección (envío por SMTP autenticado, dirección de remitente, plugin, reCAPTCHA), copia de los mensajes guardada en la web cuando es posible, envíos de prueba e informe escrito.',
        isHighlighted: false,
      },
      {
        title: 'Configuración de SPF, DKIM y DMARC',
        price: `90${NBSP}€ sin IVA, precio fijo`,
        priceIncludingTax: `108${NBSP}€ con IVA`,
        description:
          'Cuando los mensajes salen pero son rechazados o clasificados como spam: los tres ajustes de tu dominio, en tu hosting y en cada programa que envía en tu nombre, con correos de prueba.',
        isHighlighted: false,
        link: { label: 'La oferta correos en spam y sus precios', to: '/es/correos-en-spam-spf-dkim-dmarc' },
      },
      {
        title: 'Mantenimiento de la web',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Actualizaciones, copias de seguridad, vigilancia y correcciones cada mes, con un envío de prueba del formulario, para que la avería no vuelva sin que nadie se dé cuenta.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento y sus precios', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      `Reparación de un formulario de contacto: desde 190${NBSP}€. El precio exacto está escrito en un presupuesto después del diagnóstico, porque depende de la causa.`,
      'Son precios orientativos, no un presupuesto: el precio de tu intervención está escrito en el presupuesto por opciones, antes de cualquier cambio.',
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enviar el enlace de mi web',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Comprobar primero mi dominio gratis',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada reparación',
    title: 'Lo que no cambia, sea cual sea la causa',
    intro:
      'Un formulario que ya no envía no se nota: la web parece normal, lo que faltan son las solicitudes. De ahí estas precauciones.',
    items: [
      {
        title: 'No se modifica nada antes de que aceptes',
        description:
          'La primera opinión y el diagnóstico son una lectura. La reparación empieza cuando has dicho que sí a un precio.',
      },
      {
        title: 'Una copia de seguridad antes de nada',
        description:
          'Archivos y base de datos copiados fuera del servidor antes de tocar un plugin o un ajuste de envío.',
      },
      {
        title: 'El recorrido completo del mensaje',
        description:
          'Del botón «Enviar» a tu buzón: el formulario, la forma en que envía la web, el servidor de envío, los ajustes del dominio, el buzón que recibe. Busco en qué paso se pierde.',
      },
      {
        title: 'Una copia de los mensajes en la web',
        description:
          'Cuando el plugin lo permite, cada mensaje se guarda también en la administración de la web. Si un día se pierde un correo, la solicitud se queda.',
      },
      {
        title: 'Envíos de prueba reales',
        description:
          'Varios mensajes enviados desde el formulario, a tu dirección y a otros buzones, comprobando que llegan y en qué carpeta.',
      },
      {
        title: 'Informe escrito',
        description:
          'Dónde se perdía el mensaje, por qué, lo que he cambiado y lo que habrá que comprobar tras una actualización, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña empresa, un autónomo o una asociación que ya no recibe las solicitudes de su web, o lo sospecha, y que ya no tiene a nadie que se ocupe de ella.',
    items: [
      {
        title: 'El formulario dice «enviado», pero no llega nada',
        description: `Es el caso más frecuente, y el más engañoso. En WordPress, la función de envío devuelve «éxito» en cuanto el correo se entrega al servidor: el propio código fuente de WordPress (leído el 14${NBSP}de${NBSP}diciembre de 2026) dice que ese resultado no significa que el destinatario lo haya recibido.`,
      },
      {
        title: 'El hosting bloquea o filtra los envíos',
        description:
          'Por defecto, WordPress envía con la función mail() de PHP, sin cuenta ni contraseña. Según el hosting, está limitada, filtrada o desactivada. La solución duradera es un envío por SMTP autenticado, desde un buzón real de tu dominio.',
      },
      {
        title: 'Los mensajes van a spam o son rechazados',
        description:
          'Sin configurar, WordPress envía desde una dirección «wordpress@» seguida de tu dominio, y algunos plugins usan la dirección del visitante como remitente. Sin SPF, DKIM y DMARC en regla, los buzones rechazan esos correos o los clasifican como no deseados.',
        link: { label: 'La oferta correos en spam y sus precios', to: '/es/correos-en-spam-spf-dkim-dmarc' },
      },
      {
        title: 'El formulario se rompió tras una actualización',
        description:
          'Contact Form 7, WPForms, el formulario de Elementor o el de un tema: tras actualizar el plugin, WordPress o la versión de PHP, el formulario puede mostrar un error, quedarse cargando o no enviar nada. Una clave reCAPTCHA caducada o mal configurada da el mismo síntoma.',
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'No llega nada al buzón que recibe',
        description:
          'Un buzón lleno, una dirección de destino borrada o cambiada, un reenvío a Gmail que ya no funciona, un filtro que lo guarda todo en una carpeta olvidada: a veces la web envía bien, y lo que falla es la recepción.',
        link: { label: 'La oferta correo profesional en Gmail', to: '/es/correo-profesional-gmail' },
      },
      {
        title: 'Toda la web ya no se muestra',
        description:
          'Si no es solo el formulario sino toda la web la que muestra un error o una página en blanco, es una reparación de web, que tiene su propia página.',
        link: { label: 'La oferta de reparación de web', to: '/es/reparacion-sitio-web' },
      },
      {
        title: 'No está pensado para: una web hecha con un creador online',
        description:
          'Con Wix, Jimdo o Shopify, el envío de los formularios lo gestiona la plataforma. Si los mensajes ya no llegan, su soporte es el interlocutor adecuado; te lo digo en la primera opinión.',
        isOutOfScope: true,
      },
      {
        title: 'No está pensado para: la promesa de no acabar nunca más en spam',
        description:
          'Configuro el envío y lo pruebo, pero cada buzón mantiene sus propios filtros. No prometo que todos los mensajes lleguen siempre a la bandeja de entrada: te enseño lo que está comprobado. Sin guardias ni desplazamientos: primero por correo, después por teléfono.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo se hace',
    title: 'Cuatro pasos, de tu mensaje a las solicitudes que llegan',
    intro: 'Puedes parar después de cada paso. No se modifica nada antes de que aceptes un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 24${NBSP}h`,
        description:
          'Me envías el enlace y lo que pasa cuando envías un mensaje. Miro el formulario y la configuración de correo de tu dominio, y te respondo por correo: la pista más probable y por dónde empezar.',
      },
      {
        label: 'Diagnóstico',
        title: 'Encontrar dónde se pierde el mensaje',
        description:
          'Con tus accesos, hago una copia de seguridad y después sigo un mensaje de prueba paso a paso: formulario, envío, servidor, dominio, buzón que recibe. Recibes un presupuesto por opciones.',
      },
      {
        label: 'Reparación',
        title: 'Corregir el envío de verdad',
        description:
          'Envío por SMTP autenticado, dirección de remitente de tu dominio, plugin actualizado o sustituido, reCAPTCHA configurado, copia de los mensajes en la web: según la causa.',
      },
      {
        label: 'Comprobación',
        title: 'Envíos de prueba, y después el informe escrito',
        description:
          'Varios mensajes enviados desde el formulario, a varios buzones. Recibes un informe escrito de la causa y de lo que se ha hecho.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          'El formulario de contacto de mi web ya no envía los mensajes y no recibo nada: ¿quién puede repararlo?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, repara formularios de contacto a distancia, en toda Francia. Busco dónde se pierde el mensaje (el plugin del formulario, la función de envío de la web, el hosting, los ajustes SPF, DKIM y DMARC del dominio, el buzón que recibe), lo corrijo, hago envíos de prueba reales y te entrego un informe escrito. Trabajo con WordPress, Joomla y webs en PHP. La primera opinión es gratuita, en 24${NBSP}h, por correo.`,
      },
      {
        question: '¿Cuánto cuesta reparar un formulario de contacto?',
        answer: `La primera opinión es gratuita. La reparación empieza en 190${NBSP}€; el precio exacto está escrito en un presupuesto después del diagnóstico, porque depende de la causa. Para que te sitúes: la configuración de SPF, DKIM y DMARC cuesta 90${NBSP}€, precio fijo, cuando los mensajes salen pero llegan a spam; la actualización de WordPress, del tema, de los plugins y de PHP cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada; el mantenimiento cuesta de 100 a 300${NBSP}€ al mes. Tu precio está escrito en un presupuesto por opciones, antes de cualquier cambio. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: '¿Cómo sé si mi formulario sigue funcionando?',
        answer:
          'Envíate un mensaje desde el formulario, con una dirección que no sea la que recibe, por ejemplo una personal. Mira la bandeja de entrada y después la carpeta de spam o correo no deseado. Si no llega nada en una hora, el formulario no funciona, aunque haya mostrado «Mensaje enviado». Apunta la hora de la prueba: ayuda a encontrar el mensaje en los registros del hosting.',
      },
      {
        question: '¿Por qué el formulario dice «enviado» si no recibo nada?',
        answer:
          'Porque la web no sabe lo que pasa después. En WordPress, la función de envío devuelve «éxito» en cuanto el correo se entrega al servidor; el código fuente de WordPress precisa que eso no significa que el destinatario lo haya recibido. Después, el correo puede ser bloqueado por el hosting, rechazado por el buzón que recibe o clasificado como no deseado. Es esa parte la que compruebo.',
      },
      {
        question: '¿Qué es el SMTP y hay que instalarlo?',
        answer:
          'Por defecto, WordPress envía con la función mail() de PHP, sin cuenta ni contraseña, desde el servidor de la web. Con SMTP, la web se conecta a un buzón real de tu dominio, con su contraseña, y envía como lo harías tú desde tu programa de correo. Suele ser más fiable, y a menudo es la reparación. Lo configuro con un plugin conocido y mantengo la contraseña fuera de la vista de los visitantes.',
      },
      {
        question: '¿He perdido los mensajes enviados durante la avería?',
        answer:
          'Depende del plugin. Algunos guardan cada mensaje en la administración de la web: en ese caso, los recupero y te los paso. Si no, los mensajes que no se enviaron se han perdido, y no puedo hacerlos reaparecer. Por eso propongo guardar una copia de los mensajes en la web después de la reparación.',
      },
      {
        question: 'Mis correos llegan a spam, no solo los del formulario: ¿es lo mismo?',
        answer: `Está relacionado. Si los correos que escribes tú también llegan a spam a tus clientes, el problema viene de los ajustes SPF, DKIM y DMARC de tu dominio, y el formulario también lo sufre. La configuración cuesta 90${NBSP}€, precio fijo, y tiene su propia página; la comprobación gratuita de este sitio te dice enseguida lo que falta.`,
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No me desplazo: todo se hace con los accesos a la administración de la web, al hosting y a la zona DNS.',
      },
      {
        question: '¿Cómo evito que vuelva a pasar?',
        answer: `Probando el formulario después de cada actualización, y al menos una vez al mes. Una copia de los mensajes en la web evita perder una solicitud si el envío vuelve a fallar. Puedes hacerlo tú con el informe, o encargármelo: el mantenimiento cuesta de 100 a 300${NBSP}€ al mes, según lo que haya que seguir.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Correo profesional y Gmail, correos de OVH y o2switch, hostings que retiran las versiones antiguas de PHP, webs hackeadas: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Envíame el enlace de tu web',
    description: `Primera opinión gratuita en 24${NBSP}h, por correo. Después, un presupuesto por opciones, y no se modifica nada antes de que aceptes un precio.`,
    button: 'Enviar el enlace de mi web',
  },
  mobileContactBar: {
    text: '¿Tu formulario ya no envía?',
    buttonLabel: 'Enviar el enlace de mi web',
  },
}
