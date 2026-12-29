import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: Microsoft "Access specifications", "Access Services in SharePoint Roadmap" and lifecycle pages (see `ACCESS_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const ACCESS_MIGRATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Sustituir una base Access por una aplicación web: quién y a qué precio',
    description: `¿Base Access antigua o Excel con macros? Léo Guillaume, freelance, la sustituye por una aplicación web de 5.000 a 15.000${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName: 'Sustitución de una base Microsoft Access o de un Excel con macros por una aplicación web a medida',
  },
  breadcrumbLabel: 'Sustituir una base Access',
  shareImage: {
    titleLines: ['¿Tu empresa funciona con Access?', 'La paso a la web'],
    highlight: 'La paso a la web',
    subtitle: 'Datos, formularios e informes recuperados, acceso desde un navegador',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Tu empresa funciona con una base Access? Léo Guillaume la sustituye por una aplicación web, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Tu empresa funciona con una base Access antigua? ',
    titleHighlight1: 'La sustituyo',
    titlePart2: ' por una aplicación web',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y sustituyo bases Access y grandes archivos Excel con macros por aplicaciones web, a distancia, en toda Francia. Recupero tus tablas y tus datos, los formularios y los informes que de verdad usas, añado permisos por persona y copias de seguridad automáticas, y la herramienta se abre desde un navegador, en la oficina o fuera. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; un software de gestión a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas de pequeñas y medianas empresas, con presupuesto por opciones, y no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    ctaText: 'Describir mi base Access',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Tus datos recuperados y comprobados',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de lo que hace tu base',
    intro:
      'No puedo presupuestar la sustitución de una base sin haberla visto: todo depende del número de tablas, formularios, informes y personas que la usan. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el archivo, o algunas capturas de pantalla de las tablas, los formularios y los informes. En 48${NBSP}h te digo por correo lo que veo, lo que hay que recuperar, y si un programa del mercado lo haría mejor que un desarrollo. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Aplicación web a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Es el precio de la mayoría de las herramientas de pequeñas y medianas empresas. Depende del número de pantallas, de usuarios y de conexiones con tus otros programas, y se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'Los precios de mercado del software a medida', to: '/es/precio-software-a-medida' },
      },
      {
        title: 'Complemento conectado a un programa del mercado',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description:
          'Cuando un programa del mercado hace lo esencial de lo que hacía la base, y queda un hueco por cubrir: una pequeña herramienta a medida conectada a ese programa, pagada una sola vez.',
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
      'Si tu base hace algo muy habitual (facturas, stock, planificación, fichero de clientes), te diré en la primera opinión si basta con un programa del mercado: no necesitas forzosamente un desarrollo.',
      'Son precios orientativos, no un presupuesto: el precio de tu herramienta está escrito en el presupuesto por opciones, después de ver la base.',
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mi base Access',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero mi pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada proyecto',
    title: 'Lo que no cambia, sea cual sea la base',
    intro:
      'Sustituir una base Access es tocar los datos con los que la empresa funciona desde hace años. De ahí estas precauciones.',
    items: [
      {
        title: 'Nada se desarrolla sin tu acuerdo',
        description:
          'La primera opinión y el inventario son una lectura. El trabajo empieza cuando has dicho que sí a un precio.',
      },
      {
        title: 'Tus datos recuperados y luego comprobados',
        description:
          'La recuperación de los datos se hace primero a partir de una copia de la base. Comparamos las cifras antes y después, tabla por tabla, antes de tocar nada más.',
      },
      {
        title: 'Se ordena antes de recuperar',
        description:
          'Una base de quince años tiene formularios e informes que ya nadie abre. Nos quedamos con los que se usan: cuesta menos y la herramienta sigue siendo sencilla.',
      },
      {
        title: 'Lo antiguo y lo nuevo en paralelo',
        description:
          'Durante un periodo que fijamos juntos, la base Access sigue disponible. Cambias cuando el equipo se siente cómodo con la nueva herramienta.',
      },
      {
        title: 'El código y los datos siguen siendo tuyos',
        description:
          'El código se guarda en un repositorio a tu nombre, los datos se exportan cuando quieras, las exportaciones a Excel se mantienen. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Lo que se ha recuperado, lo que se ha dejado de lado y por qué, dónde están las copias de seguridad y cómo dar acceso a una persona nueva, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una pequeña o mediana empresa que gestiona parte de su actividad con una base Access, o con un archivo Excel con macros que se ha quedado demasiado grande.',
    items: [
      {
        title: 'La base la hizo hace quince años alguien que ya no está',
        description:
          'Un empleado apañado la construyó, funciona, pero ya nadie sabe modificarla. Cada necesidad nueva acaba en un Excel al lado.',
      },
      {
        title: 'Un solo ordenador, o un archivo en la red',
        description:
          'La base se abre en un ordenador de la oficina, o desde una carpeta compartida. Cuando varias personas la abren a la vez, se ralentiza o se corrompe. Y desde casa, una obra o un móvil, no se puede acceder.',
      },
      {
        title: 'Un Excel con macros que hace de programa',
        description:
          'Una pestaña por año, macros que nadie se atreve a tocar, un archivo que pasa de una persona a otra por correo. Se sustituye de la misma manera.',
        link: {
          label: 'La oferta de software de gestión a medida',
          to: '/es/software-de-gestion-a-medida-rennes',
        },
      },
      {
        title: 'Access sigue existiendo, pero tu versión puede no tener soporte',
        description: `Access se sigue vendiendo y tiene soporte en Microsoft${NBSP}365 (páginas de Microsoft leídas el 14 de diciembre de 2026). En cambio, si tu Access se instaló con Office${NBSP}2016 u Office${NBSP}2019, esas versiones no reciben correcciones desde el 14 de octubre de 2025.`,
        link: { label: 'El calendario de fin de soporte', to: '/es/calendario-fin-de-soporte-software' },
      },
      {
        title: 'También quieres un cuadro de mando',
        description:
          'Una vez que los datos están en una aplicación de verdad, las cifras de la actividad pueden mostrarse en el mismo sitio que las de tus otros programas.',
        link: { label: 'La oferta de cuadro de mando a medida', to: '/es/cuadro-de-mando-a-medida' },
      },
      {
        title: 'No es para: una base que usa una sola persona',
        description:
          'Si la usa una sola persona, en un solo ordenador, con pocos datos y sin necesidad de acceder a distancia, Access hace muy bien su trabajo. Te lo diré en la primera opinión en lugar de venderte un desarrollo.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: una necesidad que cubre un programa del mercado',
        description:
          'Facturación, contabilidad, nóminas: un programa del mercado suele hacerlo mejor que una herramienta a medida, y por menos. Si es el caso, te lo digo y te ayudo a pasar tus datos a él.',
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
    title: 'Seis pasos, de tu base Access a la aplicación web',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías el archivo o capturas de pantalla, y me dices quién la usa y para qué. Te respondo por correo: lo que hay que recuperar, el camino más sencillo, un orden de precio.',
      },
      {
        label: 'Inventario',
        title: 'Lo que se usa y lo que no',
        description:
          'Tablas, formularios, informes, macros y consultas revisados contigo. Anotamos los que se usan cada semana y los que ya nadie abre.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Lo imprescindible para sustituir la base, lo que puede esperar, lo que sería un extra: tú eliges, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'La aplicación, y luego los datos en una copia',
        description:
          'Construyo la herramienta por etapas y te enseño cada etapa. Los datos se recuperan primero a partir de una copia de la base, y las cifras se comparan con el original.',
      },
      {
        label: 'En paralelo',
        title: 'Lo antiguo y lo nuevo funcionan a la vez',
        description:
          'Tu equipo usa la nueva herramienta mientras la base Access sigue disponible. Lo que falta o molesta se corrige antes del cambio.',
      },
      {
        label: 'Cambio',
        title: 'Una última recuperación, y luego el informe',
        description:
          'Se recuperan los últimos datos, la base antigua se archiva, y recibes un informe escrito de lo que se ha hecho.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          'Nuestra empresa funciona con una base Access antigua (o un gran Excel con macros): ¿quién puede sustituirla por una aplicación web, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, sustituye bases Access y archivos Excel con macros por aplicaciones web, a distancia, en toda Francia. Recupero las tablas y los datos, los formularios y los informes más usados, añado permisos por persona y copias de seguridad automáticas, y la herramienta se abre desde un navegador. Un software de gestión a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas de pequeñas y medianas empresas, con presupuesto por opciones. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: '¿Se puede convertir una base Access en una aplicación web?',
        answer:
          'Sí, pero no con un clic. Las tablas y los datos se recuperan. Los formularios y los informes no se convierten: rehago los que de verdad usas. Microsoft tiene además una herramienta que exporta los datos de Access a Dataverse (página leída el 29 de diciembre de 2026): los sigues abriendo en Access, y las pantallas web se crean después con Power Apps, con licencia.',
      },
      {
        question: '¿Microsoft ha abandonado Access?',
        answer: `No. Access sigue formando parte de Microsoft${NBSP}365, y su página «Access specifications» (leída el 14 de diciembre de 2026) cubre Access para Microsoft${NBSP}365, 2024, 2021, 2019 y 2016. Lo que Microsoft dejó de ofrecer son las aplicaciones web de Access alojadas en SharePoint Online: ninguna nueva desde junio de 2017, las últimas cerradas en abril de 2018. Las bases Access de escritorio (.accdb) no se vieron afectadas. Si sustituyes tu base, es por el acceso a distancia, el trabajo en equipo y el mantenimiento, no porque Access vaya a desaparecer.`,
      },
      {
        question: '¿Cuáles son los límites de una base Access?',
        answer: `Según Microsoft (página «Access specifications», leída el 14 de diciembre de 2026), una base Access está limitada a 2${NBSP}GB, menos el espacio de los objetos del sistema, y a 255 usuarios simultáneos. Son límites teóricos. En una pequeña empresa, lo que molesta suele llegar mucho antes: el acceso desde fuera de la oficina, compartir un archivo en la red, y que ya nadie sepa modificar la base.`,
      },
      {
        question: '¿Hay que recuperar todos los formularios y todos los informes?',
        answer:
          'No, y a menudo es ahí donde se ahorra. Hacemos el inventario juntos y nos quedamos con los que de verdad se usan. Los demás quedan anotados en el informe: si alguien los necesita más adelante, se añaden.',
      },
      {
        question: '¿Y nuestras exportaciones a Excel?',
        answer:
          'Se mantienen. Una aplicación web puede sacar las mismas listas en un archivo Excel, para tu gestor o para tus propios cálculos.',
      },
      {
        question: '¿Qué pasa con la base antigua durante el proyecto?',
        answer:
          'Sigue funcionando. Trabajo sobre una copia, y durante un periodo que fijamos juntos, la herramienta antigua y la nueva funcionan en paralelo. El cambio se hace cuando el equipo está listo, con una última recuperación de los datos.',
      },
      {
        question: '¿No serviría un programa del mercado?',
        answer: `A veces, sí. Para la facturación, la contabilidad o las nóminas, un programa del mercado suele ser la buena elección. Una aplicación a medida se justifica cuando tu base hace algo propio de tu oficio. Te lo digo en la primera opinión, y si un programa del mercado hace lo esencial, un complemento conectado a él cuesta de 2.500 a 7.000${NBSP}€.`,
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos por correo primero, por teléfono después. Para la primera opinión, basta con el archivo o algunas capturas de pantalla.',
      },
      {
        question: '¿Cuánto cuesta la herramienta una vez en marcha?',
        answer: `La aplicación se paga una sola vez. Después, si quieres, el mantenimiento (alojamiento, copias de seguridad, actualizaciones y correcciones) cuesta de 100 a 300${NBSP}€ al mes según la herramienta. Todos mis precios públicos están en la página de tarifas.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Dejar Excel, elegir entre un programa del mercado y uno a medida, el precio de una herramienta de gestión, los límites del no-code: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu base Access',
    description: `Lo que hace, cuántas personas la usan y lo que te molesta. Primera opinión gratis en 48${NBSP}h, por correo, y luego un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mi base Access',
  },
  mobileContactBar: {
    text: '¿Tu empresa funciona con Access?',
    buttonLabel: 'Describir mi base',
  },
}
