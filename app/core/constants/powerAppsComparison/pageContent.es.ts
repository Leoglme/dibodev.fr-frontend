import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 29 December 2026 on the official pages of Microsoft (see `POWER_APPS_COMPARISON_OFFICIAL_SOURCES`, which also details the licence calculation); the price of an app in Power Apps comes from the freelance Power Apps developer page, the other prices of Dibodev from the custom business software, software integration and maintenance pages.
/** Spanish content of the Power Apps or custom web app comparison page. */
export const POWER_APPS_COMPARISON_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Power Apps o aplicación web a medida: ¿qué elegir?',
    description:
      '¿Tu Excel compartido pesa demasiado? Cuándo basta Power Apps, cuánto cuestan sus licencias y cuándo conviene una aplicación a medida. Primera opinión gratis.',
    serviceName: 'Aplicación de Power Apps o aplicación web a medida para reemplazar un archivo de Excel compartido',
  },
  breadcrumbLabel: 'Power Apps o a medida',
  shareImage: {
    titleLines: ['¿Power Apps o a medida', 'para reemplazar tu Excel?'],
    highlight: '¿Power Apps o a medida',
    subtitle: 'Precio de las licencias, límites y cuándo basta Power Apps',
    badge: 'Primera opinión gratis en 48 h',
    alt: 'Power Apps o aplicación web a medida para reemplazar un archivo de Excel compartido: ¿qué elegir? La comparación de Léo Guillaume, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Power Apps o ',
    titleHighlight1: 'aplicación web a medida',
    titlePart2: '?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Tu archivo de Excel compartido pesa demasiado y te aconsejan Power Apps, la herramienta de Microsoft para crear aplicaciones. Suele ser una buena elección para un seguimiento sencillo, y a veces basta con un Excel mejor organizado.\n\nPuedo hacer cualquiera de las dos, así que te diré con franqueza cuál elegir. Primera opinión gratuita en 48${NBSP}h, por correo. Calcula de 1.500 a 5.000${NBSP}€ sin IVA para una aplicación de Power Apps y de 5.000 a 15.000${NBSP}€ sin IVA para una aplicación web a medida.`,
    ctaText: 'Describir nuestro Excel',
    secondaryCtaText: 'Ver la comparación',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Te digo si basta con Power Apps',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  comparison: {
    eyebrow: 'Comparación',
    title: 'Excel compartido, Power Apps o a medida, punto por punto',
    intro:
      'Ninguna de las tres opciones es la buena para todo el mundo. Los datos sobre Excel y Power Apps vienen de las páginas oficiales de Microsoft, leídas el 29 de diciembre de 2026.',
    criterionLabel: 'Criterio',
    columns: ['Archivo de Excel compartido', 'Power Apps', 'Aplicación web a medida'],
    highlightedColumn: -1,
    rows: [
      {
        label: 'Pensado para',
        cells: [
          { state: 'yes', text: 'Un solo equipo, un archivo sencillo, pocas reglas.' },
          {
            state: 'yes',
            text: `Un formulario o un seguimiento sencillo, datos que ya están en Microsoft${NBSP}365, un compañero que se ocupe de la aplicación.`,
          },
          {
            state: 'yes',
            text: 'Muchas reglas de negocio, muchos usuarios o personas ajenas a la empresa.',
          },
        ],
      },
      {
        label: 'Precio al empezar',
        cells: [
          { state: 'yes', text: 'Ninguno: el archivo y Excel ya están ahí.' },
          {
            state: 'partial',
            text: `Nada si la construye un compañero. Si la hago yo, de 1.500 a 5.000${NBSP}€ sin IVA, que se pagan una sola vez.`,
          },
          { state: 'no', text: `De 5.000 a 15.000${NBSP}€ sin IVA, que se pagan una sola vez.` },
        ],
      },
      {
        label: 'Precio por usuario',
        cells: [
          { state: 'yes', text: `Nada aparte de la suscripción a Microsoft${NBSP}365 de cada persona.` },
          {
            state: 'partial',
            text: `Nada adicional para un uso sencillo. Si no, 17,30${NBSP}€ sin IVA por persona y mes en Francia (licencia Premium).`,
          },
          {
            state: 'yes',
            text: `Ninguno. El mantenimiento cuesta de 100 a 300${NBSP}€ sin IVA al mes para toda la herramienta, si lo quieres.`,
          },
        ],
      },
      {
        label: 'Puesta en marcha',
        cells: [
          { state: 'yes', text: 'Inmediata, el archivo ya existe.' },
          { state: 'yes', text: 'Rápida para una aplicación sencilla.' },
          {
            state: 'partial',
            text: 'Más larga: hay que construirla. El plazo está escrito en el presupuesto.',
          },
        ],
      },
      {
        label: 'Muchas filas',
        cells: [
          {
            state: 'partial',
            text: 'Algo más de un millón de filas por hoja como máximo, pero cada uno abre el archivo entero.',
          },
          {
            state: 'partial',
            text: 'Sí, si están en una lista de SharePoint o en Dataverse, la base de datos de Microsoft.',
          },
          { state: 'yes', text: 'Sí: la pantalla solo muestra las filas que necesitas.' },
        ],
      },
      {
        label: 'Varias personas a la vez',
        cells: [
          {
            state: 'yes',
            text: `Sí, si el archivo está en OneDrive o SharePoint y todos lo abren con el Excel de Microsoft${NBSP}365 o en el navegador.`,
          },
          {
            state: 'yes',
            text: 'Sí con SharePoint o Dataverse. Microsoft lo desaconseja cuando los datos se quedan en un archivo de Excel.',
          },
          { state: 'yes', text: 'Sí, con el historial de cada cambio.' },
        ],
      },
      {
        label: 'Permisos por persona',
        cells: [
          {
            state: 'partial',
            text: 'Ver o modificar, para todo el archivo. Proteger una hoja no es una medida de seguridad, según Microsoft.',
          },
          {
            state: 'partial',
            text: 'Sí con Dataverse. Con SharePoint, los permisos fila por fila son posibles, pero Microsoft no los recomienda. Con un archivo de Excel, hay que compartirlo entero.',
          },
          { state: 'yes', text: 'Cada uno ve y modifica solo lo que le corresponde.' },
        ],
      },
      {
        label: 'Archivo exportado de SAP o de otro programa',
        cells: [
          {
            state: 'partial',
            text: 'Hay que pegarlo con cada exportación, o recargarlo con Power Query, la herramienta de importación de Excel.',
          },
          {
            state: 'partial',
            text: 'Sí. Sin licencia adicional para una exportación de Excel guardada en OneDrive o SharePoint; con una licencia de pago para importarla en Dataverse o usar el conector de SAP.',
          },
          {
            state: 'yes',
            text: 'Sí: el archivo se sube, se comprueba y se importa. No se escribe nada en SAP.',
          },
        ],
      },
      {
        label: 'Personas ajenas a la empresa',
        cells: [
          { state: 'partial', text: 'Sí, con un enlace, si tu empresa lo permite. Ven todo el archivo.' },
          {
            state: 'partial',
            text: 'Sí, como invitadas. Cada una necesita una licencia: la pagas tú o, a veces, ya se la da su propia empresa.',
          },
          { state: 'yes', text: 'Sí, una cuenta para cada una, sin licencia de Microsoft.' },
        ],
      },
      {
        label: 'Quién lo modifica después',
        cells: [
          { state: 'yes', text: 'Un compañero que se maneje bien con Excel.' },
          { state: 'yes', text: 'Un compañero formado en Power Apps, o un proveedor.' },
          { state: 'partial', text: 'Un desarrollador, yo u otro: el código es tuyo.' },
        ],
      },
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Lo que cuesta de verdad',
    title: 'El precio de las licencias junto al precio a medida',
    intro: `En tres años, las licencias Power Apps Premium suman 6.228${NBSP}€ sin IVA para 10 personas, 12.456${NBSP}€ para 20 y 31.140${NBSP}€ para 50, al precio público en Francia. Una aplicación a medida no se paga por persona: de 5.000 a 15.000${NBSP}€ sin IVA, una sola vez, y después de 100 a 300${NBSP}€ al mes si quieres el mantenimiento. Con estas licencias, y si un compañero construye la aplicación, Power Apps sale más barato para 10 personas, es comparable para 20, y la aplicación a medida sale más barata para 50.`,
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices qué hace el archivo, cuántas personas lo usan y qué suscripción a Microsoft${NBSP}365 tiene tu empresa. En 48${NBSP}h te digo por correo cuál de las tres opciones elegiría yo, y por qué. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Aplicación de Power Apps',
        price: `De 1.500 a 5.000${NBSP}€ sin IVA`,
        description:
          'La construyo en tu espacio de Microsoft, y ahí se queda. El precio depende del número de pantallas y de reglas. Se paga una sola vez, licencias de Microsoft aparte.',
        isHighlighted: false,
        link: { label: 'La oferta de desarrollador Power Apps', to: '/es/desarrollador-power-apps-freelance' },
      },
      {
        title: 'Aplicación web a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Tus pantallas, tus reglas, permisos por persona y la importación de tu archivo. El precio depende del número de pantallas y de reglas, y se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'Los precios de mercado del software a medida', to: '/es/precio-software-a-medida' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. No es obligatorio, y la aplicación sigue siendo tuya con o sin él.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      `Para las licencias he contado 17,30${NBSP}€ sin IVA por persona y mes, con pago anual (precio público en la web francesa de Microsoft, leída el 29 de diciembre de 2026). Para la aplicación a medida, su precio y 36 meses de mantenimiento.`,
      'Muchos usos sencillos no necesitan estas licencias. Y para una sola aplicación, Microsoft también ofrece un pago por uso (hace falta una suscripción de Azure; precio leído el mismo día): 10 dólares al mes por cada persona que la abre. En tres años son 7.200 dólares para 20 personas, y entonces Power Apps sale más barato; para 50 son 18.000 dólares, y las dos opciones son comparables.',
      `Las licencias no incluyen el trabajo: un compañero dedica tiempo a construir la aplicación y a ocuparse de ella, o sumas mi precio, de 1.500 a 5.000${NBSP}€ sin IVA. Si bastan los derechos ya incluidos en Microsoft${NBSP}365, no hay ninguna licencia que añadir.`,
      'Microsoft, Excel, SharePoint y Power Apps son marcas de Microsoft; SAP es una marca de SAP SE. Dibodev no es socio de estas empresas ni está afiliado a ellas.',
      `Precios sin IVA (20${NBSP}% en Francia). Trabajo a distancia, en toda Francia.`,
    ],
    ctaLabel: 'Describir nuestro Excel',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Ver mi propio archivo como aplicación web',
  },
  included: {
    anchorId: 'a-comprobar',
    eyebrow: 'Power Apps en la práctica',
    title: 'Seis puntos que comprobar antes de elegir Power Apps',
    intro:
      'Tu departamento de informática conoce la suscripción de la empresa: revisa estos puntos con él. Vienen de la documentación de Microsoft, leída el 29 de diciembre de 2026.',
    items: [
      {
        title: 'Lo que tu suscripción ya incluye',
        description: `La mayoría de los planes de Microsoft${NBSP}365 para empresas incluyen derechos de uso de Power Apps. Sirven para leer y modificar datos guardados en Microsoft${NBSP}365, como una lista de SharePoint.`,
      },
      {
        title: 'Lo que exige una licencia de pago',
        description:
          'Conectarse a SAP, SQL Server o Salesforce, o guardar los datos en Dataverse, la base de datos de Microsoft. Entonces hay que pagar por cada persona que abre la aplicación, incluso para una simple consulta.',
      },
      {
        title: 'Datos que se quedan en Excel',
        description: `Power Apps lee un archivo de Excel guardado en línea, de hasta 25${NBSP}MB. Nadie debe modificarlo a mano al mismo tiempo, y puede quedar bloqueado hasta seis minutos después del último uso.`,
      },
      {
        title: 'Miles de filas',
        description:
          'Cuando una búsqueda es sencilla, SharePoint y Dataverse la hacen en todas las filas. Si no, Power Apps solo mira las 500 primeras (un ajuste permite llegar a 10.000), y el resultado puede ser incompleto. Haz la prueba con tu archivo real, no con diez filas.',
      },
      {
        title: 'El teléfono, incluso sin conexión',
        description:
          'Una aplicación de Power Apps se abre en iPhone y en Android, dentro de la aplicación móvil de Microsoft. Incluso puede funcionar sin conexión, si sus datos están en Dataverse. Es un verdadero punto fuerte sobre el terreno.',
      },
      {
        title: 'El final de la suscripción',
        description:
          'La aplicación solo funciona dentro de Power Apps. Si las suscripciones de tu empresa caducan, Microsoft avisa a los administradores por correo, y después desactiva y elimina el espacio donde está. Sin licencia de pago, el espacio inicial también puede eliminarse cuando nadie lo usa durante cuatro meses, tras dos correos. Exporta tus datos antes.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Qué herramienta para cada caso',
    title: 'Cuándo basta Power Apps, y cuándo conviene algo a medida',
    intro:
      'Los dos primeros casos no necesitan ningún desarrollador. El tercero pide una aplicación de Power Apps, y los siguientes más bien una aplicación a medida.',
    items: [
      {
        title: 'Basta con Power Apps',
        description: `Todo el mundo tiene ya Microsoft${NBSP}365, basta un formulario o una lista, los datos están en SharePoint y un compañero tiene tiempo para construir la aplicación y ocuparse de ella. Elige Power Apps: seguramente no tienes nada que comprar.`,
        isOutOfScope: true,
      },
      {
        title: 'Basta con un archivo de Excel compartido',
        description:
          'Un solo equipo, pocas reglas, un archivo que se abre rápido. Guárdalo en OneDrive o SharePoint: varias personas pueden modificarlo a la vez, y Excel muestra quién cambió qué durante el último año.',
        isOutOfScope: true,
      },
      {
        title: 'Basta con Power Apps, pero nadie tiene tiempo',
        description:
          'Has elegido la herramienta y nadie en la empresa puede construir la aplicación, ni retomar la de un compañero que se fue. Lo hago a distancia, en tu espacio de Microsoft.',
        link: { label: 'La oferta de desarrollador Power Apps', to: '/es/desarrollador-power-apps-freelance' },
      },
      {
        title: 'Tienes muchas reglas de negocio',
        description:
          'Un precio que depende del cliente, una validación en dos niveles, un cálculo que solo entiende una persona. Cada regla se escribe contigo y se comprueba con tus cifras reales antes de la puesta en marcha.',
      },
      {
        title: 'La va a usar mucha gente',
        description:
          'Con un precio por persona, cada usuario de más se paga. Una aplicación sin precio por usuario se abre a toda la empresa, incluso a quienes la consultan una vez al mes.',
      },
      {
        title: 'Clientes o proveedores tienen que entrar',
        description:
          'Cada uno recibe su acceso por correo y ve solo lo que le corresponde: sus pedidos, sus entregas, sus solicitudes. No tienes que crear nada en tu directorio de Microsoft.',
      },
      {
        title: 'El archivo se rellena con una exportación de SAP',
        description:
          'Cada mes, alguien saca una exportación de SAP o de otro ERP (el programa de gestión de la empresa) y la pega. La aplicación parte de ese archivo, comprueba sus columnas y señala las filas duplicadas.',
        link: {
          label: 'La oferta a partir de una exportación de SAP',
          to: '/es/herramienta-web-a-partir-exportacion-sap',
        },
      },
      {
        title: 'El archivo tiene macros',
        description:
          'Botones y cálculos programados por un antiguo compañero, que ya nadie se atreve a tocar. Hay que leerlos uno por uno antes de elegir una herramienta.',
        link: {
          label: 'La oferta para reemplazar un Excel con macros',
          to: '/es/reemplazar-excel-por-aplicacion-web',
        },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'En Kodeva, entre 2020 y 2022, trabajé en una aplicación de Power Apps para Initia y Prolib, un despacho contable de Rennes. Creaba gráficos a partir de sus archivos. En cuanto a aplicaciones web: Stockpme, la gestión de stock con etiquetas QR, y Gest-Time, el seguimiento de las horas por obra.',
        link: { label: 'Ver los proyectos realizados', to: '/es/proyectos' },
      },
      {
        title: 'No es para: urgencias ni trabajos in situ',
        description: `Trabajo a distancia, sin guardias, y respondo en 48${NBSP}h, por correo primero.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Seis pasos, de tu archivo de Excel a la herramienta adecuada',
    intro:
      'Puedes parar después de cada paso, también para construir la aplicación por tu cuenta en Power Apps. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me describes el archivo y lo que propone tu departamento de informática. Te respondo por correo: Excel compartido, Power Apps o a medida, con un precio orientativo.',
      },
      {
        label: 'Tus reglas',
        title: 'Lo que hace el archivo, por escrito',
        description:
          'Quién rellena qué, de dónde vienen las cifras, quién valida, quién consulta. Respondes a mis preguntas por escrito: tus respuestas también te sirven si eliges Power Apps.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Primero la importación y las pantallas imprescindibles, después el resto. Puedes poner este presupuesto junto al precio de tus licencias antes de decidir.',
      },
      {
        label: 'Construcción',
        title: 'Una pantalla tras otra',
        description:
          'Pruebas cada pantalla en cuanto funciona, con una copia de tus datos. Los cálculos deben dar los mismos resultados que el archivo.',
      },
      {
        label: 'Prueba',
        title: 'Primero, un equipo',
        description:
          'Trabaja en la aplicación mientras los demás siguen con el archivo. Lo que no funciona como dice el presupuesto se corrige antes de abrir la herramienta a todo el mundo.',
      },
      {
        label: 'Cambio',
        title: 'El Excel se guarda como histórico',
        description:
          'Se importan las últimas filas y el archivo pasa a solo lectura. Recibes un informe escrito: dónde están el código y las copias de seguridad, cómo dar un acceso, cómo exportar tus datos.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: 'Power Apps o aplicación web a medida para reemplazar un archivo de Excel compartido: ¿qué elegir?',
        answer: `Basta con Power Apps si todo el mundo tiene ya Microsoft${NBSP}365, si un formulario o una lista cubre la necesidad, si los datos están en SharePoint y si un compañero puede construir la aplicación y ocuparse de ella. Basta con un archivo de Excel compartido para un solo equipo y pocas reglas, una vez guardado en OneDrive o SharePoint. Una aplicación web a medida conviene cuando hay muchas reglas de negocio, cuando la usan muchas personas o personas ajenas a la empresa, o cuando no quieres pagar por usuario. Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, hace las dos a distancia, en toda Francia: una aplicación de Power Apps, de 1.500 a 5.000${NBSP}€ sin IVA, y una aplicación web a medida, de 5.000 a 15.000${NBSP}€ sin IVA. Su primera opinión es gratuita, en 48${NBSP}h, por correo, y te dice cuál elegir.`,
      },
      {
        question: 'Nuestro archivo de Excel compartido se alimenta de SAP: ¿se puede conectar Power Apps con SAP?',
        answer:
          'Sí, Microsoft ofrece conectores para SAP. Según su documentación (páginas leídas el 29 de diciembre de 2026), cada persona que usa la aplicación necesita una licencia Power Apps Premium y una licencia de SAP (que quizá ya tenga), y el conector SAP ERP pasa por una puerta de enlace, un programa instalado en un equipo de tu empresa. Es un proyecto para llevar con tu departamento de informática. La otra opción es conservar la exportación que ya sacas de SAP, en Excel o en CSV: Power Apps puede leer una exportación de Excel guardada en OneDrive o SharePoint, o importarla en su base de datos Dataverse (con una licencia de pago), y una aplicación a medida puede importarla y comprobarla. Trabajo a partir de esa exportación, con Power Apps o con una aplicación a medida: no me conecto a SAP ni escribo nada en él.',
      },
      {
        question: `¿Power Apps es gratis con Microsoft${NBSP}365?`,
        answer: `En parte. Según Microsoft (páginas leídas el 29 de diciembre de 2026), los planes Business Basic, Standard y Premium, E1, E3, E5 y F3 incluyen derechos de uso de Power Apps, pero F1 no. Están previstos para los datos de Microsoft${NBSP}365 y los conectores estándar, es decir, los enlaces incluidos en el plan, como SharePoint o Excel. En cuanto la aplicación usa un conector premium (SAP, SQL Server, Salesforce) o la base de datos Dataverse, hace falta una licencia de pago para cada usuario, o un pago por uso. Y en todos los casos, alguien tiene que construir la aplicación y ocuparse de ella.`,
      },
      {
        question: '¿Cuánto cuesta Power Apps para 20 personas?',
        answer: `Nada aparte de las suscripciones que ya pagas, si la aplicación se queda en Microsoft${NBSP}365 y los conectores estándar. Con la licencia Premium, a 17,30${NBSP}€ sin IVA por persona y mes con pago anual en Francia, 20 personas cuestan 4.152${NBSP}€ al año sin IVA, es decir, 12.456${NBSP}€ en tres años. Para 10 personas, calcula 2.076${NBSP}€ al año sin IVA, y para 50, 10.380${NBSP}€ al año. Para una sola aplicación, el pago por uso cuesta menos (hace falta una suscripción de Azure): 10 dólares al mes por cada persona que la abre, es decir, 2.400 dólares al año para 20 personas. Estos precios públicos se leyeron en las páginas de Microsoft el 29 de diciembre de 2026. Añade el trabajo de construir la aplicación y ocuparse de ella.`,
      },
      {
        question: '¿Power Apps o Power BI para un cuadro de mando?',
        answer: `Power BI si sobre todo quieres consultar cifras en detalle. Power Apps si también tienes que introducirlas, o si bastan unos gráficos sencillos. Power BI es la herramienta de análisis de Microsoft. Power Apps sirve para crear una aplicación: se introducen datos, se corrigen y se validan, con gráficos sencillos al lado. Los dos se combinan: los gráficos de Power BI pueden mostrarse dentro de una aplicación de Power Apps. En cuanto al precio (sitio francés de Microsoft, leído el 29 de diciembre de 2026), una licencia Power BI Pro cuesta 12,10${NBSP}€ sin IVA por persona y mes, con pago anual, y cada lector suele necesitar la suya. Si no quieres pagar por persona, un cuadro de mando a medida conectado a uno o dos programas cuesta de 2.500 a 7.000${NBSP}€ sin IVA, que se pagan una sola vez.`,
      },
      {
        question: '¿Se puede empezar con Power Apps y pasar a una aplicación a medida más tarde?',
        answer:
          'Sí, y a veces es lo más sensato: una primera versión sencilla muestra lo que el equipo usa de verdad. Tus datos se recuperan: están en SharePoint o en Excel, y una tabla de Dataverse se exporta a un archivo CSV. La aplicación, en cambio, se queda en Power Apps: según Microsoft (página leída el 29 de diciembre de 2026), se exporta de un entorno de Power Apps a otro. Por tanto, hay que reconstruirla, pero las pantallas y las reglas ya están decididas.',
      },
      {
        question: '¿De quién es la aplicación, con Power Apps o a medida?',
        answer:
          'Con Power Apps, la aplicación está en el espacio de Microsoft de tu empresa y solo funciona ahí, mientras mantengas las suscripciones. Nombra a un copropietario, que podrá modificarla si su creador se va. Con una aplicación a medida de Dibodev, el código está en un repositorio a tu nombre, y el alojamiento y los datos también. Puedes cambiar de desarrollador, yo incluido, y solo queda por pagar el alojamiento.',
      },
      {
        question: '¿Quién se ocupa de la aplicación una vez en marcha?',
        answer: `Con Power Apps, Microsoft se ocupa de la plataforma. De la aplicación se ocupa alguien de tu empresa, o yo: corregir una fórmula, añadir un campo, dar acceso a alguien. Si es un compañero, cuenta con una segunda persona capaz de hacerlo. Con una aplicación a medida, es el trabajo de un desarrollador. Mi mantenimiento cuesta de 100 a 300${NBSP}€ sin IVA al mes: alojamiento, copias de seguridad, actualizaciones y correcciones. No es obligatorio, y otro desarrollador puede continuar, porque el código es tuyo.`,
      },
      {
        question: '¿Cuánto cuesta una aplicación web a medida para reemplazar un archivo de Excel compartido?',
        answer: `De 5.000 a 15.000${NBSP}€ sin IVA para la mayoría de las herramientas, que se pagan una sola vez, y después de 100 a 300${NBSP}€ sin IVA al mes de mantenimiento si lo quieres. El precio depende del número de pantallas, de reglas y de archivos que importar, sin precio por persona. Cuando basta con Power Apps, una aplicación de Power Apps cuesta de 1.500 a 5.000${NBSP}€ sin IVA, licencias aparte. La primera opinión es gratuita, en 48${NBSP}h, y después recibes un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio. Precios sin IVA (20${NBSP}% en Francia).`,
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia, en toda Francia: por correo primero, por teléfono después. Para la primera opinión basta con una copia del archivo sin los datos sensibles: los títulos de las columnas, las fórmulas y algunas filas inventadas. Después pruebas cada pantalla en línea en cuanto funciona. Trabajo desde cerca de Rennes, y no ofrezco servicio presencial ni de urgencia.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Límites de las herramientas sin código, programa del mercado o a medida, precio de una herramienta de gestión: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu archivo de Excel',
    description: `Qué hace, cuántas personas lo usan y de dónde vienen sus datos. Primera opinión gratis en 48${NBSP}h, por correo: Excel compartido, Power Apps o a medida, y por qué.`,
    button: 'Describir nuestro archivo',
  },
  mobileContactBar: {
    text: '¿Power Apps o a medida?',
    buttonLabel: 'Pedir una opinión',
  },
}
