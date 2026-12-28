import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: Tauri documentation, Apple and Microsoft pages on signed installers (see `DESKTOP_SOFTWARE_SERVICE_OFFICIAL_SOURCES`); the prices come from the pricing, custom business software, mobile app and maintenance pages of the site.
export const DESKTOP_SOFTWARE_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Software a medida Windows y Mac, sin conexión: ¿quién y cuánto?',
    description: `Léo Guillaume (Dibodev) crea tu programa para Windows y Mac, que funciona sin internet, de 5.000 a 15.000${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Software a medida para Windows y Mac, instalable y utilizable sin conexión a internet, con posible versión web y móvil a partir del mismo código',
  },
  breadcrumbLabel: 'Software para Windows y Mac',
  shareImage: {
    titleLines: ['Tu software a medida', 'para Windows y Mac'],
    highlight: 'para Windows y Mac',
    subtitle: 'Instalado en tus ordenadores, funciona sin internet',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede crear un software a medida para Windows y Mac que funcione sin conexión a internet? Léo Guillaume lo crea, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Software a medida ',
    titleHighlight1: 'para Windows y Mac',
    titlePart2: '',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia, y creo programas que se instalan en tus ordenadores y funcionan también sin internet. El mismo código puede dar después una versión web, iPhone y Android.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo. Un software a medida cuesta de 5.000 a 15.000${NBSP}€, con presupuesto por opciones.`,
    ctaText: 'Describir mi programa',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Un solo código para Windows y Mac',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de lo que tenga que hacer el programa',
    intro:
      'Una pequeña herramienta instalada en un solo ordenador no es el mismo trabajo que un programa compartido por todo el equipo, con datos que sincronizar. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices qué tiene que hacer el programa, en qué ordenadores y dónde no hay red. En 48${NBSP}h te digo por correo si de verdad hace falta un programa instalado o si basta una aplicación web, con un orden de precio. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Software a medida para Windows y Mac',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Es el precio de la mayoría de las herramientas de pymes. Depende del número de pantallas, de las personas que lo usan, de la sincronización y de las conexiones con tus otros programas. Se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'Los precios de mercado del software a medida', to: '/es/precio-software-a-medida' },
      },
      {
        title: 'Pequeña herramienta o automatización',
        price: `Desde 2.500${NBSP}€ sin IVA`,
        description:
          'Una sola tarea, bien delimitada: leer archivos, preparar un documento, rellenar una tabla. La herramienta puede crecer más tarde, pantalla a pantalla, sin empezar de cero.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Actualizaciones, correcciones y, según la herramienta, alojamiento y copias de seguridad. Las evoluciones más importantes se presupuestan aparte. El programa sigue siendo tuyo, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      `Si también necesitas una aplicación móvil, el precio orientativo de esta web es desde 3.500${NBSP}€. Cuando comparte el código del programa, tiene su propia línea en el presupuesto. Un complemento conectado a un programa que conservas cuesta de 2.500 a 7.000${NBSP}€.`,
      'La firma, que demuestra a Windows y al Mac de dónde viene el programa, se paga aparte, directamente a Apple y a Microsoft o a un vendedor de certificados. Los importes oficiales están en las preguntas frecuentes.',
      'Son precios orientativos, no un presupuesto: el precio de tu programa está escrito en el presupuesto por opciones.',
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mi programa',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero mi pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que cambia para ti',
    title: 'Un programa instalado, sin quedarte atado a un solo tipo de ordenador',
    intro: 'Coges solo lo que te sirve. Cada parte tiene su línea y su precio en el presupuesto.',
    items: [
      {
        title: 'Un icono, como los demás programas',
        description:
          'Abres un archivo de instalación, aparece un icono, abres el programa. Tu equipo no tiene que buscar ninguna dirección web ni ninguna pestaña.',
      },
      {
        title: 'Funciona cuando internet no funciona',
        description:
          'Un taller al fondo del edificio, un almacén, una obra, un router averiado: lo necesario para trabajar está guardado en el ordenador. Se sigue introduciendo, buscando e imprimiendo.',
      },
      {
        title: 'Tus datos donde tú decidas',
        description:
          'Solo en el ordenador, o compartidos entre varios: cada uno trabaja entonces en su copia, y los cambios se envían en cuanto vuelve la red. Escribimos juntos la regla para cuando dos personas han modificado la misma ficha.',
      },
      {
        title: 'Actualizaciones sin pasar por cada ordenador',
        description:
          'Una vez conectado, el programa puede buscar su nueva versión e instalarla. Para un ordenador que nunca tiene internet, el nuevo archivo de instalación se lleva en una memoria USB.',
      },
      {
        title: 'Un solo código, varios dispositivos',
        description:
          'Uso Tauri, una herramienta que permite partir del mismo código para Windows, Mac, iPhone y Android, y conservar una versión web. Empiezas por los ordenadores de la oficina, y el móvil llega más tarde, sin reescribirlo todo.',
      },
      {
        title: 'El código y los accesos son tuyos',
        description:
          'El código está en un repositorio a tu nombre, y las cuentas de Apple y Microsoft se abren a tu nombre. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una pequeña empresa o un taller con una razón real para instalar un programa en sus ordenadores, o que quiere que su herramienta en línea también se instale.',
    items: [
      {
        title: 'Un taller, un almacén o una obra sin red',
        description:
          'El ordenador está lejos del router, o la red se corta en el peor momento. Las fichas, el stock y los partes siguen disponibles, y la oficina recibe el resto cuando vuelve la conexión.',
      },
      {
        title: 'Datos que deben quedarse en tu empresa',
        description:
          'Planos, recetas, expedientes de clientes que no quieres poner en línea. El programa los guarda en tu ordenador. Hace falta entonces una copia de seguridad en otro disco, y la preveo contigo desde el principio.',
      },
      {
        title: 'Tu herramienta en línea también debería instalarse',
        description:
          'Ya tienes una aplicación web y tus clientes o tu equipo piden un programa de verdad. Según cómo esté hecha, gran parte del código puede reutilizarse. Lo miro antes de darte un precio.',
        link: { label: 'Recuperar una aplicación existente', to: '/es/recuperar-web-aplicacion' },
      },
      {
        title: 'Un archivo Excel que hace de programa',
        description:
          'Pestañas por todas partes, macros que nadie se atreve a tocar, una copia distinta en cada ordenador. Paso tus datos y tus cálculos a una herramienta hecha para eso, en línea o instalada.',
        link: { label: 'Sustituir un archivo Excel', to: '/es/reemplazar-excel-por-aplicacion-web' },
      },
      {
        title: 'Una base Access que ya nadie sabe modificar',
        description:
          'Todavía funciona, en un solo ordenador de la oficina. Si necesitas conservar un programa instalado, o abrirlo también en un Mac, se puede sustituir sin pasarlo todo a internet.',
        link: { label: 'Sustituir una base Access', to: '/es/migrar-access-a-aplicacion-web' },
      },
      {
        title: 'Un equipo en la oficina y otro sobre el terreno',
        description:
          'La oficina trabaja con ordenador, los demás con móvil o tableta. Con el mismo código, todos tienen la misma herramienta, y una corrección hecha una vez vale para todos.',
        link: { label: 'La oferta de aplicación móvil', to: '/es/aplicacion-movil-empresa' },
      },
      {
        title: 'Lo que ya he construido',
        description:
          'DevLeadHunter, mi programa de prospección, tiene una aplicación de escritorio hecha con Tauri. GoupixDex, mi programa para revender cartas Pokémon, existe en versión web, móvil y de ordenador. También escribí un prototipo de cliente de Reddit con Tauri, Rust y Vue, con una sola base de código.',
        link: { label: 'La ficha del prototipo de Reddit', to: '/es/project/reddit-tauri-app' },
      },
      {
        title: 'No es para: una necesidad que cubre una aplicación web',
        description:
          'Si tus ordenadores siempre tienen internet y tus datos pueden estar en línea, elige una aplicación web: nada que instalar, una sola versión al día, y se abre desde cualquier sitio. Te lo diré en la primera opinión.',
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
        isOutOfScope: true,
      },
      {
        title: 'No es para: sustituir tu programa de caja',
        description:
          'Para cobrar, conserva un programa de caja del mercado. Puedo construir la herramienta instalada al lado, en el mismo ordenador, para el stock, los pedidos o las fichas de clientes.',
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
    title: 'Seis pasos, de tu mensaje al programa instalado',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me describes tu trabajo, tus ordenadores y lo que falla. Te respondo por correo: aplicación web, programa instalado o los dos, con un orden de precio.',
      },
      {
        label: 'Tus ordenadores',
        title: 'Lo que debe funcionar sin internet',
        description:
          'Hacemos la lista de los ordenadores y su versión de Windows o de macOS, las pantallas útiles, lo que debe funcionar sin red y dónde se guardan los datos. Tú validas esa lista.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'El programa de partida, la sincronización, la versión web o móvil: eliges lo que se hace ahora y lo que puede esperar.',
      },
      {
        label: 'Construcción',
        title: 'Una parte tras otra',
        description:
          'Te envío una versión de prueba para instalar en cuanto funciona una parte. La pruebas en tus ordenadores reales, con casos reales.',
      },
      {
        label: 'Prueba sin red',
        title: 'Cortamos internet, a propósito',
        description:
          'Trabajas parte del día sin conexión, y después la restablecemos. Comprobamos juntos que no se ha perdido nada y que nada está duplicado.',
      },
      {
        label: 'Instalación',
        title: 'Todos los ordenadores, y un informe',
        description:
          'Recibes los archivos de instalación y un informe escrito: cómo instalar un ordenador nuevo, cómo se hacen las actualizaciones, dónde están los datos y las copias de seguridad.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede crear un software a medida para Windows y Mac que funcione también sin conexión a internet, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, crea software a medida para Windows y Mac, a distancia, en toda Francia. Se instala en tus ordenadores, funciona sin conexión y puede sincronizar los datos cuando vuelve la red. Con Tauri, el mismo código también puede dar una versión web, iPhone y Android. Un software a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas de pymes, una pequeña herramienta desde 2.500${NBSP}€, y el mantenimiento de 100 a 300${NBSP}€ al mes si lo quieres. La primera opinión es gratuita, en 48${NBSP}h, por correo.`,
      },
      {
        question: '¿Programa instalado o aplicación web: qué elegir?',
        answer:
          'A menudo basta una aplicación web: se abre en el navegador, no hay nada que instalar y todos tienen la misma versión. Un programa instalado se justifica cuando el trabajo debe seguir sin internet, cuando los datos deben quedarse en el ordenador, o cuando la herramienta tiene que leer los archivos y usar el hardware del ordenador. También se puede empezar por la web y añadir la versión instalada más tarde. Te digo lo que elegiría yo desde la primera opinión.',
      },
      {
        question: '¿Hay que pagar dos veces, una por Windows y otra por Mac?',
        answer:
          'No, el programa no se desarrolla dos veces. Según la web de Tauri (leída el 28 de diciembre de 2026), una misma base de código da una aplicación para Windows, macOS, Linux, Android e iOS. Queda un trabajo propio de cada sistema: preparar el instalador, firmarlo, probarlo en dispositivos reales. Está escrito en el presupuesto, y si solo tienes ordenadores con Windows, hacemos solo Windows.',
      },
      {
        question: '¿Qué pasa cuando vuelve la conexión?',
        answer:
          'Si los datos son compartidos, el programa envía lo que se ha introducido y recibe lo que los demás han cambiado. Lo que hay que decidir antes es el caso de la misma ficha modificada en dos sitios: conservar la última versión, o pedir a alguien que elija. Si tus datos se quedan en un solo ordenador, no hay nada que sincronizar, solo una copia de seguridad que prever.',
      },
      {
        question: '¿Cómo se hacen las actualizaciones?',
        answer:
          'En Windows y Mac, el programa puede comprobar si existe una nueva versión, descargarla e instalarla. Tauri ofrece esta función, y controla la firma de cada actualización para rechazar un archivo que no venga de la fuente correcta (documentación leída el 28 de diciembre de 2026). No existe para iPhone y Android, donde las actualizaciones pasan por las tiendas. Un ordenador que nunca se conecta se actualiza con un archivo de instalación.',
      },
      {
        question: '¿Por qué Windows o el Mac muestran un aviso al instalar?',
        answer:
          'Porque comprueban de dónde viene el programa. En el Mac, Apple pide un certificado de desarrollador y un control del programa por sus servicios cuando se distribuye fuera de la App Store; su programa para desarrolladores cuesta 99 dólares estadounidenses al año. En Windows, Microsoft indica unos 9,99 dólares al mes por su servicio de firma, abierto a las organizaciones de la Unión Europea, o de 150 a 300 dólares al año por un certificado clásico. Incluso firmado, un programa recién creado puede mostrar todavía un aviso en Windows, con el nombre del editor, hasta que sea conocido. Páginas oficiales leídas el 28 de diciembre de 2026.',
      },
      {
        question: '¿Pesará mucho el programa?',
        answer: `En general no. Tauri usa el motor de visualización ya presente en el ordenador, y su web anuncia menos de 600${NBSP}KB para una aplicación mínima (página leída el 28 de diciembre de 2026). La tuya pesará más, según lo que contenga. Si un ordenador con Windows no tiene ni internet ni ese motor, se puede añadir al instalador, que pesa entonces unos 127${NBSP}MB más.`,
      },
      {
        question: '¿Podemos empezar por algo pequeño y añadir el móvil más tarde?',
        answer:
          'Sí, y es lo que aconsejo. Empezamos por la tarea que más tiempo te cuesta, en un ordenador. Después vienen otras pantallas, otros ordenadores, y una versión web o móvil. El código de partida sigue sirviendo, y cada añadido tiene su precio antes de hacerse. Solo hay que adaptar las pantallas al tamaño del móvil.',
      },
      {
        question: 'Nuestro viejo programa ya no se abre en los ordenadores nuevos: ¿qué hacemos?',
        answer:
          'Envíame unas capturas de pantalla, el mensaje de error y la versión de Windows o de macOS. Te digo si conviene repararlo, sustituirlo por un programa del mercado o rehacerlo. Si es un programa en PHP que se abre en un navegador, la página de esta web sobre los programas antiguos en PHP explica cómo lo vuelvo a poner en marcha. En todos los casos, guarda una copia de tus datos antes de tocar el ordenador antiguo.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Trabajar sin red, dejar Excel, programa del mercado o a medida, precio de una herramienta: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu programa',
    description: `Lo que tiene que hacer, en qué ordenadores, y lo que debe funcionar sin internet. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mi programa',
  },
  mobileContactBar: {
    text: '¿Un programa para Windows y Mac?',
    buttonLabel: 'Describir mi programa',
  },
}
