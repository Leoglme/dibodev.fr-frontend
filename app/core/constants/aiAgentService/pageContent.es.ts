import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 6 December 2026: CNIL "Chatbots : les conseils de la CNIL" (19 February 2021) and its generative AI Q&A (18 July 2024), article 50 of regulation (EU) 2024/1689 on EUR-Lex, the European Commission AI Act page (updated 27 November 2026), the WhatsApp Business Platform pricing documentation.
export const AI_AGENT_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién crea un chatbot IA que responda a mis clientes?',
    description: `¿Un agente IA que responda a tus clientes en tu web, por correo o WhatsApp? Léo Guillaume (Dibodev) lo crea, desde 2.500${NBSP}€. Opinión gratis en 48${NBSP}h.`,
    serviceName: 'Agente IA o chatbot a medida que responde a los clientes y al equipo de pymes y autónomos',
  },
  breadcrumbLabel: 'Agente IA o chatbot',
  shareImage: {
    titleLines: ['¿Un agente IA que responda a tus clientes?', 'Web, correo, WhatsApp'],
    highlight: 'Web, correo, WhatsApp',
    subtitle: 'Responde a lo que sabe, pasa el relevo cuando no sabe, y una persona valida lo que compromete',
    badge: 'Primera opinión gratis en 48 h',
    alt: 'Un agente IA o un chatbot a medida que responde a tus clientes en tu web, por correo o en WhatsApp, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede crear un agente IA o un chatbot ',
    titleHighlight1: 'que responda a tus clientes',
    titlePart2: ', y cuánto cuesta?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y trabajo a distancia en toda Francia. Creo agentes IA y chatbots a medida que dialogan con tus clientes (chat de tu web, respuestas a correos, WhatsApp, reserva de citas, seguimiento de pedidos) o con tu equipo, a partir de los documentos de la empresa: el asistente responde a lo que sabe, dice cuándo no lo sabe y pasa el relevo a una persona. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; un asistente de IA cuesta desde 2.500${NBSP}€, con presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    ctaText: 'Pedir una primera opinión',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Pasa el relevo cuando no sabe',
      'No se desarrolla nada sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de lo que el asistente tiene que saber y hacer',
    intro:
      'No puedo poner precio a un asistente sin haber visto las preguntas que te hacen, los canales por los que llegan y los programas que debe consultar. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios que ya aparecen en este sitio.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me describes las preguntas que se repiten, de dónde llegan (web, correo, WhatsApp) y los programas que utilizas. En 48${NBSP}h te digo por correo si un asistente de IA merece la pena, o si basta con un formulario o con el chat de tu programa. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Agente IA o chatbot a medida',
        price: `Desde 2.500${NBSP}€`,
        description:
          'Un asistente que responde a partir de tus documentos y tus reglas, en un canal (chat de la web, correo o WhatsApp), y que pasa el relevo a una persona cuando no sabe. Es el precio de partida, para una necesidad bien delimitada.',
        isHighlighted: false,
      },
      {
        title: 'Mantenimiento',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Si quieres: reviso las conversaciones en las que el asistente se atascó, actualizo lo que sabe, corrijo lo que se rompe y lo adapto cuando cambia un modelo de IA. Si no, el código y los accesos son tuyos.',
        isHighlighted: false,
      },
    ],
    notes: [
      'El uso del modelo de IA no está incluido en estos precios: se paga directamente al proveedor del modelo, en una cuenta a tu nombre, según el número de conversaciones.',
      'En WhatsApp, los mensajes que envía la empresa también se pagan aparte, a Meta, según el tipo de mensaje y el país del destinatario (documentación oficial de WhatsApp Business Platform, leída el 6 de diciembre de 2026).',
      'Si basta con un formulario o con el chat de un programa que ya tienes, te lo digo en la primera opinión: no necesitas ningún desarrollo.',
      'Son precios orientativos, no un presupuesto: el precio de tu asistente está escrito en el presupuesto por opciones, antes de cualquier desarrollo.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Pedir una primera opinión',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Ver la oferta para una tarea interna',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada asistente',
    title: 'Lo que no cambia, sea cual sea el canal',
    intro:
      'Un asistente que habla con tus clientes habla en tu nombre. Puede equivocarse, y lee lo que escriben. De ahí estas precauciones.',
    items: [
      {
        title: 'No se desarrolla nada antes de tu acuerdo',
        description:
          'La primera opinión y la lectura de tus ejemplos no cuestan nada y no cambian nada en tu empresa. El trabajo empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'Dice que es una IA',
        description:
          'Desde su primer mensaje, el asistente se presenta como una IA. Tus clientes saben con quién hablan, y cómo contactar con una persona.',
      },
      {
        title: 'Dice cuándo no sabe',
        description:
          'El asistente responde a partir de lo que le has dado. Cuando la respuesta no está ahí, lo dice y pasa el relevo a alguien de tu equipo, con la conversación, en lugar de inventar.',
      },
      {
        title: 'Una persona valida lo que compromete a la empresa',
        description:
          'Un presupuesto, un reembolso, una cita en firme, un gesto comercial: el asistente prepara la solicitud, alguien de tu equipo la confirma.',
      },
      {
        title: 'Tus datos, tu propio servidor si hace falta',
        description:
          'Escribo el asistente en Python y elijo el modelo de IA según la necesidad. Solo lee lo que necesita, y puedo alojarlo en un servidor dedicado cuando tus datos lo piden.',
      },
      {
        title: 'Accesos, código e informe son tuyos',
        description:
          'La cuenta con el proveedor del modelo y el código están a tu nombre. Recibes un informe escrito: qué sabe el asistente, qué no hace nunca solo, dónde leer las conversaciones.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña o mediana empresa que recibe cada día las mismas preguntas, por varios canales, y les dedica horas, o un equipo que busca una y otra vez la misma información en sus documentos.',
    items: [
      {
        title: 'Las mismas preguntas llegan a tu web',
        description:
          'Horarios, tarifas, plazos, zona de servicio, preguntas antes de comprar. Un chat en tu web responde a partir de tus páginas y tus documentos, a cualquier hora, y pasa la solicitud a tu equipo cuando hace falta una persona.',
      },
      {
        title: 'Los correos de los clientes se acumulan',
        description:
          'El asistente lee cada correo recibido, encuentra la respuesta en tus documentos y prepara un borrador en tu buzón. Tú lo revisas y lo envías. Las respuestas sencillas y sin riesgo pueden salir solas, si así lo decides.',
      },
      {
        title: 'Tus clientes te escriben por WhatsApp',
        description:
          'Uso la API de WhatsApp Business en producción desde hace varios años. El asistente responde en tu número profesional, guarda el historial y pasa la conversación a una persona cuando hace falta.',
      },
      {
        title: 'Reserva de citas y seguimiento de pedidos',
        description:
          'Conectado a tu agenda o a tu programa, el asistente propone horarios, da el estado de un pedido o de un expediente, y registra la solicitud. La cita en firme y todo lo que compromete siguen confirmados por tu equipo.',
      },
      {
        title: 'Un asistente para tu equipo',
        description:
          'Procedimientos, fichas de producto, condiciones, presupuestos anteriores. El asistente busca en los documentos de la empresa y responde diciendo de dónde sale la información, para que nadie busque diez veces lo mismo.',
        link: { label: 'Para una tarea interna preparada por la IA', to: '/es/automatizacion-ia-pequena-empresa' },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'Desde abril de 2026 desarrollo para PrePeers, startup de orientación académica, chats de IA en producción: Lola para los estudiantes, Lily en las webs de las escuelas asociadas, con una integración con el CRM. También diseñé EpiTrip, un asistente de viaje que entiende una petición escrita en lenguaje corriente.',
      },
      {
        title: 'Formación y prensa',
        description:
          'Cursé el MSc Pro en inteligencia artificial y datos de Epitech (2022-2025). Entre mis proyectos publicados, AI Pneumonia Detector analiza radiografías de tórax comparando varios modelos. Bretagne Économique, el medio de las cámaras de comercio de Bretaña, publicó mi perfil el 5 de noviembre de 2026.',
      },
      {
        title: 'No me necesitas: pocas solicitudes, o un chat ya hecho',
        description:
          'Si recibes tres solicitudes a la semana, basta con un buen formulario de contacto. Si el chat integrado en un programa que ya usas cubre tu necesidad, te lo digo en la primera opinión, y no tienes nada que encargarme.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: un consejo regulado sin nadie que lo valide',
        description:
          'No construyo un asistente que dé solo un consejo médico o jurídico. En esos oficios puede orientar, tomar una solicitud o responder sobre la organización, pero una persona cualificada valida el resto.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: dejar que la IA comprometa a la empresa, ni las urgencias',
        description:
          'No construyo un asistente que conceda solo un reembolso, fije un precio o confirme un compromiso. No hago reparaciones en la misma hora ni intervengo in situ.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo va',
    title: 'Cuatro pasos, de tu mensaje al primer cliente atendido',
    intro: 'Puedes parar después de cada paso. Tus clientes siguen contactándote como antes durante todo el proyecto.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me describes las preguntas que se repiten y tus canales. Te respondo por correo: asistente de IA, formulario o herramienta ya hecha, y por dónde empezar.',
      },
      {
        label: 'Ejemplos',
        title: 'Tus preguntas reales, tus respuestas reales',
        description:
          'Me envías mensajes recibidos, las respuestas que diste y tus documentos. Fijamos juntos lo que sabe el asistente, lo que no dice nunca y cuándo pasa el relevo.',
      },
      {
        label: 'Presupuesto',
        title: 'Un presupuesto por opciones',
        description:
          'El canal que más tiempo te quita, los que pueden esperar, lo que sería un extra: cada línea tiene su precio, y tú eliges.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Prueba interna, después tus clientes',
        description:
          'El asistente responde primero a tu equipo, con tus ejemplos. Cuando sus respuestas son correctas, se abre a tus clientes, y recibes un informe escrito.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: '¿Quién puede crear un agente IA o un chatbot que responda a mis clientes?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, crea agentes IA y chatbots a medida para pymes y autónomos, a distancia, en toda Francia. El asistente responde a tus clientes en tu web, por correo o en WhatsApp, a partir de tus documentos, y pasa el relevo a una persona cuando no sabe. Estoy formado en inteligencia artificial y datos en Epitech (MSc Pro, 2022-2025) y desarrollo chats de IA en producción para PrePeers desde abril de 2026. La primera opinión es gratuita, en 48${NBSP}h, por correo, y un asistente cuesta desde 2.500${NBSP}€, con presupuesto por opciones.`,
      },
      {
        question: '¿Cuánto cuesta un chatbot IA a medida para una pequeña empresa?',
        answer: `Depende de lo que el asistente tiene que saber, de los canales y de los programas que consulta, y solo lo sé después de ver tus ejemplos. La primera opinión es gratuita. Para que te sitúes, estos son los precios que aparecen en este sitio: desde 2.500${NBSP}€ por un asistente de IA, y después de 100 a 300${NBSP}€ al mes de mantenimiento si lo quieres. El uso del modelo de IA y, en WhatsApp, los mensajes que envía la empresa se pagan aparte, directamente a los proveedores. Tu precio está escrito en un presupuesto por opciones, antes de cualquier desarrollo.`,
      },
      {
        question: '¿Qué diferencia hay entre un chatbot, un agente IA y automatizar una tarea?',
        answer:
          'Un chatbot responde a preguntas en una conversación. Un agente IA va un poco más allá: también puede consultar una agenda o un programa para dar el estado de un pedido o proponer un horario. Automatizar una tarea ocurre dentro de la empresa, sin conversación: ordenar correos, volver a teclear facturas, preparar presupuestos. Esta página trata de un asistente que dialoga; para una tarea interna, mira la página «Automatizar una tarea repetitiva con IA» de este sitio.',
      },
      {
        question: '¿Se puede conectar un asistente de IA a WhatsApp?',
        answer:
          'Sí, mediante la API oficial de WhatsApp Business, que uso en producción desde hace varios años. Según la documentación oficial de WhatsApp Business Platform (página de precios, leída el 6 de diciembre de 2026), Meta cobra a la empresa por cada mensaje que envía y que se entrega, según el tipo de mensaje y el país del destinatario; los mensajes de tus clientes no se cobran. Cuando un cliente te escribe, se abre una ventana de 24 horas durante la cual el asistente puede responderle libremente. Fuera de esa ventana, la empresa solo puede enviar plantillas de mensajes, y solo a las personas que aceptaron recibirlas.',
      },
      {
        question: '¿Hay que decir a mis clientes que hablan con una IA?',
        answer:
          'Sí. El artículo 50 del reglamento europeo de IA (reglamento (UE) 2024/1689, leído en EUR-Lex el 6 de diciembre de 2026) exige que los sistemas de IA destinados a interactuar directamente con personas se diseñen para que esas personas sepan que hablan con una IA, salvo que resulte evidente por el contexto, a más tardar en la primera interacción. Según la página de la Comisión Europea sobre este reglamento (actualizada el 27 de noviembre de 2026), estas normas de transparencia se aplican desde agosto de 2026. En la práctica, el asistente que escribo se presenta como una IA desde su primer mensaje. No soy jurista: para un caso concreto, consulta a un asesor.',
      },
      {
        question: '¿Qué hace el chatbot cuando no conoce la respuesta?',
        answer:
          'Lo dice, y pasa el relevo a alguien de tu equipo, con la conversación. Según las preguntas y respuestas de la CNIL, la autoridad francesa de protección de datos, sobre la IA generativa (publicadas el 18 de julio de 2024, leídas el 6 de diciembre de 2026), estos sistemas pueden producir resultados inexactos que, sin embargo, parecen plausibles. Por eso el asistente solo responde a partir de lo que le has dado, todo lo que compromete a la empresa lo valida una persona, y las conversaciones siguen siendo legibles para poder encontrar un error.',
      },
      {
        question: '¿Qué pasa con las conversaciones y los datos de mis clientes?',
        answer:
          'Según los consejos de la CNIL sobre los chatbots (publicados el 19 de febrero de 2021, leídos el 6 de diciembre de 2026), una cookie que solo se instala cuando la persona abre el chat, y que solo sirve para el chat, no necesita consentimiento; las conversaciones solo se guardan el tiempo necesario para su finalidad; y cuando la gente escribe libremente, hay que avisarla de que no comparta datos sensibles y purgar los que lleguen de todos modos. La CNIL precisa además que una conversación con un chatbot no puede llevar por sí sola a una decisión importante para la persona. En sus preguntas y respuestas sobre la IA generativa, recomienda evitar en lo posible introducir datos personales. Configuro el asistente en ese sentido, y puedo alojarlo en un servidor dedicado.',
      },
      {
        question: '¿Hace falta algo a medida, o basta con el chat de un programa del mercado?',
        answer:
          'A menudo basta con el chat integrado en un programa que ya usas, y te lo digo en la primera opinión. Lo hecho a medida se justifica cuando el asistente debe seguir tus propias reglas, responder en varios canales con la misma información, consultar tu programa de gestión o guardar tus datos en un servidor que tú eliges. Entonces lo escribo en código (Python), para que dure y se pueda modificar, por mí o por otro desarrollador.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No intervengo in situ: para un asistente de IA, todo se hace con tus ejemplos y con accesos creados a tu nombre.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Lo que la IA a medida puede hacer con tus datos, software del mercado o a medida, los límites del no-code, las ayudas que existen de verdad: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Dime qué preguntas te hacen tus clientes',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo. Después un presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    button: 'Pedir una primera opinión',
  },
  mobileContactBar: {
    text: '¿Un asistente de IA para tus clientes?',
    buttonLabel: 'Pedir una primera opinión',
  },
}
