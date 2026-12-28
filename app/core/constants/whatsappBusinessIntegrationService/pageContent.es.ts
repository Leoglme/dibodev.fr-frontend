import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: the WhatsApp Business Platform documentation, its EUR rate card and the CNIL (see `WHATSAPP_BUSINESS_INTEGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance pages of the site.
/** Spanish content of the WhatsApp Business integration service page. */
export const WHATSAPP_BUSINESS_INTEGRATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede conectar WhatsApp Business a nuestro software?',
    description: `Confirmaciones y recordatorios de WhatsApp desde tu software: Léo Guillaume (Dibodev) lo conecta, de 2.500 a 7.000${NBSP}€. Primera opinión gratis.`,
    serviceName:
      'Conexión de WhatsApp Business al software de la empresa, para enviar confirmaciones y recordatorios automáticos y recibir las respuestas',
  },
  breadcrumbLabel: 'WhatsApp Business y software',
  shareImage: {
    titleLines: ['WhatsApp Business', 'conectado a tu software'],
    highlight: 'conectado a tu software',
    subtitle: 'Confirmaciones, avisos de entrega, recordatorios: se envían solos',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede conectar WhatsApp Business a nuestro software para enviar confirmaciones y recordatorios automáticos? Léo Guillaume, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Conectar ',
    titleHighlight1: 'WhatsApp Business',
    titlePart2: ' a tu software',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Conecto WhatsApp Business al software de las pequeñas empresas: envía solo las confirmaciones, los avisos de entrega y los recordatorios, y recibe las respuestas de tus clientes.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo. La conexión cuesta de 2.500 a 7.000${NBSP}€, con presupuesto por opciones. Los mensajes se pagan aparte, directamente a Meta.`,
    ctaText: 'Describir lo que necesitamos',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Conservas tu software',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'La conexión por un lado, los mensajes por otro',
    intro:
      'Hay dos gastos: mi trabajo, que se paga una vez, y los mensajes, que se pagan a Meta según la cantidad. La primera opinión es gratuita. Después recibes un presupuesto por opciones. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices qué software usas, qué mensajes deben salir y cuántos al mes. En 48${NBSP}h te digo por correo si la conexión es posible, si tu software ya la ofrece y cuánto te cobraría Meta. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'WhatsApp conectado a tu software',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description:
          'Un complemento conectado al software que conservas: detecta el pedido o la factura, envía el mensaje adecuado y guarda la respuesta del cliente. El precio depende del número de mensajes distintos y de lo que tu software deja leer y escribir.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Herramienta a medida con WhatsApp dentro',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Cuando no hay software que conectar, solo una hoja de cálculo o una herramienta cerrada. Tienes entonces una aplicación hecha para ti, con tus pedidos, tus clientes y los mensajes de WhatsApp en el mismo sitio.',
        isHighlighted: false,
        link: { label: 'Los precios de mercado del software a medida', to: '/es/precio-software-a-medida' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Vigilancia de los envíos, correcciones y adaptación cuando Meta o tu software cambia sus reglas. No es obligatorio, y la conexión es tuya en cualquier caso.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      `Los mensajes se pagan a Meta, en una cuenta a tu nombre. Para un número francés, su tabla en euros indica 0,0248${NBSP}€ por mensaje de utilidad entregado (una confirmación, un aviso de entrega) y 0,0712${NBSP}€ por mensaje de marketing. Mil confirmaciones cuestan, por tanto, 24,80${NBSP}€ (tabla del 1 de octubre de 2026, leída el 28 de diciembre de 2026; la del 1 de enero de 2027 da los mismos importes para Francia).`,
      'Lo que sube el precio: muchos mensajes distintos, varios idiomas, un respaldo por SMS, respuestas que deben modificar un pedido, un software difícil de conectar.',
      'Son precios orientativos, no un presupuesto: el precio de tu conexión está escrito en el presupuesto por opciones, con el plazo. Intervención a distancia, en toda Francia.',
      'Precios sin IVA (20 % en Francia).',
    ],
    ctaLabel: 'Describir lo que necesitamos',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero nuestro pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que tienes al final',
    title: 'Tu software escribe a tus clientes y recibe sus respuestas',
    intro: 'Tu equipo sigue trabajando en su software. Nadie copia un número ni teclea un mensaje.',
    items: [
      {
        title: 'El mensaje sale en el momento adecuado',
        description:
          'Pedido confirmado, paquete enviado, documento listo, factura por pagar: cada evento de tu software lanza su mensaje, con el nombre, la fecha o el importe ya rellenados.',
      },
      {
        title: 'Un mensaje corto, a tu nombre',
        description:
          'El cliente recibe una conversación de WhatsApp normal. El texto dice quién eres, y el nombre de la empresa aparece arriba una vez aprobado por Meta. Se pueden añadir botones, por ejemplo «Confirmo» o «Ver mi factura».',
      },
      {
        title: 'La respuesta llega a tu software',
        description:
          'Queda anotada en el pedido o en la ficha del cliente cuando tu software lo permite. Si no, llega a una bandeja de entrada sencilla o por correo, a la persona adecuada.',
      },
      {
        title: 'Un respaldo si el mensaje no llega',
        description:
          'WhatsApp indica si un mensaje está enviado, entregado, leído o fallido. Si falla, el mismo mensaje sale por SMS o por correo.',
      },
      {
        title: 'Un registro que cualquiera puede leer',
        description:
          'Qué mensaje salió, a quién, cuándo y qué pasó con él. Útil el día en que un cliente dice que no recibió nada.',
      },
      {
        title: 'La cuenta, el número y el código a tu nombre',
        description:
          'La cuenta de WhatsApp, el número, las plantillas de mensaje y el código te pertenecen. Pagas a Meta directamente y puedes cambiar de desarrollador, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Antes de empezar',
    title: 'La aplicación, la API y lo que pide Meta',
    intro:
      'Una empresa que ya tiene su software (reservas, pedidos, facturación, CRM, herramienta interna) y que todavía envía sus mensajes a mano.',
    items: [
      {
        title: 'La aplicación o la plataforma',
        description:
          'La aplicación WhatsApp Business se usa a mano: alguien abre la conversación y escribe. WhatsApp Business Platform es la API de Meta, una puerta pensada para los programas: es tu software el que envía y recibe. Esa es la que conecto.',
      },
      {
        title: 'Un número reservado para esto',
        description:
          'Debe ser tuyo y poder recibir una llamada o un SMS. Un número que ya se usa en WhatsApp debe eliminarse antes de allí. Conservar el mismo número en la aplicación y en la API es posible, pero solo a través de un proveedor que sea socio de Meta (páginas leídas el 28 de diciembre de 2026).',
      },
      {
        title: 'Una empresa verificada, en cuanto sube el volumen',
        description:
          'Una cuenta nueva puede escribir a 250 personas distintas cada 24 horas, sin contar las respuestas. Que Meta verifique tu empresa es una de las vías para pedir el paso a 2.000 (página leída el 28 de diciembre de 2026). Te digo qué documentos preparar.',
      },
      {
        title: 'Plantillas aprobadas y el consentimiento del cliente',
        description:
          'Para escribir primero hace falta una plantilla de mensaje aprobada por Meta. La revisión puede tardar hasta 24 horas. El cliente también debe haber aceptado recibir tus mensajes en WhatsApp, sabiendo qué empresa le escribe (páginas leídas el 28 de diciembre de 2026).',
      },
      {
        title: 'Quieres sobre todo recordar citas',
        description:
          'Recordatorio el día antes, confirmación, cancelación, enlace con Google Calendar u Outlook, elección entre SMS y WhatsApp: hay una página entera sobre ello.',
        link: { label: 'La oferta de recordatorios de citas', to: '/es/recordatorios-citas-sms-whatsapp' },
      },
      {
        title: 'Quieres también un asistente que responda',
        description:
          'Con la conexión ya hecha, un chatbot puede responder a las preguntas sencillas y pasar la conversación a una persona. Es otro trabajo. Aconsejo empezar por las confirmaciones: sirven desde el primer día.',
        link: { label: 'La oferta de agente IA o chatbot', to: '/es/agente-ia-chatbot-empresa' },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'Uso la API de WhatsApp Business en producción desde hace varios años. También construí Stockpme, un programa de gestión de stock con etiquetas QR, y trabajé en Izidoor, una plataforma de reservas para el deporte y el ocio.',
        link: { label: 'Ver los proyectos realizados', to: '/es/proyectos' },
      },
      {
        title: 'Conserva la aplicación: es suficiente',
        description:
          'Unos pocos mensajes al día, una sola persona que responde, textos siempre distintos. En ese caso, la aplicación WhatsApp Business hace el trabajo. Mira también los ajustes de tu software: si ya ofrece WhatsApp, no tienes nada que encargarme.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: escribir a quien no ha pedido nada',
        description:
          'No conecto archivos comprados ni listas de números sin consentimiento. Meta lo prohíbe, y tu número puede quedar bloqueado. Trabajo a distancia, sin guardias ni intervención in situ.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Seis pasos, de tu software al primer mensaje',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me das el nombre del software, los mensajes que hay que enviar y su número. Te respondo por correo: posible o no, por qué vía y con qué precio orientativo.',
      },
      {
        label: 'Comprobación',
        title: 'Lo que permite tu software',
        description:
          'Miro cómo avisa de un pedido o de una factura, y si acepta que se escriba en él una respuesta. Este punto es el que decide el precio.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada mensaje tiene su precio',
        description:
          'Primero la confirmación, luego el aviso de entrega, el recordatorio de pago, el respaldo por SMS: tú eliges, y el precio se fija antes de empezar.',
      },
      {
        label: 'Cuenta y plantillas',
        title: 'Todo se crea a tu nombre',
        description:
          'Abrimos juntos la cuenta en Meta y le asociamos el número. Escribo las plantillas contigo y las preparo para la revisión de Meta.',
      },
      {
        label: 'Prueba',
        title: 'Primero en los teléfonos de tu equipo',
        description:
          'Los mensajes llegan a tu equipo, a partir de pedidos reales. También probamos lo que sale mal: un número erróneo, un cliente sin WhatsApp, una respuesta inesperada.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Un tipo de mensaje cada vez',
        description:
          'Empezamos por la confirmación y luego añadimos los demás. Recibes un informe escrito: qué sale, cuándo, y cómo pararlo todo.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede conectar WhatsApp Business a nuestro software para enviar confirmaciones y recordatorios automáticos, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, conecta WhatsApp Business al software que ya usas (reservas, pedidos, facturación, CRM, herramienta interna), a distancia, en toda Francia. El software envía solo las confirmaciones, los avisos de entrega y los recordatorios de pago, y las respuestas de los clientes vuelven a él cuando lo permite. La conexión cuesta de 2.500 a 7.000${NBSP}€, en un solo pago, y el mantenimiento de 100 a 300${NBSP}€ al mes si lo quieres. Los mensajes se pagan aparte a Meta: 0,0248${NBSP}€ por confirmación entregada a un número francés (tabla leída el 28 de diciembre de 2026). La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios sin IVA (20${NBSP}% en Francia).`,
      },
      {
        question: '¿Qué diferencia hay entre la aplicación WhatsApp Business y la API?',
        answer:
          'La aplicación se usa a mano, en un teléfono o un ordenador: una persona lee y responde. La API, que Meta llama WhatsApp Business Platform, es para los programas: tu software envía y recibe, y nadie teclea el mensaje. Escribir desde la aplicación es gratis. Los mensajes enviados por la API los cobra Meta. Si envías unos pocos mensajes al día, conserva la aplicación.',
      },
      {
        question: '¿Cuánto cobra Meta por los mensajes de WhatsApp en Francia?',
        answer: `Meta cobra cada mensaje entregado, según su categoría y el país del número. Para Francia, la tabla en euros del 1 de octubre de 2026 indica 0,0248${NBSP}€ por un mensaje de utilidad (confirmación, entrega, recordatorio) o de autenticación (un código de acceso), 0,0712${NBSP}€ por un mensaje de marketing, y 0,0248${NBSP}€ por una respuesta de servicio por encima de 1.000 al mes. La del 1 de enero de 2027 da los mismos importes para Francia (tablas leídas el 28 de diciembre de 2026). Ejemplo: 500 pedidos al mes, con una confirmación y un aviso de entrega, son 1.000 mensajes, es decir, 24,80${NBSP}€. Si pasas por un proveedor, pueden sumarse sus propias tarifas.`,
      },
      {
        question: '¿Qué mensajes de WhatsApp son gratuitos para la empresa?',
        answer:
          'Los que te envían tus clientes, siempre. Cuando un cliente te escribe, se abre una ventana de 24 horas durante la cual puedes responderle libremente: esas respuestas, llamadas «de servicio», son gratuitas hasta 1.000 al mes y por número, y después se pagan. Los mensajes enviados tras un clic en un anuncio de WhatsApp también pueden ser gratuitos, hasta siete días. Atención: desde el 1 de octubre de 2026, una confirmación enviada durante la ventana de 24 horas también se cobra. El 28 de diciembre de 2026, algunas páginas antiguas, entre ellas una página comercial de Meta, aún indicaban la regla anterior: he seguido la documentación de Meta para desarrolladores, leída el mismo día.',
      },
      {
        question: '¿Hay que pasar por un proveedor o conectarse directamente a Meta?',
        answer:
          'Las dos vías son posibles. De forma directa, tu software habla con la API de Meta, llamada Cloud API: no hay intermediario que pagar, pero hace falta un desarrollador para hacer la conexión y cuidarla. Con un proveedor, sueles tener una bandeja de entrada ya hecha y una sola factura, con una suscripción o gastos añadidos. También es necesario si quieres conservar el mismo número en la aplicación y en la API. Puedo conectar tu software en ambos casos. Para confirmaciones y recordatorios, miro primero la vía directa.',
      },
      {
        question: '¿Qué pasa si el mensaje de WhatsApp no se entrega?',
        answer:
          'Meta devuelve un estado para cada mensaje: enviado, entregado, leído o fallido. Falla, por ejemplo, cuando el número no tiene WhatsApp o cuando la aplicación del cliente es demasiado antigua. Tu software lo sabe, y puede entonces enviar el mismo texto por SMS o por correo. Meta no cobra un mensaje que no se entrega. El SMS de respaldo se paga al operador que elijas.',
      },
      {
        question: '¿Se puede enviar un recordatorio de pago o una promoción por WhatsApp?',
        answer:
          'Un recordatorio ligado a una factura del cliente, sin ninguna oferta, entra en principio en la categoría de utilidad. En cuanto se cuela una promoción, Meta clasifica el mensaje como marketing, y cuesta casi tres veces más en Francia. Para los particulares, la CNIL (la autoridad francesa de protección de datos) exige en principio un consentimiento previo antes de cualquier mensaje comercial (página del 10 de junio de 2026, leída el 28 de diciembre de 2026). Por eso separo las dos cosas: los mensajes sobre el pedido por un lado, la publicidad por otro, con un consentimiento aparte.',
      },
      {
        question: '¿Qué pasa con los datos de nuestros clientes?',
        answer:
          'Meta recibe el número y el texto del mensaje, y actúa como encargado del tratamiento de tu empresa para la Cloud API. Indica que conserva los mensajes 30 días como máximo (página leída el 28 de diciembre de 2026). Por eso envío lo mínimo: un nombre, un número de pedido, una fecha. Nunca un número completo de tarjeta bancaria, que Meta prohíbe, ni información de salud. Por tu parte, informas a tus clientes y guardas la prueba de su consentimiento, y el software respeta cualquier petición de no recibir más mensajes.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Programa del mercado o a medida, reservas en línea, IA sobre tus datos, precio de una herramienta de gestión: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Dime qué mensajes deben salir',
    description: `El nombre de tu software, los mensajes que hay que enviar, cuántos al mes. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir lo que necesitamos',
  },
  mobileContactBar: {
    text: '¿WhatsApp conectado a tu software?',
    buttonLabel: 'Describir la necesidad',
  },
}
