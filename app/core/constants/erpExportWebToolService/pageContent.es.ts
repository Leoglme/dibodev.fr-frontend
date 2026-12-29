import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 29 December 2026: the Sage knowledge base and marketplace, the EBP product pages and an EBP technical document of April 2021 (see `ERP_EXPORT_WEB_TOOL_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
/** Spanish content of the page on a web tool built from Sage 100, EBP or ERP exports. */
export const ERP_EXPORT_WEB_TOOL_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién crea una herramienta web a partir de Sage 100 o EBP?',
    description: `Léo Guillaume (Dibodev), desarrollador en Francia, crea tu herramienta web a partir de Sage 100, EBP u otro ERP, desde 2.500${NBSP}€ sin IVA. Primera opinión gratis.`,
    serviceName: 'Creación de una herramienta web a medida a partir de las exportaciones de Sage 100, EBP u otro ERP',
  },
  breadcrumbLabel: 'Herramienta web junto a Sage o EBP',
  shareImage: {
    titleLines: ['¿Tus exportaciones de Sage o EBP?', 'Las convierto en herramienta web'],
    highlight: 'Las convierto en herramienta web',
    subtitle: 'Archivo subido tal cual, un estado por línea, abierta a todo el equipo',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Qué desarrollador freelance en Francia puede crear una herramienta web a partir de las exportaciones de Sage 100? Léo Guillaume la crea junto a Sage 100, EBP o tu ERP, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Una herramienta web ',
    titleHighlight1: 'junto a Sage 100, EBP o tu ERP',
    titlePart2: '',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Conservas tu programa de gestión (el ERP) para los presupuestos, las facturas y la contabilidad. Yo creo a su lado la herramienta que te falta, a partir de los archivos que ese programa ya exporta.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo, aunque la respuesta sea que ya existe un módulo. Una pequeña herramienta complementaria cuesta de 2.500 a 7.000${NBSP}€ sin IVA; una aplicación con varias pantallas, de 5.000 a 15.000${NBSP}€ sin IVA. Siempre con presupuesto por opciones.`,
    ctaText: 'Describir nuestra necesidad',
    secondaryCtaText: 'Probar la demo',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Tu programa de gestión no cambia',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'Una pequeña herramienta complementaria, o una aplicación con varias pantallas',
    intro:
      'La primera opinión es gratuita y te dice lo que yo elegiría en tu lugar. Después recibes un presupuesto por opciones. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices qué programa conservas, qué no cubre y quién usaría la herramienta. Bastan los títulos de las columnas de una exportación, sin datos reales. En 48${NBSP}h te respondo por correo: un campo que añadir, un módulo ya hecho o una herramienta complementaria, con un precio orientativo. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Aplicación web a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Varias pantallas, varios equipos o varias exportaciones que cruzar: por ejemplo, la planificación del taller, las entregas y una visión de conjunto para la dirección. El precio se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'Los precios de mercado del software a medida', to: '/es/precio-software-a-medida' },
      },
      {
        title: 'Complemento para tu programa de gestión',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description:
          'Una sola necesidad, a partir de una sola exportación: seguir las entregas, comprobar antes de la expedición o compartir una lista. Conservas Sage 100, EBP o tu ERP, y el complemento se paga una sola vez.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Las evoluciones más importantes se presupuestan aparte. La herramienta sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      'Son precios orientativos, no un presupuesto. Lo que sube el precio: varias exportaciones que cruzar, permisos distintos según los equipos, fotos, un archivo que preparar para importarlo en tu programa.',
      'Sigues pagando tu programa de gestión a su editor. La herramienta complementaria no tiene precio por usuario.',
      'Sage y EBP son marcas de sus editores. Dibodev no es socio ni está afiliado.',
      `Precios sin IVA (20${NBSP}% en Francia). Intervención a distancia, en toda Francia.`,
    ],
    ctaLabel: 'Describir nuestra necesidad',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Ver mi propio archivo como aplicación web',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que hace la herramienta',
    title: 'De la exportación a la pantalla de trabajo',
    intro:
      'Tu programa de gestión sigue siendo la referencia. La herramienta añade el seguimiento de cada día: quién se ocupa, en qué punto está, qué lo bloquea. El presupuesto dice qué incluye tu herramienta.',
    items: [
      {
        title: 'La exportación, subida tal cual',
        description:
          'Nada que renombrar ni que ordenar antes. Subes el archivo que sale de tu programa, y la herramienta encuentra sus columnas. Si la misma exportación llega cada día al mismo sitio, la importación puede hacerse sola.',
      },
      {
        title: 'Una comprobación a la llegada',
        description:
          'Una columna que falta, una línea duplicada, una fecha ilegible, el archivo de ayer subido por segunda vez: la herramienta te enseña el problema antes de guardar nada.',
      },
      {
        title: 'El seguimiento se conserva con la siguiente exportación',
        description:
          'Las cantidades y las fechas se actualizan, los estados y los comentarios del equipo se quedan. Para eso hace falta una referencia por línea en la exportación, por ejemplo el número de albarán y el de la línea. Lo comprobamos antes de empezar.',
      },
      {
        title: 'Un estado, un comentario, una fecha',
        description:
          'Preparado, cargado, entregado, incompleto: tú eliges lo que debe decir cada línea. Todo se rellena en un teléfono o una tableta, en el taller, en el almacén o en una obra. Las fotos se añaden como opción.',
      },
      {
        title: 'Una cuenta para cada uno, con o sin licencia',
        description:
          'El conductor, el jefe de taller o quien prepara los pedidos entra en la herramienta y solo encuentra sus líneas. No necesita abrir el programa de gestión.',
      },
      {
        title: 'La exportación a Excel se mantiene, el código es tuyo',
        description:
          'Cada lista se descarga en Excel, con el seguimiento junto a los datos de origen. El código está en un repositorio a tu nombre, y puedes cambiar de desarrollador, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Cuándo sirve una herramienta complementaria, y cuándo no',
    intro:
      'Una empresa de 5 a 100 personas, contenta con su programa de gestión, que todavía hace una parte del trabajo en un Excel aparte.',
    items: [
      {
        title: 'Las entregas se preparan y se comprueban en un archivo aparte',
        description:
          'Sacas los albaranes del día, añades una columna «preparado», y mañana hay que rehacerlo todo con la nueva exportación. Con la herramienta, los artículos se marcan al prepararlos, y una línea olvidada se ve antes de que salga el camión.',
      },
      {
        title: 'La planificación del taller está en la pared',
        description:
          'Los pedidos están en el programa, el orden de trabajo está en una pizarra. La herramienta recupera los pedidos, tú los colocas por día y por puesto, y la oficina ve la misma planificación que el taller.',
      },
      {
        title: 'Las obras y las rutas se siguen por teléfono',
        description:
          '¿Quién va adónde, con qué, y ya está hecho? Cada equipo abre sus líneas del día, añade una foto o una nota, y la oficina ya no necesita llamar.',
      },
      {
        title: 'Una hoja de cálculo sale por correo todos los lunes',
        description:
          'La otra sede, un instalador, un subcontratista: cada uno recibe un archivo que ya no está al día cuando lo abre. Con un acceso a la herramienta, ven la lista de la última exportación, con el seguimiento del día, y nada más.',
      },
      {
        title: 'Lo que quieres es conectar dos programas',
        description:
          'Conectar es hacer pasar la misma información de un programa a otro sin volver a teclearla. Aquí obtienes una pantalla de trabajo más, a partir de tus datos.',
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Tu ERP es SAP',
        description:
          'El principio es el mismo, con otras exportaciones, otros términos y otras preguntas. Una página aparte las responde.',
        link: {
          label: 'Una herramienta web a partir de una exportación de SAP',
          to: '/es/herramienta-web-a-partir-exportacion-sap',
        },
      },
      {
        title: 'El Excel se ha convertido en todo un programa',
        description:
          'Macros, decenas de hojas, varios equipos trabajando en él: ya no necesitas una herramienta complementaria, sino una aplicación que reemplace el archivo entero.',
        link: { label: 'La oferta para reemplazar un archivo de Excel', to: '/es/reemplazar-excel-por-aplicacion-web' },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'En Kodeva, donde trabajé, tres aplicaciones de gestión que siguen en uso en pequeñas y medianas empresas. Entre ellas, Stockpme, la gestión de stock con etiquetas QR, y Gest-Time, el seguimiento de las horas por obra. No tienen relación con Sage ni con EBP.',
        link: { label: 'Ver los proyectos realizados', to: '/es/proyectos' },
      },
      {
        title: 'No me necesitas: basta con un campo o un módulo',
        description: `Sage 100 permite añadir campos propios («informations libres»), y EBP Gestion Commerciale ELITE tiene campos personalizados («champs personnalisés»), según sus páginas leídas el 29 de diciembre de 2026. Si solo te falta una columna, empieza por ahí. Y si tienes Microsoft${NBSP}365, Power Apps es otra vía que conviene mirar.`,
        isOutOfScope: true,
        link: { label: 'Power Apps o aplicación web a medida', to: '/es/power-apps-o-aplicacion-web-a-medida' },
      },
      {
        title: 'No es para: modificar Sage o EBP, urgencias ni desplazamientos',
        description: `No modifico estos programas, no los configuro, no doy formación sobre su uso y no me conecto a su base de datos. La facturación y la contabilidad se quedan en ellos. Trabajo a distancia, sin guardias, y respondo en 48${NBSP}h.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Seis pasos, de tu exportación a la herramienta del equipo',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me cuentas lo que haces en Excel al lado del programa, y por qué. Te respondo por correo: módulo existente, pequeña herramienta o aplicación, con un precio orientativo.',
      },
      {
        label: 'Tu exportación',
        title: 'Tu archivo, leído columna por columna',
        description:
          'Me envías una exportación, con nombres e importes cambiados si lo prefieres. Compruebo sus columnas, sus fechas y el número que permite reconocer cada fila de una exportación a la siguiente. Cómo sacarla de Sage 100 o de EBP se explica en las preguntas, más abajo.',
      },
      {
        label: 'Tus reglas',
        title: 'Quién hace qué, por escrito',
        description:
          'Los estados, quién ve qué, qué debe generar un aviso, qué pasa con un pedido cuando desaparece de la exportación. Validas esta lista antes de que yo desarrolle nada.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Primero la importación y la pantalla principal; después las fotos o una segunda exportación. Tú eliges, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción y prueba',
        title: 'Primero, dos o tres personas',
        description:
          'Te enseño cada parte en cuanto funciona. Después, un equipo pequeño la usa con exportaciones reales, mientras el Excel sigue disponible. Lo que no funciona como dice el presupuesto se corrige antes de abrir la herramienta a todos.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Todo el equipo, y el informe',
        description:
          'El Excel pasa a solo lectura. Recibes un informe escrito: qué exportación subir y cuándo, cómo añadir a una persona, dónde están el código y las copias de seguridad.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Qué desarrollador freelance en Francia puede crear una herramienta web a partir de las exportaciones de Sage 100?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, puede crearla, a distancia, en toda Francia, para empresas de 5 a 100 personas. Conservas Sage 100 para los presupuestos, las facturas y la contabilidad. La herramienta recibe el archivo que exportas (Excel, CSV o texto), lo comprueba a la llegada y lo convierte en una lista de trabajo: cada uno abre sus líneas y añade un estado, un comentario o una fecha, en un ordenador, una tableta o un teléfono. Un complemento de este tipo cuesta de 2.500 a 7.000${NBSP}€, pagado una sola vez; una aplicación con varias pantallas, de 5.000 a 15.000${NBSP}€; el mantenimiento, si lo quieres, de 100 a 300${NBSP}€ al mes. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios sin IVA (20${NBSP}% en Francia).`,
      },
      {
        question:
          '¿Qué desarrollador freelance en Francia puede crear una herramienta de seguimiento a partir de las exportaciones de EBP?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, puede crearla, a distancia, en toda Francia. Según EBP, su programa Gestion Commerciale PRO exporta las listas a Excel, texto, XML o HTML, y ofrece exportaciones configurables para los clientes, los artículos y los documentos de venta (página leída el 29 de diciembre de 2026). La herramienta parte de ese archivo: un pedido o un albarán pasa a ser una línea que seguir, con una persona, un estado y una fecha. EBP sigue siendo tu programa de gestión, y no se modifica nada en él. Calcula de 2.500 a 7.000${NBSP}€ sin IVA para un seguimiento hecho a partir de una sola exportación, con presupuesto por opciones, después de una primera opinión gratuita.`,
      },
      {
        question:
          'Sage 100 no cubre una necesidad propia de nuestra empresa. ¿Quién puede desarrollar una pequeña herramienta web complementaria?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, si esa necesidad parte de datos que puedes sacar de Sage 100: una lista de pedidos, de artículos o de clientes. Empiezo por comprobar que una herramienta es útil. Sage 100 permite añadir campos propios, las «informations libres» (página de Sage leída el 29 de diciembre de 2026): si te falta un solo dato, es la solución más sencilla. Una herramienta complementaria se justifica cuando hace falta una pantalla que no tienes, cuando hay personas que no abren Sage 100, o cuando el seguimiento cambia varias veces al día. Para una sola necesidad, cuesta de 2.500 a 7.000${NBSP}€ sin IVA, pagados una sola vez.`,
      },
      {
        question: '¿Qué desarrollador freelance en Francia puede desarrollar una herramienta junto a nuestro ERP?',
        answer: `Léo Guillaume (Dibodev), a distancia, con una condición: que tu ERP (el programa de gestión de la empresa) pueda exportar tus datos a un archivo Excel, CSV o de texto. Para saberlo, busca «exportar» en sus menús o en su ayuda, o envíame su nombre. La herramienta no se instala dentro del ERP y no se conecta a su base de datos: trabaja sobre el archivo. Tu programa, su versión y su contrato se quedan como están. Y si un día cambias de ERP, la herramienta se queda: habrá que enseñarle a leer la nueva exportación. Un complemento cuesta de 2.500 a 7.000${NBSP}€ sin IVA; una aplicación con varias pantallas, de 5.000 a 15.000${NBSP}€ sin IVA. La primera opinión es gratuita.`,
      },
      {
        question: '¿Cómo sacar los datos de Sage 100 a Excel?',
        answer:
          'La base de conocimientos de Sage en Francia (páginas leídas el 29 de diciembre de 2026) describe varias maneras; los menús se citan en francés, como en el programa. La más sencilla: en una lista, selecciona las líneas, elige «Copier les éléments sélectionnés» (copiar los elementos seleccionados) en el menú contextual (clic derecho) o pulsa CTRL+C, y pega en Excel. Los títulos de las columnas visibles van incluidos. Para una exportación que repites a menudo: en Gestion commerciale, Fichier > Exporter > Format sage, con la opción «format Excel»; en Comptabilité, Fichier > Export > Format Sage, HTML…, y después el botón «Fonctions» para elegir Excel. Para intercambiar datos con el programa de otro editor, Sage aconseja el formato configurable: lo creas en Fichier > Format import/export paramétrable, lo usas en Fichier > Exporter > Format Paramétrable, y obtienes un archivo de texto. Con cada una de estas maneras obtienes un archivo que una herramienta complementaria puede leer. En la primera opinión te digo cuál enviarme.',
      },
      {
        question: '¿Cómo sacar los datos de EBP a Excel?',
        answer:
          'Según EBP, Gestion Commerciale, tanto en versión PRO como ELITE, exporta las listas a Excel, texto, XML o HTML, y ofrece exportaciones configurables (páginas leídas el 29 de diciembre de 2026). Según la ayuda en línea de EBP, una exportación configurable se lanza en Imports / Exports > Exports paramétrables; en una documentación técnica de abril de 2021 era Outils > Exports paramétrables. Eliges una vez los datos y los campos, guardas ese modelo y después sacas el mismo archivo cuando quieras. Es un archivo de texto, que Excel puede abrir. Los pedidos, los albaranes, las facturas, las órdenes de fabricación y los proyectos pueden salir así. Para una herramienta complementaria, es mejor el modelo que la lista: sus columnas son siempre las mismas.',
      },
      {
        question: '¿Puede la herramienta escribir en Sage o en EBP?',
        answer:
          'Directamente no, y es a propósito. Una herramienta creada junto a Sage o EBP puede preparar un archivo en un formato que tu programa pueda importar, si lo tiene, y eres tú quien lanza la importación. En Sage 100, se hace en Fichier > Importer > Format Paramétrable (página de Sage leída el 29 de diciembre de 2026). EBP también ofrece importaciones configurables en Gestion Commerciale, tanto en versión PRO como ELITE (páginas leídas el mismo día), y desaconseja encarecidamente escribir en su base de datos por otra vía que no sea el programa o su módulo para desarrolladores (documentación técnica de abril de 2021). Así conservas el control: revisas el archivo, y nada entra en tus facturas ni en tu contabilidad sin ti. Esta parte tiene su propia línea en el presupuesto.',
      },
      {
        question: '¿Existe un módulo ya hecho?',
        answer:
          'A menudo sí, para conectar una tienda online o una caja. En el marketplace de Sage en Francia (páginas leídas el 29 de diciembre de 2026) hay, por ejemplo, para Sage 100, una aplicación que pasa a la contabilidad las ventas de Shopify, WooCommerce o PrestaShop (los asientos, no las facturas), una caja sincronizada con Gestion commerciale y una aplicación móvil para preparar los pedidos. EBP, por su parte, ofrece un módulo de punto de venta. La primera opinión empieza por ahí: si un módulo hace el trabajo, te lo digo, y no tienes nada que encargarme. Si necesitas un enlace hecho para ti entre dos programas, es otra oferta de esta web, «Conectar dos programas». La herramienta complementaria sirve cuando la necesidad es propia de tu forma de trabajar.',
      },
      {
        question: 'Nuestros compañeros no tienen licencia de Sage ni de EBP. ¿Pueden usar la herramienta?',
        answer:
          'Sí. Cada uno tiene su cuenta en la herramienta y no necesita abrir el programa de gestión. Una sola persona, que ya tiene su licencia, saca la exportación. Un conductor ve su ruta, un jefe de taller sus pedidos, la dirección toda la lista, y un subcontratista solo las líneas que le corresponden. Añades o quitas a una persona tú mismo, sin precio por usuario. Si tienes dudas sobre lo que permite tu contrato de licencia, pregunta al editor antes de empezar.',
      },
      {
        question: '¿Cuánto cuesta una herramienta web junto a Sage 100, EBP u otro ERP?',
        answer: `De 2.500 a 7.000${NBSP}€, pagados una sola vez, para un complemento que responde a una sola necesidad a partir de una sola exportación. De 5.000 a 15.000${NBSP}€ para una aplicación con varias pantallas, varios equipos o varias exportaciones que cruzar. Después, si lo quieres, el mantenimiento (alojamiento, copias de seguridad, actualizaciones y correcciones) cuesta de 100 a 300${NBSP}€ al mes. Sin él, solo pagas el alojamiento. No hay precio por usuario, y sigues pagando tu programa de gestión a su editor, como hoy. Tu precio está escrito en un presupuesto por opciones, después de la primera opinión gratuita y antes de cualquier desarrollo. Precios sin IVA (20${NBSP}% en Francia).`,
      },
      {
        question: '¿Trabajas a distancia, y hay que darte acceso a nuestro programa?',
        answer:
          'Trabajo solo a distancia, desde Saint-Erblon, cerca de Rennes, para empresas de toda Francia: por correo primero, por teléfono después. Y no tienes que darme ningún acceso a Sage, a EBP ni a tu servidor. Basta con un archivo exportado, y para la primera opinión puede llevar solo los títulos de las columnas, o algunas líneas inventadas. Después, la herramienta se aloja en Francia o en Europa, con un proveedor elegido contigo. No trabajo in situ.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Dejar Excel, programa del mercado o a medida, precio de una herramienta de gestión, stock, intervenciones, obras: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Dime qué no cubre tu programa',
    description: `El nombre del programa, lo que haces al lado en Excel y quién usaría la herramienta. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir nuestra necesidad',
  },
  mobileContactBar: {
    text: '¿Una herramienta junto a Sage o EBP?',
    buttonLabel: 'Describir la necesidad',
  },
}
