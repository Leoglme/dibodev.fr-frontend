import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: WhatsApp Business Platform documentation (pricing, templates, opt-in), CNIL page on electronic communications, OVHcloud SMS prices, Twilio alphanumeric senders and the Google Calendar and Microsoft Graph calendar APIs (see `AUTOMATIC_REMINDERS_SERVICE_OFFICIAL_SOURCES`); the prices come from the automation, AI agent and maintenance offers of the site.
export const AUTOMATIC_REMINDERS_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede enviar recordatorios de citas por SMS o WhatsApp?',
    description: `Recordatorios de citas por SMS o WhatsApp, conectados a tu agenda: Léo Guillaume (Dibodev) los pone en marcha desde 2.500${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Recordatorios automáticos de citas, vencimientos y facturas por SMS o WhatsApp, conectados a la agenda o al programa de la empresa',
  },
  breadcrumbLabel: 'Recordatorios por SMS o WhatsApp',
  shareImage: {
    titleLines: ['¿Tus clientes olvidan sus citas?', 'Un recordatorio por SMS o WhatsApp'],
    highlight: 'Un recordatorio por SMS o WhatsApp',
    subtitle: 'Conectado a tu agenda: el cliente confirma, cancela o cambia la cita',
    badge: 'Primera opinión gratis en 48 h',
    alt: 'Recordatorios de citas por SMS o WhatsApp conectados a tu agenda, puestos en marcha por Léo Guillaume, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede enviar automáticamente ',
    titleHighlight1: 'recordatorios de citas',
    titlePart2: ' por SMS o WhatsApp a tus clientes?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y trabajo a distancia en toda Francia. Pongo en marcha recordatorios automáticos de citas por SMS o por WhatsApp, conectados a la agenda o al programa que ya usas (Google Calendar, Outlook, programa de gestión, hoja de cálculo): el recordatorio sale la víspera o dos horas antes, tu cliente responde para confirmar, cancelar o cambiar la cita, y su respuesta se anota en tu agenda cuando tu programa lo permite. La misma herramienta también puede recordar un vencimiento o una factura. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; una automatización cuesta desde 2.500${NBSP}€, con presupuesto por opciones, y los SMS o los mensajes de WhatsApp se pagan aparte, directamente al operador o a Meta.`,
    ctaText: 'Pedir una primera opinión',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Conectado a tu agenda actual',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de tu agenda y de las respuestas que gestionar',
    intro:
      'No puedo presupuestar recordatorios sin saber dónde están tus citas, qué deja leer y escribir tu programa a otro programa, y qué deben poder responder tus clientes. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices dónde están tus citas, cuántas tienes por semana y por dónde te escriben tus clientes. En 48${NBSP}h, te digo por correo si tu programa ya sabe enviar recordatorios, si te conviene más el SMS o WhatsApp, y por dónde empezar. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Recordatorios automáticos a medida',
        price: `Desde 2.500${NBSP}€`,
        description:
          'Una herramienta que lee tus citas, envía el recordatorio por SMS o por WhatsApp en el momento elegido y anota la respuesta del cliente en tu agenda. Es el precio de partida de una automatización en esta web, para una necesidad bien delimitada.',
        isHighlighted: false,
      },
      {
        title: 'Respuestas escritas entendidas por la IA',
        price: `Desde 2.500${NBSP}€`,
        description:
          'Cuando tus clientes responden con una frase («¿puedo ir mejor el jueves?») en lugar de con un botón: un agente IA entiende la petición, propone otro horario y prepara el cambio, que tu equipo confirma. Es el precio de partida publicado para un agente IA.',
        isHighlighted: false,
        link: { label: 'La oferta de agente IA o chatbot', to: '/es/agente-ia-chatbot-empresa' },
      },
      {
        title: 'Mantenimiento',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Si lo quieres: vigilo los envíos, corrijo lo que falla y adapto la herramienta cuando Meta, el operador de SMS o tu programa cambian sus reglas. Si no, el código y los accesos son tuyos.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      'Los envíos no están incluidos en estos precios: los SMS se pagan al operador de envío y los mensajes de WhatsApp a Meta, directamente por ti, en cuentas a tu nombre, según el número de mensajes. No te los refacturo.',
      `Para que te sitúes: en OVHcloud, un SMS de 160 caracteres como máximo a un móvil de Francia metropolitana cuesta 0,06${NBSP}€ sin IVA en un paquete de 100, menos por grandes volúmenes (tarifas leídas el 20 de diciembre de 2026). En WhatsApp, Meta cobra los mensajes entregados uno a uno, según su tipo y el país del destinatario.`,
      'Si tu programa de citas ya envía recordatorios, te lo digo en la primera opinión: no necesitas ningún desarrollo.',
      'Son referencias, no un presupuesto: el precio de tus recordatorios se escribe en el presupuesto por opciones, antes de cualquier desarrollo.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Pedir una primera opinión',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Ver la oferta para automatizar otra tarea',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada proyecto',
    title: 'Lo que no cambia, sea cual sea tu agenda',
    intro:
      'Un recordatorio llega a tus clientes, en tu nombre, a su teléfono. Un recordatorio erróneo, o enviado dos veces, se nota enseguida. De ahí estas precauciones.',
    items: [
      {
        title: 'Nada se desarrolla antes de tu acuerdo',
        description:
          'La primera opinión y la lectura de tu agenda no cuestan nada y no cambian nada en tu empresa. El trabajo empieza cuando has dicho que sí a un precio.',
      },
      {
        title: 'Primero, prueba con tus números',
        description:
          'Los recordatorios salen primero hacia tu teléfono y el de tu equipo, a partir de citas reales. Tus clientes no reciben nada hasta que todo cuadra.',
      },
      {
        title: 'Un recordatorio, no un anuncio',
        description:
          'El mensaje dice quién eres, el día, la hora, el lugar y cómo responder. Ninguna oferta escondida dentro: un recordatorio que hace promoción cambia de reglas, tanto para la CNIL (la autoridad francesa de protección de datos) como para Meta.',
      },
      {
        title: 'Solo los datos necesarios',
        description:
          'La herramienta solo lee lo necesario para el recordatorio: el nombre, el número, el día y la hora. El motivo de la cita no aparece en el mensaje.',
      },
      {
        title: 'Las cuentas y el código siguen siendo tuyos',
        description:
          'La cuenta en el operador de envío, la cuenta de WhatsApp Business y el código están a tu nombre. Pagas los envíos directamente, y puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        title: 'Registro de envíos e informe escrito',
        description:
          'Cada recordatorio, cada respuesta y cada fallo quedan anotados, y si un envío falla, recibes un aviso por correo. El informe dice qué sale, en qué momento y qué hacer si un mensaje no llega.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está hecho, y para quién no',
    intro:
      'Una pequeña o mediana empresa que trabaja con cita previa (peluquería, consulta, taller, autoescuela, artesano, entrenador, centro de formación), y que pierde tiempo llamando la víspera o dinero con las citas olvidadas.',
    items: [
      {
        title: 'Tus citas están en Google Calendar o en Outlook',
        description:
          'Con tu autorización, la herramienta lee la agenda, localiza las citas que tienen un número de teléfono y envía el recordatorio la víspera, dos horas antes, o las dos cosas. La respuesta del cliente se anota en el evento: confirmada, cancelada o por cambiar.',
      },
      {
        title: 'Tus citas están en un programa de gestión',
        description:
          'Programa de planificación, de consulta o de gestión: cuando deja que otro programa lea sus citas, mediante una API o una exportación, los recordatorios se conectan a él. Cuando no lo permite, te lo digo en la primera opinión.',
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Tus citas están en una hoja de cálculo',
        description:
          'Un archivo Excel en línea o Google Sheets puede servir de fuente, si sus columnas no cambian, y la respuesta del cliente se anota en la fila de la cita. A menudo también es el momento de pasar a una verdadera agenda en línea.',
      },
      {
        title: 'Vencimientos y facturas que recordar',
        description:
          'La misma herramienta recuerda un vencimiento, un anticipo que pagar o una factura pendiente, a partir de tu programa de facturación. El mensaje sigue siendo un recordatorio: el importe, la fecha, la forma de pago, nada más.',
      },
      {
        title: 'Lo que ya he construido',
        description:
          'Uso la API de WhatsApp Business en producción desde hace varios años. En Izidoor desarrollé la plataforma de reservas adoptada por una treintena de entidades de deporte y ocio, con varios miles de reservas cada temporada y sus conexiones con Mailjet y Twilio, servicios de envío de correos y de SMS.',
        link: { label: 'La ficha del proyecto Izidoor', to: '/es/project/izidoor' },
      },
      {
        title: 'No me necesitas: tu programa de citas ya lo hace',
        description:
          'Muchos programas de reserva de citas en línea ya envían recordatorios por correo o por SMS, a veces con un suplemento por los SMS. Si es tu caso, te lo digo desde la primera opinión, y no tienes nada que encargarme.',
        link: { label: 'Los tests gratuitos por oficio', to: '/es/herramientas' },
        isOutOfScope: true,
      },
      {
        title: 'No está hecho para: promociones en los recordatorios',
        description:
          'Un recordatorio que destaca una oferta puede recalificarse como prospección comercial, que con particulares requiere en principio su consentimiento previo. Los recordatorios que escribo solo hablan de la cita, del vencimiento o de la factura.',
        isOutOfScope: true,
      },
      {
        title: 'No está hecho para: la urgencia y los desplazamientos',
        description:
          'No hago reparaciones urgentes en el momento ni me desplazo. Todo se hace a distancia, primero por correo, luego por teléfono, con accesos creados a tu nombre.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Cuatro pasos, de tu agenda al primer recordatorio enviado',
    intro: 'Puedes parar después de cada paso. Tus citas siguen como antes durante todo el proyecto.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me dices dónde están tus citas, cuántas tienes y por dónde te escriben tus clientes. Te respondo por correo: el ajuste de tu programa si basta, SMS o WhatsApp, y por dónde empezar.',
      },
      {
        label: 'Definición',
        title: 'El mensaje, el momento, las respuestas',
        description:
          'Escribimos juntos el texto del recordatorio, la hora de envío y lo que pasa cuando el cliente confirma, cancela o pide otro horario. Para WhatsApp, la plantilla de mensaje se envía a Meta, que debe aprobarla antes del primer envío.',
      },
      {
        label: 'Presupuesto',
        title: 'Un presupuesto por opciones',
        description:
          'SMS, WhatsApp o los dos, recordatorios de vencimientos además, respuestas escritas entendidas por la IA: cada línea tiene su precio, y tú eliges.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Prueba con tus números, luego con tus clientes',
        description:
          'Los recordatorios salen primero hacia tus propios números, con citas reales. Cuando todo cuadra, salen hacia tus clientes, y recibes un informe escrito.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: '¿Quién puede enviar automáticamente recordatorios de citas por SMS o WhatsApp a mis clientes?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, pone en marcha recordatorios automáticos de citas por SMS o por WhatsApp, a distancia, en toda Francia. La herramienta lee tus citas en la agenda o el programa que ya usas (Google Calendar, Outlook, programa de gestión, hoja de cálculo), envía el recordatorio la víspera o unas horas antes, y anota la respuesta del cliente (confirmada, cancelada, por cambiar) en tu agenda cuando tu programa lo permite. Uso la API de WhatsApp Business en producción desde hace varios años. La primera opinión es gratuita, en 48${NBSP}h, por correo; una automatización cuesta desde 2.500${NBSP}€, con presupuesto por opciones, y los envíos se pagan aparte, directamente al operador de SMS o a Meta. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿Cuánto cuestan los recordatorios automáticos de citas, con los envíos?',
        answer: `Hay dos partes. Primero la herramienta: desde 2.500${NBSP}€, en un solo pago, con presupuesto por opciones, y luego de 100 a 300${NBSP}€ al mes de mantenimiento si lo quieres. Después los envíos, que pagas directamente en cuentas a tu nombre. En OVHcloud, por ejemplo, un SMS a un móvil de Francia metropolitana cuesta 0,06${NBSP}€ sin IVA en un paquete de 100 (tarifa leída el 20 de diciembre de 2026), es decir 18${NBSP}€ sin IVA por 300 SMS. En WhatsApp, según la documentación de WhatsApp Business Platform (leída el 20 de diciembre de 2026), desde el 1 de julio de 2025 Meta cobra los mensajes de la empresa uno a uno, solo cuando se entregan, con una tarifa que depende del tipo de mensaje y del país del destinatario; los mensajes de tus clientes no se cobran.`,
      },
      {
        question: 'SMS o WhatsApp: ¿cuál elegir para los recordatorios?',
        answer:
          'El SMS llega a todos los teléfonos, sin aplicación que instalar. WhatsApp permite botones «Confirmo» o «Cancelo» en el mensaje, pero sus reglas son más estrictas. Según la documentación de WhatsApp Business Platform (leída el 20 de diciembre de 2026), la empresa debe tener el consentimiento de la persona antes de escribirle por WhatsApp; fuera de las 24 horas que siguen a un mensaje o una llamada del cliente, solo puede enviar plantillas de mensaje aprobadas de antemano por Meta; y un mensaje relacionado con un servicio, un pedido o la cuenta del cliente sigue siendo un mensaje «de utilidad» mientras no contenga ninguna promoción; si no, Meta lo clasifica como marketing. A menudo, lo más sencillo es WhatsApp para los clientes que lo han aceptado y SMS para los demás.',
      },
      {
        question: '¿Necesito el consentimiento de mis clientes para enviarles un recordatorio por SMS?',
        answer:
          'Para un simple recordatorio, en principio no. Según la CNIL, la autoridad francesa de protección de datos (página sobre las comunicaciones electrónicas a prospectos y clientes, publicada el 10 de junio de 2026, leída el 20 de diciembre de 2026), las comunicaciones «transaccionales», necesarias para gestionar o ejecutar un contrato o un servicio solicitado por la persona, no se basan por lo general en un consentimiento previo, a diferencia de la prospección comercial. Un recordatorio de cita sirve para ejecutar el servicio que tu cliente pidió. En cambio, un mensaje que destaca una oferta puede recalificarse como prospección comercial, que con particulares requiere en principio su consentimiento previo. Aun así, avisa a tus clientes, cuando te dan su número, de que servirá para los recordatorios. En WhatsApp, Meta exige además su consentimiento antes de cualquier mensaje. No soy jurista: para un caso concreto, consulta a la CNIL o a un asesor.',
      },
      {
        question: '¿El cliente puede confirmar, cancelar o cambiar su cita respondiendo?',
        answer:
          'Sí, y suele ser lo que más tiempo ahorra. En WhatsApp, el mensaje puede llevar botones de respuesta rápida. Por SMS, el cliente responde «SÍ» o «NO» cuando el mensaje sale de un número que recibe respuestas; cuando aparece con el nombre de tu empresa, el cliente no puede responder, y el SMS lleva entonces un enlace a una pequeña página para confirmar, cancelar o elegir otro horario. La respuesta se anota en tu agenda cuando tu programa lo permite: Google Calendar y Outlook lo permiten, mediante su API. Una respuesta escrita que se sale de estos casos se te transmite, o la entiende un agente IA si lo has elegido.',
      },
      {
        question: 'Mi programa de reserva de citas ya envía recordatorios: ¿te necesito?',
        answer:
          'A menudo, no. Muchos programas de reserva de citas en línea ya envían recordatorios por correo o por SMS, a veces con un suplemento por los SMS: mira primero en sus ajustes, o pregúntame en la primera opinión. Los tests gratuitos por oficio de esta web también dicen lo que incluye cada programa. Una solución a medida tiene sentido cuando tu programa no envía nada, cuando quieres WhatsApp y no lo ofrece, cuando la respuesta del cliente debe actualizar tu agenda, cuando tus citas vienen de varios sitios, o para recordar vencimientos y facturas.',
      },
      {
        question: '¿Qué pasa con los números de mis clientes, y qué me pertenece?',
        answer: `Los números se quedan en tu agenda o en tu programa. La herramienta solo lee lo necesario para el recordatorio (el nombre, el número, el día y la hora) y guarda un registro de los envíos, para encontrar un mensaje que no ha salido. Para entregar el mensaje, el operador de SMS o Meta recibe el número y el texto. La cuenta en el operador, la cuenta de WhatsApp Business, las plantillas de mensaje y el código están a tu nombre: puedes cambiar de desarrollador cuando quieras, yo incluido. Si Meta, el operador o tu programa cambian sus reglas, hay que adaptar la herramienta: si un envío falla, recibes un aviso por correo, y el mantenimiento, si lo quieres, cuesta de 100 a 300${NBSP}€ al mes.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Limitar las cancelaciones, recordar las visitas de mantenimiento, reservas en línea, programa de mercado o a medida, IA con tus datos: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Dime dónde están tus citas',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo. Después, un presupuesto por opciones, y no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Pedir una primera opinión',
  },
  mobileContactBar: {
    text: '¿Recordatorios de citas automáticos?',
    buttonLabel: 'Pedir una primera opinión',
  },
}
