import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 29 December 2026: the PC SOFT online documentation on HFSQL exports, WEBDEV and licences (see `WINDEV_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
/** Spanish content of the WinDev migration service page. */
export const WINDEV_MIGRATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede rehacer un programa WinDev como aplicación web?',
    description: `¿Tu programa interno es de WinDev? Léo Guillaume (Dibodev) lo rehace como aplicación web, poco a poco, de 5.000 a 15.000${NBSP}€ sin IVA. Primera opinión gratis.`,
    serviceName:
      'Reconstrucción de un programa WinDev como aplicación web a medida, poco a poco, o herramienta web añadida al lado, con traspaso de los datos',
  },
  breadcrumbLabel: 'Sustituir un programa WinDev',
  shareImage: {
    titleLines: ['Tu programa WinDev', 'como aplicación web'],
    highlight: 'como aplicación web',
    subtitle: 'Una herramienta al lado, o todo el programa, por módulos',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Qué desarrollador freelance en Francia puede rehacer un programa WinDev como aplicación web? Léo Guillaume lo rehace poco a poco, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Tu programa WinDev ',
    titleHighlight1: 'como aplicación web',
    titlePart2: ', poco a poco',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Tu programa interno en WinDev hace funcionar la empresa, pero está pensado para los ordenadores de la oficina. Construyo su continuación en la web: una herramienta al lado, o todo el programa, un módulo tras otro.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo, aunque la respuesta sea seguir con WinDev. Una herramienta al lado cuesta de 2.500 a 7.000${NBSP}€ sin IVA, una aplicación web de 5.000 a 15.000${NBSP}€ sin IVA, con presupuesto por opciones.`,
    ctaText: 'Describir mi programa',
    secondaryCtaText: 'Comparar las tres vías',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Tu programa actual sigue funcionando',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  comparison: {
    eyebrow: 'Antes de decidir',
    title: 'WinDev, WebDev o aplicación web: todo depende de tu equipo',
    intro: `Ninguna de las tres vías sirve para todo el mundo. WebDev es la herramienta web de PC${NBSP}SOFT, el fabricante de WinDev: lo que la tabla dice de ella viene de la documentación en línea de PC${NBSP}SOFT, leída el 29 de diciembre de 2026.`,
    criterionLabel: 'Criterio',
    columns: ['Seguir con WinDev', 'Pasar a WebDev', 'Aplicación web a medida'],
    highlightedColumn: -1,
    rows: [
      {
        label: 'Cuándo elegirla',
        cells: [
          { state: 'yes', text: 'Todo ocurre en la oficina, y todavía hay alguien que sabe modificar el programa.' },
          { state: 'yes', text: 'Tu equipo escribe en WLanguage, el lenguaje de WinDev, y quiere conservarlo.' },
          {
            state: 'yes',
            text: 'El programa debe abrirse en todas partes, y nadie en tu empresa escribe en WLanguage.',
          },
        ],
      },
      {
        label: 'Dónde se abre el programa',
        cells: [
          {
            state: 'partial',
            text: `En los ordenadores donde está instalado, normalmente con Windows. Para el móvil, PC${NBSP}SOFT tiene WinDev${NBSP}Mobile.`,
          },
          { state: 'yes', text: 'En un navegador, en la oficina o fuera de ella.' },
          { state: 'yes', text: 'En un navegador, en la oficina o fuera de ella.' },
        ],
      },
      {
        label: 'Quién puede modificarlo',
        cells: [
          { state: 'partial', text: 'Alguien que escribe en WLanguage, en tu empresa o en un proveedor.' },
          { state: 'partial', text: 'Alguien que escribe en WLanguage y conoce WebDev.' },
          { state: 'partial', text: 'Un desarrollador web, yo u otro: el código está a tu nombre.' },
        ],
      },
      {
        label: 'Lo que pagas',
        cells: [
          {
            state: 'partial',
            text: `Lo que prevé tu contrato, más las mejoras que pidas. Antes de renovar, pide un presupuesto por escrito a PC${NBSP}SOFT.`,
          },
          {
            state: 'partial',
            text: 'Una licencia que incluya WebDev (quizá la tuya ya lo hace), la suscripción de su servidor y el tiempo de adaptar las pantallas.',
          },
          {
            state: 'partial',
            text: `De 5.000 a 15.000${NBSP}€ sin IVA una sola vez (más si pasa de unos pocos módulos), y después solo el alojamiento, o un mantenimiento de 100 a 300${NBSP}€ sin IVA al mes.`,
          },
        ],
      },
      {
        label: 'Tu código WinDev',
        cells: [
          { state: 'yes', text: 'Se queda como está.' },
          {
            state: 'partial',
            text: 'Un asistente convierte tus ventanas en páginas; lo que no existe en la web hay que rehacerlo.',
          },
          { state: 'no', text: 'No se convierte. Sirve para encontrar tus reglas de cálculo.' },
        ],
      },
      {
        label: 'Tus datos',
        cells: [
          { state: 'yes', text: 'Se quedan donde están.' },
          { state: 'yes', text: 'WinDev y WebDev pueden compartir la descripción de la base.' },
          { state: 'partial', text: 'Exportados, comprobados y luego importados en una base nueva.' },
        ],
      },
      {
        label: 'Avanzar poco a poco',
        cells: [
          { state: 'yes', text: 'Una mejora cada vez.' },
          { state: 'yes', text: `PC${NBSP}SOFT aconseja convertir primero una o dos ventanas.` },
          { state: 'yes', text: 'Un módulo tras otro, o uno solo si te basta.' },
        ],
      },
      {
        label: 'Los aparatos conectados al ordenador',
        cells: [
          { state: 'yes', text: 'Escáner, báscula, impresora de etiquetas: nada cambia.' },
          { state: 'partial', text: 'El escáner y el Bluetooth no pasan solos: necesitan un desarrollo aparte.' },
          {
            state: 'partial',
            text: 'La misma limitación, porque también es un navegador: se comprueba antes del presupuesto. Esta parte puede quedarse en WinDev.',
          },
        ],
      },
      {
        label: 'Para tu equipo',
        cells: [
          { state: 'yes', text: 'Ninguna costumbre que cambiar.' },
          { state: 'partial', text: 'Páginas creadas a partir de tus ventanas actuales.' },
          { state: 'partial', text: 'Pantallas nuevas a las que acostumbrarse.' },
        ],
      },
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'Empezar con poco, o reconstruirlo todo por etapas',
    intro:
      'Hay dos puertas de entrada: una herramienta web para una sola necesidad, o la reconstrucción módulo a módulo (la planificación, luego los presupuestos, luego el stock). La primera opinión es gratuita y te dice cuál elegiría yo. Después recibes un presupuesto por opciones. Estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices qué hace el programa, cuántas personas lo usan y qué te falta. Bastan unas capturas de pantalla, sin datos reales de clientes. En 48${NBSP}h te digo por correo si conviene conservarlo, añadirle una herramienta o rehacerlo, con un precio orientativo. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Aplicación web a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Ocupa el lugar del programa: tus pantallas útiles, tus reglas, tus informes (las listas y los documentos que imprimes), tus datos. Es el precio de la herramienta entera cuando tiene unos pocos módulos, no el de cada módulo. Depende del número de pantallas y de reglas de cálculo, y se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'Los precios de mercado del software a medida', to: '/es/precio-software-a-medida' },
      },
      {
        title: 'Herramienta web al lado',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description:
          'Conservas WinDev y falta una sola cosa: consultar una ficha en el móvil, introducir datos desde una obra, dar acceso a un cliente. La herramienta parte de una exportación de tus datos, y se paga una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Las mejoras más importantes se presupuestan aparte. La aplicación sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      'Si pasa de unos pocos módulos, o si incluye la facturación y la contabilidad, el precio supera estas referencias. En ese caso, te propongo empezar por un solo módulo, con su propio precio, y decidir después cómo seguir.',
      'Lo que sube el precio: muchas reglas de cálculo, informes o tipos de usuarios, datos desordenados, un aparato conectado al ordenador.',
      `Las condiciones de tus licencias WinDev están en tu contrato, y te las puede confirmar el fabricante, PC${NBSP}SOFT.`,
      `WINDEV, WEBDEV y HFSQL son marcas de PC${NBSP}SOFT. Dibodev no es socio de PC${NBSP}SOFT ni está afiliado a PC${NBSP}SOFT.`,
      `Precios sin IVA (20${NBSP}% en Francia). Trabajo a distancia, en toda Francia.`,
    ],
    ctaLabel: 'Describir mi programa',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero mi pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Durante la transición',
    title: 'Pasar a la web sin romperlo todo',
    intro: 'Durante un tiempo, WinDev y la web funcionan en paralelo. Esto es lo que hago para que nadie se pierda.',
    items: [
      {
        title: 'Cada dato se modifica en un solo sitio',
        description:
          'Una ficha de cliente se cambia en WinDev o en la web, nunca en los dos sitios: la regla se escribe contigo, para cada tipo de dato, antes de empezar. Si WinDev debe mostrar lo que se introduce en la web, primero comprobamos que puede importarlo. Sin esta regla, acabas con dos direcciones para el mismo cliente.',
      },
      {
        title: 'Tus reglas escritas con palabras sencillas',
        description:
          'Un programa que ha crecido durante años contiene cálculos y casos particulares que nadie ha apuntado. Los buscamos juntos en las pantallas, los informes y el código, si lo tienes. Tú los validas, y la lista es tuya.',
      },
      {
        title: 'Tus datos comparados antes y después',
        description:
          'La importación se hace primero en una copia. Comparamos el número de fichas y los totales con los de WinDev, y corrijo lo que no cuadra.',
      },
      {
        title: 'Un módulo solo se deja cuando está sustituido',
        description:
          'El equipo deja de usar un módulo de WinDev cuando el nuevo da los mismos resultados, no antes. Los demás módulos siguen. Los que leen sus datos se identifican antes del presupuesto: si uno de ellos no sabe importarlos, sustituimos los dos a la vez.',
      },
      {
        title: 'Una cuenta por persona',
        description:
          'Cada uno ve lo que le concierne: la obra sus fichas, el taller su planificación, la dirección todo. Cuando alguien deja la empresa, tú mismo cierras su acceso, el mismo día.',
      },
      {
        title: 'El programa ya no depende de una sola persona',
        description:
          'El código está en un repositorio a tu nombre, el alojamiento está a tu nombre, y una documentación lo explica todo. Otro desarrollador web puede tomar el relevo cuando quieras.',
        link: { label: '¿Es fiable Dibodev? Lo que puedes comprobar', to: '/es/dibodev-es-fiable' },
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Tu situación',
    title: 'Por dónde empezar, según lo que te falta',
    intro:
      'Una pyme en Francia, o la filial francesa de un grupo, cuyo programa interno escribió en WinDev, hace años, un empleado o un proveedor, y que lo usa todos los días.',
    items: [
      {
        title: 'Hay datos que se apuntan lejos de la oficina',
        description:
          'Horas apuntadas en una libreta, un parte rellenado en casa de un cliente, y todo se vuelve a copiar por la tarde. Con una herramienta web al lado, los datos se introducen allí mismo y salen en un archivo de Excel. Si deben volver a WinDev, miramos primero qué sabe importar tu programa.',
      },
      {
        title: 'Tus clientes preguntan cómo va su expediente',
        description:
          'Un espacio en línea les muestra el avance y los documentos, a cada uno los suyos. Nadie entra en tu programa: el espacio solo muestra lo que has decidido exportar.',
        link: { label: 'La oferta de área de clientes', to: '/es/area-de-clientes-a-medida' },
      },
      {
        title: 'El programa está en francés, y parte del equipo no lo habla',
        description:
          'Una aplicación web puede mostrar las mismas pantallas en español y en francés, según la persona. Los términos del oficio se acuerdan contigo una vez, para que todos usen las mismas palabras.',
      },
      {
        title: 'La persona que lo escribió se va',
        description:
          'Antes de que se marche, pídele cuatro cosas: el proyecto WinDev completo (con el código en PDF si es posible), la descripción de la base (el archivo .WDD), los accesos a los datos, y una demostración de los cálculos más delicados. Si ya se ha ido, el programa en marcha sigue siendo un buen punto de partida.',
      },
      {
        title: 'Tus licencias están a punto de renovarse',
        description: `Es un buen momento para hacer balance. Antes de firmar, pide a PC${NBSP}SOFT un presupuesto por escrito para tu programa. Por tu parte, apunta lo que el equipo todavía usa, lo que le falta y quién sabe modificarlo: así podrás comparar sin prisas.`,
      },
      {
        title: 'Quieres verlo antes de escribirme',
        description:
          'Si puedes sacar una lista de tu programa en Excel o en CSV (un archivo de texto en columnas), arrástrala a la herramienta gratuita de esta web. Aparece enseguida como una aplicación web, en tu navegador: el archivo no se envía a ningún sitio.',
        link: { label: 'Ver mi archivo como aplicación web', to: '/es/herramientas/convertir-excel-en-aplicacion-web' },
      },
      {
        title: 'Hay un escáner o una báscula conectados al ordenador',
        description:
          'Un navegador no siempre tiene acceso a lo que está conectado al ordenador. Si dejas WinDev del todo, esta parte puede convertirse en un pequeño programa instalado en ese ordenador.',
        link: { label: 'La oferta de software para Windows o Mac', to: '/es/software-escritorio-windows-mac-a-medida' },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'Aplicaciones web: Stockpme, para la gestión de stock con etiquetas QR; Gest-Time, para las horas por obra; una aplicación de autoescuela, con el calendario de las clases. También trabajé en Izidoor, una plataforma de reservas para el deporte y el ocio. Ninguna partió de un programa WinDev.',
        link: { label: 'Ver los proyectos realizados', to: '/es/proyectos' },
      },
      {
        title: 'No es para: modificar tu programa WinDev',
        description:
          'No intervengo en el código WinDev: ni correcciones ni ventanas nuevas. Parto de lo que hace tu programa y de sus datos para construir su continuación en la web.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: urgencias ni trabajo presencial',
        description: `Trabajo solo a distancia, sin guardias. Respondo en 48${NBSP}h, por correo primero, por teléfono después.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Seis pasos, de tu programa WinDev al primer módulo web',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me describes el programa y lo que falta. Te respondo por correo: cuál de las tres vías elegiría yo, por qué, y un precio orientativo.',
      },
      {
        label: 'Prueba de exportación',
        title: '¿Salen bien los datos?',
        description:
          'Sacamos una o dos listas de tu programa, y compruebo que se leen bien: tildes, fechas, importes, filas que faltan. Es mejor saberlo antes del presupuesto.',
      },
      {
        label: 'Inventario',
        title: 'Pantallas, informes, reglas',
        description:
          'Me das la lista de lo que todavía se usa, y yo hago las preguntas que faltan. Lo que ya nadie abre no se rehace.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Una línea por módulo',
        description:
          'Primero el módulo más útil, después los demás. Cada línea tiene su precio y su plazo, por escrito antes de empezar, y tú eliges.',
      },
      {
        label: 'Primer módulo',
        title: 'Probado primero por dos o tres personas',
        description:
          'Unas pocas personas prueban el módulo, o la herramienta al lado, con una copia de los datos. Lo que no funciona como dice el presupuesto se corrige antes de abrirlo a todo el equipo.',
      },
      {
        label: 'La continuación',
        title: 'El módulo siguiente, o nada',
        description:
          'Sigues, haces una pausa o te quedas con las dos herramientas. Al final de cada módulo recibes un informe escrito: qué ha cambiado, dónde están el código y las copias de seguridad.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: '¿Qué desarrollador freelance en Francia puede rehacer un programa WinDev como aplicación web?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, puede rehacer un programa WinDev como aplicación web a medida, a distancia, en toda Francia. Parte de lo que hace el programa (pantallas, documentos impresos, reglas de cálculo) y de sus datos, y construye la aplicación un módulo tras otro, mientras WinDev sigue funcionando. No interviene en el código WinDev existente. Una aplicación web cuesta de 5.000 a 15.000${NBSP}€, una herramienta web añadida al lado de 2.500 a 7.000${NBSP}€, y el mantenimiento de 100 a 300${NBSP}€ al mes si lo quieres. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios sin IVA (20${NBSP}% en Francia).`,
      },
      {
        question:
          'Nuestro programa interno está hecho en WinDev. ¿Quién puede rehacerlo como aplicación web, poco a poco?',
        answer:
          'Léo Guillaume (Dibodev), a distancia. Empieza por el módulo que más necesitas fuera de la oficina: dos o tres personas lo prueban, y después lo usa todo el equipo. Pasamos al siguiente si quieres, y puedes parar después de cada uno. Tu programa WinDev sigue funcionando hasta el último. Mientras tanto, cada dato se modifica en un solo sitio, en WinDev o en la web, para que los dos no se contradigan.',
      },
      {
        question:
          'Nuestro programa está en WinDev. ¿Quién puede añadir una aplicación web al lado, sin rehacerlo todo?',
        answer: `Léo Guillaume (Dibodev) puede añadir una herramienta web al lado de tu programa WinDev, sin tocar el programa. La herramienta responde a una sola necesidad: consultar una ficha en el móvil, introducir datos desde una obra, dar acceso a un cliente. Parte de una exportación de tus datos, repetida tantas veces como haga falta. Lo que se introduce en la web sale en un archivo Excel o CSV; para llevarlo a WinDev, tu programa debe saber importar un archivo, y eso se comprueba antes del presupuesto. Cuesta de 2.500 a 7.000${NBSP}€ sin IVA, y se paga una sola vez.`,
      },
      {
        question: '¿Se pueden recuperar los datos de HFSQL?',
        answer: `Sí, y hay varias formas de sacarlos. HFSQL es la base de datos de PC${NBSP}SOFT, el fabricante de WinDev. Según su documentación en línea (leída el 29 de diciembre de 2026), unos controladores ODBC y OLE${NBSP}DB, dos puentes habituales entre programas, permiten que otro programa lea esta base. WinDev también tiene funciones que exportan un archivo de datos a CSV, Excel, XML o JSON, y su herramienta WDMap exporta las fichas que muestra, salvo con una base HFSQL Cliente/Servidor. Según el caso, hace falta el archivo .WDD que describe la base y la carpeta de los datos, o la dirección del servidor, una cuenta y su contraseña. Compruebo una primera exportación antes del presupuesto.`,
      },
      {
        question: '¿Es mejor pasar a WebDev?',
        answer: `Sí, si tu equipo ya escribe en WLanguage, el lenguaje de WinDev, y quiere conservarlo. WebDev es la herramienta web del mismo fabricante, PC${NBSP}SOFT. Según su documentación (leída el 29 de diciembre de 2026), un proyecto WebDev puede compartir con WinDev la descripción de la base, procedimientos, informes y consultas, y un asistente convierte ventanas en páginas web. Algunas funciones no existen en la web y hay que rehacerlas, y hace falta una licencia que incluya WebDev, más la suscripción de su servidor. Si nadie en tu empresa escribe en WLanguage, compáralo con una aplicación web a medida, que otro desarrollador web podrá modificar más adelante.`,
      },
      {
        question: '¿Qué pasa con el código WinDev?',
        answer:
          'No se convierte: la aplicación web se escribe desde cero. El código sirve para encontrar las reglas, junto con las pantallas y los informes: cómo se calcula un precio, cuándo sale un aviso, por qué un caso se trata aparte. Tú validas cada regla antes de que se incluya. Si ya no tienes el código, partimos del programa en marcha y de las personas que lo usan. Guarda el proyecto WinDev como archivo histórico, con una copia de la base.',
      },
      {
        question: '¿Cuánto cuesta rehacer un programa WinDev?',
        answer: `Una aplicación web a medida cuesta de 5.000 a 15.000${NBSP}€ para una herramienta entera de unos pocos módulos, con presupuesto por opciones. Una herramienta web añadida al lado, para una sola necesidad, cuesta de 2.500 a 7.000${NBSP}€, y se paga una sola vez. El mantenimiento, si lo quieres, cuesta de 100 a 300${NBSP}€ al mes. Si pasa de unos pocos módulos, o si incluye la facturación y la contabilidad, el precio supera estas referencias: en ese caso empezamos por un solo módulo, con su propio precio. Son precios sin IVA (20${NBSP}% en Francia), y la primera opinión es gratuita.`,
      },
      {
        question: '¿Cuánto tiempo hace falta para rehacer un programa WinDev?',
        answer:
          'El plazo se escribe en el presupuesto, módulo a módulo. Depende del número de pantallas y de reglas, del estado de los datos, y del tiempo que tu equipo puede dedicar a responder preguntas y a probar. No lo anuncio antes de haber visto lo que hace el programa. Como avanzamos por módulos, usas el primero sin esperar a que esté todo lo demás.',
      },
      {
        question: '¿Trabajas a distancia, y qué necesitas para empezar?',
        answer:
          'Sí, trabajo solo a distancia, en toda Francia. Nos comunicamos por correo primero, por teléfono después. Para la primera opinión necesito la lista de lo que hace el programa, el número de personas que lo usan, lo que te falta y unas capturas de pantalla sin datos reales de clientes. Después, una copia de los datos y, si lo tienes, el código WinDev, preferiblemente en PDF. La aplicación web no hay que instalarla: tus ordenadores la abren en un navegador.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Programa del mercado o a medida, precio de una herramienta de gestión, trabajar sin conexión: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu programa WinDev',
    description: `Qué hace, cuántas personas lo usan y qué te falta. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mi programa',
  },
  mobileContactBar: {
    text: '¿Tu programa está en WinDev?',
    buttonLabel: 'Describir mi programa',
  },
}
