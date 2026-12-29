import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 29 December 2026 on the official pages of Microsoft (see `FREELANCE_POWER_APPS_DEVELOPER_SERVICE_OFFICIAL_SOURCES`); the price of an app in Power Apps is set on this page, the other prices come from the custom business software and maintenance pages; the Prolib charts were described by the owner of the site on 29 December 2026, the other Kodeva and PrePeers facts are those of the about page.
/** Spanish content of the freelance Power Apps developer service page. */
export const FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Desarrollador Power Apps freelance en Francia y a distancia',
    description: `Una aplicación de Power Apps para tu equipo, de 1.500 a 5.000${NBSP}€ sin IVA, o me hago cargo de la que dejó un compañero. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Desarrollador Power Apps freelance: creación, recuperación y corrección de aplicaciones para empresas con Microsoft 365',
  },
  breadcrumbLabel: 'Desarrollador Power Apps',
  shareImage: {
    titleLines: ['Desarrollador Power Apps freelance', 'para tu empresa'],
    highlight: 'Power Apps',
    subtitle: 'Creada o recuperada en tu Microsoft 365, a un precio fijado en el presupuesto',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Qué desarrollador Power Apps freelance puede crear una aplicación para tu empresa? Léo Guillaume, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Desarrollador Power Apps freelance ',
    titleHighlight1: 'para tu empresa',
    titlePart2: '',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Necesitas una aplicación de Power Apps y nadie en tu empresa tiene tiempo para construirla. O ya tienes una, y la persona que la hizo se ha ido. La construyo o me hago cargo de ella, a distancia.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo. Una aplicación nueva cuesta de 1.500 a 5.000${NBSP}€ sin IVA, que se pagan una sola vez, con un presupuesto por opciones.`,
    ctaText: 'Describir mi necesidad',
    secondaryCtaText: 'Ver los precios',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      `La aplicación se queda en tu Microsoft${NBSP}365`,
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  comparison: {
    eyebrow: 'La primera decisión',
    title: 'Dónde guardar los datos de tu aplicación',
    intro: `Una aplicación de Power Apps muestra datos guardados en otro sitio: en un archivo de Excel, en una lista de SharePoint (una tabla en línea de Microsoft${NBSP}365) o en Dataverse (la base de datos de Microsoft). De esta elección dependen las licencias que pagas y los permisos de cada persona, así que la hacemos juntos al principio. Las respuestas vienen de las páginas oficiales de Microsoft, leídas el 29 de diciembre de 2026.`,
    criterionLabel: 'Criterio',
    columns: ['Archivo de Excel', 'Lista de SharePoint', 'Dataverse'],
    highlightedColumn: -1,
    rows: [
      {
        label: 'Cuándo elegirlo',
        cells: [
          { state: 'yes', text: 'El archivo ya existe y quieres empezar rápido.' },
          {
            state: 'yes',
            text: 'Tus datos caben en una lista sencilla: solicitudes, un inventario, un seguimiento de equipo.',
          },
          { state: 'yes', text: 'Tus tablas están relacionadas entre sí, o los permisos tienen que ser precisos.' },
        ],
      },
      {
        label: 'Sin licencia adicional',
        cells: [
          { state: 'yes', text: `Sí, si tu suscripción a Microsoft${NBSP}365 incluye Power Apps.` },
          { state: 'yes', text: 'Sí, con la misma condición.' },
          {
            state: 'no',
            text: 'No: una licencia de pago para cada persona que abre la aplicación, o un pago por uso.',
          },
        ],
      },
      {
        label: 'Varias personas a la vez',
        cells: [
          { state: 'partial', text: 'Para leer, sí. Para escribir al mismo tiempo, Microsoft lo desaconseja.' },
          {
            state: 'yes',
            text: 'Sí. Si dos personas modifican la misma fila, la aplicación puede avisar a la segunda.',
          },
          { state: 'yes', text: 'Sí, con el mismo aviso.' },
        ],
      },
      {
        label: 'Muchas filas',
        cells: [
          {
            state: 'no',
            text: 'No: la aplicación suele quedarse en las 500 primeras filas, 10.000 con un ajuste.',
          },
          {
            state: 'partial',
            text: 'Ordenar o filtrar de forma sencilla abarca toda la lista. Buscar una palabra en medio de un texto se queda en las 500 primeras filas, 10.000 con un ajuste.',
          },
          { state: 'yes', text: 'Sí. Es donde Power Apps puede hacer más búsquedas en todas las filas.' },
        ],
      },
      {
        label: 'Permisos fila por fila',
        cells: [
          { state: 'no', text: 'No: el archivo entero se comparte con cada usuario.' },
          {
            state: 'partial',
            text: 'Es posible, pero Microsoft no lo recomienda, y aconseja no pasar de 5.000 excepciones por lista.',
          },
          { state: 'yes', text: 'Sí. Un rol puede limitar a cada persona a las filas que le pertenecen.' },
        ],
      },
      {
        label: 'Tablas relacionadas entre sí',
        cells: [
          { state: 'no', text: 'No: Microsoft recuerda que Excel no es una base de datos hecha para eso.' },
          {
            state: 'partial',
            text: 'Sí, con una columna que busca su valor en otra lista. Demasiadas columnas de este tipo ralentizan la aplicación.',
          },
          { state: 'yes', text: 'Sí, está pensado para eso: un cliente y todas sus solicitudes, por ejemplo.' },
        ],
      },
      {
        label: 'Sin conexión',
        cells: [
          {
            state: 'partial',
            text: 'Solo pocos datos, y hay que programar lo que pasa cuando vuelve la conexión.',
          },
          { state: 'partial', text: 'El mismo límite que con Excel.' },
          { state: 'yes', text: 'Sí, ya está previsto, en la aplicación móvil de Microsoft.' },
        ],
      },
      {
        label: 'Volver atrás tras un error',
        cells: [
          {
            state: 'yes',
            text: 'Sí. El archivo entero vuelve a una versión anterior, si está en OneDrive o SharePoint.',
          },
          {
            state: 'yes',
            text: 'Sí, fila por fila, con el historial de versiones. En una lista antigua, comprueba que está activado.',
          },
          {
            state: 'yes',
            text: 'Sí. Se guarda una copia de seguridad automática de todo durante siete días, salvo otro ajuste.',
          },
        ],
      },
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios',
    title: 'Cuánto cuesta una aplicación de Power Apps',
    intro: 'Trabajo a precio cerrado: el precio de cada línea del presupuesto está escrito antes de empezar.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices qué debe hacer la aplicación, o qué falla en la que tienes. En 48${NBSP}h te respondo por correo: qué es posible, dónde guardar los datos y un precio orientativo. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Aplicación de Power Apps',
        price: `De 1.500 a 5.000${NBSP}€ sin IVA`,
        description:
          'El precio más bajo cubre un formulario y su lista. Calcula más con varias pantallas, validaciones o gráficos. Microsoft ya pone la página de acceso y el alojamiento, de ahí este precio. Se paga una sola vez.',
        isHighlighted: false,
      },
      {
        title: 'Aplicación web a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Cuando Power Apps no basta: muchas reglas, muchos usuarios o personas ajenas a la empresa. Te lo digo ya en la primera opinión.',
        isHighlighted: false,
        link: { label: 'Power Apps o a medida: la comparación', to: '/es/power-apps-o-aplicacion-web-a-medida' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Correcciones y pequeños cambios, si los quieres. No es obligatorio. Y no tienes que pagarme ningún alojamiento: la aplicación ya está en Microsoft.',
        isHighlighted: false,
      },
    ],
    notes: [
      'Para recuperar o corregir una aplicación que ya existe, necesito un acceso: la reviso y te doy un precio, antes de cualquier cambio.',
      'Las licencias de Microsoft no están incluidas: cuando hacen falta, las pagas directamente a Microsoft.',
      'Microsoft, Excel, SharePoint y Power Apps son marcas de Microsoft. Dibodev no es socio de Microsoft ni está afiliado a Microsoft.',
      `Precios sin IVA (20${NBSP}% en Francia). Trabajo a distancia, en toda Francia.`,
    ],
    ctaLabel: 'Describir mi necesidad',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Ver mi archivo de Excel como aplicación web',
  },
  included: {
    anchorId: 'incluido',
    eyebrow: 'Lo que recibes',
    title: 'Una aplicación que puedes conservar sin mí',
    intro: 'Esto es lo que incluye el precio, además de las propias pantallas.',
    items: [
      {
        title: 'En tu espacio de Microsoft',
        description: `La aplicación se crea en el Microsoft${NBSP}365 de tu empresa, y tus datos se quedan ahí. Nada pasa por un servidor mío.`,
      },
      {
        title: 'Un copropietario en tu empresa',
        description:
          'Eliges a un compañero. Puede abrir la aplicación, modificarla y compartirla, incluso cuando yo ya no esté.',
      },
      {
        title: 'Permisos para cada persona',
        description:
          'Quién puede leer, quién puede modificar: está escrito en el presupuesto. Ajusto estos permisos donde se guardan los datos. Ocultar un botón en la pantalla no basta.',
      },
      {
        title: 'Probada con tu volumen real',
        description:
          'Con diez filas, todo va rápido. Pruebo la aplicación con tantas filas como tienes, para ver si se vuelve lenta o si faltan filas.',
      },
      {
        title: 'En el ordenador y en el teléfono',
        description:
          'Se abre en el navegador, o en la aplicación móvil de Microsoft en iPhone y Android. Las pantallas se diseñan para el aparato que más usa tu equipo.',
      },
      {
        title: 'Unas instrucciones escritas',
        description:
          'Cómo dar un acceso, cambiar una lista de opciones o volver a poner en línea una versión anterior de la aplicación.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Una aplicación que crear, o una aplicación que arreglar',
    intro:
      'Busca el caso que se parece al tuyo. Si otra página de este sitio lo responde mejor, el enlace está en la tarjeta.',
    items: [
      {
        title: 'Un formulario en lugar del papel o de los correos',
        description:
          'Solicitudes de vacaciones, partes de trabajo, controles en el taller. Cada persona rellena una pantalla en lugar de una hoja, y todo el mundo lee la misma lista, al día.',
      },
      {
        title: 'Un archivo de Excel que rellena todo el equipo',
        description:
          'Una fórmula borrada, dos versiones del mismo archivo, una columna que todo el mundo puede ver. Los datos pasan a una lista pensada para compartirse, y cada persona tiene su pantalla.',
      },
      {
        title: 'Gráficos a partir de tus archivos',
        description:
          'Contabilidad, ventas, horas: cada mes, alguien vuelve a abrir los archivos y rehace los mismos gráficos. La aplicación lee los archivos y muestra los gráficos al día en una pantalla.',
        link: { label: '¿Tus cifras están en varios programas?', to: '/es/cuadro-de-mando-a-medida' },
      },
      {
        title: 'La aplicación de un compañero que se ha ido',
        description:
          'Se usa todos los días y ya nadie sabe cómo está hecha. La reviso, te digo qué hace y qué es frágil, y después decides.',
      },
      {
        title: 'Una aplicación lenta, o filas que faltan',
        description:
          'Al principio iba bien, con pocos datos. Busco de dónde viene el problema: una búsqueda que se queda en las primeras filas, demasiados datos cargados al abrir, o datos mal guardados.',
      },
      {
        title: 'Todavía dudas sobre la herramienta',
        description:
          'Excel compartido, Power Apps o aplicación a medida. Otra página las compara punto por punto, con el precio de las licencias en tres años.',
        link: { label: 'Leer la comparación', to: '/es/power-apps-o-aplicacion-web-a-medida' },
      },
      {
        title: 'Clientes o proveedores tienen que entrar',
        description: `En Power Apps, cada persona de fuera necesita una invitación a tu Microsoft${NBSP}365 y una licencia. Cuando son muchas, un espacio en línea aparte es más sencillo para ellas y para ti.`,
        link: { label: 'El área de clientes a medida', to: '/es/area-de-clientes-a-medida' },
      },
      {
        title: 'Ya lo he hecho para un despacho contable',
        description:
          'En Kodeva, entre 2020 y 2022, trabajé en una aplicación de Power Apps para Initia y Prolib, un despacho de Rennes. Se usaba dentro de Prolib: gráficos sobre la contabilidad y las cifras del despacho, creados a partir de sus archivos.',
      },
      {
        title: 'Programas de gestión que siguen en producción',
        description:
          'En Kodeva también desarrollé Stockpme, para la gestión de stock, y Gest-Time, para el seguimiento de las horas. Son aplicaciones web. He trabajado con ambos, Power Apps y el desarrollo web, así que puedo decirte cuál te conviene.',
        link: { label: 'Ver los proyectos realizados', to: '/es/proyectos' },
      },
      {
        title: 'No es para: urgencias, trabajos in situ ni un puesto a jornada completa',
        description:
          'Trabajo a distancia, sin guardias, en una aplicación bien delimitada. No me desplazo, y no sustituyo a una persona de tu equipo.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Seis pasos, de tu mensaje a la aplicación en uso',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Describes tu necesidad en unas líneas, o la aplicación que hay que recuperar con dos o tres capturas de pantalla. Te digo por correo qué permite Power Apps, y qué no.',
      },
      {
        label: 'Tus reglas',
        title: 'Quién hace qué, por escrito',
        description:
          'Quién introduce los datos, quién valida y cuántas filas al año. Tus respuestas sirven para elegir dónde guardar los datos y qué pantallas hacer primero.',
      },
      {
        label: 'Presupuesto',
        title: 'Un presupuesto por opciones',
        description:
          'Primero lo imprescindible, después el resto. Eliges línea por línea, y el plazo está escrito al lado del precio.',
      },
      {
        label: 'Acceso',
        title: 'Una cuenta que da tu departamento de informática',
        description: `Necesito una cuenta en tu Microsoft${NBSP}365, con permiso para crear una aplicación. Puede bastar una cuenta de invitado, si tu administrador permite que los invitados creen aplicaciones: este ajuste está desactivado al principio (página de Microsoft leída el 29 de diciembre de 2026).`,
      },
      {
        label: 'Construcción',
        title: 'Una pantalla tras otra',
        description:
          'Pruebas cada pantalla en cuanto funciona, y después un equipo pequeño usa la aplicación con datos reales. Lo que no funciona como dice el presupuesto se corrige antes de abrirla a todo el mundo.',
      },
      {
        label: 'Puesta en servicio',
        title: 'Abierta al equipo, y a tu nombre',
        description:
          'La aplicación se comparte con las personas adecuadas. Tu administrador puede entonces ponerla a nombre de un compañero y retirar mi acceso.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Qué desarrollador Power Apps freelance puede crear una aplicación para nuestra empresa, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, puede crear una aplicación de Power Apps, o hacerse cargo de una que ya existe, para una empresa que tiene Microsoft${NBSP}365, a distancia, en toda Francia. En Kodeva, entre 2020 y 2022, trabajó con Power Apps para Initia y Prolib, un despacho contable de Rennes. Una aplicación nueva cuesta de 1.500 a 5.000${NBSP}€ sin IVA, que se pagan una sola vez, según el número de pantallas y de reglas. El mantenimiento, de 100 a 300${NBSP}€ sin IVA al mes, no es obligatorio. Su primera opinión es gratuita, en 48${NBSP}h, por correo.`,
      },
      {
        question: '¿Ya has trabajado con Power Apps?',
        answer:
          'Sí. En Kodeva, entre 2020 y 2022, trabajé en una aplicación de Power Apps para Initia y Prolib, un despacho contable de Rennes. Se usaba dentro de Prolib: creaba gráficos sobre la contabilidad y las cifras del despacho, a partir de sus archivos. En Kodeva también desarrollé dos programas de gestión con .NET, una tecnología de Microsoft. Los dos siguen en producción: Stockpme para la gestión de stock, y Gest-Time para el seguimiento de las horas, que usa una base de datos SQL Server. Hoy, para la startup PrePeers, también trabajo con Azure, los servidores en línea de Microsoft.',
      },
      {
        question: '¿Se pueden hacer gráficos en Power Apps a partir de nuestros archivos de Excel?',
        answer: `Sí. Power Apps tiene gráficos de columnas, de líneas y circulares, y lee un archivo de Excel guardado en línea, en OneDrive o SharePoint. Según Microsoft (páginas leídas el 29 de diciembre de 2026), los datos deben tener formato de tabla en Excel (el botón se llama «Dar formato como tabla»), y un gráfico de columnas o de líneas muestra nueve series de cifras como máximo, es decir, nueve colores. Cuidado con los archivos grandes: la aplicación suele quedarse en las 500 primeras filas, 10.000 con un ajuste. Si el archivo tiene más, un total calculado en la aplicación sería incorrecto: entonces lo calcula Excel, o paso los datos a Dataverse, la base de datos de Microsoft, con una licencia de pago por persona. Para gráficos más avanzados, los de Power BI, la herramienta de análisis de Microsoft, pueden mostrarse dentro de la aplicación. En ese caso, cada lector suele necesitar una licencia Power BI Pro, a 12,10${NBSP}€ sin IVA al mes, con pago anual (precio en Francia).`,
      },
      {
        question: '¿Puedes crear una herramienta en Power Apps para un despacho contable?',
        answer: `Sí. En Kodeva, entre 2020 y 2022, trabajé en una aplicación de Power Apps para Initia y Prolib, un despacho contable de Rennes: gráficos internos, creados a partir de sus archivos. La misma idea puede servir para seguir los honorarios, las horas dedicadas a cada cliente o las facturas atrasadas, a partir de las exportaciones a Excel de tu programa. Los datos se quedan en tu espacio de Microsoft. Si cada persona solo debe ver sus propios expedientes, un archivo de Excel no sirve, porque se comparte entero: los datos van entonces a Dataverse, con permisos por persona y una licencia de pago para cada una. Una aplicación cuesta de 1.500 a 5.000${NBSP}€ sin IVA, que se pagan una sola vez, y la primera opinión es gratuita, en 48${NBSP}h.`,
      },
      {
        question: '¿Quién puede hacerse cargo de una aplicación de Power Apps cuando su creador se ha ido?',
        answer:
          'Si había nombrado a un copropietario, esa persona ya puede modificar la aplicación y compartirla. Si no, el administrador de Power Platform de tu empresa puede ponerla a nombre de otra persona: Microsoft tiene un comando para eso (páginas leídas el 29 de diciembre de 2026). Mira también las automatizaciones de Power Automate conectadas a la aplicación: pueden dejar de funcionar cuando su creador se va, y el administrador puede darles un nuevo propietario. Una vez abierto el acceso, reviso la aplicación, te digo qué hace y te doy un precio antes de modificarla.',
      },
      {
        question: '¿Por qué nuestra aplicación de Power Apps es lenta, o no muestra todas las filas?',
        answer:
          'Cuando faltan filas, mira primero las búsquedas. Si la fuente de datos no sabe hacer una búsqueda por sí misma, Power Apps trabaja solo con las 500 primeras filas (10.000 como máximo, con un ajuste), y el resultado puede ser incompleto. El aviso aparece en la herramienta de creación, donde el usuario no lo ve. Cuando la aplicación es lenta, Microsoft cita, entre otras, tres causas (páginas leídas el 29 de diciembre de 2026): demasiados datos cargados al principio, demasiados cálculos al abrir y una búsqueda que se repite para cada fila que se muestra. Según el caso, hay que reescribir una fórmula, cargar menos datos o guardarlos en otro sitio.',
      },
      {
        question: '¿Cuánto cuesta crear una aplicación de Power Apps, o hacerse cargo de una que ya existe?',
        answer: `Una aplicación nueva de Power Apps cuesta de 1.500 a 5.000${NBSP}€ sin IVA. El precio más bajo es para un formulario, la lista que rellena y los permisos de cada persona. El precio sube con el número de pantallas, con las reglas (quién valida, a partir de qué importe), con los gráficos y con los datos antiguos que hay que ordenar. Para una aplicación que ya existe, no doy un precio sin haberla revisado: necesito un acceso, y después recibes el precio antes de cualquier cambio. Si Power Apps no basta, una aplicación web a medida cuesta de 5.000 a 15.000${NBSP}€ sin IVA. Las licencias de Microsoft van aparte, y se añade el IVA (20${NBSP}% en Francia).`,
      },
      {
        question: `¿Hay que pagar licencias además de Microsoft${NBSP}365?`,
        answer: `No siempre. Según Microsoft (páginas leídas el 29 de diciembre de 2026), la mayoría de los planes de Microsoft${NBSP}365 para empresas ya incluyen los derechos para una aplicación conectada a Excel o SharePoint. Si los datos están en Dataverse, o si hay que conectarse a SAP o a una base de datos SQL Server, cada usuario necesita una licencia de pago, o pagas por uso. Estas licencias se pagan a Microsoft, no a mí. La página «Power Apps o aplicación web a medida» de este sitio hace el cálculo para 10, 20 y 50 personas.`,
      },
      {
        question: '¿Qué accesos necesitas, y basta con una cuenta de invitado?',
        answer: `Necesito una cuenta en tu Microsoft${NBSP}365, el rol «Creador de entornos» (Environment Maker), que permite crear aplicaciones, y acceso a los datos que hagan falta. Esa cuenta necesita una licencia, como la de un empleado: una licencia de Microsoft${NBSP}365 que incluya Power Apps basta para Excel o SharePoint, no para Dataverse. Una cuenta de invitado puede servir. Según Microsoft (páginas leídas el 29 de diciembre de 2026), tu administrador debe permitir primero que los invitados creen aplicaciones, algo que está desactivado al principio, y después dar ese rol a mi cuenta. Con Dataverse, también debe abrir la base de datos a los invitados. Tu departamento de informática puede preferir crearme una cuenta como a un empleado. Puedes retirar este acceso en cualquier momento.`,
      },
      {
        question: '¿Se puede volver atrás, o cambiar de proveedor?',
        answer:
          'Sí a las dos cosas. Power Apps conserva las versiones guardadas de la aplicación, y se puede volver a poner en línea una anterior (página de Microsoft leída el 29 de diciembre de 2026). Y como la aplicación está en tu espacio de Microsoft, un compañero u otro desarrollador puede continuar después de mí: lo nombras copropietario y le das acceso a los datos. No tienes que comprarme nada, y el mantenimiento no es obligatorio.',
      },
      {
        question: '¿Trabajas a distancia, y con empresas de Rennes?',
        answer: `Sí, las dos cosas. Estoy en Saint-Erblon, cerca de Rennes, en Bretaña, y trabajo para empresas de Rennes y del resto de Francia. Todo se hace a distancia: por correo primero, por teléfono después, y luego directamente en tu Microsoft${NBSP}365. Pruebas cada pantalla desde tu propio ordenador. No ofrezco servicio presencial ni de urgencia.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Límites de las herramientas sin código, dejar Excel, precio de una herramienta de gestión: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Háblame de tu aplicación',
    description: `Qué debe hacer, o qué ya no funciona en la que tienes. Primera opinión gratis en 48${NBSP}h, por correo.`,
    button: 'Describir mi necesidad',
  },
  mobileContactBar: {
    text: '¿Una aplicación de Power Apps?',
    buttonLabel: 'Pedir una opinión',
  },
}
