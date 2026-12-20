import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: CNIL generative AI Q&A (18 July 2024), OpenAI "Enterprise privacy", Claude Privacy Center, Mistral Help Center, Microsoft Learn Copilot privacy page and Google Workspace generative AI Privacy Hub (see `INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_OFFICIAL_SOURCES`); the prices come from the AI agent, AI automation, pricing and maintenance pages of the site.
export const INTERNAL_DOCUMENTS_AI_ASSISTANT_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede crear un asistente IA con nuestros documentos internos?',
    description: `¿Un asistente IA que responda a tus empleados a partir de tus documentos, citando la fuente? Léo Guillaume (Dibodev) lo crea, desde 2.500${NBSP}€. Opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Asistente IA a medida que responde a las preguntas de los empleados a partir de los documentos internos de la empresa, citando la fuente',
  },
  breadcrumbLabel: 'Asistente IA con tus documentos',
  shareImage: {
    titleLines: ['¿Tus empleados buscan en tus documentos?', 'Un asistente IA que cita la fuente'],
    highlight: 'Un asistente IA que cita la fuente',
    subtitle: 'Procedimientos, fichas técnicas, contratos tipo, con los permisos de cada uno',
    badge: 'Primera opinión gratis en 48 h',
    alt: 'Un asistente IA que responde a tus empleados a partir de tus documentos internos, citando la fuente, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede crear un asistente IA ',
    titleHighlight1: 'que responda a las preguntas de mis empleados',
    titlePart2: ' a partir de nuestros documentos internos?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y trabajo a distancia en toda Francia. Creo asistentes de IA que responden a las preguntas de tus empleados a partir de tus documentos internos (procedimientos, fichas técnicas, contratos tipo, base de conocimiento): cada respuesta cita el documento y el pasaje del que sale, cada uno solo ve lo que tiene derecho a leer, y cuando la respuesta no está en tus documentos, el asistente dice que no lo sabe. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; un asistente de IA cuesta desde 2.500${NBSP}€, con presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    ctaText: 'Pedir una primera opinión',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Cada respuesta cita su fuente',
      'No se desarrolla nada sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de tus documentos y de quién hace las preguntas',
    intro:
      'No puedo poner precio a un asistente sin haber visto tus documentos, dónde están guardados y quién debe poder leerlos. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios que ya aparecen en este sitio.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices qué documentos, dónde están guardados (carpeta compartida, SharePoint, Google Drive, programa) y qué preguntas se repiten. En 48${NBSP}h te digo por correo si un asistente a medida merece la pena, o si basta con el de tu paquete ofimático. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Asistente IA con tus documentos',
        price: `Desde 2.500${NBSP}€`,
        description:
          'Un asistente que responde a partir de un conjunto de documentos bien delimitado, citando la fuente, con los permisos de cada persona. Es el precio de partida; otras fuentes de documentos o permisos más finos se presupuestan como opciones.',
        isHighlighted: false,
      },
      {
        title: 'Mantenimiento',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Si quieres: alojamiento, actualizaciones cuando cambia un modelo de IA, revisión de las preguntas que quedaron sin respuesta, correcciones. Si no, el código y los accesos son tuyos.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      'El uso del modelo de IA no está incluido en estos precios: se paga directamente al proveedor del modelo, en una cuenta a tu nombre, según el número de preguntas.',
      'Si basta con el asistente de tu paquete ofimático, te lo digo en la primera opinión: no necesitas ningún desarrollo.',
      'Son precios orientativos, no un presupuesto: el precio de tu asistente está escrito en el presupuesto por opciones, antes de cualquier desarrollo.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Pedir una primera opinión',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Ver la oferta para un asistente que responde a tus clientes',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada asistente',
    title: 'Lo que no cambia, sean cuales sean tus documentos',
    intro:
      'Un asistente que responde a tus empleados tiene que acertar, decir de dónde lo saca y no enseñar nada a quien no debe verlo. De ahí estas precauciones.',
    items: [
      {
        title: 'No se desarrolla nada antes de tu acuerdo',
        description:
          'La primera opinión y la selección de tus documentos no cuestan nada y no cambian nada en tu empresa. El trabajo empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'Cada respuesta cita su fuente',
        description:
          'El asistente da el nombre del documento y el pasaje que ha usado, con un enlace para abrirlo. Tu empleado lo comprueba con un clic.',
      },
      {
        title: 'Dice cuándo no sabe',
        description:
          'Cuando la respuesta no está en tus documentos, lo dice, en lugar de inventar. Las preguntas sin respuesta quedan anotadas: muestran lo que falta en tus documentos.',
      },
      {
        title: 'Cada uno solo lee lo que tiene derecho a leer',
        description:
          'El asistente aplica los mismos permisos que tus carpetas. Alguien del taller no recibe una respuesta sacada de los documentos de la dirección o de recursos humanos.',
      },
      {
        title: 'Documentos al día, sin rehacer nada',
        description:
          'Cuando cambia un procedimiento, lo modificas donde está guardado. El asistente vuelve a leer por sí solo los documentos añadidos, modificados o borrados, y la versión antigua deja de usarse.',
      },
      {
        title: 'Tu cuenta, tu código, tu informe',
        description:
          'La cuenta con el proveedor del modelo y el código están a tu nombre. Recibes un informe escrito: qué lee el asistente, cómo añadir un documento, dónde ver las preguntas sin respuesta.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña o mediana empresa cuyos empleados buscan cada día la misma información en documentos: procedimientos, fichas técnicas, contratos tipo, notas internas.',
    items: [
      {
        title: 'Las mismas preguntas caen sobre las mismas personas',
        description:
          'Cuál es el procedimiento para una devolución, qué referencia lleva tal pieza, qué dice el contrato tipo sobre las penalizaciones. Muchas veces se interrumpe a la persona con más experiencia: el asistente responde con el pasaje, y ella recupera su tiempo.',
      },
      {
        title: 'Documentos por todas partes, versiones que se contradicen',
        description:
          'Carpeta compartida, SharePoint, Google Drive, adjuntos. Empezamos eligiendo juntos lo que el asistente debe leer y las versiones antiguas que hay que apartar, porque un asistente alimentado con documentos caducados responde mal.',
      },
      {
        title: 'Un empleado nuevo al que poner al día',
        description:
          'Hace sus preguntas al asistente en lugar de no atreverse a molestar a nadie, y cada respuesta le lleva al documento correcto. No sustituye a la persona que lo forma.',
      },
      {
        title: 'Las cifras de tu programa más que tus documentos',
        description:
          'Si la pregunta trata de cifras al día (pedidos, stock, intervenciones), hay que conectar la IA a tu programa, no a documentos: para eso sirve un conector.',
        link: { label: 'La oferta de conector MCP para Claude o ChatGPT', to: '/es/conector-mcp-a-medida' },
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
        title: 'No me necesitas: basta con el asistente de tu paquete ofimático',
        description:
          'Si tus documentos ya están en Microsoft 365 o Google Workspace, mira primero sus asistentes, Copilot en Microsoft, Gemini en Google. Según sus páginas oficiales (leídas el 20 de diciembre de 2026), solo muestran a cada uno los contenidos que tiene derecho a abrir. Si eso cubre tu necesidad, te lo digo en la primera opinión.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: decidir en lugar de una persona',
        description:
          'El asistente encuentra lo que dicen tus documentos. No decide una sanción, una adenda al contrato o un gesto comercial, y no sustituye a un asesoramiento jurídico o médico: una persona cualificada mantiene el control.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: las urgencias y la intervención in situ',
        description:
          'Trabajo únicamente a distancia, primero por correo y después por teléfono. No hago reparaciones en la misma hora.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo va',
    title: 'Cinco pasos, de tus documentos a la primera respuesta correcta',
    intro: 'Puedes parar después de cada paso. Tus documentos siguen guardados donde están durante todo el proyecto.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me dices qué documentos, dónde están guardados y qué preguntas se repiten. Te respondo por correo: el asistente de tu paquete ofimático, un asistente a medida, y por dónde empezar.',
      },
      {
        label: 'Selección',
        title: 'Lo que lee el asistente, y quién puede leerlo',
        description:
          'Elegimos juntos las carpetas que hay que leer, las versiones que hay que apartar y quién tiene derecho a ver qué. También me envías preguntas reales, con la respuesta correcta.',
      },
      {
        label: 'Presupuesto',
        title: 'Un presupuesto por opciones',
        description:
          'Los documentos por los que empezar, las fuentes que pueden esperar, lo que sería un extra: cada línea tiene su precio, y tú eliges.',
      },
      {
        label: 'Prueba',
        title: 'Probado con tus preguntas reales',
        description:
          'El asistente responde primero a unas pocas personas. Comparamos sus respuestas con las correctas, y corregimos lo que falta antes de abrirlo a todos.',
      },
      {
        label: 'En servicio',
        title: 'Todo el equipo, y después el informe',
        description: 'Cada empleado se conecta con su cuenta, y recibes un informe escrito de lo que se ha hecho.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede crear un asistente IA que responda a las preguntas de mis empleados a partir de nuestros documentos internos?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, crea asistentes de IA a medida para pymes y autónomos, a distancia, en toda Francia. El asistente responde a tus empleados a partir de tus procedimientos, fichas técnicas, contratos tipo o base de conocimiento, cita el documento y el pasaje usados, respeta los permisos de cada uno y dice cuándo no sabe. Estoy formado en inteligencia artificial y datos en Epitech (MSc Pro, 2022-2025) y desarrollo chats de IA en producción para PrePeers desde abril de 2026. La primera opinión es gratuita, en 48${NBSP}h, por correo, y un asistente cuesta desde 2.500${NBSP}€, con presupuesto por opciones. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿Cómo encuentra el asistente la respuesta, y puede inventarla?',
        answer:
          'Tus documentos se dividen en pasajes y se guardan en un índice de búsqueda. Ante cada pregunta, el asistente busca primero los pasajes que la responden, entre los que la persona tiene derecho a leer, y después redacta su respuesta solo a partir de esos pasajes, citándolos. Es lo que se llama RAG (generación aumentada por recuperación). Según las preguntas y respuestas de la CNIL, la autoridad francesa de protección de datos, sobre la IA generativa (publicadas el 18 de julio de 2024, leídas el 20 de diciembre de 2026), estos sistemas pueden producir resultados inexactos que, sin embargo, parecen plausibles. El riesgo nunca llega a cero: por eso el asistente dice «no lo sé» cuando nada encaja, cita siempre su fuente, y lo probamos con tus preguntas reales antes de abrirlo.',
      },
      {
        question: '¿Adónde van nuestros documentos, y sirven para entrenar a la IA?',
        answer:
          'Los documentos y su índice se guardan en un servidor en Francia o en Europa. Ante cada pregunta, solo los pasajes útiles se envían al modelo de IA, a través de la oferta API del proveedor, en una cuenta a tu nombre. Según sus páginas oficiales, leídas el 20 de diciembre de 2026: OpenAI no entrena sus modelos con los datos de su API por defecto, y puede conservarlos hasta 30 días para detectar abusos; Anthropic no usa por defecto los intercambios de su API y de sus planes profesionales para entrenar sus modelos; en Mistral AI, los datos se alojan en la Unión Europea por defecto, y su uso para mejorar los modelos se desactiva en la consola de administración. Para documentos sensibles, la CNIL aconseja más bien un despliegue «en local»: algunas partes pueden funcionar entonces en un servidor que tú controlas.',
      },
      {
        question: '¿Y el RGPD?',
        answer:
          'Según las preguntas y respuestas de la CNIL sobre la IA generativa (leídas el 20 de diciembre de 2026), la empresa que conecta un sistema de IA a su propia base de documentos también es responsable de ese tratamiento en cuanto esos documentos contienen datos personales, y el recurso a una infraestructura externa debe estar cubierto por un contrato de encargo del tratamiento. En la práctica, dejamos fuera del asistente lo que no tiene nada que hacer allí (expedientes del personal, datos de salud), y te doy la lista de los servicios externos utilizados. No soy jurista: para un caso concreto, consulta a un asesor.',
      },
      {
        question: 'Cuando cambia un procedimiento, ¿hay que rehacerlo todo?',
        answer:
          'No. Modificas el documento donde está guardado, como siempre. El asistente vuelve a leer por sí solo los documentos añadidos, modificados o borrados, y la versión antigua deja de usarse en las respuestas. Lo que hay que mantener es la costumbre de guardar la versión correcta en el sitio correcto: el asistente no puede saber que un procedimiento está caducado si nadie lo ha retirado.',
      },
      {
        question: '¿No bastan Copilot o Gemini?',
        answer:
          'A veces sí, y te lo digo en la primera opinión. Según Microsoft (página leída el 20 de diciembre de 2026), Copilot solo muestra a cada persona los contenidos que tiene al menos permiso para ver, y las preguntas, las respuestas y los datos leídos no se usan para entrenar los modelos de base. Según Google, Gemini solo busca en Workspace los contenidos a los que la persona tiene acceso, y Workspace no usa tus datos para entrenar sus modelos sin tu permiso. Lo hecho a medida se justifica cuando tus documentos están en otro sitio (carpeta compartida, programa de gestión, base de conocimiento), cuando el asistente debe seguir tus propias reglas, o cuando quieres elegir el modelo y el alojamiento.',
      },
      {
        question: '¿Cuánto cuesta después, y qué es nuestro?',
        answer: `El asistente se paga una sola vez. Después, si quieres, el mantenimiento cuesta de 100 a 300${NBSP}€ al mes: alojamiento, actualizaciones cuando cambia un modelo de IA, revisión de las preguntas sin respuesta, correcciones. El uso del modelo se paga aparte, directamente al proveedor, según el número de preguntas. La cuenta con el proveedor y el código están a tu nombre, con un informe escrito: puedes cambiar de desarrollador cuando quieras, yo incluido.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Lo que la IA a medida puede hacer con tus datos, los límites del no-code, software del mercado o a medida, las ayudas que existen de verdad: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Dime qué preguntas se hacen tus empleados',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo. Después un presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    button: 'Pedir una primera opinión',
  },
  mobileContactBar: {
    text: '¿Un asistente IA con tus documentos?',
    buttonLabel: 'Pedir una primera opinión',
  },
}
