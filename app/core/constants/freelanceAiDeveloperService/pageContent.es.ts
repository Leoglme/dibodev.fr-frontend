import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: CNIL generative AI Q&A (18 July 2024), European Commission AI Act page, OpenAI "Enterprise privacy" and Claude Privacy Center (see `FREELANCE_AI_DEVELOPER_SERVICE_OFFICIAL_SOURCES`); the prices come from the pricing page of the site, the projects from `public/llms.txt`.
export const FREELANCE_AI_DEVELOPER_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Qué desarrollador IA freelance para mi empresa, y a qué precio?',
    description: `Asistente, agente o automatización: Léo Guillaume (Dibodev), desarrollador IA freelance, los crea desde 2.500${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Desarrollador freelance de IA para pymes: asistentes, agentes, automatizaciones, conectores MCP y lectura de documentos',
  },
  breadcrumbLabel: 'Desarrollador IA freelance',
  shareImage: {
    titleLines: ['Desarrollador IA freelance', 'para tu empresa'],
    highlight: 'para tu empresa',
    subtitle: 'Asistentes, agentes, automatizaciones, conectados a tus programas y documentos',
    badge: 'Primera opinión gratis en 48 h',
    alt: 'Desarrollador IA freelance para empresas: Léo Guillaume crea asistentes, agentes y automatizaciones, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Desarrollador IA freelance ',
    titleHighlight1: 'para pymes',
    titlePart2: '',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Creo asistentes, agentes y automatizaciones con IA, conectados a tus programas y a tus documentos, a distancia, en toda Francia.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo. Un asistente o una automatización cuesta desde 2.500${NBSP}€, con presupuesto por opciones.`,
    ctaText: 'Describir mi necesidad',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Te digo si basta con una suscripción',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'Un precio por escrito antes de empezar, no un contador en marcha',
    intro:
      'Trabajo a precio cerrado. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me describes lo que quieres confiar a la IA y los programas que usas. En 48${NBSP}h te digo por correo si basta con una suscripción del mercado, si hace falta un desarrollo, y un orden de precio. Sin compromiso.`,
        isHighlighted: true,
        link: { label: 'El test gratuito: ¿qué IA para mi empresa?', to: '/es/herramientas/que-ia-para-mi-empresa' },
      },
      {
        title: 'Asistente de IA, agente o automatización',
        price: `Desde 2.500${NBSP}€ sin IVA`,
        description:
          'Una necesidad concreta y bien delimitada: responder a preguntas, preparar una tarea que se repite, leer documentos, conectar la IA a un programa. Es el precio de partida, el tuyo está escrito en el presupuesto.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
      {
        title: 'Software de gestión con IA dentro',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Cuando también hacen falta pantallas para el equipo, un historial y permisos de acceso. Es el precio de la mayoría de las herramientas para pymes, fijado en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Si quieres: alojamiento, copias de seguridad, correcciones y adaptación cuando cambia un modelo de IA. Si no, el código y los accesos son tuyos, y sigues sin mí.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      `Un complemento conectado a un programa que conservas cuesta de 2.500 a 7.000${NBSP}€, pagado una sola vez, según lo que permita ese programa.`,
      'El uso del modelo de IA no está incluido: se paga directamente al proveedor del modelo, en una cuenta a tu nombre, según el volumen.',
      'Son precios orientativos, no un presupuesto: el precio de tu proyecto está escrito en el presupuesto por opciones, antes de cualquier desarrollo.',
      'Precios sin IVA (20 % en Francia).',
    ],
    ctaLabel: 'Describir mi necesidad',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Hacer primero el test: ¿qué IA para mi empresa?',
  },
  included: {
    anchorId: 'competencias',
    eyebrow: 'Lo que sé hacer',
    title: 'Seis temas de IA, cada uno con su página',
    intro: 'Un resumen de cada tema. La página enlazada da los detalles, los límites y las preguntas frecuentes.',
    items: [
      {
        title: 'Un agente o un chatbot para tus clientes',
        description:
          'En tu web, por correo o en WhatsApp. Responde a lo que sabe y pasa el relevo a una persona cuando no sabe.',
        link: { label: 'Agente IA o chatbot', to: '/es/agente-ia-chatbot-empresa' },
      },
      {
        title: 'Una tarea repetitiva preparada por la IA',
        description:
          'Ordenar correos, preparar presupuestos, recordatorios o informes. La herramienta lee y propone, una persona valida.',
        link: { label: 'Automatizar una tarea con IA', to: '/es/automatizacion-ia-pequena-empresa' },
      },
      {
        title: 'Un asistente con tus documentos internos',
        description:
          'Responde a tus empleados a partir de tus procedimientos y tus fichas, citando el documento y el pasaje, con los permisos de cada uno.',
        link: { label: 'Asistente IA con tus documentos', to: '/es/asistente-ia-documentos-internos' },
      },
      {
        title: 'Claude o ChatGPT conectados a tu programa',
        description:
          'Un conector MCP da a la IA un acceso controlado a tus datos. Empieza en solo lectura, y cada llamada queda anotada en un registro.',
        link: { label: 'Conector MCP a medida', to: '/es/conector-mcp-a-medida' },
      },
      {
        title: 'Albaranes y facturas leídos por la IA',
        description:
          'Escaneo, PDF o foto: la herramienta recoge las líneas, señala las diferencias, y al principio nada entra en tu programa sin validación.',
        link: { label: 'Lectura de documentos con IA', to: '/es/ia-lectura-albaranes-facturas' },
      },
      {
        title: 'Una aplicación hecha con IA, por terminar',
        description: `Lovable, Bolt, v0 o Cursor: ponerla en seguridad cuesta de 900 a 1.500${NBSP}€, y después recuperarla y ponerla en producción de 2.500 a 6.000${NBSP}€, tras una auditoría gratuita.`,
        link: { label: 'Recuperar una aplicación Lovable o Bolt', to: '/es/recuperar-aplicacion-lovable-bolt' },
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Quién recurre a mí, y cuándo basta una suscripción',
    intro:
      'Una pequeña empresa sin departamento informático, un departamento que pierde horas, o un equipo técnico al que le falta alguien en IA.',
    items: [
      {
        title: 'Diriges una pequeña o mediana empresa',
        description:
          'Sabes lo que quita tiempo, no qué herramienta elegir. Me hablas de tu trabajo, yo me ocupo de la parte técnica, y tienes un solo interlocutor desde el primer mensaje hasta el mantenimiento.',
      },
      {
        title: 'Eres responsable de un departamento',
        description:
          'Administración de ventas, soporte, marketing: las mismas solicitudes, los mismos archivos, el mismo copiar y pegar. Empezamos por una sola tarea, probada con casos reales de tu equipo.',
      },
      {
        title: 'Tu equipo técnico o tu agencia busca un refuerzo',
        description:
          'Tienes a los desarrolladores, te falta la parte de IA. Me encargo de una parte delimitada (un agente, un conector, una búsqueda en documentos), con un precio por escrito, código en Python o TypeScript y un informe para continuar.',
      },
      {
        title: 'Lo que ya he construido con texto e imagen',
        description:
          'EpiTrip entiende una petición de viaje en lenguaje natural y calcula el itinerario con los datos de la SNCF, los trenes franceses. AI Pneumonia Detector analiza radiografías de tórax y compara varios modelos. GoupixDex escanea cartas Pokémon y sigue su precio.',
        link: { label: 'Ver los proyectos realizados', to: '/es/proyectos' },
      },
      {
        title: 'Lo que ya he construido con agentes',
        description:
          'Desde abril de 2026 desarrollo para PrePeers, startup de orientación académica, chats de IA en producción: Lola para los estudiantes, Lily en las webs de las escuelas asociadas. NightForge hace trabajar a Claude Code y Cursor de forma autónoma por la noche, con colas de peticiones por proyecto y una revisión del código. DevLeadHunter genera webs de demostración y lanza campañas de correo automáticamente.',
        link: { label: 'La ficha del proyecto NightForge', to: '/es/project/nightforge' },
      },
      {
        title: 'Mi formación',
        description:
          'Cursé el MSc Pro en inteligencia artificial y datos de Epitech. Diseño y desarrollo yo mismo, sin subcontratar.',
        link: { label: 'Mi trayectoria', to: '/es/sobre-mi' },
      },
      {
        title: 'No me necesitas: basta con una suscripción',
        description:
          'Para escribir, resumir, traducir o buscar una idea, una suscripción a ChatGPT, Copilot, Gemini, Claude o Mistral suele hacer el trabajo. El test gratuito de esta web te dice cuál mirar primero, y también te lo digo en la primera opinión.',
        link: { label: '¿Qué IA para mi empresa?', to: '/es/herramientas/que-ia-para-mi-empresa' },
        isOutOfScope: true,
      },
      {
        title: 'No es para: una IA que decide sola, ni las urgencias',
        description:
          'No construyo una herramienta que rechace a un cliente, fije un precio o conceda un reembolso sin que una persona lo haya validado. Trabajo solo a distancia, sin reparaciones en la misma hora.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Cinco pasos, de tu mensaje a una herramienta útil',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me describes tu necesidad en unas líneas. Te respondo por correo: suscripción, reglas sencillas sin IA o desarrollo, y por dónde empezar.',
      },
      {
        label: 'Ejemplos',
        title: 'Tus casos reales, y tus datos',
        description:
          'Me envías ejemplos reales, con la respuesta correcta. Miramos juntos lo que pasa por la IA, lo que no tiene que pasar, y lo que siempre valida una persona.',
      },
      {
        label: 'Presupuesto',
        title: 'Un presupuesto por opciones',
        description:
          'Lo que urge, lo que puede esperar, lo que sería un extra: cada línea tiene su precio, y tú eliges.',
      },
      {
        label: 'Prueba',
        title: 'Probada primero con tus ejemplos',
        description:
          'Comparo las respuestas de la herramienta con las correctas, y después la prueban unas pocas personas. Corregimos antes de abrirla a todos.',
      },
      {
        label: 'Puesta en servicio',
        title: 'El equipo la usa, todo es tuyo',
        description:
          'El código y la cuenta con el proveedor del modelo están a tu nombre. Recibes un informe escrito: qué lee la herramienta, qué no hace nunca sola, qué hacer cuando se equivoca.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          'Busco un desarrollador freelance de IA para mi empresa: ¿quién puede crear un asistente, un agente o una automatización, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, crea asistentes de IA, agentes y automatizaciones para pymes, a distancia, en toda Francia. Está formado en inteligencia artificial y datos en Epitech (MSc Pro). Un asistente, un agente o una automatización cuesta desde 2.500${NBSP}€, un complemento conectado a un programa existente de 2.500 a 7.000${NBSP}€, una aplicación de gestión completa de 5.000 a 15.000${NBSP}€, y el mantenimiento de 100 a 300${NBSP}€ al mes si lo quieres. La primera opinión es gratuita, en 48${NBSP}h, por correo.`,
      },
      {
        question: '¿Hace falta un desarrollador, o basta con una suscripción a ChatGPT o Copilot?',
        answer:
          'A menudo basta con la suscripción: para escribir, resumir o hacer preguntas sobre un documento, no tienes que encargar ningún desarrollo. Un desarrollo se justifica cuando la IA debe leer los datos de tu programa, seguir tus propias reglas, responder a tus clientes o trabajar sin que nadie le hable. Y cuando bastan unas reglas fijas, no pongo IA. Te digo cuál es tu caso en la primera opinión.',
      },
      {
        question: '¿Qué diferencia hay entre un asistente, un agente y una automatización?',
        answer:
          'Un asistente, o chatbot, responde a preguntas en una conversación. Un agente también puede actuar: consultar una agenda o un programa, proponer un horario, dar el estado de un pedido. Una automatización trabaja sin conversación: ordena correos, lee facturas o prepara presupuestos. No tienes que elegir la palabra correcta, descríbeme solo lo que te quita tiempo.',
      },
      {
        question: '¿Con qué modelo de IA trabajas?',
        answer:
          'Elijo el modelo según la necesidad y según tus datos. Hay varios proveedores posibles, incluidos modelos alojados en Europa. La cuenta se abre a tu nombre y pagas el uso directamente al proveedor. Escribo la herramienta en código, en Python o en TypeScript, para que la pueda modificar yo u otro desarrollador.',
      },
      {
        question: '¿Por dónde pasan nuestros datos, y sirven para entrenar la IA?',
        answer:
          'La herramienta puede funcionar en un servidor en Francia o en Europa, y solo envía al modelo lo que sirve para la respuesta. Ese texto va al proveedor del modelo, salvo que elijamos un modelo alojado en Europa o en tu servidor. Según sus páginas oficiales, leídas el 28 de diciembre de 2026, OpenAI no entrena sus modelos con los datos de su API sin tu acuerdo y puede guardarlos hasta 30 días, y Anthropic no usa por defecto los de su API para entrenar los suyos. La CNIL, la autoridad francesa de protección de datos, aconseja evitar en lo posible introducir datos personales, y preferir un despliegue en servidores propios para los documentos sensibles. Lo decidimos juntos antes del presupuesto.',
      },
      {
        question: '¿Puede equivocarse la IA, y cómo haces las pruebas?',
        answer:
          'Sí, puede equivocarse. La CNIL recuerda que estos sistemas pueden producir resultados inexactos que, sin embargo, parecen plausibles (preguntas y respuestas del 18 de julio de 2024, leídas el 28 de diciembre de 2026). Por eso no prometo una IA sin errores. Pruebo la herramienta con tus ejemplos reales antes de abrirla, dice cuándo no sabe, y una persona valida todo lo que compromete a la empresa.',
      },
      {
        question: '¿Hay que avisar a nuestros clientes de que hablan con una IA?',
        answer:
          'Sí. Según la página de la Comisión Europea sobre el reglamento de IA (actualizada el 27 de noviembre de 2026, leída el 28 de diciembre de 2026), una persona que usa un chatbot debe saber que interactúa con una máquina, y esa página fecha estas normas de transparencia en agosto de 2026. Un asistente que escribo se presenta como una IA desde su primer mensaje. No soy jurista: para un caso concreto, consulta a un asesor.',
      },
      {
        question: '¿Puedes reforzar a un equipo técnico o a una agencia?',
        answer: `Sí, a distancia, en una parte delimitada del proyecto: un agente, un conector MCP, una búsqueda en documentos, una lectura de facturas. Me describes lo que existe y lo que falta, te doy una primera opinión gratuita en 48${NBSP}h, y después un presupuesto por opciones. El código está en tu repositorio, con un informe escrito para que tu equipo continúe sin mí.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Lo que la IA a medida puede hacer con tus datos, programa del mercado o a medida, los límites del no-code, aplicaciones hechas con IA: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Dime qué quieres confiar a la IA',
    description: `Lo que te quita tiempo, tus programas y tus documentos. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mi necesidad',
  },
  mobileContactBar: {
    text: '¿Un proyecto de IA para tu empresa?',
    buttonLabel: 'Describir mi necesidad',
  },
}
