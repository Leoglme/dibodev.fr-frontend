import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 29 December 2026, on official SAP pages only (see `SAP_EXPORT_WEB_TOOL_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
/** Spanish content of the SAP export web tool service page. */
export const SAP_EXPORT_WEB_TOOL_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién crea una aplicación web con exportaciones de SAP?',
    description: `¿Sigues datos de SAP en Excel? Léo Guillaume, desarrollador freelance en Francia, crea una herramienta web, desde 2.500${NBSP}€ sin IVA. Primera opinión gratis.`,
    serviceName:
      'Creación por un desarrollador freelance de una aplicación web junto a SAP, a partir de sus exportaciones, sin modificar nada en SAP',
  },
  breadcrumbLabel: 'Herramienta web junto a SAP',
  shareImage: {
    titleLines: ['¿Tu seguimiento de SAP está en Excel?', 'Lo convierto en herramienta web'],
    highlight: 'Lo convierto en herramienta web',
    subtitle: 'A partir de tu exportación, sin cambiar nada en SAP',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Qué desarrollador freelance en Francia puede crear una aplicación web junto a SAP, a partir de sus exportaciones? Léo Guillaume, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Una herramienta web junto a SAP, ',
    titleHighlight1: 'a partir de una exportación',
    titlePart2: '',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Conservas SAP. A su lado, creo una pequeña herramienta web compartida: cargas el archivo que ya exportas, y cada uno sigue sus filas en el mismo sitio.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo, aunque la respuesta sea seguir con Excel. Una herramienta para una sola exportación cuesta de 2.500 a 7.000${NBSP}€ sin IVA, y una aplicación más completa, de 5.000 a 15.000${NBSP}€ sin IVA, con presupuesto por opciones.`,
    ctaText: 'Describir nuestra exportación',
    secondaryCtaText: 'Probar la demo',
    reassurances: [`Primera opinión gratis en 48${NBSP}h`, 'Ningún cambio en SAP', 'Nada se desarrolla sin tu acuerdo'],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'Una herramienta para una lista, o una aplicación para varios equipos',
    intro:
      'La primera opinión es gratuita y te dice cuál de las dos elegiría yo, o si basta con tu archivo compartido. Después recibes un presupuesto por opciones. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices qué contiene la exportación, quién la completa y qué es lo que falla. Bastan los títulos de las columnas, sin datos reales. En 48${NBSP}h te digo por correo si tiene sentido una herramienta web, con un precio orientativo. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Aplicación web a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Varias exportaciones o varios equipos, permisos por departamento o por centro, validaciones, una visión de conjunto para la dirección. El precio depende del número de pantallas y de reglas, y se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'Los precios de mercado del software a medida', to: '/es/precio-software-a-medida' },
      },
      {
        title: 'Complemento junto a SAP',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description:
          'SAP hace lo esencial y falta una sola cosa: una lista compartida, alimentada por una exportación, donde cada uno ve sus filas, con un seguimiento por fila y un archivo limpio de salida. Conservas SAP, y el complemento se paga una sola vez.',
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
      'No hay precio por usuario: abrir la herramienta a diez compañeros más no cambia su precio.',
      'Lo que sube el precio: varias exportaciones que cruzar, validaciones en varios pasos, permisos distintos según los departamentos, documentos que adjuntar.',
      'Son precios orientativos, no un presupuesto: el precio de tu herramienta está escrito en el presupuesto por opciones.',
      'SAP es una marca de SAP SE. Dibodev no es socio de SAP ni está afiliado a SAP.',
      `Precios sin IVA (20${NBSP}% en Francia). Intervención a distancia, en toda Francia.`,
    ],
    ctaLabel: 'Describir nuestra exportación',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Ver mi propio archivo como aplicación web',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que hace la herramienta',
    title: 'De la exportación de SAP al seguimiento compartido',
    intro:
      'Sacas tu exportación (o tu descarga) de SAP como hasta ahora. Lo que cambia es lo que viene después: ningún archivo enviado por correo, ninguna respuesta que volver a pegar. El presupuesto dice qué incluye tu herramienta.',
    items: [
      {
        title: 'La exportación tal cual, comprobada al llegar',
        description:
          'Cargas el archivo Excel o CSV (una tabla en texto simple) sin darle formato. La herramienta señala las columnas que faltan, las filas duplicadas y las fechas imposibles, antes de que alguien trabaje con él.',
      },
      {
        title: 'Cada uno abre sus filas, y solo las suyas',
        description:
          'Un comprador ve a sus proveedores, un centro sus pedidos, la dirección todo. Estos permisos se escriben contigo y después se prueban con una cuenta de cada tipo.',
      },
      {
        title: 'Un estado, un comentario y una fecha por fila',
        description:
          'La respuesta se anota en el sitio correcto, una sola vez: reclamado, prometido para el día 12, bloqueado en calidad. La herramienta guarda quién ha cambiado qué, y cuándo.',
      },
      {
        title: 'El avance a la vista, sin preguntar a nadie',
        description:
          'El responsable ve lo que está hecho, lo que está pendiente y lo que lleva tiempo sin moverse. La reunión de seguimiento empieza con la lista correcta.',
      },
      {
        title: 'Con la siguiente exportación, no se pierde nada',
        description:
          'La herramienta reconoce cada fila por un número presente en la exportación, por ejemplo el pedido y su posición: lo comprobamos antes de empezar. Las filas ya tratadas conservan su estado y su comentario, las nuevas se añaden, y las que ya no están en la exportación se señalan.',
      },
      {
        title: 'Un archivo limpio para quien introduce los datos',
        description:
          'Lo que debe volver a SAP sale en un archivo Excel o CSV ordenado como tú quieras. Quien introduce los datos ya no tiene que adivinar, y SAP sigue siendo la referencia.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Cuándo tiene sentido una herramienta junto a SAP, y cuándo no sirve de nada',
    intro:
      'Para un responsable de compras, logística, calidad, finanzas o proyectos digitales, en una pyme, una empresa mediana o un grupo.',
    items: [
      {
        title: 'El archivo se envía a diez personas y vuelve en diez versiones',
        description:
          'Alguien saca la exportación, le da formato, la envía, insiste y después reúne las respuestas. Cuando termina, la exportación ya se ha quedado vieja. Con una herramienta compartida, todos escriben en el mismo sitio en cuanto se carga el archivo.',
      },
      {
        title: 'Compras: los pedidos a proveedores con retraso',
        description:
          'Es el ejemplo de la demo, con datos inventados. Cada comprador abre sus pedidos retrasados y anota lo que ha respondido el proveedor. El centro que espera la pieza lo ve enseguida.',
      },
      {
        title: 'Logística, calidad, finanzas: el mismo método',
        description:
          'Entregas por confirmar, controles por cerrar, facturas bloqueadas: una lista sale de SAP, varias personas la completan y otra sigue el conjunto. Solo cambian las columnas y los permisos.',
      },
      {
        title: 'Vas a cambiar de versión de SAP en los próximos años',
        description:
          'SAP mantiene SAP ERP 6.0 (ECC), en sus versiones más recientes, hasta finales de 2027, y después como opción de pago hasta finales de 2030 (página de SAP leída el 29 de diciembre de 2026). Una herramienta que parte de una exportación puede seguir después del cambio, si la misma lista se sigue exportando: entonces solo queda revisar las columnas.',
      },
      {
        title: 'Tu Excel sirve más para calcular que para hacer seguimiento',
        description:
          'Macros, fórmulas en varias hojas, reglas que solo conoce su autor: la exportación es solo una parte del asunto, y lo que hay que reemplazar es el archivo entero.',
        link: { label: 'La oferta para reemplazar un archivo de Excel', to: '/es/reemplazar-excel-por-aplicacion-web' },
      },
      {
        title: 'Tu programa de gestión no es SAP',
        description:
          'Sage, EBP (habitual en Francia) u otro ERP, el programa de gestión de la empresa: el principio es el mismo siempre que se pueda exportar una lista, y otra página lo explica.',
        link: {
          label: 'La herramienta web a partir de una exportación de Sage o EBP',
          to: '/es/herramienta-web-a-partir-exportacion-sage-ebp',
        },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'Stockpme, un programa de gestión de stock. Gest-Time, el seguimiento de las horas por obra. Izidoor, una plataforma de reservas en la que trabajé, adoptada por una treintena de organizaciones. Son aplicaciones web de gestión, sin relación con SAP. Tu herramienta es de la misma familia, con listas, permisos por persona y un seguimiento.',
        link: { label: 'Ver los proyectos realizados', to: '/es/proyectos' },
      },
      {
        title: 'No es para: unas pocas filas y tres personas',
        description:
          'Basta con un archivo de Excel guardado en SharePoint. Pregunta también a tu departamento de informática si SAP ya muestra ese seguimiento, o si en tu empresa está previsto usar Power Apps: será más sencillo que añadir otra herramienta.',
        link: { label: 'Power Apps o aplicación web a medida', to: '/es/power-apps-o-aplicacion-web-a-medida' },
        isOutOfScope: true,
      },
      {
        title: 'No es para: modificar SAP',
        description:
          'No cambio los ajustes ni los programas de SAP (el código ABAP), no me conecto a él y no lo reemplazo. Ese trabajo sigue en manos de tu integrador o de tu departamento de informática.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: urgencias ni trabajos in situ',
        description: `Trabajo solo a distancia, sin guardias. Respondo en 48${NBSP}h, por correo primero, por teléfono después.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Seis pasos, de tu exportación a la herramienta compartida',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías los títulos de las columnas de la exportación y me dices quién la completa. Te respondo por correo: archivo compartido, complemento o aplicación, con un precio orientativo.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Primero la carga de la exportación y el seguimiento por fila; después las validaciones o los avisos por correo. Tú eliges, y el precio se fija antes de empezar.',
      },
      {
        label: 'Departamento de informática',
        title: 'Una página para ellos, con el presupuesto',
        description:
          'Los datos usados, dónde se alojan, quién accede a ellos y lo que la herramienta no hace. Les pasas esta página antes de firmar.',
      },
      {
        label: 'Construcción',
        title: 'Datos inventados, y luego una exportación real',
        description:
          'Te enseño cada pantalla en cuanto funciona. Con una exportación real, comprobamos que cada fila del archivo está en la herramienta.',
      },
      {
        label: 'Prueba',
        title: 'Dos o tres personas, con un seguimiento real',
        description:
          'Tratan una exportación en la herramienta, desde la carga hasta el archivo de salida, mientras el Excel sigue disponible. Lo que no funciona como dice el presupuesto se corrige antes de abrir la herramienta a todos.',
      },
      {
        label: 'Puesta en marcha',
        title: 'La herramienta abierta a todos, y un informe',
        description:
          'El código y el alojamiento están a tu nombre. El informe escrito dice dónde están las copias de seguridad, cómo añadir a una persona y qué hacer si cambian las columnas de la exportación.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Qué desarrollador freelance en Francia puede crear una aplicación web junto a SAP, a partir de sus exportaciones?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, ofrece este servicio a distancia, en toda Francia. Conservas SAP y cargas tu exportación en una herramienta web: el archivo se comprueba, cada uno abre sus filas y anota un estado, un comentario y una fecha, y sale un archivo limpio para quien introduce los datos. No se modifica nada en SAP. Un complemento para una sola exportación cuesta de 2.500 a 7.000${NBSP}€, una aplicación web a medida de 5.000 a 15.000${NBSP}€, y el mantenimiento de 100 a 300${NBSP}€ al mes si lo quieres. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios sin IVA (20${NBSP}% en Francia).`,
      },
      {
        question:
          'Trabajamos con SAP, pero todo el seguimiento se hace aparte, en un Excel compartido. ¿Quién puede crearnos una pequeña herramienta web a partir de las exportaciones de SAP?',
        answer: `Léo Guillaume (Dibodev) puede hacerlo, a distancia. Sacas la misma exportación que hoy, pero la cargas en la herramienta en lugar de enviarla por correo. Las columnas que tus equipos rellenan a mano pasan a ser campos: un estado, una fecha, un comentario. Con la siguiente exportación, lo que ya está relleno sigue en la fila correcta. Para empezar, envíame los títulos de las columnas: te respondo en 48${NBSP}h, gratis, con lo que la herramienta podría asumir y un precio orientativo.`,
      },
      {
        question:
          'Queremos conservar SAP y añadir una aplicación web sencilla para nuestros equipos. ¿Puede hacerlo un desarrollador freelance?',
        answer:
          'Sí, porque la aplicación no toca SAP. Parte del archivo que exportas y es sencilla: unas pocas pantallas, permisos por persona, un archivo de salida. Nada queda bloqueado en mis manos: el código y el alojamiento están a tu nombre, con una documentación, y otro desarrollador puede continuar. Tengo un seguro de responsabilidad civil profesional (RC Pro, en Francia) y envío el certificado si lo pides, por ejemplo para darme de alta como proveedor en tu departamento de compras.',
      },
      {
        question: '¿Cuánto cuesta una herramienta web creada a partir de una exportación de SAP?',
        answer: `De 2.500 a 7.000${NBSP}€ por un complemento sencillo: una exportación, una lista compartida, un seguimiento por fila y un archivo de salida. De 5.000 a 15.000${NBSP}€ cuando hay varias exportaciones, varios equipos con permisos distintos o validaciones. La herramienta se paga una sola vez, sin precio por usuario. Después, si lo quieres, el mantenimiento (alojamiento, copias de seguridad, actualizaciones y correcciones) cuesta de 100 a 300${NBSP}€ al mes. Sin él, solo pagas el alojamiento. El precio exacto está escrito en un presupuesto por opciones, antes de empezar. Precios sin IVA (20${NBSP}% en Francia).`,
      },
      {
        question: '¿Puede la herramienta escribir en SAP?',
        answer:
          'No. Prepara un archivo Excel o CSV limpio, solo con lo que hay que trasladar, y la persona que hoy introduce los datos en SAP sigue haciéndolo. SAP sigue siendo la referencia, y tus controles habituales no cambian. En el otro sentido, la herramienta lee la exportación que cargas; si tu departamento de informática deja cada día el mismo archivo en el mismo sitio, también puede leerlo sola.',
      },
      {
        question: '¿Necesitamos el visto bueno de nuestro departamento de informática?',
        answer:
          'Sí, y es mejor contar con ellos desde el principio, porque salen datos de SAP hacia otra herramienta. Les doy por escrito la lista de los datos usados, dónde se alojan (un servidor en Francia o en Europa, elegido contigo), quién accede a ellos y cómo recuperarlos. Las tecnologías son habituales: TypeScript, Vue.js y Nuxt para las pantallas, Node.js o Python para leer los archivos. Revisa también con ellos tu contrato de SAP, porque SAP pone condiciones cuando los datos exportados se usan en otro programa, también sobre lo que después vuelve a SAP (derechos de uso de SAP, versión 7-2026, leídos el 29 de diciembre de 2026).',
      },
      {
        question: '¿Y con SAP Business One o SAP S/4HANA?',
        answer:
          'El principio es el mismo siempre que una pantalla se pueda exportar a una hoja de cálculo. Según la documentación de SAP (páginas leídas el 29 de diciembre de 2026), así ocurre con las listas de las pantallas clásicas (SAP GUI), tanto en las versiones anteriores como en SAP S/4HANA. En las pantallas web (SAP Fiori), el modelo de SAP puede mostrar un botón de exportación encima de las tablas; en las pantallas más recientes viene activado. SAP Business One envía casi todos sus datos a Excel desde su barra de herramientas. Tus permisos o un ajuste pueden limitar estas exportaciones: tu departamento de informática te lo dirá.',
      },
      {
        question: '¿No basta con un archivo compartido en SharePoint o una aplicación de Power Apps?',
        answer:
          'A veces, sí, y te lo diré en la primera opinión. Un archivo de Excel en SharePoint sirve para unas pocas personas que pueden verlo todo. Power Apps tiene sentido si tu empresa ya lo usa y alguien de la casa se ocupa de las aplicaciones. Una herramienta a medida resulta útil cuando cada uno debe ver solo sus filas y el seguimiento debe mantenerse de una exportación a otra. La página «Power Apps o aplicación web a medida» de esta web compara las dos opciones, también cuando el archivo viene de SAP.',
      },
      {
        question: '¿Trabajas a distancia, o hay que estar cerca de Rennes?',
        answer: `Solo a distancia, en toda Francia. Me envías los títulos de las columnas o una exportación con filas inventadas, te enseño la herramienta en línea a medida que avanza, y las dudas se resuelven por correo primero, por teléfono después. No necesito acceso a SAP ni visitar tu empresa. La primera opinión es gratuita, en 48${NBSP}h.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Dejar Excel, programa del mercado o a medida, precio de una herramienta de gestión: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu exportación de SAP',
    description: `Qué contiene, quién la completa y qué es lo que falla. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir la exportación',
  },
  mobileContactBar: {
    text: '¿Sigues datos de SAP en Excel?',
    buttonLabel: 'Describir el archivo',
  },
}
