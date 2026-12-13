import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Mail provider rules taken from the free checker, read on 27 October 2026 (see `EMAIL_DELIVERABILITY_SERVICE_OFFICIAL_SOURCES`); Google Workspace prices from the Gmail service page, read on 19 November 2026.
export const EMAIL_DELIVERABILITY_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Correos en spam? Quién configura SPF, DKIM y DMARC',
    description: `¿Tus correos profesionales llegan a spam? Léo Guillaume, freelance, configura SPF, DKIM y DMARC a distancia. Opinión gratis, correo pro desde 90${NBSP}€.`,
    serviceName: 'Configuración de SPF, DKIM y DMARC para correos profesionales que llegan a spam',
  },
  breadcrumbLabel: 'Correos en spam: SPF, DKIM y DMARC',
  shareImage: {
    titleLines: ['¿Tus correos pro en spam?', 'Configuro SPF, DKIM, DMARC'],
    highlight: 'Configuro SPF, DKIM, DMARC',
    subtitle: 'Buzón, programa de facturas, formulario de la web: todos tus envíos',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Tus correos profesionales llegan a spam? Léo Guillaume configura SPF, DKIM y DMARC a distancia, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Tus correos profesionales llegan a spam? ',
    titleHighlight1: 'Configuro SPF, DKIM y DMARC',
    titlePart2: ' a distancia',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y configuro el envío de correos profesionales a distancia, en toda Francia. Cuando tus presupuestos llegan a la carpeta de spam de tus clientes, o ya no les llegan, miro tres ajustes de tu dominio (SPF, DKIM y DMARC), los corrijo en tu hosting y en cada programa que envía en tu nombre, y después envío correos de prueba. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; la configuración se presupuesta después del diagnóstico, y la dirección profesional se configura desde 90${NBSP}€.`,
    ctaText: 'Enviar mi dominio',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Todos tus envíos en una lista',
      'Correos de prueba antes de cerrar',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'La configuración se presupuesta después del diagnóstico',
    intro:
      'No puedo darte el precio de una configuración sin saber lo que hay: un dominio con un solo buzón no pide el mismo trabajo que un dominio desde el que envían el buzón, el programa de facturas, la newsletter y el formulario de la web. La primera opinión es gratuita. La configuración de SPF, DKIM y DMARC tiene un presupuesto por opciones, después del diagnóstico. Para que te sitúes, estos son los precios que muestro para las intervenciones más parecidas.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías tu dominio. En 48${NBSP}h te digo por correo lo que leo en tu DNS: tu proveedor de correo, lo que dicen SPF, DKIM y DMARC, lo que falta y en qué orden corregirlo. La comprobación online de este sitio responde al momento. Sin compromiso.`,
        isHighlighted: true,
        link: { label: 'Comprobar mi dominio ahora mismo', to: '/es/herramientas/correos-llegan-a-spam' },
      },
      {
        title: 'Conservar tu Gmail gratuito',
        price: `Desde 90${NBSP}€`,
        description:
          'Configuro en tu hosting el reenvío de tu dirección profesional a tu Gmail, compruebo que los correos llegan y no van a spam, y te enseño dónde escribir con tu dirección profesional. Sin suscripción.',
        isHighlighted: false,
        link: { label: 'La oferta de correo profesional en Gmail', to: '/es/correo-profesional-gmail' },
      },
      {
        title: 'Pasar a Google Workspace',
        price: `Desde 190${NBSP}€`,
        description: `Tu Gmail se vuelve profesional y escribes con tu dirección profesional. Valido tu dominio, vuelvo a crear tus direcciones, paso la recepción a Google, configuro la autenticación de los envíos y hago pruebas. La suscripción de Google (de 6,80 a 8,10${NBSP}€ sin IVA al mes por buzón, precios leídos el 19 de noviembre de 2026) se paga a Google, a tu nombre.`,
        isHighlighted: false,
        link: { label: 'La oferta de correo profesional en Gmail', to: '/es/correo-profesional-gmail' },
      },
    ],
    notes: [
      'Configuración de SPF, DKIM y DMARC: con presupuesto, después del diagnóstico, porque el precio depende de tu hosting, de cuántos programas envían en tu nombre y de lo que ya está configurado.',
      'Son precios orientativos, no un presupuesto: el precio de tu intervención está escrito en el presupuesto por opciones, antes de cualquier cambio.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enviar mi dominio',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Comprobar primero mi dominio gratis',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada configuración',
    title: 'Lo que no cambia, sea cual sea tu hosting',
    intro: 'Un cambio de DNS mal hecho puede bloquear todos tus correos de golpe. De ahí estas precauciones.',
    items: [
      {
        title: 'No se modifica nada antes de que aceptes',
        description:
          'La primera opinión y el diagnóstico son una lectura. Los ajustes empiezan cuando has dicho que sí a un precio.',
      },
      {
        title: 'Todos tus envíos en una lista',
        description:
          'El buzón, el programa de presupuestos y facturas, la newsletter, el formulario de la web: todo lo que envía en tu nombre se apunta antes de tocar el SPF.',
      },
      {
        title: 'Un solo SPF, que siga siendo legible',
        description:
          'Un solo registro SPF para el dominio, con todos tus servicios, y por debajo del límite de 10 consultas DNS que fija la RFC 7208. Por encima, los destinatarios lo ignoran.',
      },
      {
        title: 'DMARC endurecido paso a paso',
        description:
          'Primero una política p=none con una dirección para los informes, para ver sin bloquear nada. Después, tras leer los informes, quarantine y luego reject.',
      },
      {
        title: 'Envíos probados',
        description:
          'Correos de prueba hacia varios servicios de correo, comprobando que SPF, DKIM y DMARC muestran PASS en la cabecera del mensaje.',
      },
      {
        title: 'Informe escrito',
        description:
          'Lo que se ha cambiado en tu DNS y en cada programa, y lo que habrá que hacer si añades uno, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña empresa, un autónomo o una asociación que envía sus presupuestos, sus facturas y sus respuestas desde una dirección con su propio dominio.',
    items: [
      {
        title: 'Tus presupuestos llegan al spam de tus clientes',
        description:
          'Orange exige ahora SPF, DKIM y DMARC a todos los remitentes, sea cual sea el volumen (reglas actualizadas el 1 de septiembre de 2026); laposte.net los pide desde septiembre de 2025. Un profesional que escribe a clientes con @orange.fr está afectado desde el primer presupuesto.',
        link: { label: 'Comprobar si mis correos llegan a spam', to: '/es/herramientas/correos-llegan-a-spam' },
      },
      {
        title: 'Tus correos vuelven con un mensaje de error',
        description:
          'Gmail devuelve el error 5.7.26 a un correo sin SPF ni DKIM, Orange los códigos 515 (DMARC), 519 (SPF) y 535 (DKIM), Outlook.com el error 550 5.7.515. Cada uno de estos códigos apunta a un ajuste concreto.',
      },
      {
        title: 'Tu web o tu programa envía en tu nombre',
        description:
          'El SPF que pone el hosting solo cubre su propio buzón. El formulario de la web, el programa de facturas o la newsletter que envían en tu nombre no figuran en él, y sus correos fallan.',
      },
      {
        title: 'Lees tu dirección profesional en Gmail',
        description:
          'Según Google, a partir de enero de 2027 un Gmail gratuito ya no podrá enviar con una dirección alojada en otro sitio. El reenvío o el paso a Google Workspace tienen su propia página.',
        link: { label: 'La oferta de correo profesional en Gmail', to: '/es/correo-profesional-gmail' },
      },
      {
        title: 'Webmasters y agencias',
        description:
          'Has configurado la dirección de tus clientes y sus correos van a spam: puedes enviármelos para la parte técnica, y lo veo directamente con ellos.',
      },
      {
        title: 'No está pensado para: una dirección @gmail.com u @orange.fr',
        description:
          'Con un servicio de correo para particulares, es el propio servicio el que gestiona SPF, DKIM y DMARC: no tienes acceso a ninguno de estos ajustes. Una dirección con tu propio dominio, en cambio, se configura por completo.',
      },
      {
        title: 'No está pensado para: la promesa de no volver a caer nunca en spam',
        description:
          'SPF, DKIM y DMARC son solo una parte del filtrado. La reputación de la IP de envío, el contenido de los mensajes y las quejas de los destinatarios también cuentan: te digo lo que veo, sin garantías que no puedo cumplir.',
      },
      {
        title: 'No está pensado para: el desplazamiento',
        description:
          'No me desplazo. Todo se hace a distancia, con un acceso a tu zona DNS, primero por correo y después por teléfono.',
      },
    ],
  },
  method: {
    eyebrow: 'Cómo se hace',
    title: 'Cuatro pasos, de tu mensaje a los correos que llegan',
    intro: 'Puedes parar después de cada paso. No se modifica nada antes de que aceptes un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías tu dominio. Leo tu DNS y te respondo por correo: lo que está configurado, lo que falta, por dónde empezar.',
      },
      {
        label: 'Lista de envíos',
        title: 'Todo lo que envía en tu nombre',
        description:
          'Contigo, apunto el buzón y cada programa que envía en tu nombre. Recibes un presupuesto por opciones.',
      },
      {
        label: 'Ajustes',
        title: 'SPF, DKIM y después DMARC',
        description: `Un solo SPF con todos tus servicios, DKIM activado en cada uno y su clave publicada, y después DMARC en p=none con una dirección para los informes, 48${NBSP}horas después de SPF y DKIM, como pide Google.`,
      },
      {
        label: 'Pruebas y siguientes pasos',
        title: 'Correos de prueba, informe escrito y después endurecimiento',
        description:
          'Correos de prueba, un informe escrito y, tras unas semanas de informes limpios, el paso de DMARC a quarantine y a reject.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          'Mis correos profesionales llegan al spam de mis clientes: ¿quién puede configurar SPF, DKIM y DMARC?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, lo hace a distancia, en toda Francia. Leo lo que está configurado en el DNS de tu dominio, apunto todo lo que envía en tu nombre (buzón, programa de facturas, newsletter, formulario de la web), configuro SPF, DKIM y DMARC en tu hosting y en cada programa, y después envío correos de prueba y te entrego un informe escrito. La primera opinión es gratuita, en 48${NBSP}h, por correo.`,
      },
      {
        question: '¿Cuánto cuesta configurar SPF, DKIM y DMARC?',
        answer: `La primera opinión es gratuita. La configuración se presupuesta después del diagnóstico, porque el precio depende de tu hosting, de cuántos programas envían en tu nombre y del estado del SPF actual. Para que te sitúes, estos son los precios que muestro para las intervenciones más parecidas: desde 90${NBSP}€ para reenviar tu dirección profesional a Gmail comprobando que los correos llegan y no van a spam; desde 190${NBSP}€ para pasar a Google Workspace, con la autenticación de los envíos configurada, más la suscripción que se paga a Google. Tu precio está escrito en un presupuesto por opciones, antes de cualquier cambio. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: 'Envío pocos correos: ¿me afecta?',
        answer: `Sí. El umbral de 5000 mensajes al día solo existe en Google y Microsoft, y solo afecta a sus propios buzones. Orange exige SPF, DKIM y DMARC a todos los remitentes (reglas actualizadas el 1 de septiembre de 2026), laposte.net desde septiembre de 2025, iCloud sin umbral. E incluso en Gmail, un correo sin SPF ni DKIM puede ser rechazado con el error 5.7.26 desde el primer envío.`,
      },
      {
        question: 'Mi hosting ya puso el SPF: ¿por qué mis correos van a spam?',
        answer:
          'Porque el SPF solo ya no basta: Orange, laposte.net e iCloud también quieren DKIM y DMARC. Y el SPF que pone el hosting solo cubre su propio buzón: el programa de presupuestos, la newsletter o el formulario de la web que envían en tu nombre no figuran en él. Por último, la autenticación es solo una parte del filtrado: la reputación de la IP, el contenido y las quejas también cuentan.',
      },
      {
        question: 'Mis correos ya no llegan en absoluto: ¿qué hago?',
        answer:
          'Lee el mensaje de error que te devuelven: 5.7.26 en Gmail, 515, 519 o 535 en Orange, 550 5.7.515 en Outlook.com. Cada uno apunta a un ajuste (DMARC, SPF o DKIM). Después, pasa la comprobación gratuita de este sitio sobre tu dominio: un SPF roto, una clave DKIM revocada o un DMARC mal escrito explican un cambio brusco. Y luego envíame el dominio y el mensaje de error.',
      },
      {
        question: 'DMARC en p=none, ¿es suficiente?',
        answer:
          'Para que te acepten, a menudo sí: Gmail y Outlook.com aceptan p=none para los grandes remitentes, y Orange pide un DMARC sin precisar la política. Pero p=none no detiene nada: un correo suplantado pasa igual que los tuyos. Es el punto de partida, con una dirección para los informes. Tras unas semanas sin fallos en tus envíos legítimos, pasamos a quarantine y después a reject.',
      },
      {
        question: '¿Puedes garantizar que mis correos ya no irán a spam?',
        answer:
          'No, y nadie puede. SPF, DKIM y DMARC hacen que tus correos se reconozcan como tuyos. Después, cada servicio de correo mira también la reputación de la IP de envío, el contenido y las quejas de los destinatarios. Lo que compruebo antes de cerrar es la configuración: SPF, DKIM y DMARC muestran PASS en la cabecera de los correos de prueba, y el informe lo recoge.',
      },
      {
        question: '¿Tengo que darte la contraseña de mi buzón?',
        answer:
          'No. Necesito un acceso a la zona DNS de tu dominio (en tu hosting o donde esté registrado el dominio) y, para DKIM, al espacio de administración de cada programa que envía en tu nombre. Los pasos del lado de Google se hacen contigo, paso a paso por escrito. Los accesos siguen a tu nombre.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No me desplazo: todo se configura en tu zona DNS y en tus programas.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Gmail y las direcciones profesionales en enero de 2027, el paso a Google Workspace, el correo de OVH y o2switch: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Envíame tu dominio',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo. Después, un presupuesto por opciones, y no se modifica nada antes de que aceptes un precio.`,
    button: 'Enviar mi dominio',
  },
  mobileContactBar: {
    text: '¿Tus correos van a spam?',
    buttonLabel: 'Enviar mi dominio',
  },
}
