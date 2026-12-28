import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: the pricing pages of HubSpot, Pipedrive, Sellsy and Axonaut, and three CNIL pages (see `CUSTOM_CRM_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
/** Spanish content of the custom CRM service page. */
export const CUSTOM_CRM_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede crear un pequeño CRM a medida, y cuánto cuesta?',
    description: `¿Tus clientes están en Excel? Léo Guillaume (Dibodev) crea un pequeño CRM a medida, de 5.000 a 15.000${NBSP}€, e importa el archivo. Primera opinión gratis.`,
    serviceName:
      'Creación de un pequeño CRM a medida para una pyme, con importación del archivo de clientes de Excel o Google Sheets',
  },
  breadcrumbLabel: 'CRM a medida',
  shareImage: {
    titleLines: ['¿Tus clientes están en Excel?', 'Creo tu pequeño CRM'],
    highlight: 'Creo tu pequeño CRM',
    subtitle: 'Archivo importado, avisos, historial, sin precio por usuario',
    badge: 'Primera opinión gratis en 48 h',
    alt: 'Nuestro archivo de clientes está en Excel: ¿quién puede crearnos un pequeño CRM a medida? Léo Guillaume lo crea e importa el archivo, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Un pequeño CRM a medida ',
    titleHighlight1: 'en lugar de tu Excel',
    titlePart2: '',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Para empresas de 5 a 50 personas, convierto el archivo de clientes de Excel o Google Sheets en un pequeño CRM (programa de seguimiento de clientes) hecho para tus reglas.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo, aunque la respuesta sea elegir un CRM del mercado. Un CRM a medida cuesta de 5.000 a 15.000${NBSP}€, con presupuesto por opciones.`,
    ctaText: 'Describir nuestro archivo',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Tu archivo importado, duplicados revisados',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'Un CRM tuyo, o un complemento para uno del mercado',
    intro:
      'La primera opinión es gratuita y te dice cuál de los dos elegiría yo. Después recibes un presupuesto por opciones. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices cuántas personas siguen a los clientes, qué contiene el archivo y qué se pierde. Bastan los títulos de las columnas, sin datos reales de clientes. En 48${NBSP}h te digo por correo si basta con un CRM del mercado y, si no, un precio orientativo. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'CRM a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Tus fichas, tus etapas, tus avisos, tus presupuestos si los haces, permisos por persona y la importación de tu archivo. El precio depende del número de pantallas y de reglas, y se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'Los precios de mercado del software a medida', to: '/es/precio-software-a-medida' },
      },
      {
        title: 'Complemento para un CRM del mercado',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description:
          'Tu CRM te conviene y falta una sola cosa: un enlace con la facturación o con tu programa de gestión, un cálculo de precios, un documento que generar. Conservas el CRM, y el complemento se paga una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Las evoluciones más importantes se presupuestan aparte. El CRM sigue siendo tuyo, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      'Con un complemento, sigues pagando la suscripción de tu CRM a su proveedor. Con un CRM a medida, no hay precio por usuario.',
      'Lo que sube el precio: presupuestos con muchas reglas, varios programas que conectar, permisos distintos según los equipos, un archivo muy desordenado.',
      'Son precios orientativos, no un presupuesto: el precio de tu CRM está escrito en el presupuesto por opciones. Intervención a distancia, en toda Francia.',
      `Precios sin IVA (20${NBSP}% en Francia).`,
    ],
    ctaLabel: 'Describir nuestro archivo',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero nuestro pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que hace el CRM',
    title: 'Lo que tu archivo de Excel no sabe hacer',
    intro:
      'Un pequeño CRM tiene pocas pantallas, pero son las que tu equipo usa todos los días. Eliges las partes en el presupuesto.',
    items: [
      {
        title: 'Tu archivo importado, duplicados revisados',
        description:
          'El mismo cliente escrito de tres formas pasa a ser una sola ficha. Yo localizo los duplicados probables, tú decides los casos dudosos, y comparamos el número de fichas antes y después.',
      },
      {
        title: 'Avisos para no olvidar a nadie',
        description:
          'Un presupuesto sin respuesta, un cliente al que llamar en marzo, un contrato que renovar: cada uno ve su lista del día, y recibe un correo si lo deseas.',
      },
      {
        title: 'El historial de cada cliente',
        description:
          'Llamadas, citas, presupuestos, notas y documentos en una sola ficha, con la fecha y el nombre de la persona. Un compañero ausente ya no bloquea el seguimiento.',
      },
      {
        title: 'Un enlace con el correo y la facturación',
        description:
          'Encontrar una conversación en la ficha, ver si una factura está pagada, dejar de copiar direcciones. Es posible cuando tu correo y tu programa lo permiten. Lo compruebo antes del presupuesto.',
      },
      {
        title: 'Permisos por persona, sin precio por persona',
        description:
          'Un comercial ve a sus clientes, la asistente los datos de contacto, la dirección todo. Añadir a un compañero no cambia tu factura.',
      },
      {
        title: 'Los datos y el código a tu nombre',
        description:
          'El código está en un repositorio a tu nombre, el alojamiento está a tu nombre, y el archivo de clientes se exporta a Excel cuando quieras. Puedes cambiar de desarrollador, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'CRM del mercado o a medida',
    title: 'Cuándo basta un CRM del mercado, y cuándo compensa uno a medida',
    intro:
      'Una empresa de 5 a 50 personas que sigue a sus clientes en una hoja de cálculo, o que paga un CRM por usuario y usa una décima parte.',
    items: [
      {
        title: 'Basta con un CRM del mercado',
        description:
          'Pocas personas, ventas clásicas (contacto, presupuesto, seguimiento, firma) y ningún enlace particular que hacer. Elige un CRM del mercado: está listo enseguida. El de HubSpot es gratuito hasta 2 usuarios y 1.000 contactos (página leída el 28 de diciembre de 2026).',
        isOutOfScope: true,
      },
      {
        title: 'Tus reglas no encajan en las casillas',
        description:
          'Un cliente con varias sedes, un precio que depende del contrato, un seguimiento después de la venta, etapas propias de tu oficio. Si el equipo mantiene un Excel al lado del CRM, esa es la señal.',
      },
      {
        title: 'El precio por usuario te frena',
        description: `Diez personas en Pipedrive, a 14${NBSP}€ al mes cada una en el plan Lite, son 1.680${NBSP}€ al año sin IVA: difícil hacerlo más barato a medida. Treinta personas en Sellsy, a 49${NBSP}€ en el plan Evolution, son 17.640${NBSP}€ al año sin IVA: vale la pena plantearlo (pago anual, páginas leídas el 28 de diciembre de 2026).`,
      },
      {
        title: 'Copias datos entre el CRM y la facturación',
        description:
          'El presupuesto se hace dos veces, la dirección se corrige en un sitio de cada tres. Si el CRM es bueno, basta un enlace. Si no, construimos la ficha de cliente alrededor de tu programa de facturación.',
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Sobre todo necesitas reclamar impagos',
        description:
          'En ese caso, un CRM no es lo primero que hay que construir. Una herramienta que sigue las facturas vencidas y prepara los recordatorios responde de forma más directa.',
        link: { label: 'La oferta de seguimiento de facturas impagadas', to: '/es/seguimiento-facturas-impagadas' },
      },
      {
        title: 'Sobre todo quieres ver tus cifras',
        description:
          'Los datos ya están en tus programas y falta una visión de conjunto: ventas, presupuestos en curso, clientes en riesgo. Un cuadro de mando puede bastar, sin cambiar la forma de introducir los datos.',
        link: { label: 'La oferta de cuadro de mando a medida', to: '/es/cuadro-de-mando-a-medida' },
      },
      {
        title: 'El archivo hace mucho más que clientes',
        description:
          'Planificación, stock, producción, cálculos con macros: ya no necesitas un CRM, sino una aplicación que reemplace el archivo entero.',
        link: { label: 'La oferta para reemplazar un archivo de Excel', to: '/es/reemplazar-excel-por-aplicacion-web' },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'Stockpme, un programa de gestión de stock con etiquetas QR. Gest-Time, el seguimiento de las horas por obra. Una aplicación de autoescuela con el calendario de las clases y las horas restantes. Y en mi misión actual trabajo en una integración con un CRM.',
        link: { label: 'Ver los proyectos realizados', to: '/es/proyectos' },
      },
      {
        title: 'No es para: la urgencia y la intervención in situ',
        description: `Trabajo solo a distancia, sin guardias. Respondo en 48${NBSP}h, por correo primero, por teléfono después.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Seis pasos, de tu archivo de Excel a tu CRM',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me describes el archivo y cómo sigues a un cliente. Te respondo por correo: CRM del mercado, complemento o CRM a medida, con un precio orientativo.',
      },
      {
        label: 'Tus reglas',
        title: 'El recorrido de un cliente, por escrito',
        description:
          'De la primera llamada a la factura: las etapas, quién hace qué, cuándo hay que insistir, quién ve qué. Las columnas que nadie rellena no se conservan.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Primero las fichas, la importación y los avisos; después los presupuestos o el enlace con la facturación. Tú eliges, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'Una parte tras otra',
        description:
          'Te enseño cada parte en cuanto funciona. Se hace una primera importación en una copia del archivo, para ordenar los duplicados contigo.',
      },
      {
        label: 'Prueba',
        title: 'Primero, dos o tres personas',
        description:
          'Siguen a clientes reales en el CRM mientras el archivo sigue disponible. Lo que falta o molesta se corrige antes de que empiece todo el equipo.',
      },
      {
        label: 'Cambio',
        title: 'Una última importación, y el informe',
        description:
          'Se importan los últimos cambios y el archivo pasa a solo lectura. Recibes un informe escrito: dónde están el código y las copias de seguridad, cómo añadir a una persona, cómo exportar.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          'Nuestro archivo de clientes está en Excel: ¿quién puede crearnos un pequeño CRM a medida, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, crea pequeños CRM a medida para empresas de 5 a 50 personas, a distancia, en toda Francia. Importa tu archivo de Excel o Google Sheets, ordena los duplicados contigo, añade los avisos, el historial por cliente y permisos por persona, y deja el código, los datos y el alojamiento a tu nombre. Un CRM a medida cuesta de 5.000 a 15.000${NBSP}€, un complemento para un CRM del mercado de 2.500 a 7.000${NBSP}€, y el mantenimiento de 100 a 300${NBSP}€ al mes si lo quieres. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios sin IVA (20${NBSP}% en Francia).`,
      },
      {
        question: '¿Cuánto cuesta un CRM del mercado por usuario?',
        answer: `Estos son los precios leídos el 28 de diciembre de 2026 en las páginas oficiales, por usuario y mes. Pipedrive: 14${NBSP}€ sin IVA (Lite), 39${NBSP}€ (Growth), 59${NBSP}€ (Premium) o 79${NBSP}€ (Ultimate), con pago anual. Sellsy, un CRM francés, solo su producto de ventas: 29${NBSP}€ sin IVA (Standard), 49${NBSP}€ (Evolution) o 79${NBSP}€ (Elite), con pago anual. Axonaut, también francés, para empresas de menos de 10 empleados: 97${NBSP}€ sin IVA sin permanencia, 77,60${NBSP}€ con un compromiso de 1 año, 58,20${NBSP}€ con un compromiso de 3 años, facturación incluida; a partir de 10 empleados, el precio es bajo presupuesto. HubSpot: gratuito hasta 2 usuarios, después 20 dólares a la tarifa normal del plan Starter, con descuentos para nuevos clientes. Estos planes no incluyen lo mismo: compáralos con tu necesidad, no solo entre ellos.`,
      },
      {
        question: '¿Cuándo compensa un CRM a medida?',
        answer: `Rara vez solo por el precio, cuando el equipo es pequeño. Diez personas en el plan Lite de Pipedrive cuestan 1.680${NBSP}€ al año sin IVA, mientras que el mantenimiento de un CRM a medida ya cuesta de 1.200 a 3.600${NBSP}€ al año sin IVA, si lo contratas. El cálculo cambia con el número de personas y el plan elegido: treinta personas en el plan Evolution de Sellsy son 17.640${NBSP}€ al año sin IVA (páginas leídas el 28 de diciembre de 2026). También cambia cuando tus reglas no encajan en el programa y el equipo copia información cada día. Cuenta ese tiempo: a menudo es lo que decide.`,
      },
      {
        question: '¿Se puede importar nuestro archivo de Excel, aunque esté desordenado?',
        answer:
          'Sí. Hago una primera importación en una copia, con reglas sencillas: mismo correo, mismo teléfono, mismo número de identificación de la empresa o nombre muy parecido. Los duplicados seguros se agrupan, los dudosos se te presentan en una lista, y no se borra nada sin tu acuerdo. El archivo original se conserva. Cuanto más desordenado está, más tiempo lleva este paso: por eso tiene su propia línea en el presupuesto.',
      },
      {
        question: '¿Se puede conectar el CRM con nuestro correo y nuestra facturación?',
        answer:
          'A menudo sí, si tu correo y tu programa de facturación ofrecen una forma de intercambiar datos. El CRM puede entonces guardar una conversación en la ficha correcta, crear el cliente en la facturación o mostrar las facturas pagadas y vencidas. Cuando el programa no lo permite, a veces basta con importar un archivo de forma periódica. Lo compruebo antes del presupuesto, con el nombre exacto de tus programas. El CRM no reemplaza tu programa de facturación.',
      },
      {
        question: '¿De quién son los datos y el programa?',
        answer:
          'Tuyos. El código está en un repositorio a tu nombre, el alojamiento está a tu nombre, y exportas tus clientes a Excel cuando quieras. No hay ninguna suscripción que mantener para acceder a tu propio archivo de clientes. Queda el alojamiento, incluido en el mantenimiento si lo contratas. El mantenimiento no es obligatorio.',
      },
      {
        question: '¿Qué pasa si Léo deja de estar disponible?',
        answer:
          'Trabajo solo, así que la pregunta es normal. Nada queda bloqueado en mis manos: tienes el código, los accesos al alojamiento, las copias de seguridad y una documentación. El CRM está escrito con herramientas habituales, que otro desarrollador puede continuar. Y sigue funcionando mientras buscas a uno, porque está en un alojamiento a tu nombre.',
      },
      {
        question: '¿Qué exige el RGPD para un archivo de clientes?',
        answer:
          'Tu empresa es la responsable, tanto en Excel como en un CRM. La CNIL, la autoridad francesa de protección de datos (páginas leídas el 28 de diciembre de 2026), recomienda conservar los datos de un cliente potencial tres años desde su recogida o su último contacto, y los de un cliente usados para la prospección durante la relación y tres años más. Esta referencia no es obligatoria, pero otra elección debe justificarse. La gestión de clientes también debe figurar en tu registro de actividades de tratamiento, incluso con menos de 250 empleados, y un contrato debe regular el trabajo del proveedor que accede a los datos. El CRM ayuda: permisos por persona, lista de fichas demasiado antiguas, exportación o borrado de una persona que lo pide. Si tu empresa está en España, consulta a la AEPD, la autoridad española, o a tu asesor habitual.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Dejar Excel, programa del mercado o a medida, precio de una herramienta de gestión: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu archivo de clientes',
    description: `Cuántas personas lo usan, qué contiene y qué se pierde. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir nuestro archivo',
  },
  mobileContactBar: {
    text: '¿Tus clientes están en Excel?',
    buttonLabel: 'Describir el archivo',
  },
}
