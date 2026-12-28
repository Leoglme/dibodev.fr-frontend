import type { DibodevDigitalDeadlines2027PageContent } from '~/core/types/DibodevDigitalDeadlines2027Page'
import { DIGITAL_DEADLINES_2027_SOURCES } from '~/core/constants/digitalDeadlines2027/pageShared'
import { NBSP } from '~/core/constants/typography'

/** Spanish content of the 2027 digital deadlines page; official pages read on 28 December 2026 (addresses in `pageShared.ts`). */
export const DIGITAL_DEADLINES_2027_PAGE_CONTENT_ES: DibodevDigitalDeadlines2027PageContent = {
  meta: {
    title: 'Qué prever en 2027 para la web y el software de una pyme',
    description: `Fin de PHP${NBSP}8.2, Gmail en enero, factura electrónica francesa en septiembre, Joomla${NBSP}5 en octubre: las 13${NBSP}fechas de 2027, qué hacer y a qué precio.`,
    inLanguage: 'es-ES',
    schemaAbout: 'Fechas clave digitales de 2027 para la web y el software de una pequeña empresa en Francia',
  },
  breadcrumbLabel: 'Fechas clave digitales 2027',
  hero: {
    titlePart1: 'Web y software: ',
    titleHighlight: 'lo que cambia',
    titlePart2: ' en 2027',
    description: `Trece fechas que conviene conocer en 2027. Las tres principales: PHP${NBSP}8.2 deja de recibir parches el 1${NBSP}de${NBSP}enero, Gmail cambia en enero y la factura electrónica se impone a las pequeñas empresas de Francia en septiembre.\n\nEsta página es para quien dirige una empresa y no es informático. Para cada fecha: si te afecta, qué hacer y a qué precio.`,
    cta: 'Ver las fechas',
    ctaSecondary: 'Ver los precios',
    reassurances: [
      `Fechas comprobadas el 28${NBSP}de${NBSP}diciembre de 2026`,
      'Fuentes oficiales',
      'Precios públicos',
    ],
    stats: [
      { value: '13', label: 'fechas que conocer' },
      { value: `1${NBSP}de${NBSP}enero`, label: `PHP${NBSP}8.2 ya no recibe parches` },
      { value: `1${NBSP}de${NBSP}septiembre`, label: 'facturas electrónicas que emitir' },
    ],
  },
  deadlines: {
    php82: {
      name: `Fin de PHP${NBSP}8.2`,
      dateNote: `Sin parches desde el 1${NBSP}de${NBSP}enero de 2027`,
      change:
        'PHP es el lenguaje que hace funcionar WordPress, Joomla, PrestaShop y muchos programas en línea. La versión 8.2 deja de recibir parches de seguridad.',
      audience: `Las webs y los programas en PHP${NBSP}8.2 o anterior.`,
      selfCheck: 'La versión aparece en el área de cliente de tu hosting.',
      action: `Hacer una copia de seguridad, actualizar la web en una copia y pasar a PHP${NBSP}8.4.`,
      provider: 'La persona que lleva tu web, o Dibodev.',
      price: `190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada, desde 690${NBSP}€ para un software de gestión`,
    },
    gmailMailFetching: {
      name: 'Gmail deja de recoger el correo de otros buzones',
      dateNote: 'Google no da un día exacto',
      change:
        'El ajuste «Consultar el correo de otras cuentas» desaparece en Gmail para ordenador. Gmailify también. «Enviar como» se mantiene: puedes seguir escribiendo con tu dirección profesional.',
      audience: 'Quienes leen en Gmail, gracias a ese ajuste, una dirección alojada en otro proveedor.',
      selfCheck: 'En Gmail, en el ordenador: todos los ajustes, pestaña «Cuentas e importación».',
      action: 'Crear en el proveedor de la dirección un reenvío automático a Gmail y enviar un correo de prueba.',
      provider: 'Tú, tu proveedor de hosting, o Dibodev para una dirección con tu propio dominio.',
      price: `Desde 90${NBSP}€ para el reenvío, desde 190${NBSP}€ para pasar a Google Workspace`,
    },
    windowsServer2016: {
      name: 'Fin de Windows Server 2016',
      dateNote: 'Parches de pago posibles hasta enero de 2030',
      change:
        'Este sistema se usa en servidores de oficina, donde están los archivos o el software de gestión. Deja de recibir parches gratuitos.',
      audience: 'Las empresas con un servidor en sus locales, instalado hace varios años.',
      selfCheck: 'Pregunta la versión a tu proveedor informático.',
      action: 'Prever la sustitución o la migración del servidor, o comprar los parches ampliados de Microsoft.',
      provider: 'Tu proveedor informático. Dibodev no se ocupa de servidores de oficina.',
      price: '',
    },
    microsoft365PasswordSending: {
      name: `Microsoft${NBSP}365 bloquea el envío de correos con una simple contraseña`,
      dateNote: 'Hacia finales de mes, y después poco a poco',
      change: `Una web, un programa o un escáner que envía correos por un buzón de Microsoft${NBSP}365, solo con una dirección y una contraseña, será rechazado.`,
      audience: `Quienes tienen una web, un programa o una fotocopiadora que envía correos por Microsoft${NBSP}365.`,
      selfCheck: `Tu administrador de Microsoft${NBSP}365 tiene un informe con los buzones afectados.`,
      action: `Pasar a la conexión moderna de Microsoft o a otro servicio de envío. Se puede pedir una exención hasta el 31${NBSP}de${NBSP}marzo de 2027.`,
      provider: `La persona que gestiona tu Microsoft${NBSP}365. Para el formulario de tu web, Dibodev.`,
      price: `Reparación del formulario de contacto: desde 190${NBSP}€`,
    },
    securityCertificates: {
      name: `Certificados de seguridad limitados a 100${NBSP}días`,
      dateNote: 'Para los certificados emitidos desde ese día',
      change: `El certificado es lo que permite la dirección en https. Su duración máxima pasa de 200 a 100${NBSP}días. Habrá que renovarlo más a menudo.`,
      audience: 'Las webs cuyo certificado se compra y se instala a mano.',
      selfCheck: 'Pregunta a tu hosting si la renovación es automática. Si lo es, no hay nada que hacer.',
      action: 'Pedir un certificado que se renueve solo.',
      provider: 'Tu proveedor de hosting, o la persona que lleva tu web.',
      price: '',
    },
    microsoft365EwsConnection: {
      name: `Microsoft${NBSP}365 cierra su antigua conexión EWS`,
      dateNote: 'El cierre empezó en octubre de 2026',
      change: `EWS permite a otro programa leer tu correo, tus contactos o tu agenda de Microsoft${NBSP}365. Esta conexión se corta definitivamente.`,
      audience: `Quienes han conectado un programa (clientes, citas, copias de seguridad) a Microsoft${NBSP}365.`,
      selfCheck: 'Pregunta al fabricante del programa: «¿seguís usando EWS?»',
      action: 'Instalar la versión del programa que usa la nueva conexión, llamada Microsoft Graph.',
      provider: 'El fabricante del programa o tu proveedor informático.',
      price: '',
    },
    node22: {
      name: `Fin de Node.js${NBSP}22`,
      dateNote: '',
      change: 'Node.js hace funcionar aplicaciones web hechas a medida. La versión 22 deja de recibir parches.',
      audience: 'Quienes tienen una aplicación desarrollada para ellos con Node.js.',
      selfCheck: 'Pregunta la versión a tu desarrollador.',
      action: `Pasar a Node.js${NBSP}24 o 26, tras una prueba.`,
      provider: 'El desarrollador de la aplicación. Si ya no está, Dibodev puede llevarla.',
      price: `Primera opinión gratuita, después mantenimiento de 100 a 300${NBSP}€ al mes`,
    },
    ubuntu2204: {
      name: `Fin de Ubuntu${NBSP}22.04`,
      dateNote: 'El fabricante solo da el mes',
      change:
        'Ubuntu es el sistema de muchos servidores de internet. La versión 22.04 deja de recibir los parches estándar. Siguen hasta mayo de 2032 con la suscripción Ubuntu Pro.',
      audience: 'Quienes alquilan su propio servidor. En un hosting compartido, se ocupa el proveedor.',
      selfCheck: 'Pregunta la versión a la persona que gestiona el servidor.',
      action: `Pasar a Ubuntu${NBSP}24.04, con soporte hasta mayo de 2029.`,
      provider: 'La persona o la empresa que gestiona tu servidor.',
      price: '',
    },
    eInvoicing: {
      name: 'Factura electrónica en Francia: emisión obligatoria',
      dateNote: `Recepción obligatoria desde el 1${NBSP}de${NBSP}septiembre de 2026`,
      change:
        'Entre empresas, un PDF enviado por correo ya no bastará. La factura pasará por una plataforma homologada por el Estado francés.',
      audience: 'Las pymes y las microempresas, para sus facturas a otras empresas en Francia.',
      selfCheck: 'La prueba gratuita de esta web te dice si te afecta, y cuándo.',
      action:
        'Comprobar que tu programa de facturación está homologado o conectado a una plataforma homologada. Si no, elegir otro.',
      provider: 'El fabricante de tu programa. Para un programa hecho a medida, Dibodev.',
      price: `Programa a medida conectado a una plataforma: de 2500 a 7000${NBSP}€`,
    },
    joomla5: {
      name: `Fin de Joomla${NBSP}5`,
      dateNote: '',
      change: `Joomla es una herramienta para crear y gestionar una web. La versión 5 deja de recibir parches de seguridad. Joomla${NBSP}4 ya no los recibe.`,
      audience: `Las webs hechas con Joomla${NBSP}5 o anterior.`,
      selfCheck: 'La versión aparece en la administración de la web.',
      action: `Pasar a Joomla${NBSP}6, con soporte hasta el 16${NBSP}de${NBSP}octubre de 2029, revisando la plantilla y las extensiones.`,
      provider: 'La persona que lleva tu web, o Dibodev.',
      price: `190${NBSP}€ para una subida de versión sencilla, 390${NBSP}€ si hay que rehacer la plantilla o extensiones`,
    },
    windows10ConsumerEsu: {
      name: `Fin de los parches ampliados de Windows${NBSP}10`,
      dateNote: 'Programa para particulares',
      change: `Windows${NBSP}10 no tiene soporte desde el 14${NBSP}de${NBSP}octubre de 2025. Los ordenadores inscritos en el programa de parches ampliados dejarán de recibirlos.`,
      audience: `Quienes conservan un ordenador con Windows${NBSP}10 inscrito en ese programa.`,
      selfCheck: 'En el ordenador: Configuración, Sistema, Información.',
      action: `Pasar el ordenador a Windows${NBSP}11 si es compatible; si no, sustituirlo.`,
      provider: 'Tu proveedor informático o tu tienda de informática.',
      price: '',
    },
    windows11Version25h2: {
      name: `Fin de Windows${NBSP}11 versión 25H2`,
      dateNote: 'Ediciones Home y Pro',
      change: `Windows${NBSP}11 sigue con soporte, pero cada versión tiene su fecha de fin. La 25H2 deja de recibir actualizaciones.`,
      audience: `Los ordenadores con Windows${NBSP}11 que siguen en la versión 25H2.`,
      selfCheck: 'En el ordenador: Configuración, Sistema, Información.',
      action: 'Dejar que Windows Update instale la versión siguiente.',
      provider: 'Tú, o tu proveedor informático.',
      price: '',
    },
    php83: {
      name: `Fin de PHP${NBSP}8.3`,
      dateNote: 'Con parches durante todo 2027',
      change: 'La versión 8.3 de PHP deja de recibir parches de seguridad después de esta fecha.',
      audience: `Las webs y los programas en PHP${NBSP}8.3.`,
      selfCheck: 'La versión aparece en el área de cliente de tu hosting.',
      action: `Pasar a PHP${NBSP}8.4 en la próxima actualización de la web.`,
      provider: 'La persona que lleva tu web, o Dibodev.',
      price: `Los mismos precios que para PHP${NBSP}8.2`,
    },
  },
  calendar: {
    eyebrow: 'El calendario',
    title: `Las 13${NBSP}fechas clave digitales de 2027`,
    intro: `Por orden de fecha. La primera cae el último día de 2026, y su efecto empieza el 1${NBSP}de${NBSP}enero de 2027.`,
    nameColumnLabel: 'Cambio',
    dateColumnLabel: 'Fecha',
    changeColumnLabel: 'Qué cambia',
    audienceColumnLabel: 'A quién afecta',
    dateTemplate: `{date} de${NBSP}{year}`,
    startCallout: {
      emphasizedIntro: 'Por dónde empezar:',
      text: `1.${NBSP}Gmail, porque tus correos nuevos dejarán de llegar allí si usas ese ajuste. 2.${NBSP}La versión de PHP de tu web, porque PHP${NBSP}8.2 ya no recibe parches desde el 1${NBSP}de${NBSP}enero. 3.${NBSP}Tu programa de facturación, porque es una obligación legal en Francia y cambiar de programa lleva tiempo.`,
      footnote: `Joomla${NBSP}5 viene justo después: tienes hasta octubre.`,
    },
  },
  actions: {
    eyebrow: 'Qué hacer',
    title: 'Lo que hay que hacer en cada caso',
    intro: 'El precio aparece cuando Dibodev tiene un servicio para ello. Si no, ya sabes a quién preguntar.',
    nameColumnLabel: 'Cambio',
    actionColumnLabel: 'Qué hacer',
    providerColumnLabel: 'Quién puede hacerlo, y a qué precio (sin IVA)',
    undatedCallout: {
      emphasizedIntro: '¿Y WordPress o PrestaShop?',
      text: `WordPress no publica una fecha de fin por versión: solo la última tiene soporte oficial, así que mantenla al día. En PrestaShop${NBSP}8.2, los parches terminarán cuando salga PrestaShop${NBSP}10. El fin está anunciado, la fecha no está fijada.`,
      footnote:
        'Los demás programas, con sus fechas hasta 2028, están en el calendario de fin de soporte, enlazado al final de la página.',
    },
  },
  services: {
    eyebrow: 'Servicios y precios',
    title: 'Lo que Dibodev puede hacer por ti',
    intro:
      'Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Trabajo a distancia, en toda Francia. La primera opinión es gratuita, y el precio se anuncia antes de empezar. Precios sin IVA (20 % en Francia).',
    items: {
      phpUpdate: {
        title: 'Actualizar PHP',
        description: `190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada, desde 690${NBSP}€ para un software de gestión. Con copia de seguridad y prueba en una copia.`,
        linkLabel: 'Ver la actualización de PHP',
      },
      gmailBusinessEmail: {
        title: 'Mantener tu dirección profesional en Gmail',
        description: `Para una dirección con tu propio dominio: reenvío a Gmail desde 90${NBSP}€, o paso a Google Workspace desde 190${NBSP}€.`,
        linkLabel: 'Ver la oferta Gmail',
      },
      joomlaUpdate: {
        title: `Pasar a Joomla${NBSP}6`,
        description: `190${NBSP}€ para una subida de versión sencilla, 390${NBSP}€ si hay que rehacer la plantilla o extensiones. La web conserva su aspecto.`,
        linkLabel: 'Ver la actualización de Joomla',
      },
      eInvoicingSoftwareAdaptation: {
        title: 'Adaptar un programa de facturación propio',
        description: `De 2500 a 7000${NBSP}€ para conectar tu programa a medida con la plataforma homologada que hayas elegido.`,
        linkLabel: 'Ver la adaptación',
      },
      websiteRepair: {
        title: 'Reparar una web caída',
        description: `Página en blanco o mensaje de error tras un cambio en el hosting: reparación desde 190${NBSP}€.`,
        linkLabel: 'Ver la reparación',
      },
      maintenance: {
        title: 'Dejar de vigilar estas fechas tú mismo',
        description: `Mantenimiento de 100 a 300${NBSP}€ al mes: actualizaciones, copias de seguridad, vigilancia y correcciones.`,
        linkLabel: 'Ver el mantenimiento',
      },
    },
  },
  freeTools: {
    eyebrow: 'Herramientas gratuitas',
    title: 'Comprueba en un minuto cómo estás',
    pillsTitle: 'También te puede servir',
  },
  sources: {
    eyebrow: 'Fuentes',
    title: 'Lo que dicen las páginas oficiales',
    intro:
      'Las fechas principales, cada una con su página. Varias están en inglés, y las del Estado francés, en francés.',
    facts: [
      {
        contextLabel: `31${NBSP}de${NBSP}diciembre de 2026`,
        title: `PHP${NBSP}8.2, y PHP${NBSP}8.3 un año después`,
        text: `PHP${NBSP}8.2 recibe parches de seguridad hasta el 31${NBSP}de${NBSP}diciembre de 2026, PHP${NBSP}8.3 hasta el 31${NBSP}de${NBSP}diciembre de 2027 y PHP${NBSP}8.4 hasta el 31${NBSP}de${NBSP}diciembre de 2028.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.php.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.php.url,
      },
      {
        contextLabel: 'Enero de 2027',
        title: 'Gmail deja de recoger, no de enviar',
        text: `Google retira Gmailify y la recogida de otros buzones en Gmail para ordenador. Desde su actualización del 16${NBSP}de${NBSP}diciembre de 2026, la página dice que «Enviar como» sigue disponible.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.gmail.name,
        sourceUrl: `${DIGITAL_DEADLINES_2027_SOURCES.gmail.url}?hl=es`,
      },
      {
        contextLabel: 'Finales de enero de 2027',
        title: 'El envío con una simple contraseña',
        text: `Microsoft anuncia un bloqueo lento y gradual. Hay una exención hasta el 31${NBSP}de${NBSP}marzo de 2027, para 50${NBSP}buzones como máximo.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.microsoftPasswordSending.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.microsoftPasswordSending.url,
      },
      {
        contextLabel: `15${NBSP}de${NBSP}marzo de 2027`,
        title: `Certificados de 100${NBSP}días como máximo`,
        text: `La regla vale para los certificados emitidos desde esa fecha. El límite bajará a 47${NBSP}días el 15${NBSP}de${NBSP}marzo de 2029.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.certificates.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.certificates.url,
      },
      {
        contextLabel: `1${NBSP}de${NBSP}abril de 2027`,
        title: 'La conexión EWS se corta',
        text: `Microsoft escribe que EWS se desactivará por completo y de forma definitiva en Exchange Online, el correo de Microsoft${NBSP}365.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.microsoftEws.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.microsoftEws.url,
      },
      {
        contextLabel: `1${NBSP}de${NBSP}septiembre de 2027`,
        title: 'La factura electrónica para las pequeñas empresas de Francia',
        text: `La emisión pasa a ser obligatoria para las pymes y las microempresas. La recepción lo es para todas las empresas afectadas desde el 1${NBSP}de${NBSP}septiembre de 2026.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.eInvoicing.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.eInvoicing.url,
      },
      {
        contextLabel: `12${NBSP}de${NBSP}octubre de 2027`,
        title: `Joomla${NBSP}5`,
        text: `Joomla${NBSP}5 solo recibe parches de seguridad desde el 13${NBSP}de${NBSP}octubre de 2026, y terminan el 12${NBSP}de${NBSP}octubre de 2027.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.joomla.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.joomla.url,
      },
      {
        contextLabel: 'Desde enero de 2027',
        title: 'Factura electrónica: sanciones no automáticas',
        text: `Según la guía de la administración fiscal francesa, actualizada en diciembre de 2026, las sanciones no serán automáticas a partir del 1${NBSP}de${NBSP}enero de 2027. La administración distinguirá a las empresas que actúan de las que no han hecho nada.`,
        sourceName: DIGITAL_DEADLINES_2027_SOURCES.eInvoicingFines.name,
        sourceUrl: DIGITAL_DEADLINES_2027_SOURCES.eInvoicingFines.url,
      },
    ],
    author: {
      emphasizedIntro: 'Quién mantiene esta página:',
      text: 'Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia. Actualizo webs y programas para pequeñas empresas, a distancia, en toda Francia.',
      footnote: `Fechas y fuentes comprobadas el 28${NBSP}de${NBSP}diciembre de 2026.`,
    },
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Fechas clave de 2027: tus preguntas',
    questions: [
      {
        question: '¿Qué debo prever en 2027 para la web y los programas de mi pequeña empresa?',
        answer: `Primero, tres cosas. En enero, comprobar si lees en Gmail una dirección alojada en otro proveedor, porque Gmail dejará de recoger esos correos. Desde ya, actualizar una web que siga en PHP${NBSP}8.2, sin parches después del 31${NBSP}de${NBSP}diciembre de 2026. Antes del 1${NBSP}de${NBSP}septiembre de 2027, si tu empresa está en Francia, tener un programa que emita facturas electrónicas. Después, una web en Joomla${NBSP}5 debe pasar a Joomla${NBSP}6 antes del 12${NBSP}de${NBSP}octubre de 2027.`,
      },
      {
        question: `¿Mi web dejará de funcionar el 1${NBSP}de${NBSP}enero de 2027?`,
        answer: `No. Una web en PHP${NBSP}8.2 sigue funcionando. Lo que se acaba son los parches: un fallo descubierto después del 31${NBSP}de${NBSP}diciembre de 2026 ya no se corregirá en esa versión. La web puede caerse más tarde, si el hosting retira la versión antigua antes de que la web esté lista.`,
      },
      {
        question: '¿Cómo sé qué versión de PHP usa mi web?',
        answer:
          'PHP es el lenguaje que hace funcionar la web en el hosting. Su versión aparece en el área de cliente del hosting. En WordPress, también está en Herramientas, Salud del sitio, pestaña Información, apartado Servidor. También puedes enviarme la dirección de la web: te respondo por escrito, gratis.',
      },
      {
        question: '¿Me afecta la factura electrónica francesa en septiembre de 2027?',
        answer: `Muy probablemente, si tu empresa está en Francia y factura a otras empresas. A partir del 1${NBSP}de${NBSP}septiembre de 2027, las pymes y las microempresas deben emitir esas facturas por una plataforma homologada. La recepción es obligatoria desde el 1${NBSP}de${NBSP}septiembre de 2026. Hay casos particulares, como algunas asociaciones o profesiones sanitarias: la prueba gratuita de esta web te da tu respuesta.`,
      },
      {
        question: '¿Dejará Gmail de funcionar con mi dirección profesional en 2027?',
        answer: `No. Según la página de ayuda de Google, actualizada el 16${NBSP}de${NBSP}diciembre de 2026, puedes seguir escribiendo desde Gmail con tu dirección profesional. Lo que termina en enero de 2027 es el ajuste con el que Gmail recoge el correo de otro buzón. La solución es un reenvío automático, creado en el proveedor de tu dirección.`,
      },
      {
        question: '¿Qué pasa si no hago nada?',
        answer: `Depende del caso. Con PHP, Joomla o Windows, todo sigue funcionando, pero los fallos ya no se corrigen. Con Gmail, los correos nuevos se quedan en tu proveedor y no llegan a Gmail. Con la factura electrónica francesa, la ley prevé una multa de 50${NBSP}€ por factura, con un máximo de 15${NBSP}000${NBSP}€ al año. La administración escribe que en 2027 las sanciones no serán automáticas para una empresa que actúa.`,
      },
      {
        question: '¿Cuánto cuestan estas actualizaciones?',
        answer: `En Dibodev, actualizar PHP cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada. Pasar a Joomla${NBSP}6 cuesta 190 o 390${NBSP}€. Configurar una dirección profesional en Gmail empieza en 90${NBSP}€. Si tu programa de facturación ya está conectado a una plataforma homologada, no me necesitas. La primera opinión es gratuita.`,
      },
      {
        question: '¿Quién puede ocuparse?',
        answer: `La persona que ya lleva tu web o tu informática, si la tienes. Si no, Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, a distancia en toda Francia. Actualización de PHP o de Joomla: 190 o 390${NBSP}€. Dirección profesional en Gmail: desde 90${NBSP}€. Web caída: desde 190${NBSP}€. Mantenimiento: de 100 a 300${NBSP}€ al mes. Para los ordenadores y los servidores de oficina, consulta a tu proveedor informático.`,
      },
    ],
  },
  contactCta: {
    title: '¿Te afecta alguna de estas fechas?',
    description:
      'Envíame la dirección de tu web o el nombre de tu programa. Te digo por escrito qué hay que prever en 2027, y a qué precio. La primera opinión es gratuita.',
    button: 'Pedir una opinión gratuita',
  },
}
