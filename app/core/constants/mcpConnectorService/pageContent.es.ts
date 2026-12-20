import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: modelcontextprotocol.io (introduction, specification, MCP blog), Anthropic MCP announcement, Claude Help Center, docs and connectors directory, OpenAI Help Center and developer docs, Mistral docs and Help Center, Claude Privacy Center and OpenAI "Enterprise privacy" (see `MCP_CONNECTOR_SERVICE_OFFICIAL_SOURCES`); the prices come from the AI automation, AI agent, pricing and maintenance pages of the site.
export const MCP_CONNECTOR_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede crear un conector MCP para Claude o ChatGPT?',
    description: `¿Quieres que Claude o ChatGPT lean los datos de tu programa? Léo Guillaume (Dibodev) crea el conector MCP, desde 2.500${NBSP}€. Opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Conector MCP a medida que permite a Claude o a ChatGPT leer, y si hace falta modificar, los datos de un programa de gestión',
  },
  breadcrumbLabel: 'Conector MCP',
  shareImage: {
    titleLines: ['¿Claude o ChatGPT en tu programa?', 'Un conector MCP a medida'],
    highlight: 'Un conector MCP a medida',
    subtitle: 'Primero solo lectura, los permisos de cada persona, un registro de cada llamada',
    badge: 'Primera opinión gratis en 48 h',
    alt: 'Un conector MCP a medida para que Claude o ChatGPT lean los datos de tu programa, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede crear un conector MCP para que Claude o ChatGPT ',
    titleHighlight1: 'lean los datos de mi programa',
    titlePart2: '?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y trabajo a distancia en toda Francia. Creo conectores MCP a medida: un pequeño servidor que da a Claude o a ChatGPT un acceso controlado a los datos de tu programa de gestión, para que tu equipo haga sus preguntas en lenguaje corriente («Claude, ¿qué pedidos de esta semana van con retraso?») y reciba cifras al día. El conector empieza en solo lectura, cada persona se conecta con su propia cuenta y solo ve lo que tiene derecho a ver, y cada llamada queda anotada en un registro. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; un conector cuesta desde 2.500${NBSP}€, con presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    ctaText: 'Pedir una primera opinión',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Solo lectura para empezar',
      'No se desarrolla nada sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de tu programa y de lo que la IA tiene que hacer en él',
    intro:
      'No puedo poner precio a un conector sin haber visto tu programa, su API o su base de datos, y las preguntas que tu equipo quiere hacer. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios que ya aparecen en este sitio.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices qué programa usas, qué quiere preguntar tu equipo a la IA y con qué suscripción de Claude o ChatGPT. En 48${NBSP}h te digo por correo si ya existe un conector, si tu programa se puede conectar y por dónde empezar. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Conector MCP a medida',
        price: `Desde 2.500${NBSP}€`,
        description:
          'Un conector de solo lectura a un programa, a través de su API o de su base de datos, con el acceso propio de cada persona y el registro de las llamadas. Es el precio de partida, para una necesidad bien delimitada; las acciones (crear, modificar) se presupuestan como opciones.',
        isHighlighted: false,
      },
      {
        title: 'Mantenimiento',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Si quieres: alojamiento del conector, actualizaciones cuando cambian el protocolo o tu programa, correcciones, y revisión del registro cuando una respuesta no cuadra. Si no, el código y los accesos son tuyos.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      'Las suscripciones a Claude o a ChatGPT no están incluidas en estos precios: se pagan directamente a Anthropic o a OpenAI, a nombre de tu empresa.',
      'Si el editor de tu programa ya ofrece un conector que responde a tus preguntas, te lo digo en la primera opinión: no necesitas ningún desarrollo.',
      'Son precios orientativos, no un presupuesto: el precio de tu conector está escrito en el presupuesto por opciones, antes de cualquier desarrollo.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Pedir una primera opinión',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Ver la oferta para conectar dos programas, sin IA',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada conector',
    title: 'Lo que no cambia, sea cual sea el programa',
    intro:
      'Un conector abre tu programa a una IA. Puede equivocarse, y actúa en nombre de la persona conectada. De ahí estas precauciones.',
    items: [
      {
        title: 'No se desarrolla nada antes de tu acuerdo',
        description:
          'La primera opinión y el estudio de tu programa no cuestan nada y no cambian nada en tu empresa. El trabajo empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'Primero, solo lectura',
        description:
          'El conector empieza leyendo. Las acciones (crear un borrador, cambiar un estado) se añaden una a una, si las quieres, cada una con una confirmación; no se borra nada sin una persona.',
      },
      {
        title: 'Cada uno solo ve lo que tiene derecho a ver',
        description:
          'Cada persona se conecta con su propia cuenta, mediante OAuth, el mismo principio que los botones «Iniciar sesión con Google». El conector aplica sus permisos en tu programa, y la IA nunca ve su contraseña.',
      },
      {
        title: 'Un registro de cada llamada',
        description:
          'Quién preguntó qué, cuándo, con qué herramienta, y qué se leyó o se modificó. Cuando una respuesta te sorprende, se puede saber de dónde viene.',
      },
      {
        title: 'Tu programa se queda donde está',
        description:
          'Tu programa y su base de datos no se mueven. El conector funciona en un servidor en Francia o en Europa, y solo envía a la IA lo que responde a la pregunta hecha.',
      },
      {
        title: 'Código, accesos e informe son tuyos',
        description:
          'El código se guarda en un repositorio a tu nombre. Recibes un informe escrito: qué puede leer la IA, qué puede hacer, cómo dar o quitar un acceso.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña o mediana empresa que ya usa Claude o ChatGPT, y cuyas cifras están en un programa de gestión: pedidos, stock, intervenciones, fichero de clientes, planificación.',
    items: [
      {
        title: 'Tu equipo pega exportaciones en Claude o ChatGPT',
        description:
          'Exporta una tabla, la pega en la conversación, y la respuesta ya es falsa al día siguiente. Con un conector, la IA busca ella misma los datos al día, con los permisos de la persona que pregunta.',
      },
      {
        title: 'Tu programa tiene una API, o una base de datos',
        description:
          'Una API es una puerta prevista por el editor para que otro programa lea o escriba datos sin pasar por la pantalla. Programa en línea, programa hecho a medida, base de datos: el conector lee lo que necesita, y solo eso.',
      },
      {
        title: 'Tu programa funciona en un servidor de la oficina',
        description:
          'Claude llega al conector desde los servidores de Anthropic, así que el conector tiene que ser accesible por internet, pero tu servidor no. Un pequeño programa instalado en tu empresa abre una conexión saliente, sin puerto abierto ni VPN, el principio que uso en NightForge.',
        link: { label: 'La ficha del proyecto NightForge', to: '/es/project/nightforge' },
      },
      {
        title: 'Quieres un asistente sobre tus documentos, no sobre un programa',
        description:
          'Procedimientos, fichas técnicas, contratos tipo. Un asistente que responde a tus empleados a partir de tus documentos, citando la fuente, se construye de otra manera.',
        link: {
          label: 'La oferta de asistente IA con tus documentos internos',
          to: '/es/asistente-ia-documentos-internos',
        },
      },
      {
        title: 'Quieres que la IA haga una tarea, sin conversación',
        description:
          'Ordenar correos, volver a teclear facturas, preparar presupuestos cada mañana. Eso es una automatización, no un conector.',
        link: { label: 'La oferta para automatizar una tarea con IA', to: '/es/automatizacion-ia-pequena-empresa' },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'Desde abril de 2026 desarrollo para PrePeers, startup de orientación académica, chats de IA en producción, con una integración con el CRM. Desarrollo API desde hace años, para Stockpme o Gest-Time. Y NightForge hace trabajar a Claude Code y Cursor en autonomía, con salvaguardas: parada de emergencia, parada automática tras varios fallos, código revisado por una persona.',
      },
      {
        title: 'Formación y prensa',
        description:
          'Cursé el MSc Pro en inteligencia artificial y datos de Epitech (2022-2025). Bretagne Économique, el medio de las cámaras de comercio de Bretaña, publicó mi perfil el 5 de noviembre de 2026.',
      },
      {
        title: 'No me necesitas: el editor ya tiene su conector',
        description:
          'El directorio de conectores de Claude (leído el 20 de diciembre de 2026) ofrece conectores para muchas herramientas conocidas, como HubSpot, Notion, Slack, Google Drive, Microsoft 365 o Shopify. Si es el caso de tu programa, te lo digo en la primera opinión, y no tienes nada que encargarme.',
        isOutOfScope: true,
      },
      {
        title: 'No es posible: un programa cerrado',
        description:
          'Sin API, sin exportación y sin acceso a la base de datos, no se puede hacer ningún conector fiable. No monto un robot que haga clic por ti en las pantallas del programa.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: dejar que la IA actúe sola, ni las urgencias',
        description:
          'No construyo un conector que borre o envíe algo sin que una persona lo confirme. Trabajo únicamente a distancia, primero por correo y después por teléfono, y no hago reparaciones en la misma hora.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo va',
    title: 'Cinco pasos, de tu pregunta al conector en servicio',
    intro: 'Puedes parar después de cada paso. Tu programa sigue funcionando como antes durante todo el proyecto.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me dices qué programa, qué preguntas y qué IA usas. Te respondo por correo: conector ya hecho, conector a medida u otra cosa, y un orden de precio.',
      },
      {
        label: 'Inventario',
        title: 'Las preguntas, los datos, los permisos',
        description:
          'Hacemos la lista de las preguntas que el equipo quiere hacer, de los datos que hay que leer para responderlas, y de quién tiene derecho a ver qué. Reviso la API o la base de datos de tu programa.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Primero la solo lectura, las acciones que pueden esperar, lo que sería un extra: tú eliges, y el precio queda fijado antes de empezar.',
      },
      {
        label: 'Solo lectura',
        title: 'Probado con tus preguntas reales',
        description:
          'Construyo y alojo el conector, y tú lo pruebas en Claude o ChatGPT con tus preguntas reales, antes de abrirlo al equipo.',
      },
      {
        label: 'En servicio',
        title: 'El equipo, y después las acciones si las quieres',
        description:
          'Cada persona se conecta con su cuenta. Las acciones se añaden después una a una, con confirmación, y recibes un informe escrito.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: '¿Quién puede crear un conector MCP para que Claude o ChatGPT lean los datos de mi programa?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, crea conectores MCP a medida para pymes y autónomos, a distancia, en toda Francia. El conector da a Claude o a ChatGPT un acceso controlado a los datos de tu programa: primero solo lectura, cada persona conectada con su propia cuenta, un registro de cada llamada. Estoy formado en inteligencia artificial y datos en Epitech (MSc Pro, 2022-2025) y desarrollo chats de IA en producción para PrePeers desde abril de 2026. La primera opinión es gratuita, en 48${NBSP}h, por correo, y un conector cuesta desde 2.500${NBSP}€, con presupuesto por opciones. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿Qué es un conector MCP?',
        answer:
          'MCP (Model Context Protocol) es un estándar abierto para conectar una IA con otros programas. Anthropic, la empresa que desarrolla Claude, lo publicó en noviembre de 2024 y en diciembre de 2025 lo cedió a la Agentic AI Foundation, un fondo de la Linux Foundation cofundado por Anthropic, Block y OpenAI. Según el sitio oficial del protocolo (leído el 20 de diciembre de 2026), Claude, ChatGPT, Visual Studio Code y Cursor lo admiten. Un conector MCP es un pequeño servidor que le dice a la IA lo que puede hacer en tu programa (buscar un pedido, listar los retrasos) y lo hace por ella, con los permisos de la persona conectada.',
      },
      {
        question: '¿Con qué suscripción de Claude o ChatGPT funciona?',
        answer:
          'Esto es lo que decían sus páginas de ayuda cuando las leí el 20 de diciembre de 2026. En Claude, los conectores personalizados están disponibles en los planes Free (un solo conector), Pro, Max, Ultra, Team y Enterprise, en la web y en la aplicación de escritorio; en Team y Enterprise, el propietario de la cuenta añade el conector una vez y después cada persona se conecta a él. En ChatGPT, la página de ayuda de OpenAI los anuncia para los planes Business, Enterprise y Edu, solo en la web, y es un administrador quien los publica para el equipo. Vibe, el asistente de Mistral AI (antes Le Chat), también acepta conectores MCP, añadidos por el administrador de la cuenta. Estas ofertas cambian a menudo: las vuelvo a comprobar en la primera opinión.',
      },
      {
        question: '¿Quizá ya existe un conector para mi programa?',
        answer:
          'Es lo primero que compruebo. El directorio de conectores de Claude (leído el 20 de diciembre de 2026) ofrece conectores para muchas herramientas conocidas, como HubSpot, Notion, Slack, Google Drive, Microsoft 365 o Shopify. Si el editor de tu programa ofrece uno que responde a tus preguntas, úsalo: no me necesitas. Lo hecho a medida se justifica para un programa sin conector, un programa hecho a medida, o cuando tus propias reglas (permisos, cálculos propios de tu oficio) tienen que aplicarse a las respuestas.',
      },
      {
        question: '¿Podrán Claude o ChatGPT modificar mis datos?',
        answer:
          'Solo si tú lo decides. El conector empieza en solo lectura. Las acciones (crear un presupuesto en borrador, cambiar el estado de un pedido) se añaden después una a una, y no se borra nada sin una persona. Según la documentación de OpenAI (leída el 20 de diciembre de 2026), ChatGPT pide por defecto una confirmación antes de una acción que escribe. En Claude, cada herramienta de un conector se puede desactivar, y Anthropic aconseja desactivar las que escriben cuando Claude puede usarlas sin preguntar. OpenAI también advierte de que un texto trampa escondido en un dato puede intentar desviar a la IA: por eso las acciones son pocas, elegidas por ti y anotadas en el registro.',
      },
      {
        question: '¿Por dónde pasan mis datos, y quién tiene acceso?',
        answer:
          'Tu programa y su base de datos se quedan donde están. El conector funciona en un servidor en Francia o en Europa, y solo devuelve lo que responde a la pregunta hecha, con los permisos de la persona conectada. Esas respuestas entran en la conversación, en Anthropic o en OpenAI, como si la persona las hubiera pegado ella misma. En los planes profesionales (Team y Enterprise en Claude, Business, Enterprise y Edu en ChatGPT), Anthropic y OpenAI indican que no entrenan sus modelos con tus datos por defecto (páginas leídas el 20 de diciembre de 2026); en los planes individuales de Claude (Free, Pro, Max), es un ajuste de privacidad de la cuenta que conviene revisar. Cada persona se conecta mediante OAuth, sin dar su contraseña a la IA.',
      },
      {
        question: '¿Cuánto cuesta después, y qué es mío?',
        answer: `El conector se paga una sola vez. Después, si quieres, el mantenimiento cuesta de 100 a 300${NBSP}€ al mes: alojamiento, copias de seguridad, actualizaciones (el protocolo evoluciona, su última versión es del 28 de julio de 2026) y correcciones. Las suscripciones a Claude o a ChatGPT se pagan aparte, directamente a Anthropic o a OpenAI. El código se guarda en un repositorio a tu nombre, con un informe escrito: puedes cambiar de desarrollador cuando quieras, yo incluido.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Lo que la IA a medida puede hacer con tus datos, software del mercado o a medida, precio y etapas de una aplicación de gestión: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Dime qué programa quieres abrir a Claude o ChatGPT',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo. Después un presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    button: 'Pedir una primera opinión',
  },
  mobileContactBar: {
    text: '¿Claude o ChatGPT en tu programa?',
    buttonLabel: 'Pedir una primera opinión',
  },
}
