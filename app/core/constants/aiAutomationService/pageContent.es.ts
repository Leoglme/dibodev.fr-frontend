import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Legal facts read on 29 November 2026 on cnil.fr: "Les questions-réponses de la CNIL sur l'utilisation d'un système d'IA générative" (18 July 2024) and "Profilage et décision entièrement automatisée" (29 May 2018).
export const AI_AUTOMATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede automatizar una tarea con IA en mi empresa?',
    description: `¿Quién puede automatizar una tarea repetitiva con IA? Léo Guillaume, desarrollador freelance: correos, facturas. Opinión gratis en 48${NBSP}h, desde 2.500${NBSP}€.`,
    serviceName: 'Automatización de una tarea repetitiva con IA para pymes y autónomos',
  },
  breadcrumbLabel: 'Automatización con IA',
  shareImage: {
    titleLines: ['¿Una tarea que siempre vuelve?', 'La IA la prepara, tú validas'],
    highlight: 'La IA la prepara, tú validas',
    subtitle: 'Correos, documentos, facturas, presupuestos, recordatorios: a medida para pymes',
    badge: 'Primera opinión gratis en 48 h',
    alt: 'Automatizar una tarea repetitiva con IA en una pequeña empresa: la IA prepara, tú validas, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Automatizar una tarea repetitiva ',
    titleHighlight1: 'con IA',
    titlePart2: ' en una pequeña empresa',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y trabajo a distancia en toda Francia. Automatizo con IA las tareas que siempre vuelven en una pequeña empresa (responder a las mismas consultas, ordenar correos y documentos, volver a teclear albaranes o facturas, preparar presupuestos, reclamar a clientes, redactar actas): la herramienta lee y propone, y una persona valida lo que compromete a la empresa. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; una automatización con IA cuesta desde 2.500${NBSP}€, con presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    ctaText: 'Pedir una primera opinión',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Una persona valida lo que compromete',
      'No se desarrolla nada sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de la tarea y de lo que la herramienta tiene que leer',
    intro:
      'No puedo poner precio a una automatización sin haber visto la tarea: qué llega, en qué forma, y qué hay que hacer con ello. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios que ya aparecen en este sitio.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me describes la tarea que siempre vuelve y los programas que utilizas. En 48${NBSP}h te digo por correo si la IA es la respuesta adecuada, si bastan unas reglas sencillas, o si una herramienta ya hecha hace el trabajo. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Automatización con IA',
        price: `Desde 2.500${NBSP}€`,
        description:
          'Una herramienta que lee tus correos, tus documentos o tus mensajes y prepara el trabajo: una respuesta, una clasificación, una entrada de datos, un presupuesto, un recordatorio. Tú lo revisas y validas. Es el precio de partida, para una sola tarea bien delimitada.',
        isHighlighted: false,
      },
      {
        title: 'Herramienta de gestión a medida',
        price: `De 5.000 a 15.000${NBSP}€`,
        description:
          'Cuando la automatización necesita su propia herramienta alrededor: pantallas para el equipo, un historial, permisos de acceso, un enlace con tus programas. Es el precio de la mayoría de las herramientas de pymes y autónomos.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Mantenimiento',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Si quieres: vigilo la herramienta, corrijo lo que se rompe y la adapto cuando cambia un modelo de IA o uno de tus programas. Si no, el código y los accesos son tuyos, y sigues sin mí.',
        isHighlighted: false,
      },
    ],
    notes: [
      'Los costes de uso del modelo de IA no están incluidos en estos precios: se pagan directamente al proveedor del modelo, en una cuenta a tu nombre, según el volumen tratado.',
      'Si basta con una herramienta ya hecha, te lo digo en la primera opinión: no necesitas ningún desarrollo.',
      'Comercio o artesano en Ille-et-Vilaine: el simulador gratuito de este sitio indica si tu proyecto puede recibir la ayuda Pass Commerce et Artisanat. La respuesta depende de tu mancomunidad, y la solicitud se presenta antes de firmar un presupuesto.',
      'Son precios orientativos, no un presupuesto: el precio de tu automatización está escrito en el presupuesto por opciones, antes de cualquier desarrollo.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Pedir una primera opinión',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Ver si mi proyecto puede recibir una ayuda',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada proyecto',
    title: 'Lo que no cambia, sea cual sea la tarea',
    intro:
      'Una IA lee deprisa, pero puede equivocarse, y a veces lee datos de tus clientes. De ahí estas precauciones.',
    items: [
      {
        title: 'No se desarrolla nada antes de tu acuerdo',
        description:
          'La primera opinión y la lectura de tus ejemplos no cuestan nada y no cambian nada en tu empresa. El trabajo empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'Una persona valida lo que compromete a la empresa',
        description:
          'La herramienta prepara, alguien de tu equipo revisa y envía. Un presupuesto, una respuesta a una reclamación, un recordatorio de factura no salen sin un clic tuyo. La IA no toma sola ninguna decisión sobre un cliente.',
      },
      {
        title: 'Primero vemos qué datos pasan por la IA',
        description:
          'Antes de empezar, miro contigo lo que la herramienta va a leer. Elijo el modelo de IA según la necesidad: hay varios proveedores posibles, entre ellos modelos alojados en Europa. La herramienta funciona en un servidor en Francia o en Europa cuando tus datos lo piden.',
      },
      {
        title: 'Código, para que la herramienta dure',
        description:
          'Escribo la herramienta en código (Python, TypeScript) en lugar de ensamblar herramientas sin código. Sigue siendo legible y modificable, por mí o por otro desarrollador, el día que cambie tu forma de trabajar.',
      },
      {
        title: 'Los accesos y el código siguen siendo tuyos',
        description:
          'La cuenta con el proveedor del modelo de IA se crea a tu nombre, y el código se guarda en un repositorio a tu nombre. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Qué lee la herramienta, qué propone, qué no hace nunca sola, dónde leer su registro y qué hacer cuando se equivoca, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña o mediana empresa de 2 a 50 personas, donde alguien pasa horas en una tarea que siempre vuelve de la misma forma.',
    items: [
      {
        title: 'Las mismas consultas llegan todos los días',
        description:
          'Horarios, plazos, seguimiento de pedidos, documentos que hay que aportar. Un asistente de IA (un chatbot a medida) responde a partir de tus documentos en tu web, o prepara la respuesta en tu correo para que solo tengas que revisarla.',
      },
      {
        title: 'Correos y documentos que ordenar y clasificar',
        description:
          'Solicitudes de presupuesto, reclamaciones, candidaturas, archivos adjuntos. La herramienta lee cada mensaje, lo guarda en su sitio, extrae la información útil y avisa de lo urgente.',
      },
      {
        title: 'Albaranes y facturas que volver a teclear',
        description:
          'Un pedido, un albarán o una factura de proveedor llega en PDF o en foto. La herramienta lee el documento, rellena los campos, y tú compruebas antes de que los escriba en tu programa.',
      },
      {
        title: 'Presupuestos, recordatorios y actas que redactar',
        description:
          'A partir de tus notas, tus tarifas y tus documentos anteriores, la herramienta prepara un borrador de presupuesto, de recordatorio o de acta, con tu tono. Tú corriges y después envías.',
      },
      {
        title: 'Lo que ya he construido',
        description:
          'En mi misión actual para PrePeers, startup de orientación académica, desarrollo chats de IA en producción, conectados al CRM: uno para los estudiantes, otro en las webs de las escuelas asociadas. DevLeadHunter, mi programa, genera webs de demostración y envía campañas de correo automáticamente. GoupixDex reconoce cartas a partir de una foto y prepara los anuncios.',
      },
      {
        title: 'Formación, prensa y directorio',
        description:
          'Cursé el MSc Pro en inteligencia artificial y datos de Epitech (2022-2025). Bretagne Économique, el medio de las cámaras de comercio de Bretaña, publicó el 5 de noviembre de 2026 un perfil que habla de las inteligencias artificiales a medida que diseño para las empresas. Dibodev figura como Activateur France Num, el directorio del Estado francés para la transformación digital de las pequeñas empresas.',
      },
      {
        title: 'No me necesitas: basta con una herramienta ya hecha',
        description:
          'A veces la función que necesitas ya existe en tu correo o en tu programa, o una herramienta del mercado hace el trabajo con unos pocos ajustes. Cuando es tu caso, te lo digo en la primera opinión, y no tienes nada que encargarme.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: dejar que la IA decida sola, ni las urgencias',
        description:
          'No construyo una herramienta que rechace a un cliente, fije un precio o resuelva un conflicto sin que una persona lo haya revisado. No hago reparaciones en la misma hora ni intervengo in situ.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo va',
    title: 'Cuatro pasos, de tu mensaje a la puesta en marcha',
    intro: 'Puedes parar después de cada paso. Tu equipo sigue trabajando como antes durante todo el proyecto.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me describes la tarea y tus programas. Te respondo por correo: IA, reglas sencillas o herramienta ya hecha, y por dónde empezar.',
      },
      {
        label: 'Ejemplos',
        title: 'Ver la tarea con casos reales',
        description:
          'Me envías algunos ejemplos reales: correos recibidos, documentos, las respuestas que diste. Vemos juntos qué datos pasan por la IA y qué debe validar siempre una persona.',
      },
      {
        label: 'Presupuesto',
        title: 'Un presupuesto por opciones',
        description:
          'La tarea que más te pesa, las que pueden esperar, lo que sería un extra: cada línea tiene su precio, y tú eliges.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Prueba, ajustes, informe',
        description:
          'La herramienta funciona primero con tus ejemplos, y después al lado de tu forma habitual de trabajar. Cuando sus propuestas son correctas, tu equipo empieza a usarla, y recibes un informe escrito.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: '¿Quién puede automatizar una tarea repetitiva en mi pequeña empresa con IA?',
        answer: `Un desarrollador que mira la tarea, elige el modelo de IA adecuado y escribe la herramienta que la prepara por ti. Soy Léo Guillaume, desarrollador freelance cerca de Rennes, formado en inteligencia artificial y datos en Epitech (MSc Pro, 2022-2025), y lo hago a distancia, en toda Francia, para pymes de 2 a 50 personas. La primera opinión es gratuita, en 48${NBSP}h, por correo. Una automatización con IA cuesta desde 2.500${NBSP}€, con presupuesto por opciones.`,
      },
      {
        question: '¿Cuánto cuesta una automatización con IA para una pyme?',
        answer: `Depende de la tarea, y solo lo sé después de verla. La primera opinión es gratuita. Para que te sitúes, estos son los precios que aparecen en este sitio: desde 2.500${NBSP}€ por una automatización con IA, de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas de gestión a medida, y después de 100 a 300${NBSP}€ al mes de mantenimiento si lo quieres. Los costes de uso del modelo de IA se pagan aparte, al proveedor, según el volumen. Tu precio está escrito en un presupuesto por opciones, antes de cualquier desarrollo.`,
      },
      {
        question: '¿Qué diferencia hay entre una automatización clásica y una automatización con IA?',
        answer:
          'Una automatización clásica sigue reglas fijas: «si una factura está pagada, enviar el recibo». Siempre hace lo mismo, y solo sabe tratar datos que ya están ordenados en casillas. Una automatización con IA lee texto libre, un documento o un mensaje, entiende de qué se trata y propone lo siguiente: una respuesta, una clasificación, una entrada de datos. Sirve, por tanto, allí donde las reglas fijas se quedan cortas, pero puede equivocarse, cosa que una regla fija no hace. Cuando bastan las reglas, no pongo IA.',
      },
      {
        question: '¿Qué tareas se pueden confiar a un asistente de IA en una pequeña empresa?',
        answer:
          'Las que siempre vuelven y empiezan por leer algo. Responder a las mismas consultas, ordenar y clasificar correos o documentos, volver a teclear albaranes o facturas, preparar presupuestos, reclamar a clientes, redactar actas. Puede tomar la forma de un chatbot a medida en tu web, de un asistente en tu correo o de un agente de IA conectado a tu programa. En todos los casos, la herramienta prepara y una persona valida lo que compromete a la empresa.',
      },
      {
        question: '¿Puede equivocarse la IA?',
        answer:
          'Sí. Según las preguntas y respuestas de la CNIL, la autoridad francesa de protección de datos, sobre el uso de un sistema de IA generativa (publicadas el 18 de julio de 2024, leídas el 29 de noviembre de 2026), estos sistemas pueden producir resultados inexactos que, sin embargo, parecen plausibles, y una buena práctica consiste en no reutilizar nunca sus resultados tal cual. Por eso la herramienta que escribo propone y no decide: una persona revisa antes de cualquier envío a un cliente. La herramienta guarda además un registro de lo que ha leído y propuesto, para poder encontrar un error.',
      },
      {
        question: '¿Se puede dejar que una IA decida sola sobre un cliente?',
        answer:
          'Yo no lo hago. Según la página «Profilage et décision entièrement automatisée» de la CNIL (publicada el 29 de mayo de 2018, leída el 29 de noviembre de 2026), una persona tiene por principio derecho a no ser objeto de una decisión tomada sin ninguna intervención humana cuando produce efectos jurídicos o le afecta de manera significativa, salvo las excepciones previstas por los textos, y puede pedir que intervenga una persona. Rechazar a un cliente, fijar un precio o resolver una reclamación sigue siendo, por tanto, una decisión de tu equipo. No soy jurista: para un caso concreto, consulta a la CNIL o a un asesor.',
      },
      {
        question: '¿Qué pasa con los datos de mis clientes cuando pasan por una IA?',
        answer:
          'Es lo primero que miro contigo, antes de empezar. En sus preguntas y respuestas del 18 de julio de 2024 (leídas el 29 de noviembre de 2026), la CNIL recomienda partir de necesidades concretas, evitar en lo posible introducir datos personales en un sistema de IA generativa, e informar a las personas cuando interactúan con un sistema de IA. En la práctica, la herramienta solo lee lo que necesita, tu chatbot dice que es una IA, y elijo el modelo y el alojamiento según tus datos: existen modelos alojados en Europa, y la herramienta puede funcionar en un servidor en Francia o en Europa.',
      },
      {
        question: '¿Hace falta algo a medida, o basta con una herramienta ya hecha?',
        answer:
          'A menudo basta con una herramienta ya hecha, y te lo digo en la primera opinión. A veces la función ya existe en tu correo o en tu programa, y herramientas del mercado como Zapier, Make o n8n conectan dos servicios con unos pocos ajustes. Lo hecho a medida se justifica cuando la tarea tiene tus propias reglas, cuando toca datos que no quieres confiar a cualquier servicio, o cuando la herramienta debe integrarse en tu programa de gestión. Entonces escribo la herramienta en código (Python, TypeScript), para que dure y se pueda modificar.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No intervengo in situ: para una automatización, todo se hace con tus ejemplos y con accesos creados a tu nombre.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Software del mercado o a medida, las ayudas que existen de verdad, una aplicación hecha con IA, una web citada por ChatGPT: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme la tarea que siempre vuelve',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo. Después un presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    button: 'Pedir una primera opinión',
  },
  mobileContactBar: {
    text: '¿Una tarea repetitiva que automatizar?',
    buttonLabel: 'Pedir una primera opinión',
  },
}
