import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: Microsoft Support pages on VBA macros in Excel for the web, co-authoring, the "locked for editing" error and the legacy shared workbook feature, and the Microsoft Learn licensing overview of the Power Platform (see `EXCEL_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const EXCEL_MIGRATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede sustituir nuestro Excel con macros por una aplicación web?',
    description: `¿Un Excel con macros compartido entre varios equipos? Léo Guillaume (Dibodev) lo convierte en una aplicación web, de 5.000 a 15.000${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName: 'Sustitución de un Excel con macros compartido entre varios equipos por una aplicación web a medida',
  },
  breadcrumbLabel: 'Sustituir un Excel compartido',
  shareImage: {
    titleLines: ['¿Tu Excel con macros?', 'Lo convierto en una aplicación web'],
    highlight: 'Lo convierto en una aplicación web',
    subtitle: 'Una sola base, permisos por equipo, el historial de cada cambio',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede sustituir un Excel con macros compartido entre varios equipos? Léo Guillaume lo convierte en una aplicación web, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede sustituir nuestro Excel con macros, compartido entre varios equipos, ',
    titleHighlight1: 'por una aplicación web',
    titlePart2: '?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y sustituyo archivos Excel con macros compartidos entre varios equipos por aplicaciones web, a distancia, en toda Francia. Parto de tu archivo tal como está: leo sus hojas, sus fórmulas y sus macros, mantengo sus reglas, y lo convierto en una herramienta donde todos trabajan sobre los mismos datos, con permisos según el papel de cada uno y el historial de cada cambio. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; un software de gestión a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas, con presupuesto por opciones, y no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    ctaText: 'Describir mi archivo Excel',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Las reglas del archivo se mantienen',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de lo que hace tu archivo',
    intro:
      'No puedo presupuestar la sustitución de un archivo sin haberlo visto: todo depende de las hojas y las macros que llevan reglas, del número de equipos que lo usan y de los datos que hay que importar. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el archivo, o una copia sin los datos sensibles. En 48${NBSP}h te digo por correo lo que veo, lo que hay que recuperar, y si Microsoft${NBSP}365 o un programa del mercado lo haría mejor que un desarrollo. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Aplicación web a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Es el precio de la mayoría de las herramientas de gestión, más para una plataforma completa. Depende del número de pantallas, de equipos, de reglas que recuperar y de importaciones que prever, y se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'Los precios de mercado del software a medida', to: '/es/precio-software-a-medida' },
      },
      {
        title: 'Complemento conectado a un programa del mercado',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description:
          'Cuando un programa que ya tienes hace lo esencial, y el Excel solo sirve para cubrir un hueco: una pequeña herramienta a medida conectada a ese programa, pagada una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Las evoluciones más importantes se presupuestan aparte. La herramienta sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      `Si tu archivo lo usa un solo equipo y casi no tiene macros, te diré en la primera opinión si basta con Microsoft${NBSP}365: no necesitas forzosamente un desarrollo.`,
      'Son precios orientativos, no un presupuesto: el precio de tu herramienta está escrito en el presupuesto por opciones, después de ver el archivo.',
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mi archivo Excel',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero mi pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En qué se convierte tu archivo',
    title: 'Lo que hace la aplicación en lugar del archivo',
    intro: 'Los mismos datos y las mismas reglas, pero un solo sitio para tenerlos al día, y cada uno en su papel.',
    items: [
      {
        title: 'Una sola base, sin versiones que circulan',
        description:
          'Todos trabajan sobre los mismos datos, desde un navegador. Se acabó el archivo «versión final corregida» enviado por correo, y el archivo bloqueado porque un compañero lo tiene abierto.',
      },
      {
        title: 'Permisos según el papel de cada uno',
        description:
          'Un equipo introduce los datos, otro los valida, la dirección los consulta. Cada uno ve y modifica lo que le corresponde, y quien se va pierde el acceso el mismo día.',
      },
      {
        title: 'El historial de cada cambio',
        description:
          'Quién cambió qué, cuándo, y cuál era el valor anterior. Ya no hace falta buscar por qué una cifra se movió entre dos envíos.',
      },
      {
        title: 'La exportación del ERP importada, no copiada a mano',
        description:
          'El extracto que sacas de SAP o de otro programa (un archivo CSV o Excel) se importa tal cual y se comprueba al importarlo. La aplicación lee ese extracto: no modifica nada en tu ERP.',
      },
      {
        title: 'Los informes los envía la herramienta',
        description:
          'El informe del mes sale solo hacia las personas adecuadas, o cada uno lo consulta en línea con las cifras que le afectan. Se acabó preparar un archivo a mano antes de cada envío.',
      },
      {
        title: 'La exportación a Excel se mantiene, el código es tuyo',
        description:
          'Cada lista se exporta a Excel para quien quiera seguir con sus cálculos. El código está en un repositorio a tu nombre, y puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una pyme, un departamento o varios equipos cuyo trabajo depende en parte de un Excel compartido, a menudo con macros, a veces rellenado a partir de una exportación del ERP.',
    items: [
      {
        title: 'El archivo circula por correo, y nadie tiene la misma versión',
        description:
          'Cada equipo guarda su copia, las correcciones se pierden, y la cifra buena depende de quién envió el último archivo.',
      },
      {
        title: 'El archivo se bloquea en cuanto un compañero lo abre',
        description: `Según Microsoft (páginas leídas el 20 de diciembre de 2026), un archivo guardado en una carpeta de red no se puede editar entre varios a la vez: los demás lo abren en solo lectura o esperan a que se cierre. Para trabajar juntos en él hace falta una suscripción a Microsoft${NBSP}365 y un archivo guardado en OneDrive o SharePoint Online; el antiguo «libro compartido» tiene muchas limitaciones, entre ellas que no permite modificar las macros.`,
      },
      {
        title: 'Macros que ya nadie sabe modificar',
        description:
          'Alguien las escribió hace años, siguen funcionando, pero nadie se atreve a tocarlas. Y Excel para la web no ejecuta macros VBA (página de Microsoft leída el 20 de diciembre de 2026): desde un navegador, el archivo se abre, pero sus macros no se ejecutan. Microsoft prevé además desactivar VBScript por defecto en Windows 11 en 2027: algunas macros dejarán de funcionar.',
        link: {
          label: 'Comprobar si tus macros dependen de VBScript',
          to: '/es/herramientas/macros-excel-vbscript-windows-11',
        },
      },
      {
        title: 'Las cifras del ERP copiadas a mano',
        description:
          'Cada semana, alguien saca una exportación de SAP o de otro programa, la pega en el archivo y después envía el informe a sus compañeros. Una columna desplazada, y todos trabajan con una cifra falsa.',
        link: {
          label: 'Una herramienta web a partir de una exportación de SAP',
          to: '/es/herramienta-web-a-partir-exportacion-sap',
        },
      },
      {
        title: 'El seguimiento del equipo comercial está en una hoja de cálculo',
        description:
          'Los presupuestos pendientes de respuesta, las visitas y las próximas llamadas están en un archivo que cada uno rellena a su manera. Con una aplicación, cada persona ve sus clientes y sus llamadas del día, y el repaso de la semana se lee sin volver a contar nada.',
        link: { label: 'Un CRM a medida para una pequeña empresa', to: '/es/crm-a-medida-pequena-empresa' },
      },
      {
        title: 'Un seguimiento de producción repartido en quince archivos',
        description:
          'Un archivo por taller, por cliente o por mes, y un archivo de síntesis que va a buscar los demás. La aplicación los sustituye por una sola base, con la misma lógica.',
      },
      {
        title: 'No es un Excel, es una base Access',
        description:
          'La sustitución se hace de la misma manera, recuperando las tablas, los formularios y los informes que de verdad usas.',
        link: { label: 'La oferta para sustituir una base Access', to: '/es/migrar-access-a-aplicacion-web' },
      },
      {
        title: 'Quieres ver el resultado antes de pedir un precio',
        description:
          'Suelta una copia del archivo en la herramienta gratuita de este sitio: lo muestra como una pequeña aplicación, con una lista, filtros y estados. El archivo se queda en tu navegador.',
        link: { label: 'Ver mi archivo como aplicación', to: '/es/herramientas/convertir-excel-en-aplicacion-web' },
      },
      {
        title: 'No es para: un archivo pequeño que lleva un solo equipo',
        description: `Si unos pocos compañeros comparten un archivo casi sin macros, Microsoft${NBSP}365 suele bastar: guardado en OneDrive o SharePoint Online, el archivo se edita entre varios a la vez. Algunas licencias de Microsoft${NBSP}365 incluyen además un derecho limitado a Power Apps, pensado para los datos de Microsoft${NBSP}365. Te lo diré en la primera opinión en lugar de venderte un desarrollo.`,
        link: {
          label: 'Comparar Power Apps y una aplicación a medida',
          to: '/es/power-apps-o-aplicacion-web-a-medida',
        },
        isOutOfScope: true,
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
    title: 'Seis pasos, de tu archivo Excel a la aplicación web',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías el archivo, o una copia sin los datos sensibles, y me dices quién lo usa y para qué. Te respondo por correo: lo que hay que recuperar, el camino más sencillo, un orden de precio.',
      },
      {
        label: 'Lectura del archivo',
        title: 'Sus reglas, por escrito',
        description:
          'Hojas, fórmulas, macros, colores que sirven de alerta: lo leo todo y te entrego la lista de las reglas que sigue el archivo. La validas antes de la primera línea de código.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Lo indispensable para sustituir el archivo, lo que puede esperar, lo que sería un plus: tú eliges, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'La aplicación, comprobada con tus cifras',
        description:
          'Construyo la herramienta por etapas y te enseño cada etapa. Los cálculos se comprueban con tus propios datos: la aplicación tiene que llegar a los mismos resultados que el archivo.',
      },
      {
        label: 'Equipo piloto',
        title: 'Primero un equipo, después los demás',
        description:
          'Un equipo usa la aplicación mientras el archivo sigue disponible para los demás. Lo que falta o molesta se corrige antes de abrir la herramienta a todos.',
      },
      {
        label: 'Cambio',
        title: 'Todos pasan a la aplicación',
        description:
          'Se recuperan los últimos datos, el archivo se archiva, y recibes un informe escrito: lo que se ha recuperado, cómo dar acceso a una persona nueva, dónde están las copias de seguridad.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede sustituir nuestro Excel con macros, compartido entre varios equipos, por una aplicación web?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, sustituye archivos Excel con macros compartidos entre varios equipos por aplicaciones web, a distancia, en toda Francia. Parto del archivo existente y mantengo sus reglas: una sola base en lugar de las copias que circulan, permisos según el papel de cada uno, el historial de los cambios, la importación de las exportaciones de tu ERP y la exportación a Excel. Un software de gestión a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas, con presupuesto por opciones; un complemento conectado a un programa que ya tienes, de 2.500 a 7.000${NBSP}€. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios sin IVA (20 % en Francia).`,
      },
      {
        question:
          'Nuestro seguimiento de producción está en quince archivos Excel compartidos. ¿Quién puede convertirlo en una aplicación web?',
        answer:
          'Léo Guillaume (Dibodev) lo hace, a distancia: es el mismo trabajo, con un paso más. Leo cada archivo, localizo los datos duplicados y los vínculos entre ellos (a menudo un archivo de síntesis que va a buscar los demás), y después los sustituyo por una sola base. Cada taller o cada equipo conserva su pantalla, y la síntesis se calcula sola. El precio depende del número de archivos realmente distintos, no del número de copias: se fija en el presupuesto por opciones, después de la primera opinión gratuita.',
      },
      {
        question: '¿No bastaría con guardar el archivo en SharePoint, o con usar Power Apps?',
        answer: `A veces, sí, y te lo diré en la primera opinión. Según Microsoft (páginas leídas el 20 de diciembre de 2026), con una suscripción a Microsoft${NBSP}365, un archivo Excel guardado en OneDrive o SharePoint Online se puede editar entre varios a la vez; pero si una persona lo abre con una versión de Excel que no lo permite, los demás lo encuentran bloqueado. Excel para la web no ejecuta macros VBA. Y algunas licencias de Microsoft${NBSP}365 incluyen un derecho limitado a Power Apps, pensado para los datos de Microsoft${NBSP}365 y los conectores estándar, sin los derechos de una licencia Premium comprada aparte. Para un equipo y un archivo sencillo, suele bastar. Cuando varios equipos tienen permisos distintos, hay reglas dentro de las macros y hay que importar un extracto del ERP, una aplicación web a medida aguanta mejor.`,
      },
      {
        question: '¿Qué pasa con nuestras macros?',
        answer:
          'Las leo una por una y anoto lo que hace cada una: un cálculo, un control, un envío, un formato. Lo que se usa se rehace en la aplicación, a menudo de forma más sencilla; lo que ya no se usa queda anotado en el informe. Los cálculos de la aplicación se comprueban con tus cifras: tienen que dar los mismos resultados que el archivo.',
      },
      {
        question: '¿La aplicación puede recoger los datos de SAP o de nuestro ERP?',
        answer:
          'Sí, a través del extracto que ya sacas de él: un archivo CSV o Excel, importado tal cual y después comprobado (columnas que faltan, filas duplicadas, importes fuera de lo normal). La aplicación lee ese extracto; no se conecta directamente al ERP y no modifica nada en él. La importación se hace dejando el archivo, o sola si el mismo extracto llega cada día al mismo sitio.',
      },
      {
        question: 'Nuestros datos son confidenciales. ¿Cómo funciona la primera opinión?',
        answer:
          'Puedes enviarme una copia del archivo sin sus datos, o con algunas filas inventadas: las hojas, las fórmulas y las macros bastan para una primera opinión. Para el proyecto, la aplicación funciona en un servidor en Francia o en Europa, elegido contigo. El código y los datos siguen siendo tuyos, y los datos se exportan cuando quieras.',
      },
      {
        question: '¿Cuánto tiempo lleva, y cuánto cuesta una vez en marcha?',
        answer: `El plazo está escrito en el presupuesto, junto al precio: depende del número de pantallas, de equipos y de reglas que recuperar. Mientras tanto, el archivo sigue funcionando. La aplicación se paga una sola vez; después, si quieres, el mantenimiento (alojamiento, copias de seguridad, actualizaciones y correcciones) cuesta de 100 a 300${NBSP}€ al mes según la herramienta. Todos mis precios públicos están en la página de tarifas.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Dejar Excel, elegir entre un programa del mercado y uno a medida, el precio de una herramienta de gestión, los límites del no-code: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu archivo Excel',
    description: `Lo que hace, cuántos equipos lo usan, y lo que no funciona. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mi archivo Excel',
  },
  mobileContactBar: {
    text: '¿Un Excel compartido que da problemas?',
    buttonLabel: 'Describir mi archivo',
  },
}
