import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  BUSINESS_AI_ASSISTANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  BUSINESS_AI_ASSISTANT_PAGE_PROJECT_SLUG,
  BUSINESS_AI_ASSISTANT_PAGE_RELATED_ARTICLE_SLUGS,
  BUSINESS_AI_ASSISTANT_PAGE_SCREENSHOT_URL,
  BUSINESS_AI_ASSISTANT_PAGE_UPDATED_AT,
  CHATGPT_BUSINESS_DATA_SOURCE,
  CLAUDE_DATA_LOCATION_SOURCE,
  CNIL_GENERATIVE_AI_SOURCE,
  GOOGLE_WORKSPACE_DATA_REGIONS_SOURCE,
  MICROSOFT_COPILOT_DATA_SOURCE,
  MISTRAL_DATA_LOCATION_SOURCE,
} from '~/core/constants/tools/businessAiAssistant/pageShared'
import { NBSP } from '~/core/constants/typography'

/** Spanish content of the "which AI for my business" page (French market). */
export const BUSINESS_AI_ASSISTANT_PAGE_CONTENT_ES: DibodevSoftwareToolPageContent = {
  meta: {
    title: '¿Qué IA para mi empresa en 2027? Test gratis y precios',
    description: `¿Qué IA para una pequeña empresa? ChatGPT, Copilot, Gemini, Claude o Mistral, desde 6,80${NBSP}€ sin IVA al mes: test gratis de Léo Guillaume (Dibodev).`,
    inLanguage: 'es',
    schemaAbout:
      'Elección de un asistente de IA para una pequeña empresa (ChatGPT, Microsoft Copilot, Gemini, Claude, Mistral Vibe, antes Le Chat)',
  },
  breadcrumbLabel: 'Qué IA para mi empresa',
  shareImage: {
    titleLines: ['¿Qué IA para', 'mi empresa?'],
    highlight: 'mi empresa',
    subtitle: 'Siete preguntas y los precios de ChatGPT, Copilot, Gemini, Claude y Mistral',
    badge: 'Test gratuito, en 2 minutos',
    icon: 'sparkles',
    alt: '¿Qué IA para mi empresa? Test gratuito de 7 preguntas y precios de ChatGPT, Copilot, Gemini, Claude y Mistral, en dibodev.fr',
  },
  hero: {
    titleBefore: '¿Qué IA para ',
    titleHighlight: 'mi empresa',
    titleAfter: ': ChatGPT, Copilot, Gemini, Claude o Mistral?',
    description:
      'Soy Léo Guillaume, desarrollador freelance cerca de Rennes, Francia, y he diseñado este test para los dueños de pequeñas empresas. Siete preguntas sobre lo que quieres confiar a la IA, tus herramientas y tus datos: el test te dice qué asistente mirar primero, cuánto prever y si basta con una suscripción. Muchas veces basta. Si no, hay que conectar la IA con tus programas, y también verás cuánto cuesta.',
    reassurances: ['2 minutos', 'Sin registro ni e-mail', 'Resultado inmediato'],
    authorIntro: 'Test diseñado por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia, formado en inteligencia artificial y datos en Epitech (MSc Pro, 2022-2025). Desde abril de 2026 desarrollo chats de IA en producción para PrePeers, startup de orientación académica.',
    updatedAt: BUSINESS_AI_ASSISTANT_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'suscripciones',
    eyebrow: 'Precios públicos, diciembre de 2026',
    title: 'ChatGPT, Copilot, Gemini, Claude, Mistral: los planes y sus precios',
    intro:
      'Las tarifas que cada editor muestra en su propia web para Francia, por persona y al mes. Cuidado al comparar: Microsoft y Google muestran precios sin IVA, Mistral y Claude Pro con IVA, y OpenAI no lo precisa.',
    productColumnLabel: 'Plan',
    coverageColumnLabel: 'Qué incluye y adónde van los datos',
    priceColumnLabel: 'Precio público',
    products: [
      {
        name: 'ChatGPT Plus (OpenAI)',
        coverage:
          'Para una persona: textos, imágenes, investigación en profundidad, tareas programadas, ayuda en Excel, Word, PowerPoint y Google Sheets. Tus conversaciones pueden servir para entrenar los modelos, salvo que lo rechaces',
        price: `23${NBSP}€ al mes`,
        priceCondition: `Sin compromiso anual indicado; no precisa si lleva IVA; también hay una versión gratuita y el plan Go a 8${NBSP}€, que puede contener anuncios`,
      },
      {
        name: 'ChatGPT Business (OpenAI)',
        coverage:
          'De 1 a 200 personas: espacio común, facturación y administración reunidas, conexión con Google Workspace, Microsoft 365 y Slack. Sin entrenamiento con tus datos por defecto. Región de almacenamiento a elegir al crear el espacio, donde se ofrece la opción, con una copia guardada un tiempo en Estados Unidos',
        price: `21 o 26${NBSP}€ al mes`,
        priceCondition: `Puesto Standard: 21${NBSP}€ con pago anual, 26${NBSP}€ con pago mensual; puesto Premium 105 o 130${NBSP}€; no precisa si lleva IVA`,
      },
      {
        name: 'Microsoft 365 Copilot Business',
        coverage:
          'La IA dentro de Word, Excel, PowerPoint, Outlook y Teams, a partir de tus archivos y correos. Se añade a tus aplicaciones Microsoft 365, que no están incluidas. En la Unión Europea, los intercambios se quedan en la zona europea de Microsoft',
        price: `18,20 o 21,84${NBSP}€ sin IVA al mes`,
        priceCondition: `18,20${NBSP}€ sin IVA con pago anual, 21,84${NBSP}€ sin IVA mes a mes; algunas funciones avanzadas se facturan aparte, según el uso`,
      },
      {
        name: 'Microsoft 365 Business Standard con Copilot',
        coverage:
          'Word, Excel, PowerPoint, Outlook, Teams y el correo profesional, con Copilot ya incluido, hasta 300 personas. Las mismas reglas sobre los datos que Copilot Business',
        price: `20,36 o 24,43${NBSP}€ sin IVA al mes`,
        priceCondition: `20,36${NBSP}€ sin IVA con pago anual, 24,43${NBSP}€ sin IVA mes a mes; un mes de prueba gratis con tarjeta; algunas funciones avanzadas se facturan aparte, según el uso`,
      },
      {
        name: 'Google Workspace con Gemini',
        coverage:
          'Starter: Gemini en Gmail y como chat. Standard: Gemini también en Docs, Sheets, Slides, Drive y Meet. Correo profesional incluido. Sin entrenamiento con tus datos sin tu permiso. Almacenamiento en la Unión Europea a elegir desde el plan Standard',
        price: `6,80 o 13,60${NBSP}€ sin IVA al mes`,
        priceCondition: `Starter 6,80${NBSP}€, Standard 13,60${NBSP}€ sin IVA con un compromiso de un año; 8,10 y 16,20${NBSP}€ sin compromiso; 14 días de prueba; no se cuentan los descuentos de lanzamiento para nuevos clientes`,
      },
      {
        name: 'Claude Pro (Anthropic)',
        coverage:
          'Para una persona: textos, documentos, tablas y presentaciones, proyectos, investigación, ayuda en Microsoft 365, Outlook y Google Workspace (beta). Tus conversaciones pueden servir para entrenar los modelos, salvo que lo rechaces',
        price: `18 o 21,60${NBSP}€ con IVA al mes`,
        priceCondition: `18${NBSP}€ con IVA al mes con pago anual (216${NBSP}€ por adelantado), 21,60${NBSP}€ con IVA mes a mes; también hay una versión gratuita`,
      },
      {
        name: 'Claude Team (Anthropic)',
        coverage:
          'De 2 a 150 personas: todo Claude Pro, administración y facturación reunidas, conexión con Microsoft 365, Google Drive, Gmail y Slack. Sin entrenamiento con tus datos por defecto. Datos guardados en Estados Unidos',
        price: `20 o 25${NBSP}$ sin IVA al mes`,
        priceCondition: `Puesto Standard: 20${NBSP}$ sin IVA con pago anual, 25${NBSP}$ mes a mes; tarifa publicada en dólares, el precio en euros aparece al suscribirse`,
      },
      {
        name: 'Mistral Vibe Pro (antes Le Chat)',
        coverage:
          'Para una persona: chat, búsqueda en la web, documentos, tablas, presentaciones y más de 100 conectores. Datos alojados en la Unión Europea por defecto. El entrenamiento de los modelos se desactiva en los ajustes',
        price: `17,99${NBSP}€ con IVA al mes`,
        priceCondition: 'Precio mensual para Francia; también hay una versión gratuita',
      },
      {
        name: 'Mistral Vibe Team (antes Le Chat)',
        coverage: `Para un equipo: espacio de trabajo común, límites más altos, hasta 30${NBSP}GB por persona, exportación de los datos. Datos alojados en la Unión Europea por defecto. El entrenamiento de los modelos se desactiva en los ajustes`,
        price: `29,99${NBSP}€ con IVA al mes`,
        priceCondition: 'Precio mensual por persona, para Francia; plan Enterprise bajo presupuesto',
      },
    ],
    calloutEmphasizedIntro: 'Antes de pagar para todo el equipo:',
    calloutText:
      'prueba con una o dos personas durante dos semanas, con tres tareas reales de tu empresa. Un presupuesto que redactar, un documento largo que resumir, una tabla que analizar. Si el tiempo ganado se nota, abre las demás cuentas. Si no, déjalo ahí.',
    calloutFootnote:
      'Tarifas consultadas el 27 de diciembre de 2026 en las páginas de los editores. Estos planes cambian a menudo: comprueba el precio en su web antes de suscribirte. Lista no exhaustiva.',
  },
  rules: {
    anchorId: 'datos',
    eyebrow: 'Tus datos',
    title: '¿Adónde van los datos que das a la IA?',
    intro:
      'Es la pregunta que hay que hacerse antes que la del precio. Esto es lo que cada editor escribe sobre sus planes para empresas, y lo que aconseja la CNIL, la autoridad francesa de protección de datos.',
    facts: [
      {
        contextLabel: 'ChatGPT Business',
        title: 'Una región de almacenamiento a elegir, y una copia en Estados Unidos',
        text: 'Donde se ofrece la opción, eliges la región de almacenamiento al crear el espacio. Después ya no puedes cambiarla. Esa elección no dice dónde se procesan las peticiones. Y si eliges una región fuera de Estados Unidos, allí se guarda de todos modos una copia de cada pregunta y de cada respuesta durante un tiempo limitado, por seguridad.',
        sourceName: CHATGPT_BUSINESS_DATA_SOURCE.name,
        sourceUrl: CHATGPT_BUSINESS_DATA_SOURCE.url,
      },
      {
        contextLabel: 'Microsoft Copilot',
        title: 'Los intercambios de la Unión Europea se quedan en ella',
        text: 'Microsoft escribe que el tráfico de los usuarios de la Unión Europea se queda en su zona europea de datos, y que tus preguntas no entrenan los modelos. Copilot también puede usar los modelos de Anthropic. En ese caso, tu administrador puede elegir los que están alojados en la Unión.',
        sourceName: MICROSOFT_COPILOT_DATA_SOURCE.name,
        sourceUrl: MICROSOFT_COPILOT_DATA_SOURCE.url,
      },
      {
        contextLabel: 'Gemini en Google Workspace',
        title: 'Almacenamiento en Europa a elegir desde el plan Standard',
        text: 'Con Business Standard o Business Plus, el administrador puede pedir que los datos se guarden en la Unión Europea. Las preguntas a Gemini y sus respuestas están cubiertas. El plan Starter no está en la lista. Que el tratamiento también se quede en Europa depende de la edición.',
        sourceName: GOOGLE_WORKSPACE_DATA_REGIONS_SOURCE.name,
        sourceUrl: GOOGLE_WORKSPACE_DATA_REGIONS_SOURCE.url,
      },
      {
        contextLabel: 'Claude',
        title: 'Datos guardados en Estados Unidos',
        text: 'Para sus planes de empresa, Anthropic escribe que los datos se guardan en Estados Unidos, y que las peticiones pueden procesarse en Estados Unidos, Europa, Asia o Australia. Si tus datos tienen que quedarse en Europa, resuelve este punto antes de suscribirte.',
        sourceName: CLAUDE_DATA_LOCATION_SOURCE.name,
        sourceUrl: CLAUDE_DATA_LOCATION_SOURCE.url,
      },
      {
        contextLabel: 'Mistral',
        title: 'Alojamiento en la Unión Europea por defecto',
        text: 'Mistral, editor francés, aloja tus datos en la Unión Europea por defecto. Según la función utilizada, pueden salir de ella durante un tiempo, hacia los países que indica el editor. Los clientes del plan Enterprise pueden desactivar algunas de esas funciones.',
        sourceName: MISTRAL_DATA_LOCATION_SOURCE.name,
        sourceUrl: MISTRAL_DATA_LOCATION_SOURCE.url,
      },
      {
        contextLabel: 'Consejos de la CNIL',
        title: 'Una lista escrita de lo permitido y lo prohibido',
        text: 'La CNIL aconseja partir de una necesidad concreta, escribir la lista de los usos permitidos y prohibidos (por ejemplo, no dar datos personales a la IA), comprobar si el editor puede reutilizar lo que le das, y formar a las personas que la usan. Recuerda que una respuesta falsa puede parecer verdadera.',
        sourceName: CNIL_GENERATIVE_AI_SOURCE.name,
        sourceUrl: CNIL_GENERATIVE_AI_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'En todos los casos:',
    calloutText: `la IA prepara, una persona revisa. Un presupuesto, un correo a un cliente, una cifra: nada sale sin que un humano lo haya comprobado. Vale para una suscripción de 20${NBSP}€ y para una herramienta a medida.`,
  },
  comparison: {
    eyebrow: 'Las tres opciones',
    title: '¿Suscripción, complemento o herramienta a medida?',
    intro:
      'Cada una tiene su lugar, y la mayoría de las pequeñas empresas pueden empezar por la primera. Esta tabla muestra lo que ganas y lo que aceptas con cada una.',
    criterionLabel: 'Criterio',
    columns: ['Una suscripción', 'Una suscripción + un complemento', 'Una herramienta a medida'],
    rows: [
      {
        label: 'Precio',
        cells: [
          { state: 'yes', text: `Desde 6,80${NBSP}€ sin IVA por persona y al mes, según el asistente y el plan` },
          { state: 'partial', text: `Tu suscripción, más 2500 a 7000${NBSP}€ una sola vez` },
          {
            state: 'partial',
            text: `5000 a 15${NBSP}000${NBSP}€ una sola vez, más 100 a 300${NBSP}€ al mes de mantenimiento`,
          },
        ],
      },
      {
        label: 'Escribir, resumir, traducir, analizar una tabla',
        cells: [
          { state: 'yes', text: 'Es lo que mejor hace, desde el primer día' },
          { state: 'yes', text: 'Se queda en tu suscripción' },
          { state: 'partial', text: 'Solo para las tareas previstas; conserva una suscripción para lo demás' },
        ],
      },
      {
        label: 'Leer y rellenar tus programas: facturación, fichero de clientes, agenda',
        cells: [
          { state: 'partial', text: 'Con los programas que conoce el editor; si no, hay que copiar y pegar' },
          { state: 'yes', text: 'El complemento conecta la IA con el programa que usas' },
          { state: 'yes', text: 'Todos tus programas, con tus reglas' },
        ],
      },
      {
        label: 'Responder a partir de tus documentos',
        cells: [
          { state: 'partial', text: 'Sí con los archivos que le das o conectas' },
          { state: 'yes', text: 'Con la carpeta conectada por el complemento' },
          { state: 'yes', text: 'Con la fuente citada y los permisos de cada persona' },
        ],
      },
      {
        label: 'Puesta en marcha',
        cells: [
          { state: 'yes', text: 'El mismo día' },
          { state: 'partial', text: '2 a 6 semanas' },
          { state: 'partial', text: '5 a 20 semanas, por etapas' },
        ],
      },
      {
        label: 'Tus datos',
        cells: [
          { state: 'partial', text: 'En el editor, según sus reglas y los ajustes que elijas' },
          { state: 'partial', text: 'Entre tu programa y el editor de la IA, con un acceso limitado a lo necesario' },
          {
            state: 'partial',
            text: 'La herramienta y su código son tuyos; el editor de la IA recibe lo que la herramienta le envía',
          },
        ],
      },
    ],
    rowsShownOnSmallScreens: BUSINESS_AI_ASSISTANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: BUSINESS_AI_ASSISTANT_PAGE_PROJECT_SLUG,
    screenshotUrl: BUSINESS_AI_ASSISTANT_PAGE_SCREENSHOT_URL,
    showBrowserFrame: true,
    eyebrow: 'Ya realizado',
    title: 'Una IA que trabaja sola, con salvaguardas',
    description:
      'NightForge es una aplicación que creé para mis propios proyectos. Hace trabajar a dos asistentes de IA, Claude Code y Cursor, en mis ordenadores durante la noche, a partir de una lista de tareas, y se controla desde un teléfono. Es una herramienta de desarrollador, no de oficina. Pero la regla es la misma en una empresa: tareas claras, un botón de parada y una persona que lo revisa todo por la mañana.',
    highlights: [
      'Una lista de tareas preparada de antemano, proyecto por proyecto',
      'Parada de emergencia, y parada automática tras varios fallos',
      'Cada cambio revisado por una persona',
    ],
    linkLabel: 'Ver el proyecto NightForge',
    imageAlt: 'Panel de control de NightForge, la aplicación que hace trabajar a asistentes de IA por la noche',
    browserBarCaption: 'NightForge · panel de control',
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Qué IA para una pequeña empresa: tus preguntas',
    questions: [
      {
        question: '¿Qué IA elegir para una pequeña empresa?',
        answer:
          'Parte de tus herramientas. Si trabajas con Word, Excel y Outlook, mira primero Microsoft Copilot. Si usas Gmail y Google Docs, Gemini ya está incluido en Google Workspace. Si no usas ninguno de los dos, prueba la versión gratuita de ChatGPT, Claude o Mistral. Si tus datos tienen que quedarse en Europa, empieza por Mistral, que los aloja en la Unión Europea por defecto, o por Copilot. Ninguno es el mejor para todo el mundo.',
      },
      {
        question: '¿Cuánto cuesta una IA para una empresa?',
        answer: `De 6,80 a unos 30${NBSP}€ por persona y al mes para los planes habituales. Google Workspace con Gemini empieza en 6,80${NBSP}€ sin IVA, Microsoft 365 Copilot Business cuesta 18,20${NBSP}€ sin IVA, Claude Pro 18${NBSP}€ con IVA, ChatGPT Business 21${NBSP}€ y Mistral Vibe Team 29,99${NBSP}€ con IVA (tarifas consultadas el 27 de diciembre de 2026, a menudo con un compromiso de un año). Conectar la IA con un programa cuesta de 2500 a 7000${NBSP}€ una sola vez, una herramienta a medida de 5000 a 15${NBSP}000${NBSP}€, y luego 100 a 300${NBSP}€ al mes de mantenimiento.`,
      },
      {
        question: '¿ChatGPT o Copilot: cuál elegir para mi empresa?',
        answer: `Copilot trabaja dentro de Word, Excel, Outlook y Teams, con tus archivos y tus correos: es más sencillo si pasas ahí el día. ChatGPT se abre aparte, y el plan Business también se conecta con Microsoft 365 y Google Workspace: es más sencillo si no tienes la suite de Microsoft. Copilot Business cuesta 18,20${NBSP}€ sin IVA al mes con pago anual, sin las aplicaciones de Microsoft 365. ChatGPT Business cuesta 21${NBSP}€ al mes con pago anual.`,
      },
      {
        question: '¿Existe una IA gratuita para empresas?',
        answer:
          'Sí, para probar. ChatGPT, Claude y Mistral Vibe tienen una versión gratuita, con límites de uso. Antes de poner información de la empresa, abre los ajustes: con estos tres editores, tus conversaciones pueden servir para entrenar los modelos, y puedes rechazarlo. Para un uso diario en equipo, elige un plan pensado para empresas.',
      },
      {
        question: '¿Qué IA guarda mis datos en Europa?',
        answer:
          'Mistral aloja los datos en la Unión Europea por defecto, con transferencias temporales posibles según la función. Microsoft escribe que los intercambios de Copilot de la Unión se quedan en su zona europea. Google permite elegir un almacenamiento en la Unión desde Business Standard. ChatGPT Business ofrece una región de almacenamiento, pero guarda una copia un tiempo en Estados Unidos. Claude guarda los datos en Estados Unidos.',
      },
      {
        question: '¿Puedo dar datos de clientes a ChatGPT o a otra IA?',
        answer:
          'Con prudencia. La CNIL, la autoridad francesa de protección de datos, aconseja escribir lo que está permitido y lo que está prohibido, y pone como ejemplo de uso prohibido dar datos personales a la IA. En la práctica, quita los nombres, las direcciones y los números cuando no sirvan de nada, y no uses una cuenta personal. Para datos de salud o un expediente jurídico, consulta a tu asesor antes de empezar.',
      },
      {
        question: '¿Basta con una suscripción o hace falta algo a medida?',
        answer:
          'Para escribir, resumir, traducir o analizar un archivo, basta con una suscripción. Lo hecho a medida es útil cuando alguien pasa el tiempo copiando información entre la IA y tus programas, o cuando las respuestas tienen que seguir tus propias reglas. Empieza siempre por la suscripción: al cabo de unas semanas, sabrás qué tarea merece la pena conectar.',
      },
      {
        question: '¿Puede la IA leer mi programa de facturación o mi fichero de clientes?',
        answer: `Sí, si tu programa lo permite. ChatGPT Business, Claude Team, Copilot y Mistral tienen conectores listos para herramientas conocidas. Si el tuyo no está, creo un complemento que conecta la IA con tu programa, primero solo en lectura. Calcula de 2500 a 7000${NBSP}€ una sola vez, además de tu suscripción.`,
      },
      {
        question: '¿Hay que formar a los empleados en el uso de la IA?',
        answer:
          'Sí. El reglamento europeo sobre la IA pide a las empresas que la usan que tomen medidas para que su personal sepa utilizarla. La Comisión Europea precisa que también vale para una empresa cuyos empleados escriben textos con ChatGPT: deben conocer los riesgos, como las respuestas inventadas. No se exige ningún certificado, basta con guardar por escrito lo que has hecho.',
      },
      {
        question: '¿Conviene contratar varias IA a la vez?',
        answer:
          'Rara vez. Prueba dos durante dos semanas con las mismas tareas, quédate con la que el equipo abre de verdad y deja la otra. Elige primero un plan mensual: cuesta un poco más, pero puedes irte. Pasa al anual cuando ya tengas la costumbre.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para seguir leyendo',
    slugs: BUSINESS_AI_ASSISTANT_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: '¿Dudas sobre la IA adecuada para tu empresa?',
    description: `Cuéntame en unas líneas qué quieres confiarle y qué programas usas. Te respondo en 24${NBSP}h, y si te basta con una suscripción, te lo digo.`,
    button: 'Hablar de mi proyecto',
  },
}
